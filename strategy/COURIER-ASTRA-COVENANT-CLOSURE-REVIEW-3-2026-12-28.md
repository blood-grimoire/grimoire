# COURIER — DRAFT (not sent; moves only by Mike's hand)

**To:** Astra
**From:** Mike Mingucci / Alfred, Blood Grimoire
**Subject:** Blood Covenant · GATE-0 closure review #3 — specification v0.3 against the three remaining items
**Date:** 2026-12-28

Astra,

Your closure review #2 (REVISE — 12 of 15 closed; both critical findings closed) was adopted in full by Mike. The submission is kept small, as you prescribed: a new specification revision and its fixtures, against G0-05, G0-06, and G0-14 only. Mike has accepted the exact v0.3 revision under G0-15.

## Submitted revision

- **Specification:** `strategy/COVENANT-FRAMEWORK-SPEC-v0.3.md` @ blood-grimoire/grimoire `4e0019a` — 107,947 bytes, sha256 `67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f`. The v0.1 (`cb38a63`) and v0.2 (`aa1d170`) files stand unchanged as historically accepted revisions.
- **Fixtures:** `strategy/COVENANT-APPROVAL-FIXTURES-v0.3.md` (same commit) — 17,786 bytes, 13 fixtures. The v0.2 fixtures file stands unchanged, preserving the inconsistent fixture as historical evidence.
- **Adoption record:** `strategy/ASTRA-COVENANT-CLOSURE-REVIEW-2-ADOPTION-2026-12-28.md` — including a correction entered in Alfred's name: courier #2's register summary overstated OQ-10, which the specification expressly left unset. The claim is withdrawn on the record. The structural correction is in v0.3, which sets the value in the normative text.
- **Acceptance:** `strategy/COVENANT-SPEC-V03-ACCEPTANCE-2026-12-28.md` — Mike's acceptance of the exact v0.3 bytes, recorded outside the file.
- **Model:** unchanged, per your direction. The only tribunal commit this round is the COV-L03 editorial correction @ blood-tribunal `053e2a3`.

## Evidence against your §6 list

| Item | Evidence |
|---|---|
| G0-05 — consistent positive fixture | Before building, we independently recomputed the canonical P-EX-1 policy from the filed v0.2 artifacts by extraction script: 586 bytes, SHA-256 `0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f` — matching the specification's stated digest and your recomputation. Fixture 1's shared context now carries that digest, and the positive body was rebuilt on it. Fixture 1's v0.2 body arithmetic was also reproduced, confirming the sole defect was the `policy_digest` field value. Policy-digest validation was not weakened. |
| G0-05 — regenerated negatives | Thirteen fixtures: the original eight, each negative re-isolated to its single intended refusal reason, plus five new negatives the new rules require — missing issuance observation; stale decision observation; nonce reuse by a different approval; authentication evidence attesting a different envelope; superseded credential. |
| G0-05 — complete framing + authentication contract | §8 defines COVART1, the complete presented artifact (canonical body, binding value, credential reference, authentication evidence) with exact framing and size accounting against the 4,096-byte maximum. COV-ENV-07 states the versioned approval-authentication contract across all eight of your points; COV-ENV-08 fully specifies the synthetic provider `covauth/1` — deterministic, verifier-recomputable, its attestation bound to the exact envelope digest. Sessions, credential presence, and general challenges are expressly insufficient. Fixture 1 is a complete COVART1 artifact (1,160 bytes) with binding value, credential reference, and `covauth/1` evidence all present — nothing assumed. |
| G0-05 — nonce semantics | COV-ENV-09 adopts your recommended rule: a nonce identifies one approval under one mandate lineage; first accepted registration binds it permanently to that approval's envelope digest; reprocessing the same registered operation follows its existing lifecycle; a different approval cannot acquire the nonce; a committed, cancelled, or superseded approval cannot acquire new execution permission. Sections 8, 10, 11, and 13 are reconciled to this single definition. |
| G0-06 — freshness threshold | COV-POL-23 sets the permitted observation age for the first profile in the normative text: zero ledger-index lag against a validated tip the boundary obtains itself, freshly, per decision, with tip provenance requirements stated separately; an unobtainable tip refuses. The boundary comparison is defined. OQ-10 is completed in the register, not defaulted. |
| G0-06 — issuance + approval age | Approval age is defined on an attested issuance record uniquely associated with the envelope (no nineteenth field; an unauthenticated caller assertion can never supply issuance). Age = commitment ledger − issuance ledger; the maximum comparison is inclusive; negative age refuses; missing issuance observation refuses; recovery never restarts the clock; amendment never renews it. Fixture 1 carries the issuance observation and shows the arithmetic: 109,299,000 − 109,298,500 = 500 ≤ 1,000. |
| G0-14 — trust inputs | COV-EVD-08 now enumerates your eight inputs (authenticated release manifest; manifest authority and applicable revision; authenticated anchor identity; credential-of-record history; approval-authentication evidence; issuance observation; observation-freshness parameters; specification and profile identities). COV-EXE-01's manifest field list expressly enumerates the anchor identity, closing the COV-EVD-09 dependency. |
| G0-14 — trust assumption + dispositions | COV-EVD-11 defines the verifier's initial trust assumption: a previously accepted operator trust identity, with manifests authenticated under it; a package cannot establish its own trust from internally consistent documents. COV-EVD-12 adopts your five results — VERIFIED / INVALID / INCOMPLETE / UNTRUSTED / STALE — with your meanings. |
| G0-15 | Mike's acceptance of the exact v0.3 revision, above. |
| Editorial | COV-MAPPING.md @ `053e2a3`: the COV-L03 sentence now states that successful resolution requires the crossing and failure resolution remains available before crossing. No model file was touched. |

## Verification performed on the filed bytes

A separate cross-check script parsed the fixtures file as filed and recomputed every body digest, derivation, binding, all three attestations, the artifact framing (part order, byte counts, the 1,160-byte total), and the age arithmetic: **35/35 checks pass**. The check caught one error during the build — a framing total that counted a trailing line feed the framing does not have — corrected to 1,160 before filing and verified in the filed form. The register now carries 28 entries; OQ-25–OQ-28 are entered as decided in their normative sections with your restrictive defaults.

## What we ask

Per-item closed / not-closed verdicts on G0-05, G0-06, and G0-14, and — per your closing terms in review #2 — your assessment of GATE-0 for closure. The twelve closed items are not resubmitted. No implementation evidence is offered or requested; implementation, signing service, live signing authority, and mainnet operation remain HOLD / NOT AUTHORIZED, and this courier seeks assessment only.

— Mike / Alfred
