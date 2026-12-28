# House engineering controls — Milestone 1, package B (2026-12-27)

The BG-R08 "fix now" five (Astra follow-up §5, adopted 2026-12-27
15:14 PT; Mike's go 2026-12-27 17:33 PT), built, proven on the
testnet profile, and deployed to the production House
(`bloodcart-house`, https://house.bloodgrimoire.com) the same day.
Full proof receipts: `house-worker/TEST-RECEIPTS.md` in the
blood-cartridge repo (the package B wall). Status at the end of
this record: shipped — awaiting Mike's tap-through.

## The store decision

**D1** (database `bloodcart-house-store`, bound as `HOUSE_STORE`).

Justification, against what the checks actually need:

- Duplicate prevention needs a **store-enforced uniqueness
  constraint**: the fingerprint is a PRIMARY KEY, and recording it
  is an insert that cannot silently succeed twice. KV has no
  uniqueness semantics — two racing writes both land.
- Cap enforcement needs **check-and-increment as one conditional
  statement**: a single upsert whose update applies only while the
  cap holds (`… DO UPDATE SET n = n + ? WHERE n + ? <= ?`), with
  the affected-row count as the verdict. KV offers no conditional
  write at all.
- Suspension and accounting need **strongly consistent reads** of
  small state. KV is eventually consistent across edges — a lifted
  suspension could read as still-on (or the reverse) somewhere.

**The residual, stated plainly:** the gate is a *sequence* of
atomic statements (reserve fingerprint → bump per-address counter
→ bump global counter → submit to the ledger → record outcome),
not one transaction spanning the ledger submission — no store on
this platform can make a database write and an XRPL submission
atomic together. A crash mid-gate can therefore leave a claim
**reserved-but-unissued**: it fails toward not paying (the
fingerprint stands, so the claim can never pay twice; the player
keeps their verified run unissued until an operator releases the
reservation — a manual, auditable ops act on the store). A
submission whose fate is genuinely unknown leaves the outcome
recorded as `unknown` with the reservation standing; only
provably-final failures (rejected, expired unvalidated, unfunded,
wrong seed) auto-release. The ledger trail remains the **ultimate
backstop**: sheets derive from the trail alone, never from the
store, and `read_accounting.py` reconciles the store's issued
counter against the trail so any divergence is visible, not
silent. If the store is unbound or errors, issuance refuses —
there is no in-memory fallback.

One piece of state deliberately stayed in memory: the sign-in
start window (`signinStarts`), which rate-limits Xaman sign-in
starts. It is not an issuance control and resets harmlessly.

## The five controls

1. **Persistent duplicate prevention.** Every create/claim is
   fingerprinted — SHA-256 over a canonical JSON of network, kind,
   address, and (for claims) seed, config, the step-log digest,
   and the claimed result; credentials and sessions are never part
   of a fingerprint. The fingerprint is recorded **before**
   issuance and its outcome after (`issued` / `verified` /
   `pending` / `unknown` / `released`). An identical resubmission
   is refused as a duplicate with the standing status named, and
   issues nothing. *Proof (testnet):* claim A issued once
   (settlement `ED87FECD…`, ledger 851381); the identical body
   refused as duplicate; the trail held exactly 2 entries.
2. **Durable issuance accounting.** Per-address (creates, claims)
   and global (issued) counters live in D1, keyed by **UTC day**,
   and survive restarts and redeploys. Read-back:
   `house-worker/read_accounting.py` prints the counters, the
   fingerprint outcomes, and a reconciliation against the trail
   (entries at/after the store epoch — the store's birth,
   2026-12-28T01:44:54Z; pre-epoch history is trail-only and the
   script says so). *Proof:* after a mid-sequence redeploy,
   store = trail = 3, MATCH; after the rotation, 4 = 4, MATCH;
   mainnet 0 = 0, MATCH.
3. **Atomic cap enforcement.** Each counter's check-and-increment
   is the single conditional D1 statement above — as atomic as
   the platform honestly provides, per statement. **Values
   unchanged** (policy, not engineering): 1 creation/address/day,
   10 verified claims/address/day, 200 issued entries/day global.
4. **Emergency issuance suspension.** A per-network flag in D1,
   flipped by `house-worker/set_suspension.py` — an ops write
   authenticated by the Cloudflare account (the surrogate
   credential path), **without** a redeploy and **without** the
   signing path. There is deliberately no in-band admin endpoint:
   nothing reachable by players can flip it. While set, `/create`
   and `/claim` refuse HTTP 503 with the suspended state named;
   `/sheet` and all read paths are unaffected. Default OFF.
   *Proof:* both directions on testnet (refusals while ON, sheet
   reading throughout, issuance resuming on OFF), and a no-op
   toggle on mainnet ending OFF, confirmed at the root endpoint.
5. **Key recovery/rotation — documented and rehearsed.** The
   procedure is `house-worker/ROTATION.md` in the cartridge repo.
   Custody shape, by reference only: the seed stands as a Worker
   secret plus a mode-600 lab custody file; values never appear
   in any record. **Rehearsal finding:** the outgoing testnet
   house had *no* custody file — its seed stood only as the
   write-only Worker secret — so the rehearsal took the
   procedure's settle-on-new-account leg: new house
   `rJYNTD9rKXXVEkSDYgJCjz4FSfGugESgT5` (custody file written
   before first use), old address moved to
   `previousHouseAddresses` so pre-rotation trails still derive
   (Doorprobe's sheet verified unchanged: 340 XP, level 3, 6
   events), and the first post-rotation issuance verified
   on-ledger as signed by the new house. The rehearsal settles
   there — rotate-back is impossible, which is the loss shape
   the procedure's custody-first step now prevents. **Mainnet
   keys were not touched.**

## Preservation item

The saved-claim replay pair was extracted from the
`bloodcart-refusals` KV ring (exactly 3 records, all 2026-12-26,
all the mainnet Terramike address: a duplicate submission pair
refused at replay, then the saved claim itself) into
`tests/fixtures/saved-claim-replay-2026-12-26.json` in the
cartridge repo, with a README naming what the fixture can and
cannot do — the log is digest-only, so the step logs themselves
were never held and the fixture preserves the evidence, not a
runnable case. **The debug remains parked** under Mike's
2026-12-26 ruling; it was not run. Resolution stays gated
before expansion.

## Deploy discipline

Rollback saved **before** the deploy under the post-F09 rules:
live modules fetched, proven byte-identical to the repo source
at HEAD `336a67d`, saved read-only with a digest list at
`house-worker/rollbacks/2026-12-27-pre-house-controls/`.
Post-deploy: all prior bindings intact; Terramike's sheet
unchanged and correct (3168 XP, level 10, 57 events); the
mainnet float read **1,994,152 drops, sequence 109256115**
before and after — **zero mainnet issuance** in the entire
build. The one text correction found on the way through: the
mainnet checks payload no longer carries the stale pre-funding
sentence (it now states the float landed 2026-12-26, 3 XRP
against the 25 XRP recommendation).

## What this does not claim

The caps are still the House's own discipline in the House's own
store — no external party enforces them (the Console's honest
limit stands, with a dated note recording this build). The
mid-gate crash residual above is real and accepted, not solved.
Policy-version binding (the sixth BG-R08 item) is untouched —
it gates the next format expansion, as classified. AG-01's gate
condition (these controls before a mainnet agent door) is now
met on the engineering side; the door itself is not built and
not authorized by anything here.
