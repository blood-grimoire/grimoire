# Confined Design Disposition — Register Item 7 (policy request-class extension)

**Status: DRAFT — AWAITING MIKE'S ADOPTION. This disposition is not adopted, not authorized, and changes nothing until Mike adopts it and Astra examines it.**

**Date:** 2026-12-29
**Register item:** 7 — policy request-class extension
**Candidate:** blood-grimoire/covenant-framework @ `a53cd43279d2abade40993ae19b4e948887f525a`
**Candidate manifest:** `CANDIDATE-MANIFEST-REMEDIATION-1.json`, canonical manifest digest `d14854cd96a6cfb70839868bb4eea7d77c4ac8e3ab66e1dbbdb1d49b75bc4d1c`
**Authorization record for the remediation round:** `strategy/COVENANT-REMEDIATION-AUTHORIZATION-2026-12-29.md` @ book `b25fd44`
**Astra's report:** `strategy/ASTRA-COVENANT-STAGE3-QUALIFICATION-REPORT-2026-12-29.md` @ book `ad10806`

## Framing

Astra's express ruling: DR-03's registry is exhaustive; `policy.register` modifies the authoritative policy of record and `policy.evaluate` creates evidence the signer consumes; neither is merely diagnostic; an operator-approved extension is permissible in principle, with authority, input bindings, amendment semantics and recovery behavior explicitly treated. This draft is that treatment. Per Astra: do not remove the functionality; establish the correct contract.

## The classes

- `policy.register` — actors `{operator}` only, milestone 2D origin.
- `policy.evaluate` — actors `{approver}` only.

Both are ordinary COVREQ1 authenticated requests through the writer's single intake:

- `realprofile/authority/writer.py::_evaluate_policy_register`
- `realprofile/authority/writer.py::_evaluate_policy_evaluate`
- dispatched from `_evaluate_class`
- registry entries in `realprofile/authority/events.py::CLASS_REGISTRY`
- shared interpreter `realprofile/core/evaluate.py::evaluate`
- parser `realprofile/core/policy.py::parse_policy`

No other actor kind is admissible (`WRONG_CLASS`). No side channels exist.

## Authority

`register` is the ONLY path by which policy of record changes; `evaluate` is the ONLY path producing policy-evaluation evidence the signer consumes. Both are events in the single COVEVT1 order, subject to the same anchoring, floor, and response-class rules as every other class (post-remediation: only anchored-authorization class responses authorize action; replays are disposition-only).

## Input bindings

### register

- Lineage object digest must equal `object_digest_for(lineage)`.
- Body must parse strictly as COVPOL1, and the payload `policy_digest` / `policy_id` / `version` must equal the parsed block's.
- First registration: version 1 with `expected_predecessor == ZERO32`.
- Superseding registration: version == current + 1, body `predecessor_digest` == current `policy_digest`, `expected_predecessor` == current `state_digest` (else `STALE`).

### evaluate

- Lineage object digest.
- `policy_digest` must equal the current policy of record AND the envelope's policy digest (else `POLICY_SUPERSEDED`).
- R2 recomputed by the writer from the presented R1 must equal the envelope `tx_id` (else `TX_MISMATCH`).
- Display digest HEX64.
- Freshness (COV-POL-23) compares the observation against the writer's harness authoritative tip (`OBSERVATION_STALE` / `OBSERVATION_PROVENANCE`).
- **F06 binding (new in the remediation round):** transaction facts are derived by the isolated codec component from the exact R1 — caller-supplied facts are cross-check only, disagreement refuses `TX_MISMATCH` — and the codec binding (SHA-256 over canonical `{r1_sha256, r2, facts}`) is recorded in the evaluation disposition and re-derived and compared at commitment.

## Amendment semantics

No in-place amendment, no version skipping. A superseded policy immediately stops being the policy of record — evaluations naming it refuse `POLICY_SUPERSEDED`, the signer refuses commitments whose policy differs, and (new in this round) commitment itself refuses when the linked evaluation's policy is no longer current, the credential is not current, or the approval has expired at the writer's authoritative tip (Q3-F04 correction).

## Recovery behavior

Unanchored `register` / `evaluate` events are residue under DR2-F05 — writer suspended; revalidated in order against the anchored prefix at recovery, reusing the original chain-bound payload and ALL original authenticated bindings (item 17 correction: reconciliation recomputes the residue event's chain digest from stored fields before revalidation; a substituted field refuses and acquires no authority). State is derived by replay; no parallel policy store exists.

## What adoption would do / not do

Adoption extends the DR-03 registry by operator approval for exactly these two classes with exactly this contract. It does **not** qualify the candidate, does **not** authorize live steps, and any further class additions require their own disposition.

---

*Draft only. Not adopted, not authorized, and changes nothing until Mike adopts it and Astra examines it.*
