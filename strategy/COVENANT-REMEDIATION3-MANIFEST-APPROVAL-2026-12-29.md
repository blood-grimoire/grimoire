# Covenant — Remediation-3 Candidate-Manifest Approval Record (Bootstrap Step 4)

**Date:** 2026-12-29
**Act recorded:** Mike Mingucci's approval of the Remediation-3
candidate manifest — bootstrap step 4 in the six-step order of
DR2-F01 (anchor identity → manifest → Mike approval → genesis →
continuity).
**Approved by:** Mike Mingucci, Blood Grimoire chat, 2026-12-29
19:37 PT — "gl on 3", given against the standing open decision
Alfred had named repeatedly in that conversation: approval of
CANDIDATE-MANIFEST-REMEDIATION-3.json and bootstrap of candidate
covenant-framework @ `6f1a920`.

## 1. The object approved

- **Manifest digest:**
  `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`
- **Filed form:** `CANDIDATE-MANIFEST-REMEDIATION-3.json` at the
  root of blood-grimoire/covenant-framework @
  `6f1a9204628ba3857e55fe35cc33b4b32ee7771a` — **26,709 bytes**,
  file sha256
  `5d5e09892f677ab5dbadeee13379e9336ba9e54e2fb0fb594af656c9d4798bfd`.
  (The manifest digest is the SHA-256 of the canonical manifest
  without the digest field, per the established rule; the file
  hash differs from the manifest digest by that construction.)
- **Run binding:** laboratory run
  `617c68aa1734448a982b42c5f6462854`, anchor public identity
  `e17a889f02a63adbca525af6f0912113895e896236f0d6e990f02906461ed3a0`
  (key id
  `ed8f3d4ec9f6d250aa109c2da7cbf54a7dd07a2f3cd03d7ea67e493115cc9414`).

## 2. Verification

Immediately before this filing (2026-12-30T03:42Z), the manifest
was re-verified over the committed candidate tree at `6f1a920`
with the candidate's own tool
(`realprofile.trustroots.candidate_manifest verify`):

- File size: 26,709 bytes — matches.
- File sha256:
  `5d5e09892f677ab5dbadeee13379e9336ba9e54e2fb0fb594af656c9d4798bfd`
  — matches the filed bytes.
- Digest recomputes from the filed bytes — OK.
- Whole manifest regenerates identically from the committed tree
  + run binding — OK.
- Component tree digests recompute (verify_tree) — OK.
- **VERIFY: OK.** Manifest digest:
  `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`.

There is no mismatch. The approval is against verified bytes.

## 3. Scope of the approval

The approval covers this manifest and the confined laboratory
bootstrap of this candidate. It does **not** authorize Stages
4–5, any live signing or submission, any network activity, any
deployment, or any MCP change. MCP authorizations remain NONE.

## 4. Bootstrap execution — see the companion determination

Bootstrap steps 5–6 were **not** executed under this approval.
The shape determination is filed alongside this record as
`strategy/COVENANT-REMEDIATION3-BOOTSTRAP-DETERMINATION-2026-12-29.md`:
the candidate's own tooling provides no bootstrap shape that
establishes a fresh genesis in its own state area while leaving
the standing `6280960` genesis surfaces byte-untouched, and the
authorization for this task was expressly conditioned on that
shape. Execution stopped before any write; no laboratory surface
was modified. Step 4 (this approval) is complete; the candidate
stands approved and unbootstrapped pending Mike's separate word
on the bootstrap shape.
