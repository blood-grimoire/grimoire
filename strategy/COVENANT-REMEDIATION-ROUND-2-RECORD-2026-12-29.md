# Blood Covenant — Targeted Remediation Round 2 Record

**Date:** 2026-12-29
**Round:** Targeted remediation round 2, against Astra's Requalification Review No. 2 (targeted), producing a NEW candidate
**Result:** Round COMPLETE. New candidate produced for a NEW qualification examination. Stage 3 remains BLOCKED, NOT QUALIFIED until Astra rules on the new candidate.

## 1. Authority

- Mike's "ready", 2026-12-29 ~15:37 PT, given on the two pending decisions Alfred had named as his to authorize (this remediation round; the evidence-delivery package as a separate workstream).
- Authorization record: `strategy/COVENANT-REMEDIATION-ROUND-2-AUTHORIZATION-2026-12-29.md` @ book `60f668e`.
- Governing verdict: Astra's Requalification Review No. 2, filed verbatim @ book `e8a2177` (`strategy/ASTRA-STAGE3-REQUALIFICATION-REVIEW-2-2026-12-29.md`): NOT QUALIFIED — REVISE, TARGETED on candidate `6280960`. Both design dispositions (item 1 OpenSSL selection; item 7 policy extension) stand ACCEPTED and were NOT changed; the specification bytes (covspec-0.4.1) were NOT changed. This round is implementation only.
- Confined offline profile observed throughout: laboratory credentials only; nothing submitted to any ledger; nothing left the machine; no live signing, network clients, deployment, or MCP changes.

## 2. Candidate

- covenant-framework @ `6f1a9204628ba3857e55fe35cc33b4b32ee7771a`, forward commits on preserved `6280960` (history never rewritten; `6280960` remains the historical candidate):
  - `bedab02a652e45c1c69b552b0bac0d2bf4b1e257` — Q3-R04 (Ed25519 ctypes interface)
  - `133794dd5ef51651a23905f06a679490215b3dd6` — Q3-R01 / Q3-R02 / Q3-R03 (authority writer, store, events)
  - `6cd4ebecd8a39898f42ddeb059d37fa0b228af20` — Q3-R03 / F01 (measurement module, signer)
  - `2dc6887815a85b37e760ae9b1ed8a79b315bbb3d` — harness approval-chain support, battery adaptations, round-2 regression battery
  - `6f1a9204628ba3857e55fe35cc33b4b32ee7771a` — candidate manifest REMEDIATION-3 + 2F manifest repoint
- New manifest `CANDIDATE-MANIFEST-REMEDIATION-3.json`: 26,709 B, file sha256 `5d5e09892f677ab5dbadeee13379e9336ba9e54e2fb0fb594af656c9d4798bfd`, canonical digest `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`; whole tree 126 files, tree digest `55cacef2353f18a980042ac4ab3ac9c602c9d0a5982403f34aadb263b0baeae9`. `verify` OK and `verify-tree` OK over the committed tree.
- Run binding: the SAME binding as REMEDIATION-2 (run `617c68aa1734448a982b42c5f6462854`; anchor public identity `e17a889f02a63adbca525af6f0912113895e896236f0d6e990f02906461ed3a0`, key id `ed8f3d4ec9f6d250aa109c2da7cbf54a7dd07a2f3cd03d7ea67e493115cc9414`).
- **NO bootstrap was performed for this candidate, and no new genesis exists.** Manifest approval and bootstrap are Mike's later, separate words. Astra's Q3-D examination of the CURRENT genesis stands on the `6280960` run (genesis chain `6a0b3e7815aa28c2c53ecb89264da75fdb92c571f60ab29f23ab797e1c5ee5a8` at `/home/hatch/covenant-lab`) and is not disturbed by this round.
- Schema note: the round adds the store's `request_archive` table, so the store schema digest changes. Stores created by older code — including the standing `6280960` genesis state — refuse to open under the new code. That is expected for a new candidate; the standing genesis remains intact and examinable by the `6280960` code that created it.

## 3. Per-finding corrections + regression evidence

### Q3-R01 (principal) — FIXED

The lineage+amount `_linked_evaluation` lookup is deleted. The binding is now created and resolved as follows:

