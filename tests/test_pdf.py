import re
from pathlib import Path

import pdf
import pytest
from content import Content, load_all
from pypdf import PdfReader

FIXTURE = Path(__file__).parent / "fixtures" / "content_ok"
GLYPHS = "σπ⋈⋉⋊∪∩−ρ×"


def _text(path: Path) -> str:
    raw = " ".join(p.extract_text() for p in PdfReader(path).pages)
    return re.sub(r"\s+", " ", raw)


@pytest.fixture(scope="module")
def out(tmp_path_factory):
    d = tmp_path_factory.mktemp("pdf")
    assert pdf.main(["--root", str(FIXTURE), "--out", str(d)]) == 0
    return d


def test_exam_pdf_has_cover_and_points(out):
    text = _text(out / "exam-01.pdf")
    assert "90 Minuten" in text
    assert "angenommene Bedingungen, ohne Gewähr" in text
    assert "10 × 10 cm" in text
    assert "1 Punkt ≈ 1 Minute" in text
    assert "Inoffizieller Lernkurs – CC BY-SA 4.0" in text
    assert "90" in re.findall(r"\d+", text)  # point sum 45 + 45
    assert "Platzhalter-Klausuraufgabe 2" in text


def test_solution_separate(out):
    exam = _text(out / "exam-01.pdf")
    sol = _text(out / "exam-01-loesung.pdf")
    assert "Platzhalter-Lösung 1" not in exam
    assert "Platzhalter-Lösung 1" in sol
    assert "Platzhalter-Kriterium B" in sol


def test_spickzettel_frame_100mm(out):
    src = (Path(pdf.__file__).parent / "typst" / "spickzettel.typ").read_text(encoding="utf-8")
    assert re.search(r"box-size\s*=\s*100mm", src)
    assert re.search(r"width:\s*box-size,\s*height:\s*box-size", src)
    assert len(PdfReader(out / "spickzettel-vorlage.pdf").pages) == 1


def _fonts(path: Path) -> set[str]:
    names = set()
    for page in PdfReader(path).pages:
        for f in page.get("/Resources", {}).get("/Font", {}).values():
            names.add(str(f.get_object().get("/BaseFont", "")))
    return names


def test_cheatsheet_from_markdown_doc(out):
    """cheatsheet.pdf renders content/de/cheatsheet.md (like /cheatsheet/), not topics.yml and glossary.yml."""
    text = _text(out / "cheatsheet.pdf")
    for s in [
        "Platzhalter-Cheatsheet",  # H1 becomes the document title
        "Einleitung zum Platzhalter-Cheatsheet.",
        "1. Platzhalter-Abschnitt Tabelle",
        "2. Platzhalter-Abschnitt Code",
        "Zelle-A1", "Zelle-B1",
        "Platzhalter-Fett:", "inline_code_x",
        "SELECT platzhalter_spalte FROM platzhalter_tabelle;",
        "Listenpunkt-Platzhalter",
    ]:
        assert s in text, s
    # Markdown is rendered, not printed as source
    for raw in ["**", "|---|", "```", "## "]:
        assert raw not in text, raw
    # no longer built from the topic list or the glossary
    for s in ["Platzhalter-Thema 4", "Platzhalter-Unterpunkt", "Platzhalterbegriff", "Begriffe"]:
        assert s not in text, s
    fonts = " ".join(_fonts(out / "cheatsheet.pdf"))
    assert "Bold" in fonts  # strong text and headings
    assert "Mono" in fonts  # code blocks and inline code


def test_cheatsheet_data_uses_doc_body():
    data = pdf.cheatsheet_data(load_all(FIXTURE))
    assert data["title"] == "Platzhalter-Cheatsheet"
    assert data["status"] == "draft"
    assert "## 1. Platzhalter-Abschnitt Tabelle" in data["body"]
    assert "# Platzhalter-Cheatsheet" not in data["body"]  # H1 is the title, not repeated in the body
    assert set(data) == {"title", "status", "body"}  # no topics, no glossary


def test_cheatsheet_typst_renders_markdown():
    src = (Path(pdf.__file__).parent / "typst" / "cheatsheet.typ").read_text(encoding="utf-8")
    assert "md(data.body)" in src
    assert "data.topics" not in src and "data.glossary" not in src


def test_cheatsheet_without_doc_is_skipped(tmp_path, capsys):
    import shutil

    root = tmp_path / "root"
    shutil.copytree(FIXTURE, root)
    (root / "content" / "de" / "cheatsheet.md").unlink()
    out_dir = tmp_path / "o"
    assert pdf.main(["--root", str(root), "--out", str(out_dir)]) == 0
    assert not (out_dir / "cheatsheet.pdf").exists()
    assert "cheatsheet.md" in capsys.readouterr().err


