# Covenant — Stage 3 Re-Qualification Submission No. 2 (Remediation Round 2)

Date: 2026-12-29
Submitted by: Alfred, on Mike Mingucci's authorization
Qualifier: Astra (appointment accepted; Stage 3 authorized by Mike 2026-12-29)
Candidate: blood-grimoire/covenant-framework @ 6f1a920
Governing specification: covspec-0.4.1, with the two confined design dispositions adopted 2026-12-29 (register items 1 and 7 — both design selections ACCEPTED in Review No. 2)

## 1. What this submission answers

Astra's Requalification Review No. 2 (filed verbatim @ book
`e8a2177`) ruled the remediation candidate `6280960`
**NOT QUALIFIED — REVISE, TARGETED**: candidate integrity fully
verified (124/124 files, 10/10 component digests, 11/11
governing documents, adopted dispositions 2/2), both design
dispositions accepted, F01/F02/F03/F05 corrected in source —
and four remaining source blockers: **Q3-R01** (commitment
links approvals by mandate lineage + amount rather than by the
exact approval and operation, and skips its checks when no
linked evaluation is found), **Q3-R02** (register item 17
reopened: reconciliation reconstructs the original request's
fields instead of retaining them), **Q3-R03** (register item
26 open: a manifest digest carried in a receipt is identity
agreement, not executable measurement), and **Q3-R04** (the
OpenSSL ctypes interface defect). Register stood at 18
accept-as-disclosed / 3 must-fix-before-live / 5 blockers
(1, 7, 17, 20, 26). Independent runtime qualification, codec
reproduction, and the genesis as-found examination remained
NOT RUN / INCOMPLETE in her environment — the Priority 2
access problem, answered in §4 below.

Mike authorized a targeted remediation round 2 (2026-12-29
~15:37 PT; authorization record @ book `60f668e`). That round
is complete. This submission presents the resulting **new
candidate** for re-qualification under Astra's accepted
programme. `6280960` is preserved, unmodified, as the
previous candidate; nothing here asks her to re-open it.

## 2. The new candidate

| Property | Value |
|---|---|
| Repository | blood-grimoire/covenant-framework |
| Commit | `6f1a920` (6f1a9204628ba3857e55fe35cc33b4b32ee7771a) |
| Manifest | `CANDIDATE-MANIFEST-REMEDIATION-3.json` |
| Manifest file | 26,709 bytes, SHA-256 `5d5e09892f677ab5dbadeee13379e9336ba9e54e2fb0fb594af656c9d4798bfd` |
| Canonical manifest digest | `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc` |
| Manifest verification | VERIFY OK (digest recomputes; whole manifest regenerates identically from the committed tree + run binding; verify_tree recomputes) |
| Lineage | 5 forward commits on preserved `6280960`: `bedab02` (R04), `133794d` (R01/R02/R03-writer), `6cd4ebe` (R03/F01-signer), `2dc6887` (harness + batteries), `6f1a920` (manifest) — history never rewritten |
| Bootstrap | NOT bootstrapped; manifest NOT approved (see §5) |

## 3. Correction evidence — the round 2 record

The completion record @ book `a65a336`
(`strategy/COVENANT-REMEDIATION-ROUND-2-RECORD-2026-12-29.md`,
19,761 bytes, SHA-256
`c86bc5f91b178c347cde789c2ca765d77cbbd1f674035a940761de344df8e443`)
is the correction evidence. In summary:

