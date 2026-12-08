"""Build the offline practice package ``dist/db1-uebungspaket.zip`` (#7).

Usage: build_package.py [--root .] [--out dist/db1-uebungspaket.zip] [--lang de] [--terms FILE]

Contents (below the folder ``db1-uebungspaket/``):

* ``package/**`` unchanged: README.md, docker-compose.yml and the loader scripts under ``init/``.
* ``init/<name>/*``: every sample database ``db/<name>/`` (schema, seed, README, ...) and
  ``init/DIALECT-NOTES.md``, copied at build time so the repository keeps a single copy.
* ``aufgaben/`` and ``loesungen/``: one Markdown file per topic with its paper and SQL tasks,
  ``klausuren/``: every exam and its solution, ``INHALT.md``: an index of these files,
  ``diagramme/``: the Graphviz sources of diagrams that tasks reference.
* ``LICENSE`` and ``LICENSE-CONTENT``.

Topics and exams are read from the content tree (``tools/content.py``), nothing is hard-wired.
Every entry is checked with the leakguard rules (file type, size, binary content and, with
``--terms``, blocked terms); a finding aborts the build. The archive is deterministic: sorted
entries, a fixed timestamp and fixed permissions.
"""

from __future__ import annotations

import argparse
import re
import sys
import zipfile
from pathlib import Path, PurePosixPath
from typing import Any

import leakguard
from content import Content, load_all

