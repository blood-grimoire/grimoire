# Covenant — Bootstrap Genesis Record (Steps 5–6 Executed)

**Date:** 2026-12-29
**Act recorded:** execution of bootstrap steps 5–6 — genesis
records and initial continuity — on the real laboratory
surfaces, under the approved candidate manifest. Bootstrap is
now COMPLETE, steps 1–6.
**Executed:** 2026-12-29 12:14 PT (20:14 UTC), on Mike
Mingucci's word (Blood Grimoire chat, 2026-12-29 12:12 PT, tap
+ confirming text): **"Execute bootstrap steps 5–6 — genesis +
continuity on the lab surfaces."**

## 1. Authority chain

- **Stage 2 release** (book `5bb7e9c`): confined offline
  profile; laboratory credentials only; nothing submitted to
  any ledger; no operational credentials. The release ended at
  the 2F filing (book `120726d`, per D2-S04); this execution
  stands on the approval and the execution word below, not on
  any tail of the release.
- **Candidate-manifest approval** (bootstrap step 4): Mike
  Mingucci, 2026-12-29 11:49 PT; record at book `cf2096a`
  (`strategy/COVENANT-CANDIDATE-MANIFEST-APPROVAL-2026-12-29.md`).
  Approved object: `CANDIDATE-MANIFEST-2F.json`,
  covenant-framework @ `e89b6bc`, manifest digest
  `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`,
  run binding: laboratory run
  `d9075f15721d4aac8b8d410f9ffb2f06`, anchor public identity
  `66bcc5c9be181cf385e7747b9b478dd8179ce98a6962f7479164578eaf76fbda`
  (key id
  `8d35ae1546d6d646130242280d3f83cd54ccce4ac13879b76ed176f1f09920ac`).
- **Execution word:** as quoted above, 2026-12-29 12:12 PT —
  scoped to steps 5–6 on the laboratory surfaces.

## 2. Pre-write verification and preconditions

- **Manifest verify, re-run immediately before any write**
  (the candidate manifest tool's qualifier path, against the
  committed tree and the book at origin/main): all three
  checks OK — *manifest digest recomputes from the filed
  bytes; whole manifest regenerates identically from the
  committed tree + run binding; component tree digests
  recompute (verify_tree)* — **VERIFY: OK**, digest
  `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`.
  Had this not returned OK, the execution would have stopped
  before any write.
- **Identities:** all nine laboratory identities
  (`covenant-operator` … `covenant-approver`) present in this
  session; identities bind by name. No provisioning run was
  needed.
