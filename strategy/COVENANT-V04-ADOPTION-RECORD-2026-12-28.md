# Covenant Framework Specification v0.4 — Stage 1 Adoption Record

**Date:** 2026-12-28
**Adopted by:** Mike Mingucci, in the Blood Grimoire chat, 2026-12-28 ~18:26 PT — by tapping the option "Adopt v0.4 — file the adoption record," against Alfred's message stating the exact terms recorded below.
**Interpretation revision:** `covspec-0.4.1`

As with the v0.1, v0.2, and v0.3 acceptances, this adoption is recorded outside the specification bytes; the accepted files stand unchanged.

## The accepted governing artifact set

Mike accepts the exact governing artifact set for interpretation revision `covspec-0.4.1` — the five artifacts enumerated by the COVREV1 entry (entry: 746 bytes; entry digest `a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e`):

| # | Artifact | Bytes | sha256 |
|---|---|---|---|
| (a) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.3.md` (accepted specification v0.3, book `4e0019a`) | 107,947 | `67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f` |
| (b) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md` (v0.4 draft, book `1f9ae3e`) | 53,252 | `60ca19b371746b53995ad852d4a6400214d2e957434b0236cacf2af9356a818f` |
| (c) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md` (v0.4 corrected draft, book `f353e9b`) | 59,884 | `6e14fdb4663e2e6e70f51505ad9ce3b10d4792dd9a565305c7c9af128bce5766` |
| (d) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md` (v0.4 integration draft, book `f64dede`) | 37,438 | `9532727d0ddb102f9152201932b8650046e92f5de2f38a81f8d330ae9ec52c2a` |
| (e) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-CLOSURE-DRAFT.md` (v0.4 closure draft, book `edb18af`) | 38,842 | `86b0fd1f25f8d9c22eec1f12ee967fb051670f6cd7a56f1a42a385fa8c91bec2` |

**Companion fixtures, accepted as part of the set:** `strategy/COVENANT-APPROVAL-FIXTURES-v0.4-CLOSURE-DRAFT.md` — 40,114 bytes, sha256 `2071bfb7013129b4c9a091d83890cd1bb81fea8a50233858dab64c426c45b99e`.

## The technical verdict this adoption rests on

Astra's final closure review (received 2026-12-28; filed verbatim in the book as `strategy/ASTRA-COVENANT-V04-FINAL-CLOSURE-REVIEW-2026-12-28.md` @ `7cf6ed0`): **technical verdict CLEAR** — COV-V04-01 through COV-V04-08 all **CLOSED**, zero residual blockers, **v0.4 technical specification clearance GRANTED**. Astra recommended acceptance of the v0.4 specification on the terms her §10 prescribed, which are the terms of this record. GATE-0 under v0.3 remains **CLOSED — 15/15**.

## What this adoption means

- **Stage 1 (specification adoption) is complete.** The v0.4 specification — the v0.3 base as amended by the v0.4 draft, corrected draft, integration draft, and closure draft, read together under interpretation revision `covspec-0.4.1` — is the court's adopted specification.
- **The COVREV1 entry is frozen.** Under COV-MAN-05 rule 3 as corrected, on this acceptance the authenticated COVREV1 entry for `covspec-0.4.1` is **FROZEN** as stated above. Any later change to the governing artifact set requires a new interpretation revision identifier and the applicable mandate amendment procedure; an existing approval must not acquire a different interpretation through registry replacement.
- **Preservation of the accepted mapping (Astra §3), accepted with this adoption:** an independently authenticated record of the accepted mapping must be preserved; a mutable registry must not be treated as the sole evidence of what was accepted. This adoption record in the book is the court's record of it.
- **Display-contract clarification (Astra §4), recorded with this adoption as the governing interpretation:** the approval display must show the actual R1 last-ledger bound; display the envelope expiry separately when it differs; display the applicable mandate expiry and maximum approval age; and display the actual DestinationTag, or its absence, wherever the transaction profile permits that field. These are display-contract clarifications — not new envelope fields and not new authorization dimensions.

## Carried forward to the qualification stage

The following are obligations of the later qualification stage (Astra §8), noted here so they are not lost. They are not conditions of this adoption:

- Historical fixture bytes are retained as filed.
- Applicable negative cases are to be regenerated against valid current context at qualification, so that each test proves its intended refusal reason and not merely a refusal.
- The COV-SGN-15 ordering mechanism must supply its own enforcement evidence; the paper cases specify expected results but do not demonstrate enforcement.
- Checker tallies are reported with their provenance (the 64/64 closure tally stands with its instrument-correction record).

## What this adoption does NOT mean

This adoption grants **NO** further authority of any kind:

- Stage 2 — offline implementation release: **NOT AUTHORIZED** (remains HOLD; requires Mike's separate authorization and the applicable design review).
- Stage 3 — candidate qualification: **NOT AUTHORIZED** (not started).
- Stage 4 — testnet signing activation: **NOT AUTHORIZED.**
- Stage 5 — mainnet operation: **NOT AUTHORIZED.**
- Additional MCP authorizations: **NONE.**
- Execution-capable signing service, live signing authority on any network, and mainnet agent-door activation: **NOT AUTHORIZED / HOLD**, unchanged.

A successful specification review is not deployment authorization, and this adoption is not one either. The v0.4 specification campaign — draft, correction round, integration correction, closure package, and Astra's four reviews of it — is concluded with this record.