- `policy.evaluate`, on grant, persists a mandatory **approval binding** in its disposition: the operation identity asserted in the approver's own authenticated evaluation request (the approver is the authority on what it approved; the writer verifies the assertion's form, and, when the operation already stands, that it belongs to the evaluation's lineage), mandate lineage and revision (version + state digest), approval nonce, envelope digest, policy id + digest, approver, source, amount, fee cap, expiry, exact R1 digest and R2, and the codec binding. An evaluation naming no operation (or a malformed one) creates no binding and cannot be committed under.
- `commitment.record` resolves the binding **for its operation** — never by lineage, never by amount — and additionally requires its own authenticated payload to name the bound envelope digest in agreement, so an approval granted for one operation or destination cannot be consumed by another operation's commitment even at the same amount. Every candidate binding is re-derived against its own event's payload before it is trusted (envelope digest, nonce, R2, R1 digest, codec binding, policy digest, amount).
- The legs then run **unconditionally**, in order: bound amount == standing reservation (`AMOUNT_INVALID`); policy of record == bound policy (`POLICY_SUPERSEDED`); completed issuance for the bound envelope exists and is unique (`ISSUANCE_INCOMPLETE` / `APPROVAL_BINDING_AMBIGUOUS`), under a credential of record (`CREDENTIAL_NOT_CURRENT`); authoritative tip present (`TIP_UNAVAILABLE`) and approval unexpired at it (`APPROVAL_EXPIRED`); codec binding present (`CODEC_BINDING_MISSING`) and re-verified against a fresh codec derivation over the bound R1 (`TX_MISMATCH`). The evaluation must be anchored (`EVALUATION_UNANCHORED`). There is no `if linked is not None` path; this closes F04's unconditional-checks requirement and F06's commitment leg. The complete resolved binding is persisted in the commitment's disposition.
- The signer's replay enforces the same naming from the commitment event itself: a sign request presenting a different envelope than the one the commitment consumed refuses `NO_COMMITMENT`.

Her eight mandatory regression cases (round-2 battery, section S2): reservation without evaluation → `EVALUATION_MISSING` (S2.1, both a named-but-ungranted envelope and no naming at all); evaluation without completed authenticated issuance → `ISSUANCE_INCOMPLETE` (S2.2); two equal-amount approvals under one lineage → each commitment consumes its own bound envelope, verified in the persisted bindings (S2.3); different destination, same amount → no cross-association in either direction (S2.3; constructed with a second lineage whose policy names a different destination, both approvals fully issued at the same amount); different nonce, same amount → the second fully-issued approval creates a second binding identity for the operation and the commitment refuses `APPROVAL_BINDING_AMBIGUOUS` rather than associating either by amount or recency (S2.4); missing codec binding → `CODEC_BINDING_MISSING` (S2.5, disposition stripped consistently in the store, with an untouched control chain on the same stack committing); missing authoritative tip → `TIP_UNAVAILABLE` (S2.6); expired context → `APPROVAL_EXPIRED` (S2.7) and superseded context → `POLICY_SUPERSEDED` (S2.8).

**Battery-found defect, fixed in-round (disclosed):** the first build of the resolution crashed the writer (KeyError) on the S2.5 stripped-binding record, at the binding-identity comparison. The resolution now normalizes bindings (absent keys become None) so a stripped record refuses under its named reason — above all `CODEC_BINDING_MISSING` — and never crashes the writer. S2.5 passes against the fixed build.

### Q3-R02 (item 17, reopened) — FIXED

Recovery now authenticates the ORIGINAL request. The store retains the exact COVREQ1 frame of every event in a `request_archive` table, written inside the same transaction as the event. `_insert_event` re-frames the parsed request and asserts its digest equals the event's request digest (a mismatch is an internal integrity failure inside the transaction). Reconciliation (`_reconcile_event`) loads the archived frame for the residue event — no archive, no authority (`REQUEST_ARCHIVE_MISSING` path: refused-on-reconciliation) — parses it, requires its digest to equal the event's request digest, cross-checks class/actor/generation/object/request-identity against the event record, and **requires the event's payload to equal the original request's payload byte-for-byte**. It then re-evaluates the ORIGINAL request (its own generation, expected predecessor, expiry, instance, manifest/run bindings) against current authority. No field is reconstructed: the round-1 form's ZERO32 predecessor, `expiry_seq` 0, and config-sourced substitutes are gone. Determination (recovery) records are writer-composed and are never archived or reconciled as grants.

Regression evidence (S3): the archived frame is byte-identical to the COVREQ1 the boundary sent, and reconciliation revalidates that original into authority (S3.1). The threat case beyond R7.1 (S3.2): a residue reservation's amount is substituted (400 → 500) **with** its frame and chain digest recomputed consistently, **and** the derived state rebuilt from the tampered events, so startup chain validation and derived replay-validation both pass — reconciliation still refuses it (outcome `refused-on-reconciliation`) because the retained original (amount 400) no longer matches the event record, and the operation stands unreserved.

