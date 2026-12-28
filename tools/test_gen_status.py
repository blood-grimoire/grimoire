#!/usr/bin/env python3
"""Negative tests for tools/gen_status.py (Milestone 2, F04).

Each case builds a small fixture book root in a temporary
directory — copies of the real sources, one mutated per case —
and asserts the generator fails loudly (non-zero exit, named
error) or, for the unmutated control, succeeds and passes its own
drift check.

    python3 tools/test_gen_status.py

Cases: duplicate registry name (F01), missing source record,
contradictory COM counts, inconsistent evidence (verdict interval
disagreeing with the frozen manifest), and a positive control.
"""

import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GEN = ROOT / "tools" / "gen_status.py"

SOURCES = [
    "agents.json",
    "GRIMOIRE.md",
    "COVERAGE.md",
    "mcp/authorized.json",
    "hookcraft/cookbook/castle/verdict-rev2.json",
    "hookcraft/cookbook/castle/opening-manifest.json",
    "strategy/CARTRIDGE-RELEASE-2026-12-26.md",
    "strategy/HOUSE-CONTROLS-2026-12-27.md",
    "strategy/FRONT-DOOR-BUILD-2026-12-26.md",
    "strategy/ARMORY-VIEWER-2026-12-26.md",
]


def make_root(tmp):
    root = Path(tmp)
    for rel in SOURCES:
        dest = root / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / rel, dest)
    return root


def run_gen(root, *extra):
    return subprocess.run(
        [sys.executable, str(GEN), "--root", str(root), *extra],
        capture_output=True, text=True)


def case(name, mutate, expect_fail, expect_in_stderr=None):
    with tempfile.TemporaryDirectory() as tmp:
        root = make_root(tmp)
        if mutate:
            mutate(root)
        proc = run_gen(root)
        problems = []
        if expect_fail and proc.returncode == 0:
            problems.append("generator succeeded, expected failure")
        if not expect_fail and proc.returncode != 0:
            problems.append("generator failed: {}".format(proc.stderr.strip()))
        if expect_in_stderr and expect_in_stderr not in proc.stderr:
            problems.append("stderr lacks {!r}: {}".format(
                expect_in_stderr, proc.stderr.strip()[:200]))
        if problems:
            print("FAIL {}: {}".format(name, "; ".join(problems)))
            return False
        print("PASS {}".format(name))
        return True


def mutate_duplicate(root):
    path = root / "agents.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    data["spells"].append(dict(data["spells"][0]))
    path.write_text(json.dumps(data), encoding="utf-8")


def mutate_missing(root):
    (root / "COVERAGE.md").unlink()


def mutate_contradictory(root):
    path = root / "COVERAGE.md"
    text = path.read_text(encoding="utf-8")
    path.write_text(text.replace("stands at 7 of 12", "stands at 8 of 12"),
                    encoding="utf-8")


def mutate_inconsistent(root):
    path = root / "hookcraft/cookbook/castle/verdict-rev2.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    data["interval"]["toLedgerInclusive"] += 1
    path.write_text(json.dumps(data), encoding="utf-8")


def case_positive():
    with tempfile.TemporaryDirectory() as tmp:
        root = make_root(tmp)
        proc = run_gen(root)
        if proc.returncode != 0:
            print("FAIL positive control: {}".format(proc.stderr.strip()))
            return False
        check = run_gen(root, "--check")
        if check.returncode != 0:
            print("FAIL positive control (--check): {}".format(
                check.stderr.strip()[:300]))
            return False
        print("PASS positive control (generate + drift check)")
        return True


def main():
    results = [
        case("duplicate registry name (F01)", mutate_duplicate,
             expect_fail=True, expect_in_stderr="duplicate spell name"),
        case("missing source record", mutate_missing,
             expect_fail=True, expect_in_stderr="source missing"),
        case("contradictory COM counts", mutate_contradictory,
             expect_fail=True, expect_in_stderr="COM counts disagree"),
        case("inconsistent evidence (verdict vs manifest)",
             mutate_inconsistent, expect_fail=True,
             expect_in_stderr="disagrees with the manifest"),
        case_positive(),
    ]
    print("test_gen_status: {} of {} PASS".format(sum(results), len(results)))
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
