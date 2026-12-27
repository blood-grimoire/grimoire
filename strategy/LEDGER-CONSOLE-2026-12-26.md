# Ledger Console — the cartridge system, saved as its own thing (2026-12-26)

Mike's ruling, 2026-12-26 14:44 PT: *"lets just leave the
balance, it works. id like to save our cartridge loading and
rewarding system saved as its own thing that we can use in
other ways and areas — our own ledger console."* (The balance
pass named in the earlier sequencing stands left alone on the
same word — the game works as it is.)

The packaging was a **freeze, not a build**: no behavior
changes, no deploys, no ledger writes, and no changes to any
living repo. The live system was not touched.

## What was packaged

A new public repo, MIT like every court repo:
**https://github.com/blood-grimoire/ledger-console** — first
commit `2db4892`.

- **FORMAT** — `FORMAT.md` as it stands at the freeze:
  BLOODCART/1 base + v1.1 + v1.2 + **v1.3 front door** + the
  **A5 retire** amendment + the **D1–D4 claim-height**
  amendment. Copied byte-for-byte.
- **HOUSE** — `house-worker/` as it stands: the deployed
  `bloodcart-house` source (`src/worker.js`, `src/xrpl.js`,
  `src/gamewasm.js`), `deploy.py`, `read_refusals.py`,
  `set_secrets.py`, `TEST-RECEIPTS.md`, and the `rollbacks/`
  snapshots.
- **LOADER** — the Cartridge Loader as a standalone page
  (`loader/index.html`, 136,134 B): the SanguineOS window's own
  markup, styles, embedded cartridge core, and logic, extracted
  from the live desktop export and asserted byte-identical
  against it slice by slice; the only adaptations are a page
  frame in place of the desktop's window chrome and one mount
  call. Verified by `node --check` and a DOM smoke test
  (linkedom, network stubbed) — mount, offline view, the full
  front-door poll to a held session, the no-character branch,
  and Lock: 9/9.
- **CORE** — the cartridge reference core (`main.blood` +
  `build/cartridge.wasm`, 48,337 B, SHA-256 `8edf3781…`),
  verified byte-identical to the core embedded in the loader.
- **TOOLS** — the independent verification path:
  `tools/recompute.py` and `tools/claimcheck.mjs`, plus
  `cart.py`, which `recompute.py` imports. The remaining lab
  tooling stays in blood-cartridge, named in the package's
  PROVENANCE.
- **README.md / PROVENANCE.md** — authored for the package:
  what the console is, the architecture on one page, the reuse
  guide (define your event kinds, claim shape + deterministic
  replay core, and reward table — the console supplies trails,
  doors, sessions, verification, issuance, refusal logging),
  the honest limits (public plaintext trails; the house
  custodies issuance, beta shape; pre-alpha), the live-proof
  section scoped to this book's records, and the exact freeze
  sources with hashes.

## Provenance, in short

Frozen from `blood-cartridge@a773ab6` (the config-gate commit —
the source of the live house deployment) and the live desktop
export (779,060 B, SHA-256 `7ca6c592…`). The game is referenced,
not copied: `bloodhook-defense@afe7dca`, core `dist/game.wasm`
48,027 B, SHA-256 `a9a43633…`. One stale artifact is named in
the package rather than hidden: `house-worker/src/gamewasm.js`
carries a local-run embed of an earlier core (46,269 B) —
`deploy.py` discards it at deploy time and binds the game
repo's current core, so it never reaches production.

Every copied file was verified byte-identical after copying
(`cmp` / `diff -r`: all identical). Both source trees and the
finished package were scanned for seed shapes and assigned
secret values: **nothing found, nothing excluded** — house
seeds and Xaman credentials exist only as Worker secrets and
mode-600 lab files, never in the source repos. The only
exclusion was `house-worker/__pycache__/`, a bytecode cache.

The package's own PROVENANCE.md carries the full file map and
hash table. The console is a snapshot of a living system; the
living system continues in blood-cartridge, bloodhook-defense,
and SanguineOS, and a future freeze would be a new dated
snapshot, not an edit of this one.

Follow-on design note (2026-12-26): polls and forms as Ledger
Console applications, with aggregate running totals —
`strategy/LEDGER-CONSOLE-POLLS-FORMS-2026-12-26.md`. Design
only; nothing built.
