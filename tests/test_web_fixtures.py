"""The web test fixtures (web/tests/fixtures) must follow the content schema.

The JSON schemas in schema/ plus tools/validate.py are the single source of truth for the
content format. The web fixtures use the web loader's layout (the fixture directory is the
content root, sources.yml lies inside it); these tests map that onto the repository layout
(content/ plus sources.yml next to it) and run the validator, so a schema change that the
fixtures do not follow fails here instead of drifting silently.
"""

import shutil
from pathlib import Path

import pytest
import validate
import yaml
from content import load_all

WEB_FIXTURES = Path(__file__).resolve().parent.parent / "web" / "tests" / "fixtures"
WEB_OK = WEB_FIXTURES / "content_ok"
WEB_EMPTY = WEB_FIXTURES / "content_empty"
T04 = "content/de/topics/t04-er-modellierung"


def _as_repo_layout(content_root: Path, dst: Path) -> Path:
    """Copy a web fixture into dst/content and move its sources.yml to dst (repository layout)."""
    shutil.copytree(content_root, dst / "content")
    sources = dst / "content" / "sources.yml"
    if sources.is_file():
        shutil.move(sources, dst / "sources.yml")
    return dst


@pytest.fixture
def web_ok(tmp_path):
    return _as_repo_layout(WEB_OK, tmp_path / "ok")


def test_web_content_ok_matches_schema(web_ok):
    assert validate.run(web_ok, min_totals=False) == []
    # Guard against a vacuous pass (e.g. the layout mapping finding no topic folder).
    c = load_all(web_ok)
    assert len(c.cards["t04"]) == 3 and len(c.quiz["t04"]) == 2 and len(c.sql_tasks["t04"]) == 2
    assert len(c.exams) == 1 and len(c.glossary) == 3 and len(c.sources) == 3
    # The English counterpart (#6): t04 is partly translated (pending), the exam completely.
    en = load_all(web_ok, "en")
    assert len(en.cards["t04"]) == 2 and len(en.quiz["t04"]) == 1 and len(en.sql_tasks["t04"]) == 1
    assert en.summaries["t04"].meta["translation"] == "pending"
    assert len(en.exams) == 1 and "translation" not in en.exams["e01"]


def test_web_content_empty_matches_schema(tmp_path):
    # content_empty deliberately has nothing but topics.yml, so only the missing sources.yml is reported.
    root = _as_repo_layout(WEB_EMPTY, tmp_path / "empty")
    assert validate.run(root, min_totals=False) == ["sources.yml: file not found"]


def test_web_content_empty_reuses_the_topics_of_content_ok():
    # One topic list for both web fixtures: content_empty is content_ok without any content files.
    def topics(root):
        return yaml.safe_load((root / "topics.yml").read_text(encoding="utf-8"))

    assert topics(WEB_EMPTY) == topics(WEB_OK)
    assert sorted(p.name for p in WEB_EMPTY.iterdir()) == ["topics.yml"]


def test_schema_drift_in_a_web_fixture_is_reported(web_ok):
    cards = web_ok / T04 / "cards.yml"
    data = yaml.safe_load(cards.read_text(encoding="utf-8"))
    del data[0]["back"]
    cards.write_text(yaml.safe_dump(data, allow_unicode=True, sort_keys=False), encoding="utf-8")
    errs = validate.run(web_ok, min_totals=False)
    assert any("cards.yml" in e and "'back' is a required property" in e for e in errs), errs
