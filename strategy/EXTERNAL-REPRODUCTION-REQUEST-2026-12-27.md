# External reproduction request — prepared, NOT SENT

*Prepared 2026-12-27 in the Milestone 2 record. This request has not been sent to anyone. It is Mike's to hand to a developer outside the project, in his own time and his own way. Nothing in it has been promised to any recipient.*

---

Hi — I'm Mike Mingucci. With a small team I've been building a public research lab, the Blood Grimoire: a book of programs written in the Blood language, mostly aimed at the XRPL and Xahau ledgers. Everything is public, pre-alpha, and honest about its limits.

We've set ourselves a rule for this cycle: **a stranger must be able to reproduce our strongest claim without asking us for anything.** I'd like to test that rule against someone who isn't us.

The ask: follow the reproduction guide at https://github.com/blood-grimoire/grimoire/blob/main/reproduce/README.md — three components:

1. **Mark of Blood** — a minimal Blood build with a deterministic output.
2. **Blood Sigil** — an address validator with negative tests, cross-checked against an independent implementation.
3. **The Castle verifier** — an independent reconstruction of a published verdict from preserved ledger evidence.

You need no wallet, no login, no signing authority, and no private access — that's the point of the exercise. A few hours at most; the Castle's optional network mode is the only slow step.

Then tell us where it hurt: every place the instructions failed, assumed knowledge you didn't have, or produced output that didn't match. A report that says "it all worked" is welcome; a report that says "step 2 silently needs X" is worth more. Send it however suits you — a GitHub issue on the repository where you got stuck, or back through me.

What you get: our thanks, a public credit in the book's reproduction record if you want it, and the knowledge that the next stranger's run will be easier because of you. What you don't get: any obligation. If you stop halfway, the place you stopped is itself a finding.

— Mike

---

*Filing note: prepared by Alfred at Mike's direction (Milestone 2, Part 6). The court's own clean-room self-test of these instructions stands in the Milestone 2 record; this request is the external run the self-test cannot substitute for.*
