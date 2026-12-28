# Adoption — Astra closure review of the Covenant framework specification v0.1

**Date:** 2026-12-28. **Authority:** Mike's ruling in the
❤️Blood Grimoire chat, 2026-12-28 ~11:57 PT: "green light
on adoption build v2." **Instrument adopted:**
[strategy/ASTRA-COVENANT-CLOSURE-REVIEW-2026-12-28.md](ASTRA-COVENANT-CLOSURE-REVIEW-2026-12-28.md)
(Astra's closure review of
[COVENANT-FRAMEWORK-SPEC-v0.1.md](COVENANT-FRAMEWORK-SPEC-v0.1.md)
@ book `cb38a63`, tribunal @ `c205659`, cartridge @
`0e5dce9`; filed verbatim @ book `5e20776`). That file
stands unchanged; this record is the court's adoption of
it. The specification it reviews stands unchanged as an
accepted historical revision; the corrections land in the
new revision,
[COVENANT-FRAMEWORK-SPEC-v0.2.md](COVENANT-FRAMEWORK-SPEC-v0.2.md).

**Headline, as adopted:** REVISE — GATE-0 REMAINS OPEN.
Seven of the fifteen GATE-0 items stand CLOSED on the
v0.1 revision (G0-01, G0-02, G0-03, G0-04, G0-10, G0-12,
G0-15) and are not re-opened by this adoption. Eight items
stand NOT CLOSED (G0-05, G0-06, G0-07, G0-08, G0-09,
G0-11, G0-13, G0-14), under findings COV-CL01..COV-CL08.
The corrections are adopted in full and built as
specification v0.2 under the review's six packages
(A–F). Framework implementation HOLD stands. Live signing
authority NOT AUTHORIZED. Mainnet operation NOT
AUTHORIZED. Mainnet agent-door activation UNCHANGED —
HOLD. Additional MCP authorizations: NONE. G0-15 for the
v0.2 revision is Mike's, on the exact new bytes, and
stands **pending** — this adoption is not that acceptance.

## Per-finding dispositions

| Finding | Gates | Adopted disposition — where it lands |
|---|---|---|
| COV-CL01 — envelope bindings, encoding, fixtures (High) | G0-05 | ADOPTED. Spec v0.2 §8: `protocol_version` and `signature_mode` restored as explicit authenticated bindings; `amount` and `fee_cap` retained — eighteen logical fields. A full normative artifact table (identifier, type, encoding, length, presence, validation, failure) defines the canonical body, its version, and the relation between the authentication evidence and the body; the 4,096-byte maximum stands. The Oath binding is distinguished from the separate authentication evidence: the binding calculation alone does not establish credential-holder authorization. Seven concrete synthetic approval fixtures (plus the disallowed-network fixture required under CL06) stand at [COVENANT-APPROVAL-FIXTURES-v0.2.md](COVENANT-APPROVAL-FIXTURES-v0.2.md), normatively referenced from §8 and §16. |
| COV-CL02 — policy schema and interpretation (High) | G0-06 | ADOPTED. Spec v0.2 Annex C: one versioned, closed policy representation with every row of the review's table decided (identity syntax and versioning, canonical network and account forms, exact transaction type, destination-set representation and limits, tag rules, integer amounts and ranges, per-operation and cumulative fees, time semantics, authority references, digest input, conflict handling). The intersection rule is normative: every applicable restriction holds independently; no less restrictive artifact enlarges another's authority; an absent mandatory restriction is a refusal. The initial profile is sequence-based only; tickets are excluded until separately specified. The normative transaction table stands in §7. Deterministic policy examples stand in Annex C. |
| COV-CL03 — two commitment boundaries (Critical) | G0-07 | ADOPTED, ruling taken as written. The **durable authorization commit** is the single commitment boundary. Spec v0.2 §9 is rewritten: signature production is progress evidence under an existing commitment, never a second consumption or restoration point; the state/authority-consequence table and all six ordering rules stand normative; completing an existing committed operation is distinguished from authorizing a new one. The COV-ARC-01 commitment terminology is reconciled to this boundary (§4). |
| COV-CL04 — lifecycle conflates three state dimensions (High) | G0-08 | ADOPTED. Spec v0.2 §13: approval permission, economic authority, and execution outcome are three separate state dimensions with their own states; the seven-row recovery table stands normative; operation identity is stable and recovery idempotent; a recovered record older than a previously acknowledged authority decision suspends new grants until authoritative continuity is established. |
| COV-CL05 — settlement accounting ambiguous (High) | G0-09 | ADOPTED. Spec v0.2 §11 carries the six-row settlement table (pre-commit refusal; pre-commit cancellation; validated success; validated failure with a fee; conclusive non-execution after commitment; missing/uncertain/conflicting outcome) with one deterministic outcome per row for principal, fees, and approval. Conclusive non-execution is defined by evidence; time passing alone is insufficient when ledger history is unavailable. Unresolved expenditure is an annotation — a derived subset of outstanding reservations — never a second balance. Outstanding reservations survive amendment; the successor mandate retains the lineage's full exposure. |
| COV-CL06 — traceability references; S05 and S10 (High) | G0-11 | ADOPTED. The five reference errors are corrected in spec v0.2 §2 (COV-I02 gains S03; COV-I03 gains S01 and S04; COV-I04 is S02 and S12; COV-I07 is S07 and L03; COV-I08 gains S11 and L04). The complete classification of S01–S12 and L01–L04 (expressed and checked / by construction / partially represented / framework-only / outside the first profile) stands in the Tribunal's COV-MAPPING.md as repaired. S05: policy identity incorporates version and amendment lineage (§17, Annex C) — restoring identical historical content never revives historical approvals. S10: COV-I09 is narrowed to the framework-enforced guarantee — refusal of authorization, approval, or submission under the wrong network context, with an authenticated network profile bound through authorization, signing, submission, and verification; intrinsic cross-network unusability of a signed transaction is **not** claimed (XRPL testnet, network ID 1, disallows the `NetworkID` field). A disallowed-network fixture stands in the acceptance set. |
| COV-CL07 — the refined model permits commitment after stop (Critical) | G0-13 | ADOPTED. Both model forms are repaired (blood-tribunal, `lifecycle-models/REFINEMENT-2026-12-28.md`): `SignCommit` requires current grant eligibility (`Live`) at the commitment point — pending stop, applied stop, revocation, and expiry each block a new commitment — and successful outcome resolution and consumption require the crossing. Two new mutants (defect 10: sign-commit without liveness; defect 11: success without crossing) test the two guards independently; the prior nine stand. Conformance was re-run end to end; the new figures stand in the repair record. The `c205659` figures (613,152 states / 3,293,048 transitions / 9 mutants) are preserved as historical evidence for that revision and are not revised. |
| COV-CL08 — independent verification contract (High) | G0-14 | ADOPTED. Spec v0.2 §15: the verification package carries the artifacts themselves (mandate revision, policy revision, approval artifact and nonsecret authentication evidence, finalized transaction representation, signing configuration, ordered authorization and accounting transitions, amendments and revocations, external observations, evidence anchor) so the verifier recomputes the decision rather than matching digests. The anchor security contract is defined (commitment content, control, non-replaceability, verifier authentication, incomplete/stale classification, and the restrictive rule for commitments before a durable anchor). Refusal during evidence unavailability stays fail-closed, with the three evidence classes distinguished and no completeness claim for an event with no surviving trusted record. |

