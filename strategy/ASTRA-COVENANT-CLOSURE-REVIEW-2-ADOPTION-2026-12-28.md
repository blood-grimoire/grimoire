# Astra Covenant Closure Review #2 — Adoption Record

**Date:** 2026-12-28
**Review adopted:** [ASTRA-COVENANT-CLOSURE-REVIEW-2-2026-12-28.md](ASTRA-COVENANT-CLOSURE-REVIEW-2-2026-12-28.md) — REVISE, 12 of 15 GATE-0 items closed; filed verbatim @ book `324ad0c`.
**Adopted by:** Mike Mingucci, in the Blood Grimoire chat, 2026-12-28 12:52 PT — his words: "adopt and go on next steps", given against the filing report that named adoption of review #2 and the v0.3 correction round as the decision. The build that follows is [COVENANT-FRAMEWORK-SPEC-v0.3.md](COVENANT-FRAMEWORK-SPEC-v0.3.md) with [COVENANT-APPROVAL-FIXTURES-v0.3.md](COVENANT-APPROVAL-FIXTURES-v0.3.md).

## Dispositions — findings closed by the review (accepted; no action)

| Finding | Gate | Disposition |
|---|---|---|
| COV-CL03 | G0-07 | CLOSED by Astra. The single commitment boundary (the durable authorization commit) stands as specified in v0.2 §9 and is carried into v0.3 unchanged. |
| COV-CL04 | G0-08 | CLOSED by Astra. The three-dimension lifecycle, recovery table, and continuity rule stand; carried unchanged. The nonce terminology correction she assigned to G0-05 is adopted under CL01-B below and does not reopen this item. |
| COV-CL05 | G0-09 | CLOSED by Astra. The settlement table, unresolved-as-annotation, and amendment carryover stand; carried unchanged. |
| COV-CL06 | G0-11 | CLOSED by Astra. The corrected mapping, S05 lineage, and narrowed S10 stand; carried unchanged. One editorial correction rides this round (below). |
| COV-CL07 | G0-13 | CLOSED by Astra. Both model defects corrected and accepted, including the W3 witness chronology (the historical 183/184 result remains visible, as she directed). **No further lifecycle-model expansion** — her direction is adopted as the court's standing position: the model is not extended until an implementation presents a question it cannot answer. No model file is touched in this round. |

The seven items closed on v0.1 (G0-01, G0-02, G0-03, G0-04, G0-10, G0-12, G0-15-for-v0.1) retain their dispositions, as the review states.

## Dispositions — findings adopted for correction in v0.3

| Finding | Gate | Disposition — where it lands in v0.3 |
|---|---|---|
| COV-CL01-A | G0-05 | **ADOPTED.** The v0.2 positive fixture's `policy_digest` was the SHA-256 of a labeled synthetic string, not the canonical P-EX-1 digest the specification itself states — the fixture was internally inconsistent and a conforming implementation would have refused it. Correction: the shared fixture context now uses the actual canonical P-EX-1 digest (`0b8a5bb1…`, independently recomputed before building — Step 0 of the v0.3 build record, below); the positive body is rebuilt on it; every dependent digest is regenerated and cross-checked by script. Policy-digest validation is **not** weakened. The v0.2 fixtures file stands untouched as the historical evidence of the defect. |
| COV-CL01-B | G0-05 | **ADOPTED.** v0.3 §8 gains: complete artifact framing (`COVART1`, COV-ENV-06 rewritten); a versioned approval-authentication contract (COV-ENV-07) covering all eight required points; a fully specified synthetic provider, `covauth/1` (COV-ENV-08), whose evidence binds to the exact envelope digest — a session, a presence observation, or a general challenge is expressly not sufficient; and the nonce registration rule (COV-ENV-09) in Astra's recommended form. The positive fixture presents a complete artifact under the contract — binding value, credential reference, and authentication evidence all present, nothing assumed. |
| COV-CL02-A | G0-06 | **ADOPTED.** (a) The permitted observation age for the first profile is now **set in the normative text** (COV-POL-23): zero ledger-index lag against a validated tip the boundary obtains itself at decision time, with the boundary comparison stated and separate tip freshness/provenance requirements. OQ-10 is completed, not merely defaulted. (b) The authenticated issuance observation is defined as part of the `covauth/1` evidence (COV-ENV-08): an attested issuance record uniquely associated with the envelope digest — no nineteenth envelope field; issuance time can never be selected or reconstructed from an unauthenticated caller assertion. Approval age, its inclusive maximum comparison, and the refusal rules (negative age, missing observation, no restart on recovery, no renewal on amendment) are defined in §8/Annex C and exercised in the positive fixture. |
| COV-CL08-A | G0-14 | **ADOPTED.** §15: the verification package is extended with the eight trust inputs (COV-EVD-08 items 10–17); COV-EXE-01's manifest field list now expressly enumerates the evidence anchor identity; the verifier's initial trust assumption is defined (COV-EVD-11) — a package cannot bootstrap trust from internally consistent documents alone; and the five-way result taxonomy VERIFIED / INVALID / INCOMPLETE / UNTRUSTED / STALE is adopted (COV-EVD-12). |

**Editorial correction (under CL06, documentation only):** the COV-L03 sentence in blood-tribunal `lifecycle-models/COV-MAPPING.md` still described both resolution transitions as enabled from every reserved state with an unknown outcome. Corrected @ blood-tribunal `053e2a3`: successful resolution requires the crossing; failure resolution remains available before crossing. No model file was touched.

**Register:** OQ-25–OQ-28 are entered in v0.3 Annex A with Astra's restrictive defaults, each recorded as decided in the normative section that settles it (OQ-25 → COV-ENV-08; OQ-26 → COV-ENV-09; OQ-27 → COV-ENV-07/08; OQ-28 → COV-EVD-11). OQ-10 is marked completed by COV-POL-23.

## Correction entered on the court's own record (Alfred)

Closure courier #2's register summary stated that OQ-10 "defines the freshness rule, permitted observation age, and the exact expiry comparison." The freshness rule and the expiry comparison were defined; **the permitted observation age was not** — spec v0.2's OQ-10 expressly says the value "is a profile value that this revision does not set." Astra caught the mismatch between the courier and the artifact (COV-CL02-A). The overstatement was the courier author's — Alfred's — not the specification's, and it is corrected here on the record: the courier sentence is withdrawn insofar as it claimed the age was set. The structural fix is in v0.3: the value now stands in the normative text (COV-POL-23), so a future courier summary can be checked against a set value rather than a default.

## Build verification (Step 0, before any v0.3 artifact was written)

Independently recomputed from the filed v0.2 artifacts, by extraction script (no transcription): canonical P-EX-1 = 586 bytes, SHA-256 `0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f` — **matches** the specification's stated digest and Astra's independent recomputation. Fixture 1's v0.2 body = 647 bytes, SHA-256 `796908607bed5a0c3ed741ea51b6d6d1b54b4b903f15b1b28ede326c1841ea62` — **reproduces** as Astra reported; the sole defect is the `policy_digest` field value (`f822b0a6…`). Step 0: PASS.

## What this adoption does not do

Specification-stage corrections and static fixtures only. **Implementation HOLD stands unchanged**: no framework runtime, no signing service, no live signing authority, no mainnet operation, no new MCP authorizations. G0-15 acceptance of v0.3 is a separate, later act — Mike's, on the exact v0.3 bytes — and nothing in this record or the build anticipates it.
