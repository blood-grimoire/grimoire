# Settlement Amendment — one ledger entry per claim (2026-12-26)

Status: SHIPPED — awaiting Mike's tap-through.
Mike's approval: 2026-12-26 15:08 PT, on the design as
presented ("does it write every boss kill as its own tx? can
we somehow condense that so 1 tx per game of verified
totals?"). Build followed the config-gate fix the same day.
Full receipts: blood-cartridge `house-worker/TEST-RECEIPTS.md`,
settlement section.

## What shipped

FORMAT Amendment E (blood-cartridge `336a67d`): a claim's
reward is now ONE entry — kind `game`, type `settlement` —
whose data carries, in order: `waves_cleared`,
`greens_docked`, `boss_kills`, `boss`, `score`,
`reds_killed`, `xp`. The components let any reader recompute
the XP by the published table (10×waves + 2×docked +
25×boss_kills); the carried total is the cross-check. The
hash chain is unchanged (one `prev` link). Genesis and all
non-claim entries keep their shapes; pre-amendment entries
stand as written.

- House: both claim write paths (session door and legacy
  door) issue exactly one settlement entry per accepted
  claim whose total is above zero; a zero-total claim issues
  none, as before. Verification untouched — replay, config
  gate + prefix verification, sessions, caps, and
  submitAndWait pending semantics all stand.
- Caps, stated precisely: the per-address and global claim
  caps already counted claims. The global issuance cap
  counts ENTRIES by design (it is the ledger-write cost
  guardrail) and now advances by exactly 1 per settled
  claim instead of 1 + kills. No counter needed correcting;
  the behavior change is the amendment working as intended.
- Derivation sync (the atomic rule), all in this build:
  house `deriveSheet` + `/sheet`, `tools/recompute.py`, the
  Blood reference core (`main.blood` + rebuilt
  `cartridge.wasm`), and the desktop loader's embedded core
  + event summary (a settlement renders as
  "The Whale — boss ×N — +XP XP"). `tools/house.py` (the lab
  bench) mirrors the single-settlement issuance.
  `tools/claimcheck.mjs` was checked and needed no change:
  it replays runs and derives nothing from trails.
- Mixed trails are the law of the build: a settlement with
  `boss_kills: N` contributes N× the per-kill stat bonuses
  (STR +2, VIT +1) and its XP by formula, so legacy,
  settlement, and mixed trails derive identically to their
  fully expanded equivalents on every surface.

## The cost change

Per-claim house cost: **(1 + kills) × 101 drops → 101
drops**, whatever the kill count. The rehearsal claim below
(8 kills) would have written 9 entries at 909 drops; it
wrote 1 entry at 101. The D-amendment landing window (a
sheet read mid-issuance, entries arriving one by one) also
closes for new claims: a settlement lands whole.

## Proofs

- **Equivalence:** synthetic legacy (47 records), settlement
  (3), and mixed (28) trails on one genesis derive
  identically — XP 1610, LEVEL 7, STR 95 / DEX 15 / VIT 57 /
  INT 30 / WIS 26 / LUK 8 — under recompute.py, the
  reference core (byte-identical sheet text), and the house's
  real `deriveSheet`. A zero-kill settlement adds no stat
  bonus anywhere. Core: `blood check` ok, lint 0,
  tests 8/8 (two new settlement tests).
- **Config gate over mixed trails:** every prefix of the
  mixed and legacy synthetic trails verifies through the
  real `resolveClaimConfig`, stamped and unstamped; the
  Terramike fingerprint reproduces (height 46 → STR 93 /
  VIT 56; 47 → STR 95 / VIT 57); bogus and tampered configs
  refuse.
- **Real-trail regression (read-only):** Terramike's trail
  grew by his own play after the config-gate tap-through
  (one more legacy claim: xp_gain 56 + 1 boss_kill, 54 → 56
  records). The first 54 records derive under the new code
  to exactly the standing sheet (1,864 XP, LEVEL 8,
  STR 107 / DEX 16 / VIT 64 / INT 32 / WIS 28 / LUK 8); the
  full 56 derive identically on all three local surfaces
  and on the deployed house `/sheet` (1,945 XP, LEVEL 8,
  STR 109 / DEX 16 / VIT 65 / INT 32 / WIS 28 / LUK 8).
  Testnet: Doorprobe `/sheet` XP 16 / 5 events as recorded;
  Aldric 700 XP / LEVEL 5 / 6 events; Sable 26 XP /
  2 events; Mira 0 XP / 1 event — all as recorded. Wren's
  ceremony-held signature is not in the lab registry, so her
  encrypted trail could not be re-derived in this build;
  her creation-time derivation stands in TEST-RECEIPTS, and
  the settlement branch is inert for legacy-only trails
  (proven by every other regression above).
- **Testnet end-to-end:** a generated Doorprobe run (seed
  42, whale-priority gunner; claimcheck-reproduced: score
  3017, 6 waves, 32 docked, 49 reds, 8 whales) claimed
  against the deployed house: verdict `issued`, config_check
  via "height" [5], and `issued` held exactly ONE entry —
  settlement, xp 324, tx
  `646FC179A8F319DE5113875A02C1C77A6D13FEAD92B3548233878BD61758F945`,
  ledger 821348. Trail 5 → 6 entries; sheet after: XP 340,
  LEVEL 3, STR 21 / DEX 11 / VIT 16 / INT 18 / WIS 15 /
  LUK 5 — `/sheet`, the locally fetched trail, and the core
  all agree; chain valid.
- **Game core untouched:** `bloodhook-defense/dist/game.wasm`
  sha256 `a9a436339387f80584d8661c7f231ffa1e3f62c87e083c4968e1b539194af251`
  before and after. Balance and upgrade tables untouched
  (Mike, 2026-12-26: "leave the balance, it works").

## Live state after the build

- House Worker `bloodcart-house` redeployed
  (`deploy.py --write --network mainnet --route`); pre-change
  source at `house-worker/rollbacks/2026-12-26-pre-settlement/`.
- Desktop: 779,579 bytes, sha256
  `2dae47b8ae86b397eaa7a0f53502256130ab253141daec4be898ddff252d5a2e`,
  byte-identical at apex and www (apex lagged ~1 minute
  behind www on first fetch, then matched). Embedded core:
  48,519 bytes, sha256
  `4df1472ab5cad60b7c7b033f7fb3f1eadfa4fd3c57152a1cc61297bc868c1817`;
  the desktop's own embedded core derives Terramike's and
  Doorprobe's trails byte-identically to the recomputation.
  Diff against the pre-settlement rollback is confined to
  five hunks (core payload, its byte-count comment, the
  settlement summary line, two convergence comments).
  Rollback: `bloodgrimoire-site/rollbacks/desktop-pre-settlement-2026-12-26.html`.
  `/play` byte-unchanged: 94,537 bytes, sha256
  `11793089df4dbfb7…`.
- No mainnet claim was written by this build. Mike's next
  claim is the tap-through and should land as one
  settlement entry.

## Named divergence — Ledger Console

The Ledger Console repo (frozen 2026-12-26 at the
pre-settlement format) keeps the old per-event format by
design; it does NOT read settlement entries. Named here as
a known follow-up, deliberately not fixed in this build:
if the console is ever unfrozen, its FORMAT and derivation
surfaces need the E amendment synced the same way.

## Commits

- blood-cartridge `336a67d` — FORMAT E, core, house, tools,
  receipts, rollback. (The rebuilt `cartridge.wasm` is a
  build product — `build/` is gitignored; `build.sh`
  reproduces it from `main.blood`, sha256 recorded above.)
- This record, in the grimoire book.
