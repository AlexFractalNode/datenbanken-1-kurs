"""tools/build_package.py: the offline practice package (#7)."""
import re
import stat
import zipfile
from pathlib import Path, PurePosixPath

import build_package
import leakguard
import pytest
import yaml
from content import load_all

ROOT = Path(__file__).resolve().parent.parent
PREFIX = build_package.PREFIX
LINK_RE = re.compile(r"\]\(([^)\s]+)\)")


@pytest.fixture(scope="module")
def built(tmp_path_factory):
    out = tmp_path_factory.mktemp("pkg") / "db1-uebungspaket.zip"
    assert build_package.main(["--root", str(ROOT), "--out", str(out)]) == 0
    return out


@pytest.fixture(scope="module")
def entries(built):
    with zipfile.ZipFile(built) as z:
        return {i.filename: z.read(i) for i in z.infolist()}


@pytest.fixture(scope="module")
def content():
    c = load_all(ROOT)
    assert c.errors == []
    return c


def text(entries, name):
    return entries[PREFIX + name].decode("utf-8")


def sample_databases():
    return sorted(p.name for p in (ROOT / "db").iterdir() if (p / "schema.sql").is_file())


def test_default_output_path():
    assert build_package.DEFAULT_OUT == "dist/db1-uebungspaket.zip"


def test_layout(entries):
    names = set(entries)
    assert all(n.startswith(PREFIX) for n in names)
    for n in ("README.md", "docker-compose.yml", "LICENSE", "LICENSE-CONTENT", "init/postgres.sql",
              "init/firebird/laden.sh", "init/DIALECT-NOTES.md"):
        assert PREFIX + n in names, n
    assert any(n.startswith(PREFIX + "aufgaben/") for n in names)
    assert any(n.startswith(PREFIX + "loesungen/") for n in names)
    assert any(n.startswith(PREFIX + "klausuren/") for n in names)


def test_sample_databases_are_copied_from_db(entries):
    dbs = sample_databases()
    assert dbs == ["firma", "musikschule"]
    for db in dbs:
        for f in ("schema.sql", "schema.pg.sql", "seed.sql", "README.md"):
            assert entries[f"{PREFIX}init/{db}/{f}"] == (ROOT / "db" / db / f).read_bytes()


def test_no_second_copy_of_the_databases_in_the_repo():
    files = [p for p in (ROOT / "package").rglob("*") if p.is_file()]
    assert files, "package/ must exist"
    assert not [p for p in files if p.name in {"schema.sql", "schema.pg.sql", "seed.sql"}]


def test_package_files_copied_unchanged(entries):
    for p in sorted((ROOT / "package").rglob("*")):
        if p.is_file():
            rel = p.relative_to(ROOT / "package").as_posix()
            assert entries[PREFIX + rel] == p.read_bytes(), rel


def test_every_topic_has_tasks_and_solutions(entries, content):
    ids = [t["id"] for t in content.topics]
    assert set(content.topic_dirs) <= set(ids), "topic directory without an entry in topics.yml"
    seen = 0
    for t in content.topics:
        tid = t["id"]
        paper, sql = content.tasks.get(tid, []), content.sql_tasks.get(tid, [])
        if not paper and not sql:
            continue
        seen += 1
        name = f"{tid}-{t['slug']}.md"
        tasks, sols = text(entries, f"aufgaben/{name}"), text(entries, f"loesungen/{name}")
        assert t["title"] in tasks and t["title"] in sols
        for task in [*paper, *sql]:
            assert task["id"] in tasks, task["id"]
            assert task["id"] in sols, task["id"]
        for task in sql:
            assert task["solution"].strip() in sols, task["id"]
        for task in paper:
            for r in task["rubric"]:
                assert r["criterion"] in sols
    assert seen >= 13


