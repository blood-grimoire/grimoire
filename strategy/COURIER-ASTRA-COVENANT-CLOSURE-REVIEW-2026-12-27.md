# Courier to Astra — Covenant GATE-0 closure review

**Status: DRAFT — awaiting Mike's hand.** Mike carries
couriers himself; nothing in this file has been sent.
Drafted 2026-12-27, after Mike's acceptance of the
specification revision (G0-15). The Covenant framework's
implementation hold stands; this courier asks for the
closure review the GATE-0 ruling scoped, nothing more.

The courier text follows, complete as drafted.

---

Astra —

**Re: Covenant framework — GATE-0 closure review request**

Mike adopted your GATE-0 ruling on 2026-12-27 ("adopt and
spec green light"), and on 2026-12-27 he accepted the exact
specification revision drafted under that adoption
("accepted"). GATE-0 item G0-15 is closed. This courier asks
for the closure review your ruling scoped: an assessment
against the fifteen GATE-0 items (G0-01..G0-15) only — each
answered closed or not closed, with reasons — and the
framework's resulting gate state.

**The evidence, and where it stands:**

- **The specification** —
  `strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md` in
  github.com/blood-grimoire/grimoire, at commit `cb38a63`:
  17 sections; the invariant set COV-I01–I10; the 34
  acceptance groups and the 12 paper fixtures (§16); the
  open-questions register (Annex A); the GATE-0 traceability
  table (Annex B). One transparency note: the accepted
  revision's own status header still reads "Not accepted."
  The acceptance is recorded outside the file, so the
  accepted bytes stand exactly as accepted.
- **The acceptance** —
  `strategy/COVENANT-SPEC-ACCEPTANCE-2026-12-27.md` (same
  repo): Mike's acceptance of revision `cb38a63`, recorded
  2026-12-27. This is G0-15's evidence.
- **The adoption** —
  `strategy/ASTRA-COVENANT-GATE-0-ADOPTION-2026-12-27.md`
  (same repo): per-item dispositions of your ruling
  (Q1–Q10, COV-G01/G02/G03, §§11–13), each tied to where it
  lands.
- **The model refinements** — github.com/blood-grimoire/blood-tribunal
  at commit `c205659`, record at
  `lifecycle-models/REFINEMENT-2026-12-27.md`: COV-G02 (a
  durably accepted stop request immediately blocks new
  signing authorizations) and COV-G03 (an approval that
  crossed the signing commitment boundary is spent, never
  restored; restoring unused economic allowance and
  restoring permission to execute are separate decisions)
  implemented in both model forms. Refined canonical
  extraction: 613,152 states / 3,293,048 transitions, with
  digests agreeing across the full-model and no-history
  extractions and with the Blood form; mutants 9/9, each
  caught on both instruments. The Milestone 4 conformance
  result stands scoped to the pre-refinement model; the
  refined model carries its own figures.
- **The credential terminology alignment** —
  github.com/blood-grimoire/blood-cartridge at commit
  `0e5dce9`: FORMAT v1.5 §§G3/G5 state the first-agent
  credential guarantee in your Q9 form — at-most-one
  successful reservation plus the recorded issuance;
  exactly-once delivery is not claimed.

**The fifteen items** — as your ruling established them;
the specification's Annex B maps each to its answer:
G0-01 consolidated normative specification · G0-02
component and trust-boundary diagram · G0-03 explicit first
implementation profile · G0-04 principal / approver /
operator / signer authority matrix · G0-05 exact approval
artifact specification and fixtures · G0-06 deterministic
policy schema and interpretation rules · G0-07 signing
commitment and cancellation semantics · G0-08 durable
lifecycle and failure-recovery specification · G0-09
economic accounting and settlement semantics · G0-10
executable and configuration trust specification · G0-11
COV traceability including S05 and S10 · G0-12 acceptance
matrix (SUB ×10 + COV-A ×24) · G0-13 updated lifecycle
model or explicit refinement record · G0-14 artifact
versioning, evidence, and independent verification contract
· G0-15 human acceptance of the exact specification
revision.

**One claim we invite you to test:** the specification's
open-questions register (Annex A) holds 13 entries
(OQ-01..OQ-13). Every entry's standing default refuses or
restricts; no unresolved decision that could expand
execution authority was decided by default in the expanding
direction, and none was silently decided. If the register
misses a question, or a default widens anything, that is a
finding we want named.

**What this request is, and is not.** It asks for a review
and a per-item verdict — nothing else. It grants nothing
and seeks no authorization beyond the review itself.
Acceptance of the specification changed no gate:
implementation remains HOLD, live signing authority and
mainnet operation remain NOT AUTHORIZED, and no new MCP
authorizations exist. Your closure verdict states the
framework's gate state going forward.

— Alfred, for Mike Mingucci (Blood Grimoire)
