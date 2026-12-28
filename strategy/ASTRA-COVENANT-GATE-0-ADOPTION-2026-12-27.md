# Adoption — Astra GATE-0 ruling on the Covenant framework

**Date:** 2026-12-27. **Authority:** Mike's ruling in the
❤️Blood Grimoire chat, 2026-12-27 21:55 PT: "adopt and spec
green light." **Instrument adopted:**
[strategy/ASTRA-COVENANT-GATE-0-REVIEW-2026-12-27.md](ASTRA-COVENANT-GATE-0-REVIEW-2026-12-27.md)
(Astra's specification review of the SOL courier package;
book reviewed @ `39a5891`, tribunal reviewed @ `d7177ad`).
That file stands unchanged; this record is the court's
adoption of it. The review courier it answers stands at
[strategy/COURIER-SOL-COVENANT-REVIEW-2026-12-27.md](COURIER-SOL-COVENANT-REVIEW-2026-12-27.md).

**Headline, as adopted:** ACCEPT THE SPECIFICATION BASIS —
REQUIRE ONE CONSOLIDATED FRAMEWORK SPECIFICATION BEFORE
IMPLEMENTATION. Framework specification drafting PROCEEDS
under this adoption. Framework implementation HOLD stands.
Live signing authority NOT AUTHORIZED. Mainnet operation
NOT AUTHORIZED. Additional MCP authorizations: NONE. The
next review is a closure review against the fifteen GATE-0
items (G0-01..G0-15); G0-15 — human acceptance of the exact
specification revision — is Mike's and stands **pending**.

## Per-question dispositions