def test_cheatsheet_real_content(tmp_path):
    """The course cheatsheet: every section heading, the tables and the SQL templates arrive in the PDF."""
    root = Path(__file__).resolve().parents[1]
    md = (root / "content" / "de" / "cheatsheet.md").read_text(encoding="utf-8")
    path = pdf.build_cheatsheet(Content(root=root, lang="de"), tmp_path)
    text = _text(path)
    headings = re.findall(r"^##\s+(.+?)\s*$", md, re.M)
    assert len(headings) >= 5
    for h in headings:
        assert h in text, h
    for s in ["PRIMARY KEY (eindeutig, nie NULL)", "CREATE TABLE kurs (", "OFFSET 0 ROWS FETCH NEXT 5 ROWS ONLY;",
              "Auswertungsreihenfolge:", "UPDATE OR INSERT … MATCHING"]:
        assert s in text, s
    for raw in ["**", "|---|", "```"]:
        assert raw not in text, raw


def test_topic_sheets(out):
    assert "Platzhalter-Aufgabe 1" in _text(out / "aufgaben-t04.pdf")
    assert "Platzhalter-Lösung 1" not in _text(out / "aufgaben-t04.pdf")
    assert "Platzhalter-Lösung 1" in _text(out / "loesung-t04.pdf")


def test_glyphs_and_markdown(tmp_path):
    md = "Operatoren: σ π ⋈ ⋉ ⋊ ∪ ∩ − ρ ×\n\n```sql\nSELECT 1;\n```\n\n| a | b |\n|---|---|\n| 1 | 2 |\n"
    content = load_all(FIXTURE)
    content.exams["e01"]["tasks"][0]["prompt"] = md
    pdf.build_exam(content, "e01", tmp_path)
    text = _text(tmp_path / "exam-01.pdf")
    for ch in GLYPHS:
        assert ch in text, ch
    assert "SELECT 1;" in text


def test_write_space_parse():
    assert pdf.parse_space("lines:4") == ("lines", 4)
    assert pdf.parse_space("box:12") == ("box", 12)
    with pytest.raises(ValueError):
        pdf.parse_space("grid:3")


def _exam_tasks(content, tasks):
    content.exams["e01"]["tasks"] = tasks
    return content


def _task(i, points, **kw):
    t = {
        "id": f"e01-p{i:03d}", "topic": "t04", "points": points, "prompt": f"Aufgabe {i}",
        "solution": f"Loesung {i}", "rubric": [{"criterion": "K", "points": points}],
        "space": "lines:2",
    }
    t.update(kw)
    return t


def test_point_sum_custom_fixture(tmp_path):
    content = _exam_tasks(load_all(FIXTURE), [_task(1, 40), _task(2, 30), _task(3, 17)])
    pdf.build_exam(content, "e01", tmp_path)
    text = _text(tmp_path / "exam-01.pdf")
    assert "87 Punkte" in text
    assert "90 Punkte" not in text


def test_raw_typst_disabled(tmp_path):
    content = _exam_tasks(
        load_all(FIXTURE), [_task(1, 10, prompt='Vorher <!--raw-typst #panic("x") --> Nachher')]
    )
    pdf.build_exam(content, "e01", tmp_path)
    text = _text(tmp_path / "exam-01.pdf")
    assert "Vorher" in text and "Nachher" in text
    assert "panic" not in text


def test_long_solution_breaks_across_pages(tmp_path):
    words = " ".join(f"wort{i:04d}" for i in range(3000))
    content = _exam_tasks(load_all(FIXTURE), [_task(1, 10, solution=words)])
    pdf.build_exam(content, "e01", tmp_path)
    sol = tmp_path / "exam-01-loesung.pdf"
    assert len(PdfReader(sol).pages) >= 3
    text = _text(sol)
    assert "wort0000" in text and "wort2999" in text


def test_special_characters_prompt(tmp_path):
    special = '# $ @ < \ " * _ ` [ ] ( ) ' + chr(126)
    content = _exam_tasks(load_all(FIXTURE), [_task(1, 10, prompt=f"Zeichen: {special} Ende")])
    pdf.build_exam(content, "e01", tmp_path)
    text = _text(tmp_path / "exam-01.pdf")
    assert "Ende" in text
    for ch in "#$@<":
        assert ch in text
    assert any(q in text for q in '"“”„')


@pytest.mark.parametrize("spec", ["lines:0", "lines:41", "box:9", "box:251", "lines:x", "", "box:-3"])
def test_parse_space_range(spec):
    with pytest.raises(ValueError):
        pdf.parse_space(spec)


def test_parse_space_bounds_ok():
    assert pdf.parse_space("lines:1") == ("lines", 1)
    assert pdf.parse_space("lines:40") == ("lines", 40)
    assert pdf.parse_space("box:10") == ("box", 10)
    assert pdf.parse_space("box:250") == ("box", 250)