## Register dispositions

- **OQ-08 (sessions) — tightening ADOPTED** in the
  review's stricter form: a session may transport an
  authenticated request; a session alone cannot replace
  the required per-operation authorization artifacts; any
  relaxation requires a new specification revision.
- **OQ-10 (clock source) — tightening ADOPTED:** the
  entry now defines the validated ledger context, the
  freshness rule, the permitted observation age, the
  response to unavailable progress, and the exact expiry
  comparison; until the accepted profile defines the
  freshness bound, new commitments refuse when freshness
  cannot be established.
- **OQ-14..OQ-24 — ADOPTED as register entries** with
  the review's restrictive defaults, each resolved in the
  normative section the entry names (commitment boundary,
  §9; crossing discipline, §9/§13 and the repaired model;
  amendment carryover, §10; restoration, §13/§15;
  encodings, §8/Annex C; tickets, §7; freshness, Annex A
  OQ-10; policy rollback, §17; reservation release, §11;
  verification completeness, §15).
- OQ-05 stands accepted subject to CL08, and OQ-09
  subject to CL06, as the review ruled; both are carried
  in v0.2 in those terms. The remaining original entries
  stand as accepted.

## Correction entered on the court's own record

The v0.1 specification's register claim — that the
revision contained **no unresolved decision that could
expand execution authority** — **did not hold**, as the
closure review found (§4 of the review). The principal
reason is the unresolved relationship in v0.1 between
reservation, durable commitment, and signature
production, and the corresponding model transitions: the
specification named two events as the commitment boundary
and the model let a reservation cross after a stop. The
claim is corrected here, on the record, in the review's
favor. In v0.2 the claim is restated only in its scoped
form (Annex A): every register default refuses or
restricts, and the decisions the register records are
taken in the normative sections named — no default in
the register decides an authority-expanding question in
the expanding direction.

## What this adoption does not do

- It does not lift any HOLD: no framework runtime, no
  signing service, no new execution-capable integration,
  no new MCP authorizations, no mainnet Covenant
  activity, no mainnet agent-door activation.
- It does not accept specification v0.2: G0-15 for the
  new revision is Mike's, pending, on the exact bytes of
  the new revision once built.
- It does not re-open the seven closed items, and it
  does not revise any prior record: the GATE-0 review,
  the v0.1 acceptance, the closure review, and the
  `c205659` model figures stand as written; corrections
  land in the new revision and in new records, never by
  rewrite.

## Build outputs under this adoption

1. This record.
2. Package A–D, F: [COVENANT-FRAMEWORK-SPEC-v0.2.md](COVENANT-FRAMEWORK-SPEC-v0.2.md)
   and [COVENANT-APPROVAL-FIXTURES-v0.2.md](COVENANT-APPROVAL-FIXTURES-v0.2.md).
3. Package E: blood-tribunal lifecycle-model repair, both
   forms, with re-run checks and the repair record
   (`lifecycle-models/REFINEMENT-2026-12-28.md`);
   COV-MAPPING.md and MANDATE-SPEC.md updated in place.
4. GAME-PLAN Milestone 5 updated in place.
