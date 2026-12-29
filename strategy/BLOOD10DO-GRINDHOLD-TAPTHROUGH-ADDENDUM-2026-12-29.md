# blood10do — Grindhold Built-In Game: Tap-Through Addendum

**Date:** 2026-12-29
**Addendum to:** `strategy/BLOOD10DO-GRINDHOLD-RECORD-2026-12-29.md`
(book `3e82acc`), whose status was "shipped — awaiting Mike's
tap-through."
**Status change:** deploy CONFIRMED — no longer awaiting
tap-through.

## 1. The report

Mike Mingucci, Blood Grimoire chat, 2026-12-29 12:25 PT,
verbatim:

> "tap through of hosted game and saving is green"

## 2. What it settles

- The built-in load path works end-to-end for a real user:
  the hosted Grindhold M3 loads on bloodgrimoire.com via the
  **Play Grindhold** button — the fetch → `File` →
  `#rom`-input → `change` → `loadRomBytes` chain of §3 of the
  deploy record, exercised by Mike's own hand on the live
  site, not in a harness.
- **Saving works through it.** Game saving through the
  hosted load functions — the IndexedDB/SRAM persistence
  path operates with a ROM that arrived via the built-in
  route, so a player with no local ROM can play and keep
  progress in their browser, on the site's origin, as
  designed.

## 3. The honest residue

- The report is recorded exactly as Mike gave it. It does
  not state which device or browser he used, and this
  addendum does not assert one.
- The deploy record (§5) named iOS Safari's historically
  spotty `DataTransfer`-constructor support as the
  watch-item for the button. That question is settled only
  to the extent Mike's test covered it: the load path is
  confirmed working in whatever environment he tapped
  through in. It is not, by this addendum, proven on a
  device class his test may not have included.

## 4. State

- Deploy record `3e82acc` stands as filed; this addendum
  closes its open status. No further action is outstanding
  on the Grindhold built-in deploy.
- M4 still swaps in for M3 when it passes, by the same
  route, on Mike's word — unchanged by this addendum.
