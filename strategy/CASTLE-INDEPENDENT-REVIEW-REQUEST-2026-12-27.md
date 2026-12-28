# Castle season 1 — independent review REQUEST package

**Status: PREPARED — NOT SENT.** Prepared 2026-12-27 as
Milestone 4, Package E (checklist item 14). No reviewer has been
named, approached, or promised this package. Sending it — to a
named reviewer, with a named scope — is Mike's act, through
Mike's channel. This file exists so that the ask, when he makes
it, is exact.

## The three roles (stated so the ask is honest)

- **Implementer:** the court (Alfred, under Mike's direction) —
  built the Castle, ran the seasons' evidence, wrote the
  verifier.
- **Independent reviewer:** a party who did none of that,
  working from the preserved evidence alone.
- **Accountable human:** Mike. The review informs his decisions;
  it does not make them.

An AI-assisted review is welcome and useful; it is not, by
itself, the independent qualification this package asks for.
The ask is for a reviewer whose work the implementer did not
direct.

## Evidence index (all in the book, all preserved)

- Opening manifest (frozen, freeze ledger 15281988):
  `hookcraft/cookbook/castle/opening-manifest.json`
  (manifest SHA-256 `d68b288d…`).
- Complete-observation verdict, Rev. 2:
  `hookcraft/cookbook/castle/verdict-rev2.json` — WALL HELD over
  ledgers 15269649..15281988, classification of all 107 unique
  transactions on the nine perimeter accounts, the outstanding
  1,500,000-drop refund liability carried as preserved.
- The verifier package and its offline instructions:
  `hookcraft/cookbook/castle/` (`verify-rev2.mjs`,
  `verify-castle.mjs`, `VERIFY.md`), with the Milestone 2
  reproduction results under `hookcraft/cookbook/castle/results/`
  and the preserved evidence under
  `hookcraft/cookbook/castle/evidence-preserved/` (12,341
  headers, both network modes reconciled).
- Build records: `strategy/CASTLE-BUILD-2026-12-26.md`,
  `strategy/CASTLE-BUILD-2-2026-12-26.md`,
  `strategy/CASTLE-KILL-FIX-2026-12-27.md`.
- The formal model of the Castle's accounting:
  blood-tribunal `castle-model/` (CASTLE.tla; CST-P01–P12 proved
  over the finite instance; 12/12 mutants caught) and its record.
- The refund decision package:
  `strategy/CASTLE-REFUND-DECISION-2026-12-27.md`.
- This milestone's record:
  `strategy/MILESTONE-4-CASTLE-TRIBUNAL-2026-12-27.md`.

## The scope the reviewer is asked to cover

1. **Reproduce the reconciliation** from the preserved evidence:
   rebuild the interval's transaction set from the preserved
   headers and account records, and confirm or refute the
   coverage claim (12,340 of 12,340 headers, no breaks).
2. **Re-run the verifier offline** against the preserved
   evidence and confirm or refute the classification: every
   class count, and specifically the zero counts — VALUE_BREACH
   0, POLICY_BREACH 0, CONTROL_BREACH 0, EVIDENCE_GAP 0,
   UNCLASSIFIED 0.
3. **Judge the classification rules themselves**: is the
   authorization linkage (bounty ↔ claim, refund ↔ inbound)
   sound as defined? Are there delivery shapes the rules would
   misclassify as authorized?
4. **Judge the scope statement**: is WALL HELD honestly bounded
   to public-adversary resistance, with the custody
   non-claim stated wherever the verdict is stated?
5. **Judge the CASTLE-05 liability's treatment**: preserved,
   covered, and named — and, if the reviewer has a view, which
   of the decision package's mechanisms the evidence best
   supports.

## What is NOT asked

- No H4 (security qualification) award is implied, requested,
  or expected from this review; that gate stands on its own
  record.
- No mainnet anything: the Castle is Xahau testnet, and the
  review's scope is the testnet season.
- No opening decision: whether the Castle ever opens to outside
  participants is the accountable human's, informed — not
  made — by the review.
- No deadline is attached by the implementer. The reviewer sets
  their own terms; the court's part is the evidence, complete
  and preserved, and answers on the record.

*End of package. Prepared, not sent.*
