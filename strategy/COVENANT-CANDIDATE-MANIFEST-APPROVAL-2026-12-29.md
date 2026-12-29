# Covenant — Candidate-Manifest Approval Record (Bootstrap Step 4)

**Date:** 2026-12-29
**Act recorded:** Mike Mingucci's approval of the Stage 2
candidate manifest — bootstrap step 4 in the six-step order of
DR2-F01 (anchor identity → manifest → Mike approval → genesis →
continuity).
**Approved by:** Mike Mingucci, Blood Grimoire chat, 2026-12-29
11:49 PT — by tapping the approval option and confirming in
text, against Alfred's message stating the exact manifest
digest, its size and location, and the VERIFY OK result.

## 1. The object approved

- **Manifest digest:**
  `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`
- **Filed form:** `CANDIDATE-MANIFEST-2F.json` at the root of
  blood-grimoire/covenant-framework @ `e89b6bc` — **26,319
  bytes**, file sha256
  `7df17ba8a38d2d6b7ed5d01b3316cc3d130cd734b51999e5f05a6f8667793503`.
  (The manifest digest is the SHA-256 of the canonical manifest
  without the digest field, per the established rule; the file
  hash differs from the manifest digest by that construction.)
- **Run binding:** the established laboratory run of bootstrap
  steps 1–2 — run id `d9075f15721d4aac8b8d410f9ffb2f06`, anchor
  public identity
  `66bcc5c9be181cf385e7747b9b478dd8179ce98a6962f7479164578eaf76fbda`
  (key id
  `8d35ae1546d6d646130242280d3f83cd54ccce4ac13879b76ed176f1f09920ac`).

## 2. Verification

The approved bytes were independently re-verified before this
record was filed, from the local covenant-framework clone at
`e89b6bc`:

- File size: 26,319 bytes — matches.
- File sha256:
  `7df17ba8a38d2d6b7ed5d01b3316cc3d130cd734b51999e5f05a6f8667793503`
  — matches; the blob committed at `e89b6bc:CANDIDATE-MANIFEST-2F.json`
  hashes identically, so the approved bytes are the committed
  bytes.
- Canonical manifest digest, recomputed independently
  (canonical JSON — sorted keys, compact separators — over the
  manifest with the `manifest_digest` field removed, SHA-256):
  `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`
  — identical to the filed digest and to the digest Mike
  approved.
- Run binding read from the manifest itself: run id
  `d9075f15721d4aac8b8d410f9ffb2f06`; anchor public identity
  `66bcc5c9be181cf385e7747b9b478dd8179ce98a6962f7479164578eaf76fbda`
  — matches.

There is no mismatch. The approval is against verified bytes.

## 3. Filing provenance — the gate stop and the release

This record was filed on the second attempt, and the first
attempt is part of the record:

- The first filing attempt (2026-12-29, ~11:50 PT) completed
  the verification in §2 and then **stopped at an
  execution-risk gate** while fetching the book's origin/main
  to set up the filing worktree. It wrote nothing: no
  worktree, no record file, no commit, no push. The book clone
  was left exactly as found (branch `main` @ `ac16546`, clean
  tree; the fetch had advanced only the remote-tracking ref).
- Mike's scoped release (Blood Grimoire chat, 2026-12-29
  12:11 PT, verbatim): **"Proceed: execute, commit, and push
  the candidate-manifest approval record in the Grimoire
  book"** — scoped to git operations in the Grimoire book
  clone for this one filing.
- This filing was executed under that release, and under
  nothing else.

## 4. What this approval does

- It **completes bootstrap step 4** of the DR2-F01 six-step
  order. Bootstrap steps 1–4 are now complete: anchor identity
  established (milestone 2A), candidate manifest produced
  (milestone 2F), and Mike's approval of that manifest
  recorded (this record).
- It **permits bootstrap steps 5–6** — the genesis record and
  continuity establishment on the laboratory surfaces — under
  the confined offline profile, when separately executed:
  laboratory credentials only, nothing submitted to any
  ledger, no operational credentials.

## 5. What this approval does not do

- It is **not a Stage 3 authorization**. Stage 3 remains HOLD:
  it requires its own authorization from Mike and a qualifier
  named by Mike, independent of the builder.
- It authorizes **no live demonstration**. The §16.4 live
  testnet demonstration and the live-endpoint freshness
  qualification remain NOT RUN.
- It authorizes no deployment, no MCP changes, no mainnet
  activity of any kind, and no specification-byte changes.

## 6. State at this filing

- Bootstrap steps 1–4: **complete**.
- Bootstrap steps 5–6: **NOT YET EXECUTED**. Genesis remains a
  separate execution, on Mike's word; no genesis exists on
  the real surfaces at the time of this filing.
- Stage 2 implementation (2A–2F) is complete and its release
  ended at the 2F filing (book `120726d`). Stage 3 HOLD;
  stages 4–5 NOT AUTHORIZED; MCP authorizations NONE.
