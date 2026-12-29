# Blood Covenant — Targeted Remediation Round Authorization

**Date:** 2026-12-29
**Authority:** Mike Mingucci, Blood Grimoire chat, 2026-12-29 13:35 PT
**Candidate under review:** blood-grimoire/covenant-framework @ `e89b6bc`
**Candidate manifest digest:** `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`

## Mike's authorization

At 13:35 PT on 2026-12-29, in the Blood Grimoire chat, Mike's message in full was:

> "gl"

The green light was given on the two items Alfred had named in the report of Astra's Stage 3 verdict:

1. A targeted remediation round correcting Astra's Stage 3 findings against a NEW candidate.
2. Astra's five-item evidence package — source bundle with Git identity, the three pinned codec wheels, a reproducible offline environment, preserved read-only genesis evidence, an isolated execution environment — prepared by a separate workstream; noted here so the authorization covers both items Mike approved.

## Background

Astra's Stage 3 Independent Qualification Report (filed at `strategy/ASTRA-COVENANT-STAGE3-QUALIFICATION-REPORT-2026-12-29.md`, book `ad10806`) returned **NOT QUALIFIED — REVISE** for candidate covenant-framework @ `e89b6bc` (manifest `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`).

Candidate integrity was fully verified: 123/123 files, 10/10 component digests, 11/11 governing documents.

The report recorded:

- Six source-level qualification blockers, Q3-F01–Q3-F06.
- Eight register blockers: items 1, 7, 9, 17, 19, 20, 23, 26.
- Environment blocker Q3-ENV-01: runtime batteries / codec reproduction NOT RUN, genesis NOT EXAMINED in the qualifier's environment.

Astra's recommendation: preserve `e89b6bc` as the historical Stage 2 candidate, authorize a targeted remediation round separately, submit a new manifest for qualification.

This record is that separate authorization. Corrections were NOT authorized by Astra's review; they are authorized by Mike here.

## Scope of the round

Corrections in the real profile, each with the regression evidence Astra required:

- **Q3-F01 (P0):** The signer distinguishes four response classes — granted-not-durable / durable-not-anchored / anchored historical disposition / anchored authorization with valid unconsumed permission; only the last authorizes action. The writer must not emit an unanchored result in a form an action consumer can accept as permission. The signer independently validates the authorization receipt and bindings. Regression: interrupt floor advancement during each gate and consumption class; zero unauthorized production, zero unauthorized release, zero duplicate action permissions.
- **Q3-F02 (P0):** Consumption replay returns the recorded disposition ONLY — no actionable receipt material at the protocol/type level, including to the original winner; signer duplicate-handling distinguishes historical-evidence retrieval from another delivery of protected output.
- **Q3-F03 (P0):** The harness-actor form is removed from the real-profile authority path; previous-claimant exclusion requires authenticated launcher evidence bound to the exact previous process instance. The synthetic form remains in the historical test harness only.
- **Q3-F04 (P0):** Commitment re-establishes CURRENT mandate eligibility inside the commitment decision — active mandate, credential currency, policy currency. Negative cases: reservation followed by suspension / stop / credential revocation / expiry / policy supersession — none may obtain a new commitment.
- **Q3-F05 (P0):** The cumulative exposure equation — reserved + committed + settled principal/fees − permitted releases, across mandate lineage — is defined and enforced at the last authoritative accounting decision; regression crossing reservation→commitment→settlement boundaries.
- **Q3-F06 (P0):** Policy evaluation is bound to facts derived from the exact transaction bytes through the isolated codec component; the writer does not import the full XRPL package; fact substitution is tested independently of byte substitution.
- **Register blockers:** item 17 (reconciliation retains all original authenticated bindings), item 19 (resolved by the F02 correction), item 23 (resolved by the F03 mandatory form), item 26 (authorization-time executable identity contract).
- **Two confined design dispositions** drafted for Mike's adoption and Astra's examination (NOT self-adopted; marked DRAFT): item 1, OpenSSL substrate disposition; item 7, policy request-class extension disposition.
- **Must-fix-before-any-live-step items 12, 15, 18 are NOT in this round's scope.** They gate live steps, not qualification, and remain untouched.

## Profile and exclusions

Confined offline profile throughout: enforced offline; laboratory credentials only; synthetic oath/covauth providers remain specification/test-only and never enter the signer boundary.

This authorization grants none of the following:

- NO live signing.
- NO transaction submission.
- NO network clients.
- NO deployment.
- NO MCP changes or authorizations.
- NO specification-byte changes.

A new bootstrap/genesis is NOT in scope: genesis belongs to the candidate it was run under; the existing `/var/lib/covenant-lab` genesis state is not touched; the new candidate's bootstrap is a later, separately authorized step.

Candidate `e89b6bc` is preserved as the historical Stage 2 candidate — history is never rewritten; remediation builds forward in new commits.

The round produces a NEW candidate and a NEW manifest for a NEW qualification submission to Astra.

## Gate state

- **Stage 3 — Independent qualification:** AUTHORIZED — BLOCKED, NOT QUALIFIED until the new candidate is examined.
- **Stage 4 — Testnet activation:** NOT AUTHORIZED.
- **Stage 5 — Mainnet operation:** NOT AUTHORIZED.