**Battery-found defect, fixed in-round (disclosed, with chronology):** the first build of S3.2's full-strength attack **revalidated the tampered 500** — the archive cross-checks compared digests and bindings but not the payload bytes, and reconciliation applied the event's (tampered) payload. The payload byte-equality requirement above is the fix; S3.2 passes against the fixed build, and the weaker tamper forms are additionally refused earlier (payload-only tamper breaks the chain binding at startup, R7.1; payload + chain recompute without a derived rebuild fails derived replay-validation at startup — both observed during this battery's development).

### Q3-R03 (item 26) — IMPLEMENTED

The DR4-F03 obligation is implemented as executable measurement, not dispositioned. New module `realprofile/trustroots/measurement.py` measures the tree a component is actually executing from (derived from the module's own location, so inside the launcher it measures the read-only `/release` copy), using the candidate manifest's own digest rule (SHA-256 over path‖file-digest in path order); it was verified to agree with `candidate_manifest.component_digests()` over the source tree.

- The **writer** measures at startup: with an operator-supplied expectation (the approved manifest's component inventory, delivered through the configuration channel), a mismatch — or a malformed expectation — refuses before the generation grant (`EXECUTABLE_IDENTITY_MISMATCH`). It re-measures **at authorization time**, before evaluating any receipt-class request; drift refuses the intake, suspends the writer, and is logged. Every receipt's `executable_identity` now carries `measured_tree_digest` from the authorization-time measurement, alongside the manifest digest.
- The **signer** measures its own executed tree at startup against the same expectation (refuses on mismatch) and, at its gates, requires the receipt's measured digest to equal its own measurement when both are present.
- Evidence (S4): startup measurement agrees with the manifest's component digests and receipts carry the measured digest (S4.1); a corrupted expectation refuses the writer at startup (S4.2) and the signer at startup (S4.3), both `EXECUTABLE_IDENTITY_MISMATCH`.

**Stated boundary:** measurement hashes every manifest-inventoried file of the executed tree. The "no extra files" property rests on the launcher's copy discipline (fresh copy of the inventoried tree, modes normalized, remounted read-only — the launcher behavior verified in the 2A battery line), not on the measurement itself. The codec artifact is outside measurement scope: it is bound separately by its construction digest, which the manifest records. The authorization-time **drift-refusal** path is implemented but not separately exercised by a battery case: inside the launcher the executed tree is immutable by construction (read-only remount), so drift cannot be produced in-profile; the startup-refusal and cross-component agreement paths are exercised.

### Q3-R04 (item 1, implementation) — FIXED

`realprofile/trustroots/ed25519.py` rewritten. Complete `argtypes` + `restype` are declared for **every** EVP function accessed (keygen context, raw private/public key construction, key extraction, digest-sign/verify contexts and operations, and `ERR_get_error` / `ERR_clear_error`). Every allocation's result is checked before use; raw key length (32) and signature length (64) are confirmed at the boundary; ownership and cleanup hold on every error path; the error queue is drained on failure paths and at operation entry; `verify()` remains fully fail-closed (any anomaly returns False, never raises). OpenSSL itself is unchanged as the substrate (adopted disposition).

Evidence (S1): no accessed function lacks a declaration (S1.1); the RFC 8032 acceptance vector reproduces exactly (seed `9d61b19d…` → public key `d75a980182b10ab7…`, empty-message signature `e5564300…`) (S1.2); malformed inputs fail closed — tampered signature, short signature, short public key, zero public key all verify False, short seed refuses to sign (S1.3); with `EVP_MD_CTX_new` forced to fail, sign raises RuntimeError and verify returns False, and the error queue is drained afterwards (S1.4); generated key/signature lengths confirmed (S1.5).

### Carried obligations

- **F01 (remaining obligation) — exercised.** The signer now establishes every gate receipt against the authenticated authority order itself: it replays the order through its own reader and requires the receipt's event to stand in that order as a grant of the same class for the operation, with chain digest and writer generation agreeing, anchor coverage (anchor_seq + anchor_digest) agreeing with the receipt, the commitment digest agreeing where the order holds a commitment, and the configuration identity agreeing where present — any failure refuses `AUTHORIZATION_NOT_ANCHORED`. Evidence: the full fixture flow delivers with the check active on every gate, and a sign request presenting a different envelope than the commitment consumed refuses `NO_COMMITMENT` (S5.1); the round-1 receipt-field checks (R1.1–R1.3) continue to pass.
- **F02 (required interruption case) — exercised.** The signer is killed after the durable delivery attempt is recorded but before its retained state reaches delivered: the recorded attempt fences continuation absolutely — the fenced successor's continuation refuses `ATTEMPT_EXISTS`, exactly one `delivery.attempt` stands in the order, no output is produced, and the custody sign counter does not move (S6.1). Local retention never supersedes the authority order.
- **F05 (remaining scope) — exercised.** Separate applicable caps (the mandate cap refuses a reservation the policy caps would allow), unused reserve release re-admitting capacity, settlement from the **uncertain** delivery state, and settled consumption still counting against the cap afterwards (S7.1), in addition to round 1's cumulative-exposure case (R5.1, still passing).
- **F03 — as built.** No correction in this round touched the launcher's process-fact evidence path; the mandatory launcher-evidence form stands as built in round 1 (R3.1/R3.2 still passing).

## 4. Battery table (final tree, this round)

| Battery | Round-1 result | Round-2 result |
|---|---|---|
| 2A | 75/0/0 | **74/1/0** — see the S6 disclosure below |
| 2B | 71/0/7 | 71/0/7 |
| 2C | 82/0/4 | 82/0/4 |
| 2D | 119/0/5 | 119/0/5 |
| 2E | 29/0/2 | 29/0/2 |
| 2F | 25/0/2 | 25/0/2 |
| Remediation (round 1) | 13/0/2 | 13/0/2 |
| Remediation 2 (new) | — | **21/0/2** |
| **Total** | | **434 PASS / 1 FAIL / 24 NOT RUN** |

NOT RUNs are the standing ones, named in each battery: the §16.4 live testnet demonstration and the live-endpoint freshness qualification (outside the confined offline profile), and the batteries' own standing environment NOT RUNs. No battery was run in the qualifier's environment; independent runtime reproduction remains hers to perform (Q3-B).

**2A S6 disclosure (the one FAIL):** check S6 asserts that no genesis/continuity artifacts exist in the operator bootstrap surface before approval (steps 5–6 not performed). The authorized remediation-2 genesis of 2026-12-29 created exactly that artifact at the persistent root (`continuity.json`, sha256 `9156fb5ca57234e38625a044d2ef43fe77e5f84f4ea85f250a49bc06f1cc7d25`), so the assertion now fails on laboratory filesystem state. It is environmental, not a round-2 code regression: round 1's 75/0/0 predates the genesis. The check was NOT edited to force a pass.

## 5. Battery adaptation disclosures

Where an existing battery check or harness path encoded the pre-round-2 contract, it was updated; every update is listed here. No check's expected tally changed, and no refusal expectation was weakened.

- **Commitments name their bound envelope:** 2B `_commit_env`, 2E `setup_flow`, 2D D8.8, and remediation R2.1 now include `envelope_digest` in the commitment payload (the writer requires the naming; an unnamed commitment refuses `EVALUATION_MISSING` by design).
- **Evaluations name their operation:** 2D `run_tool_flow` and the D7 base payload, 2E `setup_flow`, and remediation R6.1 now carry the real operation identity in the `policy.evaluate` payload (the binding is created under that assertion). Payloads whose evaluations refuse before the binding is consulted were left as they stood.
- **Harness approval chain:** `Stack.bind_approval` builds the evaluation + authenticated issuance chain a commitment resolves; `commit_operation` binds first only for a standing, positively-reserved operation with no chain yet. Operations whose chain comes from the §12 fixture flow are marked (`_fx_bound`) so no second, ambiguous binding is created — remediation R4's mutation cases now commit through the fixture chain (previously they evaluated a second time at commit, which the corrected contract refuses once state has mutated).
- **Tip plumbing:** 2B `new_stack` and the remediation batteries' `new_stack` default the harness authoritative tip into the writer configuration (the commitment's tip leg requires it); 2B W9's kill-before-commit section reads its head position after the binding chain lands and restores the tip on respawn.
- **Manifest repoint:** 2F `FILED_MANIFEST` now names `CANDIDATE-MANIFEST-REMEDIATION-3.json` (the round-1 pattern; it named REMEDIATION-1 through round 1).
- **Round-2 battery defects found and fixed during its own development** (battery code only): build/request API corrections, the chain-digest hex encoding in the S3.2 tamper, and the S7 settlement actor/sequence corrections. The two writer defects the battery caught are disclosed in §3 (Q3-R01 crash, Q3-R02 payload equality).

## 6. Gate state

- **Stage 1 — Specification:** COMPLETE (v0.4 / covspec-0.4.1 adopted; both design dispositions ACCEPTED).
- **Stage 2 — Confined offline implementation:** design CLEAR 13/13; round-2 candidate `6f1a920` produced under its own authorization.
- **Stage 3 — Independent qualification:** BLOCKED — the new candidate is ready for Astra's examination; NOT QUALIFIED until she rules. Q3-D for the current genesis stands on the `6280960` run, undisturbed.
- **Stage 4 — Testnet activation:** NOT AUTHORIZED.
- **Stage 5 — Mainnet operation:** NOT AUTHORIZED.
- **MCP authorizations:** NONE.
- The evidence-delivery package (Review No. 2 §8 Priority 2) was authorized alongside this round and is a separate workstream; it is not part of this record.