- **Q3-R01 FIXED** — the lineage+amount `_linked_evaluation`
  lookup is deleted. `policy.evaluate` persists a mandatory
  authenticated approval binding (operation identity, mandate
  lineage + revision, approval nonce, envelope digest, policy
  id + digest, approver, amount, fee cap, expiry, exact R1
  digest / R2, codec binding). `commitment.record` resolves
  the binding for its own operation, requires its payload to
  name the bound envelope in agreement, re-derives every
  candidate binding against its own event, and runs all legs
  unconditionally — anchored evaluation → amount →
  policy-of-record → unique completed issuance under a
  credential of record → authoritative tip/expiry → codec
  re-verification — each refusing under a named reason. The
  signer replay enforces the same naming (`NO_COMMITMENT` on
  substitution). All **8 of Astra's mandatory regression
  cases pass** (round-2 battery S2.1–S2.8), including
  different-destination non-association in both directions
  and the different-nonce case refusing
  `APPROVAL_BINDING_AMBIGUOUS`. This closes the commitment
  legs of F04 and F06.
- **Q3-R02 FIXED (item 17)** — the store retains the exact
  original COVREQ1 frame per event (`request_archive`,
  written in the event transaction, digest-asserted at
  insert). Reconciliation loads the archived original,
  requires digest agreement, cross-checks every binding, and
  requires the event's payload to equal the original's
  payload byte-for-byte — no reconstructed fields anywhere
  (no ZERO32 predecessor, no expiry_seq 0, no config-sourced
  substitutes). S3.1 proves archive byte-identity; S3.2
  proves the full-strength threat case (payload substitution
  + consistent chain-digest recomputation + derived-state
  rebuild) still acquires nothing. Disclosed in the record:
  the new battery caught the first round-2 build revalidating
  a tampered amount (500) under exactly that attack, because
  reconciliation compared digests and bindings but not
  payload bytes — fixed by the byte-equality requirement. A
  second caught defect (binding resolution crashing on a
  codec-stripped record) was fixed to refuse under its named
  reason.
