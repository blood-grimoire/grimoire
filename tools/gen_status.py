#!/usr/bin/env python3
"""Generate STATUS.md from the book's own records.

STATUS.md is a generated navigation surface. Every number in it is
parsed from a source record in this repo. If a source is missing or
unparseable, this script fails loudly (non-zero exit, named source)
and writes nothing. The script invents no value.

Sources:

- `agents.json` — the canonical registry: census total, cast,
  proposed.
- `GRIMOIRE.md` — writing membership (the section parse mirrors
  tools/check_registry.py); each spell's status comes from the
  registry.
- `hookcraft/cookbook/castle/verdict-rev2.json` — the Castle Rev. 2
  verdict: result, interval, coverage counts, reconciliation count,
  outstanding refund liability.
- `hookcraft/cookbook/castle/opening-manifest.json` — the frozen
  manifest: season opening ledger and hash, freeze ledger and hash.
- `COVERAGE.md` — the COM battery state ("7 of 12" line and the
  failing-gates line).
- `strategy/CARTRIDGE-RELEASE-2026-12-26.md` — the House network
  state: mainnet as the primary configuration, the mainnet and
  testnet house addresses.
- `strategy/FRONT-DOOR-BUILD-2026-12-26.md` — the front door's live
  network.
- `strategy/ARMORY-VIEWER-2026-12-26.md` — the loader's testnet
  rehearsal switch (`?cartnet=testnet`).

Run after any source record changes:

    python3 tools/gen_status.py

Python standard library only.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REGISTRY_PATH = ROOT / "agents.json"
GRIMOIRE_PATH = ROOT / "GRIMOIRE.md"
VERDICT_PATH = ROOT / "hookcraft" / "cookbook" / "castle" / "verdict-rev2.json"
MANIFEST_PATH = ROOT / "hookcraft" / "cookbook" / "castle" / "opening-manifest.json"
COVERAGE_PATH = ROOT / "COVERAGE.md"
CARTRIDGE_PATH = ROOT / "strategy" / "CARTRIDGE-RELEASE-2026-12-26.md"
FRONT_DOOR_PATH = ROOT / "strategy" / "FRONT-DOOR-BUILD-2026-12-26.md"
ARMORY_PATH = ROOT / "strategy" / "ARMORY-VIEWER-2026-12-26.md"
STATUS_PATH = ROOT / "STATUS.md"

# Longest first, mirroring tools/check_registry.py: "## CAST" is a
# prefix of the Communion header.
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


def fail(message):
    print("gen_status: ERROR: {}".format(message), file=sys.stderr)
    sys.exit(1)


def read_text(path):
    if not path.is_file():
        fail("source missing: {}".format(path.relative_to(ROOT)))
    return path.read_text(encoding="utf-8")


def read_json(path):
    text = read_text(path)
    try:
        return json.loads(text)
    except json.JSONDecodeError as exc:
        fail("source unparseable: {} ({})".format(path.relative_to(ROOT), exc))


def require(pattern, text, source, what):
    match = re.search(pattern, text, re.MULTILINE)
    if match is None:
        fail("{}: could not parse {} (pattern not found)".format(source, what))
    return match


def slugify(display):
    return re.sub(r"[^a-z0-9]+", "-", display.lower()).strip("-")


def parse_writings(grimoire_text):
    membership = {key: [] for key in WRITING_LABELS}
    current = None
    for line in grimoire_text.splitlines():
        if line.startswith("## "):
            current = None
            for header, key in WRITING_HEADERS:
                if line == header or line.startswith(header + " "):
                    current = key
                    break
            continue
        if current is not None and line.startswith("### "):
            display = line[4:].strip().split(" — ")[0].strip()
            membership[current].append(slugify(display))
    for key, members in membership.items():
        if not members:
            fail("GRIMOIRE.md: no spells parsed for the {}".format(
                WRITING_LABELS[key]))
    return membership


def main():
    registry = read_json(REGISTRY_PATH)
    spells = registry.get("spells")
    if not isinstance(spells, list) or not spells:
        fail("agents.json: no spells list")
    statuses = {}
    for spell in spells:
        name, status = spell.get("name"), spell.get("status")
        if not name or status not in ("cast", "proposed"):
            fail("agents.json: spell entry lacks a name or a known "
                 "status: {!r}".format(spell))
        statuses[name] = status
    total = len(statuses)
    cast = sum(1 for v in statuses.values() if v == "cast")
    proposed = total - cast

    membership = parse_writings(read_text(GRIMOIRE_PATH))
    writings = {}
    for key, members in membership.items():
        missing = [m for m in members if m not in statuses]
        if missing:
            fail("GRIMOIRE.md: {} members stand in no registry entry: "
                 "{}".format(WRITING_LABELS[key], ", ".join(missing)))
        writings[key] = {
            "total": len(members),
            "cast": sum(1 for m in members if statuses[m] == "cast"),
            "proposed": sum(1 for m in members if statuses[m] == "proposed"),
        }

    verdict = read_json(VERDICT_PATH)
    try:
        v_result = verdict["verdict"]["result"]
        v_from = verdict["interval"]["fromLedgerExclusive"]
        v_to = verdict["interval"]["toLedgerInclusive"]
        headers = verdict["coverage"]["headers"]
        h_expected, h_fetched, h_breaks = (
            headers["expected"], headers["fetched"], headers["breaks"])
        unique_tx = verdict["coverage"]["uniqueTransactions"]
        reconciliation = verdict["reconciliation"]
        liabilities = verdict["outstanding"]["refundLiabilities"]
    except (KeyError, TypeError) as exc:
        fail("verdict-rev2.json: missing field {}".format(exc))
    accounts = len(reconciliation)
    if accounts == 0:
        fail("verdict-rev2.json: no reconciliation entries")
    zero_deltas = sum(1 for r in reconciliation.values()
                      if str(r.get("delta")) == "0")
    outstanding_drops = 0
    for entry in liabilities:
        try:
            outstanding_drops += int(entry["outstanding"])
        except (KeyError, TypeError, ValueError):
            fail("verdict-rev2.json: refund liability lacks a numeric "
                 "outstanding amount: {!r}".format(entry))

    manifest = read_json(MANIFEST_PATH)
    try:
        open_ledger = manifest["seasonOpeningLedger"]
        open_hash = manifest["seasonOpeningHash"]
        freeze_ledger = manifest["freezeLedger"]
        freeze_hash = manifest["freezeHash"]
    except (KeyError, TypeError) as exc:
        fail("opening-manifest.json: missing field {}".format(exc))
    if (open_ledger, freeze_ledger) != (v_from, v_to):
        fail("verdict interval {}..{} disagrees with the manifest "
             "({}..{})".format(v_from, v_to, open_ledger, freeze_ledger))

    coverage = read_text(COVERAGE_PATH)
    com = require(r"The COM battery stands at (\d+) of (\d+)",
                  coverage, "COVERAGE.md", "the COM battery count")
    com_pass, com_total = int(com.group(1)), int(com.group(2))
    com_fail_line = require(r"Five gates fail and stand recorded: "
                            r"((?:COM-\d+, )*(?:COM-\d+))",
                            coverage, "COVERAGE.md",
                            "the COM failing-gates line")
    com_failures = [g.strip() for g in com_fail_line.group(1).split(",")]
    if com_total - com_pass != len(com_failures):
        fail("COVERAGE.md: COM counts disagree ({} of {} pass, {} "
             "failures named)".format(com_pass, com_total,
                                      len(com_failures)))

    cartridge = read_text(CARTRIDGE_PATH)
    require(r"Mainnet is the primary configuration\.", cartridge,
            "strategy/CARTRIDGE-RELEASE-2026-12-26.md",
            "the mainnet-primary statement")
    mainnet_house = require(r"The mainnet house is (r[0-9A-Za-z]+)\.",
                            cartridge,
                            "strategy/CARTRIDGE-RELEASE-2026-12-26.md",
                            "the mainnet house address").group(1)
    testnet_house = require(r"The testnet house is (r[0-9A-Za-z]+)\.",
                            cartridge,
                            "strategy/CARTRIDGE-RELEASE-2026-12-26.md",
                            "the testnet house address").group(1)
    front_door = read_text(FRONT_DOOR_PATH)
    require(r"The front door is live on mainnet\.", front_door,
            "strategy/FRONT-DOOR-BUILD-2026-12-26.md",
            "the front-door live statement")
    armory = read_text(ARMORY_PATH)
    require(r"\?cartnet=testnet", armory,
            "strategy/ARMORY-VIEWER-2026-12-26.md",
            "the cartnet testnet switch")

    lines = []
    lines.append("# Status — the book's current state")
    lines.append("")
    lines.append("Generated by `tools/gen_status.py` from the book's own "
                 "records. **Do not hand-edit this file.** Change the "
                 "source record, then run `python3 tools/gen_status.py`.")
    lines.append("")
    lines.append("## Census")
    lines.append("")
    lines.append("Source: `agents.json` (the canonical registry); writing "
                 "membership per `GRIMOIRE.md`.")
    lines.append("")
    lines.append("- {} spells: {} cast, {} proposed.".format(
        total, cast, proposed))
    for key in ("first", "communion", "second", "ledger"):
        w = writings[key]
        lines.append("- {}: {} spells, {} cast, {} proposed.".format(
            WRITING_LABELS[key], w["total"], w["cast"], w["proposed"]))
    lines.append("- Cast is not qualified, and Cast is not authorized. "
                 "No spell stands at Verified or Qualified.")
    lines.append("")
    lines.append("## The Castle — Rev. 2 verdict")
    lines.append("")
    lines.append("Sources: `hookcraft/cookbook/castle/verdict-rev2.json` "
                 "and `hookcraft/cookbook/castle/opening-manifest.json`.")
    lines.append("")
    lines.append("- Verdict: **{}** over ledgers {}..{} (Xahau testnet).".format(
        v_result, v_from + 1, v_to))
    lines.append("- Coverage: {} of {} ledger headers fetched, {} "
                 "parent-link breaks; {} unique transactions.".format(
                     h_fetched, h_expected, h_breaks, unique_tx))
    lines.append("- Reconciliation: {} accounts reconciled; {} stand at "
                 "delta 0.".format(accounts, zero_deltas))
    lines.append("- Outstanding: {} refund liability line(s), {} drops "
                 "in total, preserved and named — not settled.".format(
                     len(liabilities), "{:,}".format(outstanding_drops)))
    lines.append("- The manifest stands frozen: season opened at ledger "
                 "{} (hash `{}…`), freeze at ledger {} (hash `{}…`).".format(
                     open_ledger, open_hash[:8], freeze_ledger,
                     freeze_hash[:8]))
    lines.append("- The verification package stands in "
                 "`hookcraft/cookbook/castle/VERIFY.md`.")
    lines.append("")
    lines.append("## COM battery")
    lines.append("")
    lines.append("Source: `COVERAGE.md`, from "
                 "`strategy/COM-BATTERY-2026-12-25.md`.")
    lines.append("")
    lines.append("- {} of {} gates pass. {} gates fail and stand "
                 "recorded: {}.".format(
                     com_pass, com_total, len(com_failures),
                     ", ".join(com_failures)))
    lines.append("- The blood-xrpl package's own qualification stands "
                 "unbegun (per COVERAGE.md).")
    lines.append("")
    lines.append("## The Cartridge House")
    lines.append("")
    lines.append("Sources: `strategy/CARTRIDGE-RELEASE-2026-12-26.md`, "
                 "`strategy/FRONT-DOOR-BUILD-2026-12-26.md`, "
                 "`strategy/ARMORY-VIEWER-2026-12-26.md`. The House's own "
                 "record stands in the Ledger Console repo.")
    lines.append("")
    lines.append("- Mainnet is the live default configuration. The front "
                 "door is live on mainnet.")
    lines.append("- Mainnet house: `{}`. Testnet house: `{}`.".format(
        mainnet_house, testnet_house))
    lines.append("- Testnet stands as the rehearsal configuration, "
                 "selected in the loader with `?cartnet=testnet`.")
    lines.append("- The House issues on XRPL mainnet under "
                 "house-controlled issuance, with its limits stated in "
                 "its own record.")
    lines.append("")

    STATUS_PATH.write_text("\n".join(lines), encoding="utf-8")
    print("STATUS.md generated: {} spells ({} cast, {} proposed); "
          "Castle {}; COM {} of {}; House mainnet live.".format(
              total, cast, proposed, v_result, com_pass, com_total))
    return 0


if __name__ == "__main__":
    sys.exit(main())
