# Covenant — Remediation-4 Genesis Record (Bootstrap Steps 4–6)

Date: 2026-12-29
Candidate: blood-grimoire/covenant-framework @ `1d303ba`
Manifest: CANDIDATE-MANIFEST-REMEDIATION-4.json, canonical digest
`86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70`
Seat: covenant-x86-1 (Oracle Always Free, VM.Standard.E2.1.Micro,
x86-64, Ubuntu 24.04)
State root: `/home/hatch/covenant-lab-r3` (on the seat)
Steps 1–3 and the reproduction run:
`strategy/COVENANT-REMEDIATION4-ORACLE-X86-RUN-RECORD-2026-12-29.md`
(book `4f665b3`)
Approval (step 4):
`strategy/COVENANT-REMEDIATION4-MANIFEST-APPROVAL-2026-12-29.md`
(book `8fb8fe1`)

## Approval and execution authority (step 4)

Mike's approval and execution word, Blood Grimoire chat,
2026-12-29 23:06 PT, tap + confirming text, given against Alfred's
report stating the full manifest digest:

> "Approve REMEDIATION-4 manifest 86ece35a… and run genesis on
> covenant-x86-1"

The digest as stated and approved:
`86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70`.

Step 4 was recorded as the sequence's own step-4 input: the
approval record digest is
`50a9c4b299e60d8e6f3f25164c444f19fb77153064b1d1aa33d328c6824063d2`,
computed over the record carrying Mike's quoted words, the
manifest digest, the run id, and the approval record's book
commit (`8fb8fe1`). No `approval.json` was written to any real
surface; no simulated approval exists in this run.

## Pre-write verification

Immediately before any write, the candidate manifest was
re-verified on the seat over the committed tree: file SHA-256
`6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139`
(matches the approved file); all three checks OK (digest
recomputes from the filed bytes; whole manifest regenerates
identically from the committed tree + run binding; verify_tree
recomputes) — **VERIFY: OK**; **TREE VERIFY: OK**.

Preconditions asserted: `bootstrap-status.json` stood at
AWAITING APPROVAL (bootstrap step 4) for run `eaddb8cf…`; no
`anchor.log`, no `floor.log`, no `continuity.json`, and no
`bootstrap-genesis.json` existed at the root. The keeper precheck
reported the step-1 anchor key pre-existing (`key_created:
false`), 0 complete records, covered position 0, and the public
identity exactly the manifest binding.

## Genesis (step 5) — executed 2026-12-30 07:10 UTC

The genesis event binds: the approved candidate manifest digest
`86ece35a…`; the COVREV1 entry digest `a1acec7a…`; the anchor
identity `8b2ad796…`; laboratory run
`eaddb8cf45c4413391f3574c9067c246`; and the Stage 2 release-record
SHA-256 `20b6e9ac…`.

- **Genesis chain digest:**
  `5565a807689cf201635f37edfadcb4327c0c667af1e70267b06e81ba28b57a9e`
- **Genesis head:** anchor_seq 1, event_seq 0, prev = zero digest,
  anchor_digest
  `c655e8930f56536da09ed5422b0f33a269b5e9239cd83cb69d223631edb99965`,
  signature
  `d640cfe5ff4194089aa0dc4b5e5b7dc896222d7a56bd4a2dfba2dbd0807f7825d6d60e9002072e46b074162fdc0830d294f29b056357f6091e225a9acc15b207`
- **Floor:** floor_seq 1, prev = zero digest, floor_digest
  `4cf1f05e01471616fc572e36858fa0178f3ba38c58a7b85f7b6d010898c4afb3`,
  covering anchor_seq 1 / `c655e893…`. The append response
  already carried the floor acknowledgment (`advanced: true`) —
  floor coverage landed before the anchor keeper acknowledged,
  in the design's order.

Surfaces:

| File | Bytes | SHA-256 | Notes |
|---|---|---|---|
| `/home/hatch/covenant-lab-r3/covenant-anchor/anchor/anchor.log` | 437 | `03c21222ae0d59eb747b9c7a9ebb6dd0b028140e73f21c5c3f8d0ba15d7cee94` | owner `covenant-anchor`, mode 0600, exactly 1 record, no torn tail |
| `/home/hatch/covenant-lab-r3/covenant-operator/floor/floor.log` | 293 | `79c08408bf206003c9012e95e0566af19d824b0a9e16b156db60aa4267e8a85a` | owner `covenant-operator`, mode 0600, exactly 1 record, no torn tail |
| `/home/hatch/covenant-lab-r3/covenant-operator/bootstrap/continuity.json` | 484 | `61f9066186c3fdd1895d06460100f1226c9e305756c462904524d24a467889fa` | mode 0600; cites run `eaddb8cf…`, anchor_seq 1, anchor_digest `c655e893…`, basis = Mike's recorded approval + execution word of 2026-12-29 23:06 PT (book `8fb8fe1`) |
| `bootstrap-genesis.json` (execution status) | 4,278 | `e0ee8c1b85679bbd0da4c83e5c997d02d7f2c24772e4c7e325110507306d295a` | `bootstrap-status.json` was not rewritten — it remains prepare()'s parked-state record, superseded |

## Continuity and restart (step 6)

Restart + reconciliation with a fresh keeper pair: anchor status
ok, refusal none, suspended none, complete_records 1, **covered
1**, head unchanged at (1, `c655e893…`), no torn tail; the
records readback returned exactly the genesis head record.
Host-side re-read, independent of the keepers: both logs re-parse
at exactly 1 record each, 0 torn bytes; the head digest
recomputes and its signature verifies under the manifest-bound
identity `8b2ad796…`; the floor digest verifies; both name the
same genesis head. **No duplicate genesis.** The step log's
acyclicity checks passed.

## Scope kept

Genesis only. No mandate, policy, credential, issuance, approval,
or signing activity beyond the bootstrap's own step-4 record;
nothing was submitted anywhere. The anchor private key never left
the anchor keeper's custody surface — it was never read or
exported, and it signs head records only.

## Standing genesis preserved

The `6280960` genesis on the builder VM (`/home/hatch/covenant-lab`)
was not touched by this execution. At its close, its three
surfaces re-verified byte-identical to the filed genesis values:
anchor.log
`05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee`,
floor.log
`a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910`,
continuity.json
`9156fb5ca57234e38625a044d2ef43fe77e5f84f4ea85f250a49bc06f1cc7d25`.

## Forward statement

Bootstrap for the REMEDIATION-4 line is COMPLETE, steps 1–6.
This genesis stands on covenant-x86-1 at
`/home/hatch/covenant-lab-r3`, preserved as the as-run examination
position for the qualifier's examination of this candidate.
Stage 3 remains BLOCKED, NOT QUALIFIED until the qualifier rules.
Stages 4–5 NOT AUTHORIZED. MCP authorizations NONE.

Evidence: the genesis evidence set (copies of the four surfaces,
the execution and restart-verification outputs, and the manifest
verification log) is preserved on the builder VM at
`~/workspace/covenant-evidence-response/remediation4-oracle-x86-run-2026-12-29/genesis/`;
the returned copies hash identically to the on-seat measurements
recorded above.
