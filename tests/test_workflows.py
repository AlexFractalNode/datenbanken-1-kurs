"""Workflow files parse and contain the required structure; changelog extraction."""
from pathlib import Path

import yaml

import changelog_extract

WF = Path(__file__).resolve().parent.parent / ".github" / "workflows"


def load(name):
    data = yaml.safe_load((WF / name).read_text(encoding="utf-8"))
    data["on"] = data.pop(True, data.get("on"))  # YAML 1.1 parses `on` as True
    return data


def test_ci_jobs():
    ci = load("ci.yml")
    assert {"checks", "smoke"} <= set(ci["jobs"])
    checks = ci["jobs"]["checks"]
    assert checks["services"]["firebird"]["image"] == "firebirdsql/firebird:3.0.14"
    assert checks["env"]["SQLTEST_REQUIRE_FB"] == "1"
    text = (WF / "ci.yml").read_text(encoding="utf-8")
    assert "UV_NATIVE_TLS" not in text
    assert "libfbclient2" in text


def test_deploy_triggers_and_steps():
    d = load("deploy.yml")
    assert d["on"]["push"]["branches"] == ["main"]
    assert d["on"]["push"]["tags"] == ["v*"]
    uses = [s.get("uses", "") for j in d["jobs"].values() for s in j.get("steps", [])]
    assert any(u.startswith("actions/upload-pages-artifact") for u in uses)
    assert any(u.startswith("softprops/action-gh-release") for u in uses)
    assert d["jobs"]["deploy"]["steps"][0]["uses"].startswith("actions/deploy-pages")
    assert "refs/tags/v" in d["jobs"]["release"]["if"]


def test_changelog_section():
    text = "# Changelog\n\n## [Unreleased]\n\n- x\n\n## [1.0.0] - 2026-01-01\n\n- a\n- b\n\n## [0.9.0]\n\n- old\n"
    assert changelog_extract.extract(text, "v1.0.0") == "- a\n- b"
    assert changelog_extract.extract(text, "v2.0.0") is None


def test_changelog_missing_section_exit_1(tmp_path, capsys):
    cl = tmp_path / "CHANGELOG.md"
    cl.write_text("# Changelog\n\n## [1.0.0]\n\n- a\n", encoding="utf-8")
    assert changelog_extract.main(["v2.0.0", "--changelog", str(cl)]) == 1
    assert changelog_extract.main(["v1.0.0", "--changelog", str(cl), "--out", str(tmp_path / "n.md")]) == 0
    assert (tmp_path / "n.md").read_text(encoding="utf-8") == "- a\n"


def _steps(wf, job):
    return wf["jobs"][job].get("steps", [])


def test_actions_pinned_to_sha():
    import re

    for name in ("ci.yml", "deploy.yml"):
        text = (WF / name).read_text(encoding="utf-8")
        for line in text.splitlines():
            m = re.search(r"uses:\s*(\S+)", line)
            if not m or m.group(1).startswith("./"):
                continue
            assert re.fullmatch(r"[\w./-]+@[0-9a-f]{40}", m.group(1)), f"{name}: {line.strip()}"
            assert re.search(r"#\s*v\d", line), f"{name}: missing version comment: {line.strip()}"


# Action pins whose action.yml at that commit uses `runs.using: node24` (or is a composite action
# whose nested actions run on node24). GitHub retires the node20 runtime; a pin that falls back to a
# node20 release (or an unknown SHA) must be checked and added here deliberately.
# The SHA is the commit of the tag (for annotated tags the `^{}` commit, not the tag object).
NODE24_PINS = {
    "actions/checkout": {"3d3c42e5aac5ba805825da76410c181273ba90b1": "v7.0.1"},
    "astral-sh/setup-uv": {"36300bab3f61b84e19f32b6bd26b7897f3c7e951": "v10.4.2"},
    "actions/setup-node": {"8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce": "v7.2.0"},
    "actions/cache": {"55cc8345863c7cc4c66a329aec7e433d2d1c52a9": "v6.1.0"},
    "actions/upload-artifact": {"cf430e030ddbb5b0abf93d22962f4752f3646cd9": "v7.0.2"},
    "actions/download-artifact": {"9000827ccba6bdab643e8b6fd33ac0654aef8333": "v8.0.2"},
    "actions/configure-pages": {"45bfe0192ca1faeb007ade9deae92b16b8254a0d": "v6.0.0"},
    # composite; uses actions/upload-artifact v7.0.0 (node24) internally
    "actions/upload-pages-artifact": {"fc324d3547104276b827a68afc52ff2a11cc49c9": "v5.0.0"},
    "actions/deploy-pages": {"368f82528645a54fb793d4d04e342629a3f51346": "v5.0.1"},
    "softprops/action-gh-release": {"88b783939ccdbabad21b9a37510aed7fad5f2e60": "v3.0.5"},
}


