"""tools/render_diagrams.mjs: German diagrams under <out>/<tNN>/, other languages under <out>/<lang>/<tNN>/ (#6)."""

import shutil
import subprocess
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
SCRIPT = REPO / "tools" / "render_diagrams.mjs"
VIZ = REPO / "web" / "node_modules" / "@viz-js" / "viz"

pytestmark = pytest.mark.skipif(
    shutil.which("node") is None or not VIZ.is_dir(), reason="needs node and web/node_modules (npm ci in web/)"
)


def _dot(path: Path, label: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(f'graph {{ a [label="{label}"] }}\n', encoding="utf-8")


def _render(root: Path, out: Path) -> subprocess.CompletedProcess:
    (root / "web").mkdir(exist_ok=True)
    (root / "web" / "node_modules").symlink_to(REPO / "web" / "node_modules")
    return subprocess.run(
        ["node", str(SCRIPT), "--root", str(root), "--out", str(out)], capture_output=True, text=True, timeout=120
    )


def test_english_diagrams_do_not_overwrite_german_ones(tmp_path):
    root = tmp_path / "root"
    _dot(root / "content/de/topics/t04-er-modellierung/diagrams/beziehung.dot", "Kunde")
    _dot(root / "content/en/topics/t04-er-modellierung/diagrams/beziehung.dot", "Customer")
    _dot(root / "content/en/topics/t04-er-modellierung/diagrams/nur-en.dot", "Only English")
    out = tmp_path / "out"
    res = _render(root, out)
    assert res.returncode == 0, res.stderr
    assert "Kunde" in (out / "t04" / "beziehung.svg").read_text(encoding="utf-8")
    assert "Customer" in (out / "en" / "t04" / "beziehung.svg").read_text(encoding="utf-8")
    assert (out / "en" / "t04" / "nur-en.svg").is_file()
    assert not (out / "t04" / "nur-en.svg").exists()
    assert "3/3 diagrams" in res.stdout
