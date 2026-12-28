#!/usr/bin/env python3
"""One-command consistency check for the book (Milestone 2, F04).

Runs the registry checker and the STATUS.md drift check:

    python3 tools/check_registry.py
    python3 tools/gen_status.py --check

Exits non-zero if either fails. This is the check the book's
records point at; run it after any source record changes.
"""

import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def run(argv):
    print("+ {}".format(" ".join(argv)))
    return subprocess.run(argv).returncode


def main():
    rc = run([sys.executable, str(HERE / "check_registry.py")])
    if rc != 0:
        return rc
    return run([sys.executable, str(HERE / "gen_status.py"), "--check"])


if __name__ == "__main__":
    sys.exit(main())