def test_solutions_are_not_in_the_task_files(entries, content):
    for t in content.topics:
        name = f"{t['id']}-{t['slug']}.md"
        if PREFIX + f"aufgaben/{name}" not in entries:
            continue
        tasks = text(entries, f"aufgaben/{name}")
        for task in content.sql_tasks.get(t["id"], []):
            sol = task["solution"].strip()
            if sol not in task["prompt"]:
                assert sol not in tasks, task["id"]


def test_every_exam_with_solution(entries, content):
    assert content.exams
    for eid, exam in content.exams.items():
        n = eid[1:]
        e, s = text(entries, f"klausuren/exam-{n}.md"), text(entries, f"klausuren/exam-{n}-loesung.md")
        assert exam["title"] in e and exam["title"] in s
        assert f"{exam['minutes']} Minuten" in e
        total = sum(t["points"] for t in exam["tasks"])
        assert f"{total:g} Punkte" in e
        for task in exam["tasks"]:
            assert task["id"] in e and task["id"] in s
            first = task["solution"].strip().splitlines()[0]
            assert first in s


def test_index_lists_all_generated_files(entries):
    idx = text(entries, "INHALT.md")
    generated = [n[len(PREFIX):] for n in entries if re.match(re.escape(PREFIX) + r"(aufgaben|loesungen|klausuren)/", n)]
    assert generated
    for rel in generated:
        assert f"]({rel})" in idx, rel


def test_relative_links_resolve(entries):
    """Links in the generated Markdown (diagrams, index) point to files inside the package."""
    for name, data in entries.items():
        if not re.match(re.escape(PREFIX) + r"((aufgaben|loesungen|klausuren)/.*|INHALT)\.md$", name):
            continue
        body = data.decode("utf-8")
        assert "](diagrams/" not in body, name
        body = re.sub(r"```.*?```", "", body, flags=re.S)  # code may contain ](...) that is no link
        body = re.sub(r"`[^`\n]*`", "", body)
        for href in LINK_RE.findall(body):
            if re.match(r"^[a-z][a-z0-9+.-]*:", href, re.I) or href.startswith("#"):
                continue
            target = (PurePosixPath(name).parent / href).as_posix()
            parts: list[str] = []
            for p in target.split("/"):
                if p == "..":
                    parts.pop()
                elif p != ".":
                    parts.append(p)
            assert "/".join(parts) in entries, f"{name}: {href}"


def test_diagram_of_a_task_is_shipped(entries):
    dot = PREFIX + "diagramme/t06-escape-room.dot"
    assert entries[dot] == (ROOT / "content/de/topics/t06-erm-nach-relationen/diagrams/escape-room.dot").read_bytes()
    assert "../diagramme/t06-escape-room.dot" in text(entries, "aufgaben/t06-erm-nach-relationen.md")


def test_every_entry_is_leakguard_conform(entries):
    for name, data in entries.items():
        rel = name[len(PREFIX):]
        assert leakguard.scan_paths([rel], {rel: len(data)}) == [], rel
        assert leakguard.scan_binary(rel, data) == [], rel
    exts = {PurePosixPath(n).suffix for n in entries}
    assert exts <= leakguard.ALLOWED_EXT | {""}


def test_leak_findings_detects_forbidden_entries():
    assert build_package.leak_findings({"a.md": b"ok"}, []) == []
    rules = lambda e, t=(): {f.rule for f in build_package.leak_findings(e, list(t))}  # noqa: E731
    assert "extension-not-allowed" in rules({"x.pdf": b"%PDF"})
    assert "extension-not-allowed" in rules({"bild.png": b"x"})
    assert "binary-content" in rules({"a.sql": b"\0\0"})
    assert "forbidden-path" in rules({".claude/a.md": b"x"})
    assert "blocked-term" in rules({"a.md": b"Ein Geheimwort steht hier"}, ["geheimwort"])
    assert "file-too-large" in rules({"a.md": b"x" * (leakguard.MAX_BYTES + 1)})


