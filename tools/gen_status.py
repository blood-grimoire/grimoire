#!/usr/bin/env python3
"""Generate STATUS.md from the book's own records.

STATUS.md is a generated navigation surface. Every number in it is
parsed from a source record in this repo. If a source is missing or
unparseable, this script fails loudly (non-zero exit, named source)
and writes nothing. The script invents no value.

Milestone 2 (Astra follow-up BG-R04, F01-F04):

- F01: duplicate registry names are rejected explicitly. The first
  version collapsed duplicates silently in a dict; that is now a
  hard failure naming the duplicated spell.
- F02: generated statements are either derived from structured data
  or labeled as policy text. Maturity counts are derived across the
  full lifecycle domain (proposed / cast / verified / qualified)
  from the registry's status field; MCP authorization is derived
  from its own canonical record (mcp/authorized.json) as a separate
  axis. The remaining fixed statements stand in POLICY_TEXT below
  and are labeled as policy text in the output.
- F03: deployment statements carry observation dates and
  distinguish the last recorded deployment, the last independently
  observed state, and the current configuration, which is unknown
  after the last observation and is not asserted.
- F04: `python3 tools/gen_status.py --check` regenerates and diffs
  against the committed STATUS.md without writing (the drift
  check; `tools/check_status.py` runs it together with the
  registry checker as one command). Negative tests stand in
  `tools/test_gen_status.py`.

Sources:

- `agents.json` — the canonical registry: census total and the
  maturity counts across the lifecycle domain.
- `mcp/authorized.json` — the canonical authorization record: the
  spells authorized to execute through the spellbook server.
- `GRIMOIRE.md` — writing membership (the section parse mirrors
  tools/check_registry.py); each spell's status comes from the
  registry.
- `hookcraft/cookbook/castle/verdict-rev2.json` — the Castle Rev. 2
  verdict: result, interval, coverage counts, reconciliation count,
  outstanding refund liability.
- `hookcraft/cookbook/castle/opening-manifest.json` — the frozen
  manifest: season opening ledger and hash, freeze ledger and hash.
- `COVERAGE.md` — the COM battery state ("7 of 12" line, the
  failing-gates line, the blood-xrpl qualification line).
- `strategy/CARTRIDGE-RELEASE-2026-12-26.md` — the House network
  state: mainnet as the primary configuration, the mainnet and
  testnet house addresses; its filename date is the last recorded
  deployment date (F03).
- `strategy/HOUSE-CONTROLS-2026-12-27.md` — the last independent
  observation of the House: the mainnet sheet and float read
  unchanged, zero mainnet issuance in that build; its filename
  date is the observation date (F03).
- `strategy/FRONT-DOOR-BUILD-2026-12-26.md` — the front door's live
  network.
- `strategy/ARMORY-VIEWER-2026-12-26.md` — the loader's testnet
  rehearsal switch (`?cartnet=testnet`).

Run after any source record changes:

    python3 tools/gen_status.py          # regenerate STATUS.md
    python3 tools/gen_status.py --check  # drift check, writes nothing

Python standard library only.
"""

import argparse
import difflib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# The lifecycle domain (SPELL-SPEC.md). Maturity is one axis;
# authorization is a separate axis with its own record.
LIFECYCLE = ("proposed", "cast", "verified", "qualified")

# F02: fixed statements that are policy text, not derived values.
# They are labeled as policy text where they appear in the output.
POLICY_TEXT = {
    "vocabulary_rule": (
        "Cast is not qualified, and Cast is not authorized.",
        "SPELL-SPEC.md vocabulary rule"),
}


def fail(message):
    print("gen_status: ERROR: {}".format(message), file=sys.stderr)
    sys.exit(1)


def rel(path):
    try:
        return str(path.relative_to(ROOT))
    except ValueError:
        return str(path)


def read_text(path):
    if not path.is_file():
        fail("source missing: {}".format(rel(path)))
    return path.read_text(encoding="utf-8")


def read_json(path):
    text = read_text(path)
    try:
        return json.loads(text)
    except json.JSONDecodeError as exc:
        fail("source unparseable: {} ({})".format(rel(path), exc))


def require(pattern, text, source, what):
    match = re.search(pattern, text, re.MULTILINE)
    if match is None:
        fail("{}: could not parse {} (pattern not found)".format(source, what))
    return match


def record_date(path, source):
    match = re.search(r"(\d{4}-\d{2}-\d{2})\.md$", path.name)
    if match is None:
        fail("{}: filename carries no date".format(source))
    return match.group(1)


def slugify(display):
    return re.sub(r"[^a-z0-9]+", "-", display.lower()).strip("-")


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