- **Steps 1–2 state intact:** the operator's anchor-identity
  record names exactly the manifest's run binding (run id,
  public key, key id as in §1). A keeper identity check
  before genesis reported the anchor key pre-existing
  (`key_created: false` — step 1 was milestone 2A's), with
  0 complete records and covered position 0.
- **No prior genesis:** before the run, no `anchor.log`, no
  `floor.log`, and no `continuity.json` existed on the real
  surfaces. The driver asserted each absence and would have
  refused to re-run over existing genesis state.

## 3. Construction

Steps 5–6 were executed with the 2A bootstrap machinery's own
construction — the keeper-pair spawn of
`realprofile.trustroots.bootstrap` and the step-5/6 record
shapes of its six-step sequence — with exactly the
substitutions the real run dictates: the real surfaces (not a
scratch tree); the **approved candidate manifest** as the
step-3 product the genesis binds; and **Mike's real, book-filed
approval (§1) as the step-4 input**. No simulated approval
exists anywhere in this run; no `approval.json` was written
to any real surface. The step log's acyclicity checks passed
(step 5 consumes only the approved manifest digest, the
COVREV1 entry digest, and the release-record digest; step 6
consumes only the step-5 head digest).

## 4. Step 5 — genesis

The genesis event (canonical form; the chain digest is
`SHA-256("COVGENESIS1" ‖ canonical(event))`):

```json
{"anchor_public_identity":"66bcc5c9be181cf385e7747b9b478dd8179ce98a6962f7479164578eaf76fbda","covrev1_entry_digest":"a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e","event_seq":0,"kind":"genesis","manifest_digest":"1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7","run_id":"d9075f15721d4aac8b8d410f9ffb2f06","stage2_release_record_sha256":"20b6e9ac585d78a3509a8ddaea46a5a7397204668366ca34d003d70923f26625"}
```

- **Genesis chain digest:**
  `3f57ba4540b2ec999d08401c946ce880a8f65f49e990e925034c061b1f744ee9`
- **Genesis head record** (anchor keeper, anchor_seq 1,
  event_seq 0, prev_anchor_digest = zero digest):
  anchor_digest
  `e33300ce74f509a678730ea41aa9f11ad4e149119f26e07a1c8c2ee5e0c1b540`;
  signature
  `d4ad19b53d3756ad70fd7f5ae6b866196c06133579830fc3bcf417638a9b7335dd3126361c3f1ed3f13fe757b8038d5c9aae5a7c147ae289055614fdf518ec0b`.
- **Acknowledgment path, exercised inside the append:** the
  floor keeper verified the head record against the
  manifest-bound anchor public identity, appended its floor
  record (checked write + fsync) and only then acknowledged:
  `advanced: true`, floor_seq 1, floor_digest
  `cec635fb9a1959afa1d1858ea76ade8977153f6283999f50bfd991c85a50dac6`,
  covering anchor_seq 1 / anchor_digest `e33300ce…b540`. The
  anchor keeper acknowledged the genesis append only after
  that floor acknowledgment returned.
- **Surfaces written:**
  - `/var/lib/covenant-lab/covenant-anchor/anchor/anchor.log`
    — 437 bytes, sha256
    `ea937f6ab3a0a183a4497250bd832df4f6637b14311c2b6ff035421568687a04`,
    owned by `covenant-anchor`, mode 0600; exactly 1 record,
    no torn tail.
  - `/var/lib/covenant-lab/covenant-operator/floor/floor.log`
    — 293 bytes, sha256
    `f00e06ad5a5f7be02af5d467f6c3762df4d6c2d280c80f832c8dc19857e3057e`,
    owned by `covenant-operator`, mode 0600; exactly 1 record
    (floor_seq 1, prev_floor_digest = zero digest), no torn
    tail.

Each step was durable before the next: keeper write + file
fsync + directory fsync, then floor append + fsync, then the
acknowledgment, then step 6.

## 5. Step 6 — initial continuity record

Written out-of-band by the operator, after the genesis
acknowledgment, to
`/var/lib/covenant-lab/covenant-operator/bootstrap/continuity.json`
(mode 0600; 491 bytes; file sha256
`6c9dfe57bc4691fad57ee0fb3872aedaa5f477aa2a9b5bfb3220a2f19afa1d10`):

- record: initial continuity record (bootstrap step 6,
  COV-EVD-11 shape)
- run_id: `d9075f15721d4aac8b8d410f9ffb2f06`
- anchor_seq: 1
- anchor_digest:
  `e33300ce74f509a678730ea41aa9f11ad4e149119f26e07a1c8c2ee5e0c1b540`
- basis: the anchor genesis head of step 5, established
  out-of-band by the operator under Mike's recorded approval
  of the candidate manifest (book `cf2096a`) and his
  execution word of 2026-12-29 12:12 PT, before the candidate
  first runs.

An execution status was also written to the operator
bootstrap surface as `bootstrap-genesis.json` (1,512 bytes).
The step-4-era `bootstrap-status.json` was **not** rewritten:
it remains `prepare()`'s historical record of the parked
state, and is superseded by `bootstrap-genesis.json` and by
this record.

## 6. Restart + reconciliation pass

Immediately after genesis, a fresh keeper pair was spawned
on the real surfaces, checked, and shut down:

- **Anchor keeper status:** ok; refusal: none; suspended:
  none; complete_records: 1; **covered: 1**; head =
  (anchor_seq 1, `e33300ce…b540`) — the genesis head,
  unchanged; torn tail: none. Startup reconciliation
  re-established the covered position through the floor
  channel: the floor's position reproduced the log head
  exactly, so nothing was re-presented and nothing was
  appended.
- **Floor position:** floor_seq 1, anchor_seq 1,
  anchor_digest `e33300ce…b540`, floor_digest
  `cec635fb…ac6` — agrees with the keeper, unchanged; torn
  tail: none.
- **Readback:** the keeper's `records` readback returned
  exactly the genesis head record; its signature verifies
  host-side under the manifest-bound anchor public identity.
- **Host-side re-read (independent of the keepers):** both
  logs re-parsed from disk — 1 record each, 0 torn bytes;
  the head record's digest + signature verify; the floor
  record's digest verifies; both name the same genesis head.
- **No duplicate genesis:** after the full stop/restart
  cycle each log still holds exactly one record. Genesis
  survived the restart exactly once.

## 7. Scope kept

Nothing beyond genesis/continuity establishment was
performed: no mandate, policy, credential, issuance,
approval, or signing activity; no §12 sequence; no demo. No
Stage 3 work. Nothing was submitted to any ledger and nothing
left the machine. No secret material appears in this record;
the anchor key never left the anchor keeper's custody surface
(it signs head records only, and grants no transaction-signing
authority).

**Note for the qualifier:** the 2A battery's real-surface
check (S6) asserted the parked state's preconditions — no
continuity record, status at AWAITING APPROVAL. Those
preconditions belonged to the parked state and no longer
hold, by design of this execution; re-running `prepare()`
against the real surfaces would rewrite `bootstrap-status.json`
to the step-4 form and must not be mistaken for the current
state, which is this record and `bootstrap-genesis.json`.

## 8. State going forward

- **Bootstrap: COMPLETE, steps 1–6.** The candidate stands
  on the laboratory surfaces under the approved manifest, in
  the confined offline profile: anchor head at anchor_seq 1
  (genesis), floor covering it, continuity established
  out-of-band.
- **Stage 3: HOLD.** It still requires its own authorization
  from Mike and a qualifier named by Mike, independent of
  the builder — both outstanding.
- **Still NOT RUN:** the §16.4 live testnet demonstration
  and the live-endpoint freshness qualification — live-profile
  matters, not closed by anything in this record.
- Stages 4–5 NOT AUTHORIZED; MCP authorizations NONE.