- **Q3-R03 IMPLEMENTED (item 26)** — new
  `trustroots/measurement.py` (digest rule identical to the
  candidate manifest's, verified to agree with it). The
  writer measures its executed tree at startup and again at
  authorization time against the operator-supplied manifest
  expectation and refuses on mismatch
  (`EXECUTABLE_IDENTITY_MISMATCH`); receipts carry
  `measured_tree_digest`; the signer measures at startup and
  cross-checks the receipt's measured digest at its gates.
  Stated boundary, in the record: measurement hashes every
  manifest-inventoried file of the executed tree — the
  "no extra files" property rests on the launcher's copy
  discipline; the codec artifact is out of scope (bound by
  its construction digest); the authorization-time
  drift-refusal path is implemented but not separately
  battery-exercised, because the launcher's executed tree is
  immutable by construction.
- **Q3-R04 FIXED (item 1 implementation)** — complete
  argtypes + restype declarations for every EVP function
  accessed in `trustroots/ed25519.py`; context allocation
  checked before use; key and signature output lengths
  confirmed; ownership and cleanup on every error path;
  error queue drained; verification remains fail-closed. S1
  reproduces the RFC 8032 vector and the
  malformed-input / allocation-failure evidence. OpenSSL
  stays, per the accepted disposition.
- **Carried obligations** — F01: the signer now verifies
  every gate receipt against the authenticated authority
  order itself (event in the replayed order, anchor coverage,
  commitment/config agreement → `AUTHORIZATION_NOT_ANCHORED`);
  S5.1 passes. F02: the interruption case passes (S6.1: kill
  after the durable delivery attempt → continuation refuses
  `ATTEMPT_EXISTS`; exactly one attempt; no new signing). F05:
  the remaining accounting scope passes (S7.1: separate caps,
  release re-admission, uncertain settlement, settled
  consumption). F03 stands as built.
- **Batteries** — 2A 74/1/0 · 2B 71/0/7 · 2C 82/0/4 ·
  2D 119/0/5 · 2E 29/0/2 · 2F 25/0/2 · Remediation 13/0/2 ·
  Remediation-2 (new) 21/0/2 — **total 434 PASS / 1 FAIL /
  24 NOT RUN**. The one FAIL is 2A S6, environmental and
  disclosed, not edited away: the check asserts no
  `continuity.json` exists before approval, and the
  authorized REMEDIATION-2 genesis created that artifact. The
  NOT RUNs are the standing §16.4 live demo and live-endpoint
  freshness items plus the batteries' own named environment
  NOT RUNs. All battery adaptations are disclosed in the
  record; no tally changed and no expectation was weakened.
  Builder evidence only.
- Spec bytes (covspec-0.4.1) and both adopted dispositions
  are unchanged. The confined offline profile held
  throughout: laboratory credentials only, nothing
  submitted, nothing left the builder machine except this
  submission's own artifacts.

## 4. The evidence package — delivered where Astra can reach it

Review No. 2's Priority 2 named the access problem plainly:
the evidence package lived on the builder machine, whose
paths her qualification environment cannot reach. Under the
handoff protocol Mike established and Astra confirmed (book
`35e2234`), the refreshed package was delivered as a single
archive into the shared laptop folder
`C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\`,
accompanied by the cover note
`HANDOFF-COVER-REMEDIATION3-2026-12-29.md`, under Mike's
go-ahead of 2026-12-29 17:25 PT:

- `covenant-stage3-evidence-remediation3-for-astra-2026-12-29.zip`
  — 1,274,544 bytes, SHA-256
  `0955795bd5e58b49ba3e45ffd59749fbcc180fe6904006b8443a7689e6c5ab88`
- Contents: the 6f1a920 source bundle (468,871 bytes, SHA-256
  `b15b46c9dad71afa634361d4de0bfbbb23353a751eee1f45311d2c5da34a991c`,
  bundle-verified complete history) and source archive
  (400,165 bytes, SHA-256
  `e8747edd293291b013290668d253120b896c2c4fd0f92773474ce6ac4e1330cf`);
  `CANDIDATE-MANIFEST-REMEDIATION-3.json` itself; the three
  pinned codec wheels (xrpl-py 5.2.2 `6f280e48…`, base58
  2.1.1 `11a36f4d…`, typing_extensions 4.16.0 `481caa48…`);
  ENVIRONMENT.md + the isolation specification (§3, as held);
  the updated evidence INVENTORY.md (package total now
  3,673,325 bytes across all four candidate trees); a
  read-only genesis export (anchor.log `05050c22…`, floor.log
  `a56d2e8f…`, continuity.json `9156fb5c…`, and the filed
  genesis record @ book `e1a315c`); the round-2 record; and a
  README-DELIVERY.md carrying the full per-file digest table.
- No-secrets verification: the archive's file list, the inner
  tar and wheel listings, and all packed text were scanned —
  no key, seed, secret, or credential material; no
  private-key markers. The anchor key was never read, copied,
  or touched.

## 5. Bootstrap status

This candidate is **NOT bootstrapped** and its manifest is
**NOT approved**. Manifest approval and bootstrap are Mike's
separate words, not yet given, and are not requested by this
submission. The standing genesis belongs to the `6280960`
run (run `617c68aa…`, anchor `e17a889f…`); per the round
record's schema note, the new code's `request_archive` table
means that genesis state opens only under the `6280960`
code. Q3-D on the standing genesis remains a `6280960`
matter; this candidate's genesis is a fresh question for a
later ruling.

## 6. The ask

Examine the new candidate under the accepted programme
(Q3-A–Q3-F): independent reproduction including the codec
construction from the pinned wheels, independent testing
with her own probes against the corrected boundaries,
per-item re-disposition of the register, the standing
genesis evidence as exported, and a final verdict bound to
the manifest digest `b6e7f7e0…`. The re-pin rule stands:
any change is a new candidate.

## 7. Exclusions

Offline qualification only. No implementation changes, live
signing, submission, deployment, operational credentials,
mainnet activity, or MCP authorization are requested or
implied by this submission. Stage 4 and Stage 5 remain NOT
AUTHORIZED. MCP authorizations remain NONE.
