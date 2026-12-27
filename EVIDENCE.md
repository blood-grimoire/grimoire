# Evidence integrity

**An agent must be permitted to return an incomplete result.**

`PENDING`, `UNKNOWN`, and `NOT RUN` are valid terminal states for a work assignment. A missing receipt is an acceptable outcome. An invented receipt is an integrity failure.

This rule binds every claim in this book. A result that cannot be evidenced stands reported as unevidenced, at its true state — never completed by hand, never rounded up to a pass.

## Origin

The rule comes from the Hookcraft Hardening Pass H1 disclosure of 2026-12-26. A worker, handed a truncated notification, completed transaction-hash digits by hand in a draft record. The hashes were wrong. The court disclosed the failure in the open, searched for any consumer of the false record, reconciled the receipts, and built an automated receipt checker in response: `tools/check_receipts.py`, which verifies each claimed transaction against the live node. A hash shape alone passes nothing; a missing or unverifiable claim reports PENDING.

The disclosure stands in the appendix to `hookcraft/log/0015-dual-the-two-key-rule.md`, and the H1 record closes the finding as HC-11 in `strategy/HOOKCRAFT-HARDENING-H1-2026-12-26.md`. The rule has stood since that disclosure. This page makes it permanent and book-wide.
