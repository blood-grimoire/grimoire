# Blood Covenant — Targeted Remediation Round 2 Authorization

**Date:** 2026-12-29
**Authority:** Mike Mingucci, Blood Grimoire chat, 2026-12-29 ~15:37 PT
**Candidate under review:** blood-grimoire/covenant-framework @ `6280960`
**Candidate manifest digest:** `39313ec791ec26c09ddde99594909981641dfb185c0de28ba9cea0a798ed9fab` (CANDIDATE-MANIFEST-REMEDIATION-2)

## Mike's authorization

At ~15:37 PT on 2026-12-29, in the Blood Grimoire chat, Mike's message in full was:

> "ready"

The word was given on the two pending decisions Alfred had named as Mike's to authorize after filing Astra's Requalification Review No. 2 and delivering its plain read:

1. A targeted remediation round 2 correcting the findings of Requalification Review No. 2 against a NEW candidate.
2. The evidence-delivery package (Review No. 2 §8 Priority 2: the actual evidence bundle through an accessible channel — source bundle, source archive, the three pinned codec wheels, environment and isolation specifications, and a read-only export of the nonsecret genesis records; NO private keys; the original genesis is NOT regenerated) — prepared as a separate workstream; noted here so the authorization covers both items Mike approved.

## Background

Astra's Requalification Review No. 2 (filed verbatim at `strategy/ASTRA-STAGE3-REQUALIFICATION-REVIEW-2-2026-12-29.md`, book `e8a2177`) returned **NOT QUALIFIED — REVISE, TARGETED** for candidate covenant-framework @ `6280960` (manifest `39313ec7…`).