def build_status():
    registry_path = ROOT / "agents.json"
    registry = read_json(registry_path)
    spells = registry.get("spells")
    if not isinstance(spells, list) or not spells:
        fail("agents.json: no spells list")
    statuses = {}
    for spell in spells:
        name, status = spell.get("name"), spell.get("status")
        if not name or status not in LIFECYCLE:
            fail("agents.json: spell entry lacks a name or a known "
                 "lifecycle status: {!r}".format(spell))
        if name in statuses:
            # F01: a duplicate name must never collapse silently.
            fail("agents.json: duplicate spell name {!r} — the "
                 "registry holds two entries under one name and "
                 "the census would silently drop one".format(name))
        statuses[name] = status
    total = len(statuses)
    maturity = {stage: sum(1 for v in statuses.values() if v == stage)
                for stage in LIFECYCLE}

    authorized = read_json(ROOT / "mcp" / "authorized.json")
    authorized_spells = authorized.get("spells")
    if not isinstance(authorized_spells, dict):
        fail("mcp/authorized.json: no spells record")
    unknown_authorized = [n for n in authorized_spells if n not in statuses]
    if unknown_authorized:
        fail("mcp/authorized.json: authorized names stand in no "
             "registry entry: {}".format(", ".join(unknown_authorized)))
    authorized_count = len(authorized_spells)

    membership = parse_writings(read_text(ROOT / "GRIMOIRE.md"))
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

    verdict = read_json(ROOT / "hookcraft" / "cookbook" / "castle" / "verdict-rev2.json")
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

    manifest = read_json(ROOT / "hookcraft" / "cookbook" / "castle" / "opening-manifest.json")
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

    coverage = read_text(ROOT / "COVERAGE.md")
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
    require(r"The blood-xrpl package's own qualification stands unbegun\.",
            coverage, "COVERAGE.md", "the blood-xrpl qualification line")

    cartridge_path = ROOT / "strategy" / "CARTRIDGE-RELEASE-2026-12-26.md"
    cartridge = read_text(cartridge_path)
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
    recorded_date = record_date(
        cartridge_path, "strategy/CARTRIDGE-RELEASE-2026-12-26.md")

    controls_path = ROOT / "strategy" / "HOUSE-CONTROLS-2026-12-27.md"
    controls = read_text(controls_path)
    require(r"zero mainnet issuance", controls,
            "strategy/HOUSE-CONTROLS-2026-12-27.md",
            "the zero-issuance observation")
    observed_date = record_date(
        controls_path, "strategy/HOUSE-CONTROLS-2026-12-27.md")

    front_door = read_text(ROOT / "strategy" / "FRONT-DOOR-BUILD-2026-12-26.md")
    require(r"The front door is live on mainnet\.", front_door,
            "strategy/FRONT-DOOR-BUILD-2026-12-26.md",
            "the front-door live statement")
    armory = read_text(ROOT / "strategy" / "ARMORY-VIEWER-2026-12-26.md")
    require(r"\?cartnet=testnet", armory,
            "strategy/ARMORY-VIEWER-2026-12-26.md",
            "the cartnet testnet switch")

    lines = []
    lines.append("# Status — the book's current state")
    lines.append("")
    lines.append("Generated by `tools/gen_status.py` from the book's own "
                 "records. **Do not hand-edit this file.** Change the "
                 "source record, then run `python3 tools/gen_status.py`. "
                 "Drift check: `python3 tools/check_status.py`.")
    lines.append("")
    lines.append("## Census")
    lines.append("")
    lines.append("Sources: `agents.json` (the canonical registry; maturity "
                 "counts derived across the lifecycle domain), "
                 "`mcp/authorized.json` (the authorization record), "
                 "writing membership per `GRIMOIRE.md`.")
    lines.append("")
    lines.append("- {} spells: {} cast, {} proposed, {} verified, "
                 "{} qualified.".format(
                     total, maturity["cast"], maturity["proposed"],
                     maturity["verified"], maturity["qualified"]))
    for key in ("first", "communion", "second", "ledger"):
        w = writings[key]
        lines.append("- {}: {} spells, {} cast, {} proposed.".format(
            WRITING_LABELS[key], w["total"], w["cast"], w["proposed"]))
    lines.append("- Authorization is a separate axis: {} spell(s) stand "
                 "authorized to execute through the spellbook server "
                 "(source: `mcp/authorized.json`).".format(authorized_count))
    vocab, vocab_source = POLICY_TEXT["vocabulary_rule"]
    lines.append("- Policy text (not a derived value): \"{}\" "
                 "({}).".format(vocab, vocab_source))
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
                 "`strategy/HOUSE-CONTROLS-2026-12-27.md`, "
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
    lines.append("- Deployment observation (F03): last recorded "
                 "deployment — the {} release record "
                 "(`strategy/CARTRIDGE-RELEASE-2026-12-26.md`); last "
                 "independently observed — {}, when the House-controls "
                 "build read the mainnet sheet and float and found "
                 "them unchanged, with zero mainnet issuance in that "
                 "build (`strategy/HOUSE-CONTROLS-2026-12-27.md`). "
                 "The configuration after the last observation is "
                 "unknown and is not asserted here.".format(
                     recorded_date, observed_date))
    lines.append("")
    return "\n".join(lines), {
        "total": total, "cast": maturity["cast"],
        "proposed": maturity["proposed"], "verdict": v_result,
        "com_pass": com_pass, "com_total": com_total,
    }


def main():
    global ROOT
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=None,
                        help="book root to read (default: this repo)")
    parser.add_argument("--check", action="store_true",
                        help="regenerate and diff against the committed "
                             "STATUS.md; write nothing (F04 drift check)")
    ns = parser.parse_args()
    if ns.root is not None:
        ROOT = ns.root.resolve()
    text, summary = build_status()
    status_path = ROOT / "STATUS.md"
    if ns.check:
        if not status_path.is_file():
            print("gen_status: ERROR: STATUS.md missing under {}".format(ROOT),
                  file=sys.stderr)
            return 1
        committed = status_path.read_text(encoding="utf-8")
        if committed == text:
            print("gen_status: STATUS.md is current (no drift).")
            return 0
        diff = difflib.unified_diff(
            committed.splitlines(), text.splitlines(),
            fromfile="STATUS.md (committed)", tofile="STATUS.md (generated)",
            lineterm="")
        print("gen_status: ERROR: STATUS.md has drifted from its sources:",
              file=sys.stderr)
        for line in diff:
            print(line, file=sys.stderr)
        return 1
    status_path.write_text(text, encoding="utf-8")
    print("STATUS.md generated: {} spells ({} cast, {} proposed); "
          "Castle {}; COM {} of {}; House mainnet live.".format(
              summary["total"], summary["cast"], summary["proposed"],
              summary["verdict"], summary["com_pass"], summary["com_total"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