DEFAULT_OUT = "dist/db1-uebungspaket.zip"
PREFIX = "db1-uebungspaket/"
ZIP_DATE = (1980, 1, 1, 0, 0, 0)
LICENSES = ("LICENSE", "LICENSE-CONTENT")
IMAGE_RE = re.compile(r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
KIND = {"query": "Abfrage", "ddl": "DDL", "dml": "DML"}


class PackageError(Exception):
    """Content or package problem with a readable message."""


# --- Markdown ---------------------------------------------------------------


def _pts(x: Any) -> str:
    return f"{x:g}"


class Diagrams:
    """Collects the diagram sources referenced by task texts (``diagrams/<name>.dot`` in a topic dir)."""

    def __init__(self, c: Content):
        self.c = c
        self.files: dict[str, bytes] = {}

    def rewrite(self, md: str, tid: str) -> str:
        def repl(m: re.Match) -> str:
            alt, dest = m.group(1).strip(), m.group(2)
            if re.match(r"^[a-z][a-z0-9+.-]*://", dest, re.I):
                return f"{alt} ({dest})" if alt else dest
            p = PurePosixPath(dest)
            if p.suffix.lower() != ".dot" or p.parent.as_posix() != "diagrams" or tid not in self.c.topic_dirs:
                raise PackageError(f"{tid}: unsupported image {dest!r} (only diagrams/<name>.dot)")
            src = self.c.topic_dirs[tid] / "diagrams" / p.name
            if not src.is_file():
                raise PackageError(f"{tid}: diagram {dest!r} not found")
            name = f"{tid}-{p.name}"
            self.files[f"diagramme/{name}"] = src.read_bytes()
            return (
                f"> **Abbildung:** {alt}  \n"
                f"> Graphviz-Quelle: [{name}](../diagramme/{name}) (als Bild z. B. mit `dot -Tsvg {name} -o bild.svg`)"
            )

        return IMAGE_RE.sub(repl, md)


def _task_tid(t: dict) -> str:
    m = re.match(r"^(t\d{2})-", t["id"])
    return m.group(1) if m else str(t.get("topic", ""))


def _cell(s: str) -> str:
    return " ".join(s.split()).replace("|", "\\|")


def _draft(t: dict) -> str:
    return " (Entwurf)" if t.get("status") == "draft" else ""


def _sources(c: Content, t: dict) -> list[str]:
    by_id = {s.get("id"): s for s in c.sources if isinstance(s, dict)}
    lines = []
    for ref in t.get("sources", []) or []:
        s = by_id.get(ref.get("id"), {})
        title = s.get("title", ref.get("id", ""))
        link = f"[{title}]({s['url']})" if s.get("url") else title
        lines.append(f"- {link}" + (f", {s['license']}" if s.get("license") else "") + (f": {ref['ref']}" if ref.get("ref") else ""))
    return lines


def _paper_task(c: Content, t: dict, dg: Diagrams, solution: bool, heading: str | None = None) -> list[str]:
    tid = _task_tid(t)
    out = [heading or f"### {t['id']}{_draft(t)}", "", f"*{_pts(t['points'])} Punkte, etwa {_pts(t['minutes'])} Minuten*", ""]
    out += [dg.rewrite(t["prompt"].strip(), tid), ""]
    if solution:
        out += ["**Lösung**", "", dg.rewrite(t["solution"].strip(), tid), ""]
        out += ["**Bewertungsraster**", "", "| Kriterium | Punkte |", "| --- | --- |"]
        out += [f"| {_cell(r['criterion'])} | {_pts(r['points'])} |" for r in t.get("rubric", [])]
        out.append("")
        src = _sources(c, t)
        if src:
            out += ["**Quellen**", "", *src, ""]
    return out


def _sql_task(c: Content, t: dict, dg: Diagrams, solution: bool) -> list[str]:
    tid = _task_tid(t)
    meta = f"Datenbank `{t['db']}`, {KIND.get(t['kind'], t['kind'])}"
    if t.get("engines") == ["fb"]:
        meta += ", nur Firebird 3"
    elif t.get("engines") == ["pg"]:
        meta += ", nur PostgreSQL"
    out = [f"### {t['id']}{_draft(t)}", "", f"*{meta}*", "", dg.rewrite(t["prompt"].strip(), tid), ""]
    if solution:
        out += ["**Lösung**", "", "```sql", t["solution"].strip(), "```", ""]
        if t.get("solution_pg"):
            out += ["**Lösung für PostgreSQL**", "", "```sql", t["solution_pg"].strip(), "```", ""]
        if t.get("dialect_note"):
            out += [f"**Dialekt:** {t['dialect_note'].strip()}", ""]
        src = _sources(c, t)
        if src:
            out += ["**Quellen**", "", *src, ""]
    else:
        hints = t.get("hints") or []
        if hints:
            out += ["<details><summary>Tipps</summary>", ""]
            out += [f"{i}. {h}" for i, h in enumerate(hints, 1)]
            out += ["", "</details>", ""]
    return out


def _topic_md(c: Content, topic: dict, dg: Diagrams, solution: bool) -> str:
    tid = topic["id"]
    paper, sql = c.tasks.get(tid, []), c.sql_tasks.get(tid, [])
    kind = "Lösungen" if solution else "Aufgaben"
    out = [f"# {tid} {topic['title']} – {kind}", ""]
    if solution:
        out += [f"Die Aufgaben ohne Lösungen stehen in [aufgaben/{_topic_file(topic)}](../aufgaben/{_topic_file(topic)}).", ""]
    else:
        out += [f"Die Lösungen stehen in [loesungen/{_topic_file(topic)}](../loesungen/{_topic_file(topic)}).", ""]
    if paper:
        out += ["## Papier-Aufgaben", ""]
        for t in paper:
            out += _paper_task(c, t, dg, solution)
    if sql:
        out += ["## SQL-Aufgaben", "", "Schema und Daten der Datenbanken: `init/musikschule/README.md` und `init/firma/README.md`.", ""]
        for t in sql:
            out += _sql_task(c, t, dg, solution)
    return "\n".join(out).rstrip() + "\n"


def _exam_md(c: Content, exam: dict, dg: Diagrams, solution: bool) -> str:
    tasks = exam.get("tasks", [])
    total = sum(t["points"] for t in tasks)
    title = exam["title"] + (" – Lösung" if solution else "")
    out = [f"# {title}", "", f"Bearbeitungszeit {exam.get('minutes', 90)} Minuten, {_pts(total)} Punkte.", ""]
    for i, t in enumerate(tasks, 1):
        out += _paper_task(c, t, dg, solution, f"## Aufgabe {i} ({t['id']}){_draft(t)}")
    return "\n".join(out).rstrip() + "\n"


def _topic_file(topic: dict) -> str:
    return f"{topic['id']}-{topic['slug']}.md"


def _index_md(c: Content, topics: list[dict], exams: list[str]) -> str:
    out = ["# Inhalt", "", "## Aufgaben pro Thema", "", "| Thema | Aufgaben | Lösungen |", "| --- | --- | --- |"]
    for t in topics:
        f = _topic_file(t)
        n = len(c.tasks.get(t["id"], [])) + len(c.sql_tasks.get(t["id"], []))
        out.append(f"| {t['id']} {t['title']} ({n}) | [aufgaben/{f}](aufgaben/{f}) | [loesungen/{f}](loesungen/{f}) |")
    if exams:
        out += ["", "## Probeklausuren", "", "| Klausur | Aufgaben | Lösung |", "| --- | --- | --- |"]
        for eid in exams:
            n = eid[1:]
            out.append(
                f"| {c.exams[eid]['title']} | [klausuren/exam-{n}.md](klausuren/exam-{n}.md) "
                f"| [klausuren/exam-{n}-loesung.md](klausuren/exam-{n}-loesung.md) |"
            )
    return "\n".join(out) + "\n"


# --- collection ---------------------------------------------------------------


def _files_below(base: Path) -> dict[str, bytes]:
    return {p.relative_to(base).as_posix(): p.read_bytes() for p in sorted(base.rglob("*")) if p.is_file()}


def collect_entries(root: Path, lang: str = "de") -> dict[str, bytes]:
    """All package entries, keyed by their path inside the package folder."""
    root = Path(root)
    c = load_all(root, lang)
    if c.errors:
        raise PackageError("content errors:\n  " + "\n  ".join(c.errors))
    entries: dict[str, bytes] = {}

    def add(name: str, data: bytes) -> None:
        if name in entries:
            raise PackageError(f"duplicate package entry {name}")
        entries[name] = data

    pkg = root / "package"
    if not pkg.is_dir():
        raise PackageError(f"{pkg} not found")
    for rel, data in _files_below(pkg).items():
        add(rel, data)
    dbs = sorted(p for p in (root / "db").iterdir() if p.is_dir() and (p / "schema.sql").is_file())
    if not dbs:
        raise PackageError("no sample database below db/")
    for d in dbs:
        for rel, data in _files_below(d).items():
            add(f"init/{d.name}/{rel}", data)
    notes = root / "db" / "DIALECT-NOTES.md"
    if notes.is_file():
        add("init/DIALECT-NOTES.md", notes.read_bytes())
    for name in LICENSES:
        add(name, (root / name).read_bytes())

    dg = Diagrams(c)
    topics = [t for t in c.topics if c.tasks.get(t["id"]) or c.sql_tasks.get(t["id"])]
    for t in topics:
        add(f"aufgaben/{_topic_file(t)}", _topic_md(c, t, dg, False).encode("utf-8"))
        add(f"loesungen/{_topic_file(t)}", _topic_md(c, t, dg, True).encode("utf-8"))
    exams = sorted(c.exams)
    for eid in exams:
        n = eid[1:]
        add(f"klausuren/exam-{n}.md", _exam_md(c, c.exams[eid], dg, False).encode("utf-8"))
        add(f"klausuren/exam-{n}-loesung.md", _exam_md(c, c.exams[eid], dg, True).encode("utf-8"))
    add("INHALT.md", _index_md(c, topics, exams).encode("utf-8"))
    for rel, data in dg.files.items():
        add(rel, data)
    return entries


def leak_findings(entries: dict[str, bytes], terms: list[str]) -> list[leakguard.Finding]:
    """The leakguard rules for files, applied to package entries (paths relative to the package folder)."""
    findings: list[leakguard.Finding] = []
    for name in sorted(entries):
        data = entries[name]
        findings += leakguard.scan_paths([name], {name: len(data)})
        findings += leakguard.scan_text(name, name, terms)
        if len(data) > leakguard.MAX_BYTES:
            continue
        findings += leakguard.scan_binary(name, data)
        findings += leakguard.scan_bytes(name, data, terms)
    return findings


def write_zip(entries: dict[str, bytes], out: Path) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_name(out.name + ".tmp")
    with zipfile.ZipFile(tmp, "w") as z:
        for name in sorted(entries):
            info = zipfile.ZipInfo(PREFIX + name, date_time=ZIP_DATE)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.create_system = 3  # Unix, so that the permissions below apply
            info.external_attr = (0o100755 if name.endswith(".sh") else 0o100644) << 16
            z.writestr(info, entries[name], compresslevel=9)
    tmp.replace(out)


def build(root: Path, out: Path, lang: str = "de", terms: list[str] | None = None) -> Path:
    entries = collect_entries(root, lang)
    findings = leak_findings(entries, terms or [])
    if findings:
        lines = [f"{leakguard.display_path(f.path, terms or [])}: [{f.rule}] {f.detail}" for f in findings]
        raise PackageError("leakguard findings in the package:\n  " + "\n  ".join(lines))
    write_zip(entries, out)
    return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--root", default=".")
    ap.add_argument("--out", default=DEFAULT_OUT)
    ap.add_argument("--lang", default="de")
    ap.add_argument("--terms", metavar="FILE", help="blocked terms, as for tools/leakguard.py")
    args = ap.parse_args(argv)
    try:
        terms = leakguard.load_terms(args.terms)
        out = build(Path(args.root), Path(args.out), args.lang, terms)
    except (PackageError, OSError, KeyError, TypeError) as e:
        print(f"error: {e}", file=sys.stderr)
        return 1
    print(f"{out}: {out.stat().st_size} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