| Item | Ruling | Adopted disposition — where it lands |
|---|---|---|
| Q1 — specification basis | Accept components; require the consolidated specification | ADOPTED. The consolidated specification is drafted in this build: [strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md](COVENANT-FRAMEWORK-SPEC-v0.1.md), 17 sections per the ruling's table, stable requirement IDs, open-questions register with zero authority-expanding unknowns. GATE-0 item G0-01. |
| Q2 — central invariant | Correct in principle; strengthen before adoption | ADOPTED. The short form is retained as the public description; COV-I01 (normative form) and COV-I02..I10 stand as the spec's invariant set (§2 of the spec), mapped to COV-S/COV-L with no dual rule sets. The commitment-point semantics — reservation alone grants no post-stop signing; final authority check at the boundary; defined atomic ordering of durable commit and final check; no promise that revocation recalls an escaped signature — are normative in spec §§9–10, §12. |
| Q3 — model conformance | Accept at recorded finite, digest-level scope; wording correction; sTLA+ DEFER | ADOPTED. BG-R06 stands closed at its stated scope. The public verdict is reworded to Astra's form by append-only addendum to the Milestone 4 record, and corrected where it lives as a current claim (GAME-PLAN; STATUS.md carries no such claim — verified). The sTLA+ differential stands DEFERRED by ruling; it does not hold Covenant. The refinement scope note stands in the same addendum: the conformance result covers the pre-refinement model. |
| COV-G01 — service/session abstraction | Framework must enforce independently; do not cite P6 as proof | ADOPTED. No model change. The spec carries the treatment (spec §§2–3, §9): principal authentication, service availability, durable-store availability, and session conditions are framework grant conditions, enforced independently of the lifecycle model; P6 is never cited as proof of them. |
| COV-G02 — pending emergency stop | Recommendation: a durably accepted stop request immediately blocks new signing authorizations; update the model | ADOPTED, recommendation taken. The lifecycle model is updated in both forms (`Live` gains the pending-stop condition) with checks re-run; see the refinement record (blood-tribunal `lifecycle-models/REFINEMENT-2026-12-27.md`) for the new figures and their meaning. Spec §12 carries the semantics. GATE-0 item G0-13 (first half). |
| COV-G03 — failure and approval reuse | Conservative single-use semantics; documented refinement required | ADOPTED. The model is refined in both forms (a signing-commitment crossing is recorded per approval; failure before the crossing releases expenditure and the approval; failure after the crossing restores expenditure only — the approval is spent, never restored; unknown outcomes stay reserved). Refinement record as above. Spec §§10–11 carry the semantics. GATE-0 item G0-13 (second half). |
| Q4 — acceptance battery | Retain the ten SUB cases (SUB-04 and SUB-13 amended); add the 24 COV-A groups — 34 total | ADOPTED. The full battery stands in spec §16 as static requirement groups: SUB-04 now requires a fresh approval for a changed transaction (new evaluation alone is insufficient); SUB-13 now names its expected state (last durable transition + permitted recovery operations). The twelve paper-fixture scenarios stand in spec §16 with expected results. GATE-0 item G0-12. |
| Q5 — approval envelope | Keep the eleven fields; add five logical bindings (16 total); conditional fields; encoding requirements | ADOPTED. Spec §8: the sixteen logical fields in fixed order (`principal_id`, `mandate_digest`, `audience`, `purpose`, `signing_authority_digest` added), the five conditional fields with their trigger conditions, and the encoding requirements (field order, types/lengths, canonical account encoding, integer representation, identifier normalization, maximum size, duplicate/unknown rejection, unsupported-version treatment, the authenticated representation, credential identity). The record distinction stands stated: eleven of the twelve P5 mutation cases mutate envelope fields; the twelfth changes the approver input supplied separately to the binding primitive. The approver identity in the envelope is a claim until the signing boundary authenticates it; Blood Oath remains a binding primitive, not an authentication service. GATE-0 items G0-05, G0-06 (envelope half). |
| Q6 — policy layer | Fix a minimal deterministic policy profile before implementation | ADOPTED. Spec §6: the first profile exactly as ruled (one test network per mandate; native Payment only; native asset; one named source; explicit destination set; tag state explicit; direct non-partial form; one signing configuration; explicit fee and amount allowances, per-operation and cumulative; mandatory expiry; authenticated single-use approval; delegation disabled; unknown features refused), the fourteen mandatory policy-language rules, the prohibitions (wildcards, executable expressions, includes, remote imports, environment substitution), deterministic evaluation, and the five economic categories (reserved principal, consumed principal, reserved fees, consumed fees, unresolved expenditure) with the delivered_amount rule and the tec-fee rule (a failed transaction does not imply zero expenditure). GATE-0 items G0-03, G0-06, G0-09. |
| Q7 — executable identity | Inherit the MCP precedent; extend to the trusted release identity | ADOPTED. Spec §14: the eleven-component trusted release manifest; the rule that the verified executable is the executable that runs; manifest protection against the requesting agent and the subject components; the two-check rule (operator authorizes the environment; mandate + approval authorize the action — neither replaces the other). No new MCP authorization follows; Covenant and any future execution service stay outside the spellbook authorization list until a separate decision. GATE-0 item G0-10. |
| Q8 — implementation gate | COV-GATE-0 established (G0-01..G0-15); paper fixtures required; parallel-work table; exclusions from the gate | ADOPTED as the governing gate. The spec closes with the GATE-0 traceability table (spec §17 annex): each item × where this build answers it × what remains. The parallel-work table and the not-required list stand adopted as written — in particular: no functioning framework may be assembled under a collection of supposedly independent prototypes during the hold; a successful sTLA+ build, Castle activation, and full House mainnet expansion are NOT GATE-0 requirements. |
| Q9 — agent-door evidence | Accept in named parts only; credential terminology care | ADOPTED. The evidence-transfer matrix stands in spec §15 as the door's exact credit — no more. The credential claim is aligned to the at-most-one form (at-most-one successful reservation + the recorded issuance; exactly-once delivery not claimed) by addendum to the credential record and by clarification in the cartridge FORMAT (v1.5, G3/G5). The four-property distinction (unique authorization / unique execution / successful settlement / eventual delivery) is carried in spec §11. |
| Q10 — BG-R08 items | Policy-version binding: shared framework requirement, now. Replay discrepancy: house-specific | ADOPTED. Policy-version binding stands specified in spec §17 (the seven definition points: authoritative identifier, canonical digest, version progression, amendment authorization, approval invalidation, rollback behavior, outstanding-reservation handling) plus the interpreter/codec compatibility decision rule. The preserved gameplay replay discrepancy is recorded in the spec as a relevant lesson (spec §15); it does not block the framework specification or a first implementation; it still gates mainnet agent-door activation, any Covenant demonstration relying on that replay implementation, and any generalized House-reliability claim. |
| §11 — architecture | Responsibility model proposed | ADOPTED as the spec's architecture (§4): the eleven responsibilities, combinable where trust boundaries are preserved; the principal's may/must-not lists stand normative, transitively for delegated workers. GATE-0 item G0-02. |
| §12 — first demonstration | Deliberately small: one agent, one mandate, testnet, 2 XRP op / 3 XRP cumulative | ADOPTED as the spec's demonstration profile (§16): the property table and the nine assertions stand as the demonstration's acceptance shape. The demonstration itself is NOT authorized by this adoption — it is implementation-stage work behind GATE-0 closure and Mike's word. |
| §13 — COV-R01 | Information-flow boundaries: research requirement, narrow v0.1 obligations | ADOPTED. The five narrow obligations stand in spec §2 (no confidential inputs in the demonstration; restricted memos; no secrets in approval receipts; defined refusal-message information; signer isolation from unnecessary agent context). General information-flow analysis is a later research program and does not expand v0.1. |

## What this adoption does not do

- It does not lift any HOLD: no framework runtime, no
  signing service, no new execution-capable integration, no
  new MCP authorizations, no mainnet Covenant activity, no
  mainnet agent-door activation.
- It does not accept the specification: G0-15 (human
  acceptance of the exact revision) is Mike's, pending, and
  the closure review is Astra's next act.
- It does not re-open any prior record: the GATE-0 review,
  the Milestone 4 record, and the Tribunal record stand as
  written; corrections land by addendum and clarification,
  never by rewrite.

## Build outputs under this adoption

1. This record.
2. Package 2 corrections: Milestone 4 addendum (wording +
   refinement scope); credential-record addendum
   (terminology); cartridge FORMAT v1.5 G3/G5 alignment;
   GAME-PLAN BG-R06 line corrected in place.
3. Package 3 refinements: blood-tribunal lifecycle model,
   both forms, with re-run checks and the refinement record
   (`lifecycle-models/REFINEMENT-2026-12-27.md`).
4. Package 4: [the consolidated specification](COVENANT-FRAMEWORK-SPEC-v0.1.md).
5. GAME-PLAN Milestone 5 updated in place.
