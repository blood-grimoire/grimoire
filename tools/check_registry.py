#!/usr/bin/env python3
"""Check the book's counts against the one canonical registry.

`agents.json` is the canonical registry. Every count in the book comes
from the registry, or the count is drift. This script reads the
registry, prints the canonical census, and then checks each
count-bearing document against the census. The script names every
drift it finds. The script edits nothing.

The writings stand defined by the sections of `GRIMOIRE.md`. The
script reads the section membership from that file and takes each
spell's status from the registry. A spell stands in one writing, with
one known exception: Blood Census stands in the Communion writing and
in the Ledger writing both, and the census counts the spell once.

Documents checked:

- `README.md` — the census line under the spell table, the
  founding-spells line above the table, the writings-at-a-glance
  rows, and the cast badge in the header.
- `welcome/main.blood` — the census line in the greeting. The
  greeting is a literal snapshot of the registry: the program holds
  no Fs, so the program cannot read the registry. The checker
  guards the snapshot.
- The org profile README (`blood-grimoire/.github`,
  `profile/README.md`) carries the census line as a manual-sync
  surface. The checker cannot read that repo. The checker prints
  the reminder on every run.
- `COVERAGE.md` — the count block under "The book in one count", and
  any line that calls a cast spell proposed.
- `mcp/README.md` — the inventory numbers in the `list_spells` section.
- `STRATEGY.md` — the current-position cast count in the
  maturity-ladder section.
- `GRIMOIRE.md` — the first-writing closure line, the Ledger
  inscription summary, the cast total in "Cast, qualified,
  authorized", the authorized total in the same section, and the
  section membership and cast markers themselves.
- `mcp/authorized.json` — the authorized total comes from the list
  itself.

Run the script after any cast, inscription, or authorization change:

    python3 tools/check_registry.py

Exit code 0 means no drift. Exit code 1 means drift, named on stdout.
Python standard library only.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REGISTRY_PATH = ROOT / "agents.json"
GRIMOIRE_PATH = ROOT / "GRIMOIRE.md"
README_PATH = ROOT / "README.md"
COVERAGE_PATH = ROOT / "COVERAGE.md"
MCP_README_PATH = ROOT / "mcp" / "README.md"
STRATEGY_PATH = ROOT / "STRATEGY.md"
WELCOME_PATH = ROOT / "welcome" / "main.blood"
AUTHORIZED_PATH = ROOT / "mcp" / "authorized.json"

WORD_NUMBERS = {
    "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6,
    "seven": 7, "eight": 8, "nine": 9, "ten": 10, "eleven": 11,
    "twelve": 12, "thirteen": 13, "fourteen": 14, "fifteen": 15,
    "sixteen": 16, "seventeen": 17, "eighteen": 18, "nineteen": 19,
    "twenty": 20, "twenty-one": 21, "twenty-two": 22, "twenty-three": 23,
    "twenty-four": 24, "twenty-five": 25, "twenty-six": 26,
    "twenty-seven": 27, "twenty-eight": 28, "twenty-nine": 29,
    "thirty": 30, "thirty-seven": 37, "zero": 0,
}

# Longest first: "## CAST" is a prefix of the Communion header, and the
# plain header must match exactly or the Communion spells land in the
# first writing.
WRITING_HEADERS = [
    ("## CAST — the Communion writing", "communion"),
    ("## PROPOSED — the third writing", "ledger"),
    ("## PROPOSED — the second writing", "second"),
    ("## CAST", "first"),
]
WRITING_LABELS = {
    "first": "First writing",
    "communion": "Communion writing",
    "second": "Second writing",
    "ledger": "Ledger writing",
}

drift = []


def slugify(display):
    return re.sub(r"[^a-z0-9]+", "-", display.lower()).strip("-")


def word_number(token):
    return WORD_NUMBERS.get(token.lower())


def check(label, found, expected):
    if found is None:
        drift.append("{}: the line stands missing or unreadable".format(label))
        print("DRIFT  {}: line not found (expected {})".format(label, expected))
    elif found != expected:
        drift.append("{}: reads {}, registry says {}".format(label, found, expected))
        print("DRIFT  {}: reads {}, registry says {}".format(label, found, expected))
    else:
        print("ok     {}: {}".format(label, found))


def first_match(text, pattern, label, cast=int):
    match = re.search(pattern, text, re.MULTILINE)
    if match is None:
        return None
    try:
        return cast(match.group(1))
    except (ValueError, KeyError):
        return None


def load_registry():
    with open(REGISTRY_PATH, "r", encoding="utf-8") as fh:
        data = json.load(fh)
    spells = data.get("spells", []) if isinstance(data, dict) else data
    return {s["name"]: s for s in spells}


def parse_grimoire(text):
    """Writing membership and cast markers from GRIMOIRE.md sections."""
    membership = {key: [] for key in WRITING_LABELS}
    markers = {}
    display_names = {}
    current = None
    for line in text.splitlines():
        if line.startswith("## "):
            current = None
            for header, key in WRITING_HEADERS:
                if line == header or line.startswith(header + " "):
                    current = key
                    break
            continue
        if current is not None and line.startswith("### "):
            heading = line[4:].strip()
            display = heading.split(" — ")[0].strip()
            slug = slugify(display)
            membership[current].append(slug)
            markers[slug] = "✅ CAST" in heading
            display_names[display] = slug
    return membership, markers, display_names


def main():
    registry = load_registry()
    statuses = {name: s.get("status", "") for name, s in registry.items()}
    total = len(registry)
    cast = sum(1 for v in statuses.values() if v == "cast")
    proposed = sum(1 for v in statuses.values() if v == "proposed")

    grimoire_text = GRIMOIRE_PATH.read_text(encoding="utf-8")
    membership, markers, display_names = parse_grimoire(grimoire_text)

    writings = {}
    for key, members in membership.items():
        writings[key] = {
            "total": len(members),
            "cast": sum(1 for m in members if statuses.get(m) == "cast"),
            "proposed": sum(1 for m in members if statuses.get(m) == "proposed"),
        }

    print("Canonical census, from agents.json:")
    print("  {} spells: {} cast, {} proposed".format(total, cast, proposed))
    for key in ("first", "communion", "second", "ledger"):
        w = writings[key]
        print("  {}: {} spells, {} cast, {} proposed".format(
            WRITING_LABELS[key], w["total"], w["cast"], w["proposed"]))
    member_of = {}
    for key, members in membership.items():
        for slug in members:
            member_of.setdefault(slug, []).append(key)
    dual = [s for s, keys in member_of.items() if len(keys) > 1]
    for slug in dual:
        print("  Note: {} stands in two writings ({}). The census "
              "counts the spell once.".format(
                  slug, " and ".join(WRITING_LABELS[k] for k in member_of[slug])))
    print()

    # -- GRIMOIRE.md membership and markers against the registry --------
    for slug in sorted(registry):
        if slug not in member_of:
            drift.append("GRIMOIRE.md: spell '{}' stands in no writing "
                         "section".format(slug))
            print("DRIFT  GRIMOIRE.md membership: '{}' stands in no "
                  "writing section".format(slug))
    for slug in sorted(member_of):
        if slug not in registry:
            drift.append("GRIMOIRE.md: section member '{}' stands in no "
                         "registry entry".format(slug))
            print("DRIFT  GRIMOIRE.md membership: '{}' stands in no "
                  "registry entry".format(slug))
    for key, members in membership.items():
        for slug in members:
            status = statuses.get(slug)
            if key in ("first", "communion") and status != "cast":
                drift.append("GRIMOIRE.md: '{}' stands in the {} cast "
                             "section, registry says {}".format(
                                 slug, WRITING_LABELS[key], status))
                print("DRIFT  GRIMOIRE.md section: '{}' in {}, registry "
                      "says {}".format(slug, WRITING_LABELS[key], status))
            if key == "second" and status != "proposed":
                drift.append("GRIMOIRE.md: '{}' stands in the second "
                             "writing, registry says {}".format(slug, status))
                print("DRIFT  GRIMOIRE.md section: '{}' in second "
                      "writing, registry says {}".format(slug, status))
            if key == "ledger":
                marked = markers.get(slug, False)
                if marked and status != "cast":
                    drift.append("GRIMOIRE.md: '{}' carries a cast marker, "
                                 "registry says {}".format(slug, status))
                    print("DRIFT  GRIMOIRE.md marker: '{}' marked cast, "
                          "registry says {}".format(slug, status))
                if status == "cast" and not marked:
                    drift.append("GRIMOIRE.md: '{}' stands cast in the "
                                 "registry, no cast marker in the Ledger "
                                 "section".format(slug))
                    print("DRIFT  GRIMOIRE.md marker: '{}' cast in "
                          "registry, no marker".format(slug))
    print("ok     GRIMOIRE.md membership and markers checked")
    print()

    # -- STRATEGY.md current position -----------------------------------
    strategy = STRATEGY_PATH.read_text(encoding="utf-8")
    check("STRATEGY.md current-position cast",
          first_match(strategy,
                      r"Current position, stated honestly: (\d+) spells "
                      r"stand at Cast", "x"),
          cast)
    print()

    # -- README.md -------------------------------------------------------
    readme = README_PATH.read_text(encoding="utf-8")
    found = first_match(readme, r"The (\w+) founding spells stand in the table",
                        "README founding", word_number)
    check("README.md founding spells", found, writings["first"]["total"])
    match = re.search(r"The census holds (\d+) spells\. (\d+) spells stand cast",
                      readme)
    if match is None:
        check("README.md census line", None, total)
    else:
        check("README.md census total", int(match.group(1)), total)
        check("README.md census cast", int(match.group(2)), cast)
    badge = re.search(r"spells-(\d+)%20of%20(\d+)%20cast", readme)
    if badge is None:
        check("README.md cast badge", None, cast)
    else:
        check("README.md cast badge cast", int(badge.group(1)), cast)
        check("README.md cast badge total", int(badge.group(2)), total)
    for key in ("first", "communion", "second", "ledger"):
        label = WRITING_LABELS[key]
        row = re.search(
            r"\| {} \| (\d+) \| (\d+) \| (\d+) \|".format(
                re.escape(label)), readme)
        if row is None:
            check("README.md {} row".format(label), None,
                  writings[key]["total"])
        else:
            check("README.md {} total".format(label),
                  int(row.group(1)), writings[key]["total"])
            check("README.md {} cast".format(label),
                  int(row.group(2)), writings[key]["cast"])
            check("README.md {} proposed".format(label),
                  int(row.group(3)), writings[key]["proposed"])
    print()

    # -- welcome/main.blood greeting census ------------------------------
    welcome = WELCOME_PATH.read_text(encoding="utf-8")
    greet = re.search(r"holds (\d+) spells: (\d+) cast, (\d+) proposed",
                      welcome)
    if greet is None:
        check("welcome/main.blood census line", None, total)
    else:
        check("welcome/main.blood census total", int(greet.group(1)), total)
        check("welcome/main.blood census cast", int(greet.group(2)), cast)
        check("welcome/main.blood census proposed", int(greet.group(3)),
              proposed)

    # -- COVERAGE.md count block ----------------------------------------
    coverage = COVERAGE_PATH.read_text(encoding="utf-8")
    block_match = re.search(r"## The book in one count(.*?)(\n## |\Z)",
                            coverage, re.DOTALL)
    block = block_match.group(1) if block_match else ""
    if not block:
        check("COVERAGE.md count block", None, "present")
    else:
        check("COVERAGE.md registry total",
              first_match(block, r"`agents\.json` holds (\d+) spells\.", "x"),
              total)
        check("COVERAGE.md cast",
              first_match(block, r"^(\d+) spells stand cast\.", "x"), cast)
        check("COVERAGE.md proposed",
              first_match(block, r"^(\d+) spells stand proposed\.", "x"),
              proposed)
        check("COVERAGE.md Ledger total",
              first_match(block, r"The Ledger writing holds (\d+) spells\.", "x"),
              writings["ledger"]["total"])
        pair = re.search(
            r"(\d+) Ledger spells stand cast, and (\d+) stand proposed\.", block)
        if pair is None:
            check("COVERAGE.md Ledger cast/proposed", None,
                  writings["ledger"]["cast"])
        else:
            check("COVERAGE.md Ledger cast", int(pair.group(1)),
                  writings["ledger"]["cast"])
            check("COVERAGE.md Ledger proposed", int(pair.group(2)),
                  writings["ledger"]["proposed"])
        check("COVERAGE.md Communion cast",
              first_match(block, r"The Communion writing holds (\d+) cast spells\.", "x"),
              writings["communion"]["cast"])
    # A cast spell called proposed anywhere in the matrix prose is drift.
    for line in coverage.splitlines():
        stale = re.match(r"^([A-Z][A-Za-z' ]+?) stands proposed\b", line)
        if stale:
            slug = display_names.get(stale.group(1).strip())
            if slug and statuses.get(slug) == "cast":
                drift.append("COVERAGE.md: '{}' stands cast in the "
                             "registry, the line calls the spell "
                             "proposed: {}".format(slug, line.strip()))
                print("DRIFT  COVERAGE.md stale status: {}".format(line.strip()))

    # -- mcp/README.md ----------------------------------------------------
    mcp_readme = MCP_README_PATH.read_text(encoding="utf-8")
    check("mcp/README.md inventory total",
          first_match(mcp_readme, r"returns all (\d+)\s+spells", "x"), total)
    check("mcp/README.md inventory cast",
          first_match(mcp_readme, r"returns the (\d+)\s+cast spells", "x"), cast)
    check("mcp/README.md inventory proposed",
          first_match(mcp_readme, r"returns the (\d+)\s+proposed spells", "x"),
          proposed)

    # -- GRIMOIRE.md prose summaries --------------------------------------
    check("GRIMOIRE.md first-writing closure",
          first_match(grimoire_text,
                      r"All (\w+) spells of the first writing are cast", "x",
                      word_number),
          writings["first"]["total"])
    first_twelve = membership["ledger"][:12]
    twelve_proposed = sum(1 for m in first_twelve
                          if statuses.get(m) == "proposed")
    check("GRIMOIRE.md Ledger first-twelve proposed",
          first_match(grimoire_text,
                      r"(\w+) of the first twelve stand proposed today", "x",
                      word_number),
          twelve_proposed)
    check("GRIMOIRE.md cast total in the three states section",
          first_match(grimoire_text, r"(\d+) spells stand at Cast\.", "x"),
          cast)
    authorized = json.loads(AUTHORIZED_PATH.read_text(encoding="utf-8"))
    authorized_count = len(authorized.get("spells", {}))
    check("GRIMOIRE.md authorized total",
          first_match(grimoire_text, r"(\w+) spells stand authorized", "x",
                      word_number),
          authorized_count)

    print()
    print("Note: the org profile README (blood-grimoire/.github, "
          "profile/README.md) carries the census as a manual-sync "
          "surface. The checker cannot read that repo. Sync its "
          "census line and cast badge by hand when the census moves.")
    print()
    if drift:
        print("DRIFT FOUND: {} item(s).".format(len(drift)))
        return 1
    print("No drift. Every checked count agrees with the registry.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