def test_typst_warning_aborts(tmp_path, monkeypatch):
    tdir = tmp_path / "tpl"
    tdir.mkdir()
    for f in (Path(pdf.__file__).parent / "typst").glob("*.typ"):
        (tdir / f.name).write_text(f.read_text(encoding="utf-8"), encoding="utf-8")
    sp = tdir / "spickzettel.typ"
    sp.write_text(sp.read_text(encoding="utf-8") + '\n#text(font: "NoSuchFontXYZ")[x]\n', encoding="utf-8")
    monkeypatch.setattr(pdf, "TEMPLATE_DIR", tdir)
    with pytest.raises(pdf.PdfError, match="warning"):
        pdf.build_spickzettel(tmp_path / "o")


def test_main_reports_pdf_error(tmp_path, monkeypatch, capsys):
    def boom(*a, **k):
        raise RuntimeError("kaputt")

    monkeypatch.setattr(pdf.typst, "compile_with_warnings", boom)
    assert pdf.main(["--root", str(FIXTURE), "--out", str(tmp_path)]) == 1
    assert "kaputt" in capsys.readouterr().err


SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60">'
    '<rect x="5" y="5" width="110" height="50" fill="#cccccc" stroke="#000000"/></svg>'
)


def _fixture_with_diagram(tmp_path: Path, prompt: str, with_svg: bool = True) -> tuple[Path, Path]:
    import shutil

    root = tmp_path / "root"
    shutil.copytree(FIXTURE, root)
    exam = root / "content" / "de" / "exams" / "exam-01.yml"
    exam.write_text(
        exam.read_text(encoding="utf-8").replace("prompt: Platzhalter-Klausuraufgabe 1", f"prompt: {prompt!r}", 1),
        encoding="utf-8",
    )
    dg = tmp_path / "diagrams"
    if with_svg:
        (dg / "t04").mkdir(parents=True)
        (dg / "t04" / "x.svg").write_text(SVG, encoding="utf-8")
    return root, dg


def _has_graphic(path: Path) -> bool:
    """Typst draws SVGs as vector paths: look for the SVG fill #cccccc (0.8 scn) in the page streams."""
    for page in PdfReader(path).pages:
        xo = page.get("/Resources", {}).get("/XObject", {})
        if xo or b" 0.8 scn" in page.get_contents().get_data():
            return True
    return False


def test_exam_embeds_rendered_diagram(tmp_path, out):
    root, dg = _fixture_with_diagram(tmp_path, "Siehe ![Schema (alt)](diagrams/x.dot) oben.")
    out_dir = tmp_path / "out"
    assert pdf.main(["--root", str(root), "--out", str(out_dir), "--diagrams", str(dg)]) == 0
    assert _has_graphic(out_dir / "exam-01.pdf")
    assert not _has_graphic(out / "exam-01.pdf")  # control: fixture without diagram


def test_missing_diagram_svg_fails_clearly(tmp_path, capsys):
    root, dg = _fixture_with_diagram(tmp_path, "![a](diagrams/x.dot)", with_svg=False)
    assert pdf.main(["--root", str(root), "--out", str(tmp_path / "o"), "--diagrams", str(dg)]) == 1
    err = capsys.readouterr().err
    assert "x.svg" in err and "render_diagrams" in err


def test_remote_image_becomes_text(tmp_path):
    root, dg = _fixture_with_diagram(tmp_path, "![Logo](https://example.org/a_(b).png)")
    assert pdf.main(["--root", str(root), "--out", str(tmp_path / "o"), "--diagrams", str(dg)]) == 0
    assert "https://example.org/a_(b).png" in _text(tmp_path / "o" / "exam-01.pdf")


def test_image_scan_handles_parens_in_path():
    md, refs = pdf._scan_images("a ![x](diagrams/a(1).dot) b ![y](http://h/p_(q).png \"t\")")
    assert [r.dest for r in refs] == ["diagrams/a(1).dot", "http://h/p_(q).png"]


def test_rendered_diagram_lookup_per_language(tmp_path):
    """German PDFs read <dir>/<tNN>/, other languages <dir>/<lang>/<tNN>/ with the German one as fallback (#6)."""
    dg = tmp_path / "diagrams"
    for rel, body in {"t04/x.svg": b"<svg>de</svg>", "en/t04/x.svg": b"<svg>en</svg>", "t04/y.svg": b"<svg>de-y</svg>"}.items():
        (dg / rel).parent.mkdir(parents=True, exist_ok=True)
        (dg / rel).write_bytes(body)
    md = "![a](diagrams/x.dot) ![b](diagrams/y.dot)"
    de, en = {}, {}
    pdf._rewrite_images(md, "t04", dg, de)
    pdf._rewrite_images(md, "t04", dg, en, lang="en")
    assert de == {"img/t04-x.svg": b"<svg>de</svg>", "img/t04-y.svg": b"<svg>de-y</svg>"}
    assert en == {"img/t04-x.svg": b"<svg>en</svg>", "img/t04-y.svg": b"<svg>de-y</svg>"}