Candidate integrity was verified: 124/124 files, 10/10 components, 11/11 governing documents, dispositions 2/2. Both design dispositions were ACCEPTED (register item 1, OpenSSL substrate selection; register item 7, policy request-class extension) — the design questions are closed; the implementation is not qualified. F01/F02/F03/F05 stand corrected in source (runtime NOT RUN in the qualifier's environment). The filed genesis cryptographic evidence was VERIFIED by Astra independently (anchor/floor digests recomputed; the Ed25519 signature verified against the manifest-bound key).

The review recorded four implementation blockers:

- **Q3-R01 (principal):** the commitment's approval linkage identifies an evaluation by mandate lineage + amount (`_linked_evaluation`) and skips the credential/policy/expiry checks when no evaluation is found. "An approval is identified by what it authorizes, not by how much it authorizes."
- **Q3-R02 (register item 17 REOPENED):** recovery reconciliation reconstructs request fields instead of retaining the original authenticated COVREQ1.
- **Q3-R03 (register item 26 OPEN):** the receipt-carried manifest digest is identity agreement, not executable measurement; DR4-F03 requires measurement at startup and at authorization time, or a confined disposition for an equivalent mechanism.
- **Q3-R04 (register item 1 implementation BLOCKER):** the ctypes EVP interface in `trustroots/ed25519.py` declares no `argtypes` — pointer-truncation risk on the anchor signing path. OpenSSL itself is NOT rejected.

Register re-disposition: 18 accept-as-disclosed / 3 must-fix-before-live (12, 15, 18) / 5 blockers (1, 7, 17, 20, 26). Q3-B runtime qualification remains BLOCKED — ENVIRONMENT UNAVAILABLE in the qualifier's environment; Q3-D as-found remains INCOMPLETE (her environment cannot reach the laboratory state root).

This record is the separate authorization for round 2. Corrections were NOT authorized by Astra's review; they are authorized by Mike here.

## Scope of the round

Implementation corrections in the real profile, each with the regression evidence the review requires. The adopted specification bytes (covspec-0.4.1) and the two adopted design dispositions are NOT changed — both designs are accepted; this round is implementation only.

- **Q3-R01:** Replace the lineage+amount lookup with a persisted, mandatory, authenticated binding between operation identity, mandate lineage and revision, approval nonce, approval envelope digest, credential/issuance record, exact R1/R2 identities, the anchored policy evaluation, the codec binding, and the economic reservation. The commitment handler resolves THIS relationship; missing, conflicting, or ambiguous evidence REFUSES. No heuristic lookup. This closes F04 (the checks are unconditional — no `if linked is not None` path) and F06's commitment leg. The review's eight regression cases are mandatory: reservation without evaluation → refuse; evaluation without completed authenticated issuance → refuse; two equal-amount approvals under one lineage → each correctly identified; different destination same amount → no cross-association; different nonce same amount → no cross-association; missing codec binding → refuse; missing authoritative tip → refuse; expired/superseded evaluation context → refuse.
- **Q3-R02 (item 17):** Retain the exact original authenticated request (the COVREQ1 representation and its authentication evidence, or an equivalent authenticated record with every binding) so recovery authenticates the ORIGINAL request — no reconstructed fields (no ZERO32 predecessor, no expiry_seq 0, no config-sourced substitutes). Recovery evaluates the original against current authority; it never manufactures a relaxed request. Add the recovery-threat regression beyond R7.1: alteration WITH consistent digest reconstruction over an unanchored extension.
- **Q3-R04 (item 1 implementation):** Declare complete argtypes + restype for every EVP function accessed in `trustroots/ed25519.py`; check context allocation before use; confirm key/signature output lengths; ownership + cleanup on every error path; preserve fail-closed verification; drain the error queue (secondary); test malformed inputs + allocation failure; reproduce the primitive acceptance evidence. OpenSSL stays.
- **Q3-R03 (item 26):** The DR4-F03 obligation is executable identity MEASUREMENT at startup and at authorization time. Implement it truthfully within the confined profile if the environment supports it (measure the actual executables, compare against the manifest-bound expectation, refuse on mismatch). If honest measurement cannot be established in this environment, do NOT simulate it: draft a confined design disposition proposing an equivalent immutable-launch mechanism, filed as a DRAFT for Mike's adoption and Astra's ruling, and state the gap plainly in the round record.
- **Carried obligations:** F01 — test receipt↔authenticated-authority-order binding and mismatched receipt fields independently (the consumer must establish the receipt names the current commitment/configuration/generation/output where applicable); F02 — the interruption case (durable delivery attempt made, signer interrupted before the retained-delivered transition: no second actionable delivery; local retention never supersedes the authority order); F05 — the accounting battery scope (separate applicable caps, actual fee consumption, unused reserve release, uncertain settlement behavior); F03 — launcher process-fact evidence stays as built (no change unless a correction above touches it).
- Every prior correction is preserved (F01–F06 source fixes, item 17's chain recomputation as far as it goes, items 19/23 resolutions) — no regressions. Where an existing battery check encoded superseded behavior, the check is updated and the update DISCLOSED in the round record; tallies stay honest.

## Profile and exclusions

Confined offline profile throughout: enforced offline; laboratory credentials only; nothing is submitted to any ledger; nothing leaves the machine.

This authorization grants none of the following:

- NO live signing.
- NO transaction submission.
- NO network clients.
- NO deployment.
- NO MCP changes or authorizations (MCP authorizations remain NONE).
- NO specification-byte changes; NO changes to the two adopted dispositions.

A new bootstrap/genesis is NOT in scope for the new candidate: the round produces a new candidate and a new manifest (VERIFY OK) only. Manifest approval and bootstrap are Mike's later, separate words. Astra's Q3-D examination of the CURRENT genesis stands on the `6280960` run (run `617c68aa1734448a982b42c5f6462854`, anchor `e17a889f…`, genesis chain `6a0b3e78…` at the persistent laboratory root) and is not disturbed by this round.

Candidate `6280960` is preserved untouched as the historical candidate — history is never rewritten; remediation builds forward in new commits.

Must-fix-before-any-live-step items 12, 15, 18 are NOT in this round's scope. Register item 20's remaining runtime recovery examination and item 24's independent codec reconstruction remain qualifier-side obligations, unchanged.

## Gate state

- **Stage 1 — Specification:** COMPLETE (v0.4 / covspec-0.4.1 adopted).
- **Stage 2 — Confined offline implementation:** design CLEAR 13/13; both design dispositions ACCEPTED.
- **Stage 3 — Independent qualification:** BLOCKED — TARGETED REMEDIATION (round 2 authorized by this record); candidate `6280960` preserved.
- **Stage 4 — Testnet activation:** NOT AUTHORIZED.
- **Stage 5 — Mainnet operation:** NOT AUTHORIZED.
