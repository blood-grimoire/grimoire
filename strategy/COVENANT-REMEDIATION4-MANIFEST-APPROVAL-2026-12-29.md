# Covenant — Remediation-4 Candidate-Manifest Approval Record (Bootstrap Step 4)

**Date:** 2026-12-29
**Act recorded:** Mike Mingucci's approval of the Remediation-4
candidate manifest — bootstrap step 4 in the six-step order of
DR2-F01 (anchor identity → manifest → Mike approval → genesis →
continuity) — together with his execution word for bootstrap
steps 5–6 (genesis) on covenant-x86-1, given in the same message.
**Approved by:** Mike Mingucci, Blood Grimoire chat, 2026-12-29
23:06 PT — "Approve REMEDIATION-4 manifest 86ece35a… and run
genesis on covenant-x86-1" (tap + confirming text), given against
Alfred's report of the reproduction run on covenant-x86-1, which
stated the full manifest digest and the parked step-4 state.

## 1. The object approved

- **Manifest digest:**
  `86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70`
- **Filed form:** `CANDIDATE-MANIFEST-REMEDIATION-4.json`,
  generated on covenant-x86-1 from blood-grimoire/covenant-framework @
  `1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4` — **26,711 bytes**,
  file sha256
  `6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139`.
  (The manifest digest is the SHA-256 of the canonical manifest
  without the digest field, per the established rule; the file
  hash differs from the manifest digest by that construction.)
- **Run binding:** laboratory run
  `eaddb8cf45c4413391f3574c9067c246`, anchor public identity
  `8b2ad796c357010111444c37e02feb6f6e75c3429c1254ef725b3f61866753b0`
  (key id
  `36d0bd040a3b82c51e6a5b6fd62801db63d5669a9c1f822f8597922246aa3868`).
- **Seat:** covenant-x86-1 (Oracle Always Free,
  VM.Standard.E2.1.Micro, x86-64, Ubuntu 24.04), state root
  `/home/hatch/covenant-lab-r3`.

## 2. Verification

The manifest was produced and verified on the seat in the
reproduction run recorded at book `4f665b3`
(`strategy/COVENANT-REMEDIATION4-ORACLE-X86-RUN-RECORD-2026-12-29.md`):

- `candidate_manifest verify` → **VERIFY: OK** (whole manifest
  regenerates identically from the committed tree + run binding).
- `candidate_manifest verify-tree` → **TREE VERIFY: OK**.
- The manifest copy returned to the builder VM with the run's
  evidence set hashes to
  `6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139`
  — matching the seat-generated file byte-for-byte.
- Bootstrap state on the seat at the close of that run: parked
  at step 4, AWAITING APPROVAL; no genesis artifact present;
  the anchor private key never read or exported.

Re-verification of the manifest on the seat immediately before
any genesis write is a precondition of the execution and is
recorded in the genesis record. The approval is against the
verified bytes named above.

## 3. Scope of the approval

The approval covers this manifest, the confined laboratory
bootstrap of this candidate, and — by the same word — the
execution of bootstrap steps 5–6 (genesis records and the
initial continuity record) on covenant-x86-1 under the scoped
package release Mike gave for that seat (2026-12-29 22:47 PT).
It does **not** authorize Stages 4–5, any live signing or
submission, any network activity beyond the laboratory's own
confined operation, any deployment, or any MCP change. MCP
authorizations remain NONE.

## 4. Bootstrap execution

Steps 5–6 are executed under this approval and word; the
genesis record files separately as
`strategy/COVENANT-REMEDIATION4-GENESIS-RECORD-2026-12-29.md`.
Step 4 (this approval) is complete.