def test_blocked_term_fails_the_build_without_printing_it(tmp_path, capsys):
    terms = tmp_path / "terms.txt"
    terms.write_text("# test\nKleingartenverein\n", encoding="utf-8")
    out = tmp_path / "p.zip"
    assert build_package.main(["--root", str(ROOT), "--out", str(out), "--terms", str(terms)]) == 1
    assert not out.exists()
    err = capsys.readouterr().err
    assert "blocked-term" in err and "kleingartenverein" not in err.lower()


def test_deterministic(built, tmp_path):
    again = tmp_path / "again.zip"
    assert build_package.main(["--root", str(ROOT), "--out", str(again)]) == 0
    assert again.read_bytes() == built.read_bytes()
    with zipfile.ZipFile(built) as z:
        infos = z.infolist()
    names = [i.filename for i in infos]
    assert names == sorted(names)
    assert {i.date_time for i in infos} == {build_package.ZIP_DATE}
    for i in infos:
        mode = stat.S_IMODE(i.external_attr >> 16)
        assert mode == (0o755 if i.filename.endswith(".sh") else 0o644), i.filename


def _compose(path):
    return yaml.safe_load(path.read_text(encoding="utf-8"))


def test_compose_uses_the_firebird_image_of_the_test_setup():
    test_image = _compose(ROOT / "docker-compose.test.yml")["services"]["firebird"]["image"]
    assert re.search(r":\d+\.\d+\.\d+$", test_image), "test image must be pinned to a version"
    services = _compose(ROOT / "package" / "docker-compose.yml")["services"]
    assert services["firebird"]["image"] == test_image
    assert services["firebird-init"]["image"] == test_image
    assert services["postgres"]["image"] == "docker.io/library/postgres:17"
    assert services["postgres"]["profiles"] == ["postgres"]
    assert "profiles" not in services["firebird"]
    for s in ("firebird", "postgres"):
        assert all(p.startswith("127.0.0.1:") for p in services[s]["ports"]), s
    init = services["firebird-init"]
    assert init["depends_on"]["firebird"]["condition"] == "service_healthy"


def test_compose_mounts_exist_in_the_package(entries):
    services = _compose(ROOT / "package" / "docker-compose.yml")["services"]
    names = {n[len(PREFIX):] for n in entries}
    dirs = {str(PurePosixPath(n).parent) for n in names}
    mounts = 0
    for svc in services.values():
        for v in svc.get("volumes", []):
            src = v.split(":", 1)[0]
            if not src.startswith("./"):
                continue
            mounts += 1
            rel = src[2:].rstrip("/")
            assert rel in names or rel in dirs, v
    assert mounts >= 2
    entry = services["firebird-init"]["entrypoint"]
    script = entry[-1]
    assert script.startswith("/db1-init/")
    assert "init/" + script[len("/db1-init/"):] in names


def test_postgres_loader_covers_every_database(entries):
    sql = text(entries, "init/postgres.sql")
    included = re.findall(r"^\\ir\s+(\S+)", sql, re.M)
    for rel in included:
        assert PREFIX + "init/" + rel in entries, rel
    for db in sample_databases():
        assert re.search(rf"^CREATE DATABASE {db};", sql, re.M), db
        assert f"{db}/schema.pg.sql" in included and f"{db}/seed.sql" in included


def test_firebird_loader_reads_the_firebird_schema(entries):
    sh = text(entries, "init/firebird/laden.sh")
    assert sh.startswith("#!/bin/bash\n")
    assert "schema.sql" in sh and "seed.sql" in sh and "schema.pg.sql" not in sh
    assert "COMMIT;" in sh and "UTF8" in sh


def test_readme_covers_docker_and_manual_setup(entries):
    readme = text(entries, "README.md")
    for s in ("docker compose up", "--profile postgres", "down -v", "isql", "psql",
              "init/postgres.sql", "Ohne Docker"):
        assert s in readme, s
