# Covenant — Remediation-2 Genesis Record (Bootstrap Steps 4–6)

Date: 2026-12-29
Candidate: blood-grimoire/covenant-framework @ `6280960`
Manifest: CANDIDATE-MANIFEST-REMEDIATION-2.json, canonical digest
`39313ec791ec26c09ddde99594909981641dfb185c0de28ba9cea0a798ed9fab`
State root: `/home/hatch/covenant-lab` (persistent home volume)
Steps 1–3: `strategy/COVENANT-REMEDIATION1-BOOTSTRAP-STEPS123-RECORD-2026-12-29.md`

## Approval and execution authority (step 4)

Mike's approval and execution word, Blood Grimoire chat,
2026-12-29 14:25 PT, tap + confirming text, given against Alfred's
message stating the full manifest digest:

> "Approve manifest 39313ec7… as stated above and execute steps
> 5–6 — genesis on the persistent root"

The digest as stated and approved:
`39313ec791ec26c09ddde99594909981641dfb185c0de28ba9cea0a798ed9fab`.

## Pre-write verification

Immediately before any write, the candidate manifest was
re-verified over the committed tree: file SHA-256
`c42f205ed9a3497484cb45611abde1f0acb5fa3084b4baa07c5222fe583a2c8e`
(matches the approved file); all three checks OK (digest recomputes
from the filed bytes; whole manifest regenerates identically from
the committed tree + run binding; verify_tree recomputes) —
**VERIFY: OK**.

Preconditions asserted: no `anchor.log`, no `floor.log`, and no
`continuity.json` existed at the root. The keeper precheck reported
the step-1 anchor key pre-existing (`key_created: false`), 0
complete records, covered position 0, and the public identity
exactly the manifest binding.

Step 4 was recorded as the sequence's own step-4 input: the
approval record digest is
`c5f3f508cb91020e8cf94167cdaa7f748dd0c2ed04acda2a310b63a71d682fc8`,
computed over the record carrying Mike's quoted words, the manifest
digest, and the run id. No `approval.json` was written to any real
surface; no simulated approval exists in this run.

## Genesis (step 5) — executed 2026-12-29 22:27 UTC

The genesis event binds: the approved candidate manifest digest
`39313ec7…`; the COVREV1 entry digest `a1acec7a…`; the anchor
identity `e17a889f…`; laboratory run
`617c68aa1734448a982b42c5f6462854`; and the Stage 2 release-record
SHA-256 `20b6e9ac…`.

- **Genesis chain digest:**
  `6a0b3e7815aa28c2c53ecb89264da75fdb92c571f60ab29f23ab797e1c5ee5a8`
- **Genesis head:** anchor_seq 1, event_seq 0, prev = zero digest,
  anchor_digest
  `430bb03852463e818adb5d219aa7c12792452f8792305844bd0cbe0d6543606c`,
  signature
  `eb2951f6341d086aaa81b04814b4465a8c37bc92011e58c40ff8ef2939b631871a91240680159558d3f602c45fdeed47ec0ee13676cd0347603d4402a0bb0a00`
- **Floor:** floor_seq 1, prev = zero digest, floor_digest
  `7d07923783ef5f7e0a3001fdc7ad70e3221d2e4fb9f64c764087e85d04a30661`,
  covering anchor_seq 1 / `430bb038…`. The anchor keeper's status
  after the append already read **covered: 1** — floor coverage
  landed before the keeper acknowledged, in the design's order.

Surfaces:

| File | Bytes | SHA-256 | Notes |
|---|---|---|---|
| `/home/hatch/covenant-lab/covenant-anchor/anchor/anchor.log` | 437 | `05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee` | owner `covenant-anchor`, mode 0600, exactly 1 record, no torn tail |
| `/home/hatch/covenant-lab/covenant-operator/floor/floor.log` | 293 | `a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910` | owner `covenant-operator`, mode 0600, exactly 1 record, no torn tail |
| `/home/hatch/covenant-lab/covenant-operator/bootstrap/continuity.json` | 500 | `9156fb5ca57234e38625a044d2ef43fe77e5f84f4ea85f250a49bc06f1cc7d25` | mode 0600; cites run `617c68aa…`, anchor_seq 1, anchor_digest `430bb038…`, basis = Mike's recorded approval + execution word of 2026-12-29 14:25 PT |
| `bootstrap-genesis.json` (execution status) | 2,617 | `9374fd44945944a2f6b531d97479ced3b4a3b8e6950afac60b5e7591f7360a5f` | `bootstrap-status.json` was not rewritten — it remains prepare()'s parked-state record, superseded |

## Continuity and restart (step 6)

Restart + reconciliation with a fresh keeper pair: anchor status
ok, refusal none, suspended none, complete_records 1, **covered 1**,
head unchanged at (1, `430bb038…`), no torn tail; the records
readback returned exactly the genesis head record. Host-side
re-read, independent of the keepers: both logs re-parse at exactly
1 record each, 0 torn bytes; the head digest and signature verify
under the manifest-bound identity `e17a889f…`; the floor digest
verifies; both name the same genesis head. **No duplicate
genesis.** The step log's acyclicity checks passed.

## Scope kept

Genesis only. No mandate, policy, credential, issuance, approval,
or signing activity beyond the bootstrap's own step-4 record;
nothing was submitted anywhere; nothing left the machine.

## Forward statement

This genesis stands on persistent storage at
`/home/hatch/covenant-lab`, preserved as the as-found examination
target for the qualifier's Q3-D examination of this candidate —
the position the first candidate's genesis could not hold, because
its state root sat on the ephemeral overlay. The re-qualification
submission @ book `69fabc6` is corrected to this candidate and this
genesis by
`strategy/COVENANT-STAGE3-REQUALIFICATION-ADDENDUM-2026-12-29.md`,
and the courier by
`strategy/COURIER-ASTRA-COVENANT-STAGE3-REQUALIFICATION-CORRECTED-2026-12-29.md`.
Stage 3 remains BLOCKED, NOT QUALIFIED until the qualifier rules.
Stages 4–5 NOT AUTHORIZED. MCP authorizations NONE.