def test_actions_pinned_to_known_node24_versions():
    import re

    seen = 0
    for name in ("ci.yml", "deploy.yml"):
        for line in (WF / name).read_text(encoding="utf-8").splitlines():
            m = re.search(r"uses:\s*(\S+)(.*)$", line)
            if not m or m.group(1).startswith("./"):
                continue
            seen += 1
            ref = m.group(1)
            action, _, sha = ref.partition("@")
            assert re.fullmatch(r"[0-9a-f]{40}", sha), f"{name}: not a full commit SHA: {line.strip()}"
            c = re.fullmatch(r"\s*#\s*(v\d+\.\d+\.\d+)\s*", m.group(2))
            assert c, f"{name}: missing '# vX.Y.Z' version comment: {line.strip()}"
            known = NODE24_PINS.get(action, {})
            assert sha in known, (
                f"{name}: {ref} is not a known node24/composite pin; check runs.using in its action.yml "
                f"and add it to NODE24_PINS: {line.strip()}"
            )
            assert c.group(1) == known[sha], f"{name}: version comment {c.group(1)} != {known[sha]} for {ref}"
    assert seen > 0


def test_dependabot_github_actions():
    d = yaml.safe_load((WF.parent / "dependabot.yml").read_text(encoding="utf-8"))
    assert d["version"] == 2
    assert any(u["package-ecosystem"] == "github-actions" for u in d["updates"])


def test_ci_leakguard_range_and_history_fallback():
    text = (WF / "ci.yml").read_text(encoding="utf-8")
    assert "github.base_ref" in text and "github.event.before" in text
    assert "--range" in text and "--history" in text
    assert "0000000000000000000000000000000000000000" in text


def test_ci_is_reusable_with_unique_concurrency():
    ci = load("ci.yml")
    assert "workflow_call" in ci["on"]
    assert "github.workflow" in ci["concurrency"]["group"]


def test_deploy_gated_by_checks_and_main_only():
    d = load("deploy.yml")
    assert d["jobs"]["checks"]["uses"] == "./.github/workflows/ci.yml"
    assert d["jobs"]["build"]["needs"] == "checks"
    assert d["jobs"]["deploy"]["if"] == "github.ref == 'refs/heads/main'"
    runs = " ".join(s.get("run", "") for s in _steps(d, "release"))
    assert "tools/validate.py" in runs


def test_typst_cache_independent_of_uv_lock_and_in_release():
    ci_text = (WF / "ci.yml").read_text(encoding="utf-8")
    d_text = (WF / "deploy.yml").read_text(encoding="utf-8")
    for t in (ci_text, d_text):
        assert "typst-${{ runner.os }}" in t
        assert "hashFiles('tools/typst/**', 'tools/pdf.py')" in t


def test_smoke_caches_playwright():
    assert "ms-playwright" in (WF / "ci.yml").read_text(encoding="utf-8")


def test_workflow_validate_commands_parse_with_real_parser():
    import shlex

    import validate

    found = 0
    for name in ("ci.yml", "deploy.yml"):
        wf = load(name)
        for job in wf["jobs"].values():
            for step in job.get("steps", []):
                for line in step.get("run", "").splitlines():
                    if "tools/validate.py" not in line:
                        continue
                    args = shlex.split(line)
                    args = args[args.index("tools/validate.py") + 1 :]
                    validate.build_parser().parse_args(args)  # SystemExit(2) on unknown flags
                    found += 1
    assert found >= 1
    # the release gate must run the full mode (no --no-min)
    release = " ".join(s.get("run", "") for s in load("deploy.yml")["jobs"]["release"]["steps"])
    assert "--no-min" not in release


def test_smoke_uploads_playwright_report_on_failure():
    """#17: traces and screenshots of failed E2E runs end up in a short-lived artifact."""
    steps = load("ci.yml")["jobs"]["smoke"]["steps"]
    uploads = [s for s in steps if "actions/upload-artifact@" in s.get("uses", "")]
    assert len(uploads) == 1, "smoke job needs exactly one report upload step"
    step = uploads[0]
    assert step["if"] == "failure()"
    with_ = step["with"]
    paths = with_["path"].split()
    for p in ("web/playwright-report", "web/playwright-report-real", "web/test-results", "web/test-results-real"):
        assert p in paths
    assert 1 <= int(with_["retention-days"]) <= 7
    assert with_.get("if-no-files-found") == "ignore"
    # the upload comes after both Playwright runs
    names = [s.get("name", "") for s in steps]
    assert steps.index(step) > max(i for i, n in enumerate(names) if n.startswith("Playwright smoke tests"))


def test_deploy_ships_the_practice_package():
    """#7: the offline practice package is built for the downloads page (Pages) and attached to releases."""
    d = load("deploy.yml")
    build = _steps(d, "build")
    runs = [s.get("run", "") for s in build]
    i_pkg = next(i for i, r in enumerate(runs) if "tools/build_package.py" in r)
    assert "dist/db1-uebungspaket.zip" in runs[i_pkg]
    names = [s.get("name", "") for s in build]
    assert i_pkg < names.index("Build site"), "the web build publishes what it finds in dist/"
    release = _steps(d, "release")
    assert any("tools/build_package.py" in s.get("run", "") for s in release)
    gh = next(s for s in release if s.get("uses", "").startswith("softprops/action-gh-release"))
    assert "dist/db1-uebungspaket.zip" in gh["with"]["files"].split()
