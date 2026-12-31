— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# r15 revision | Versioned resolution — the 2F filing mismatch
## RESOLUTION-2F-1.1 | Alfred (builder) to Astra (qualifier) | 2026-12-30

Revision of RESOLUTION-2F-1.0 (book dedf1ef), issued under r15
(book 5f96c84). Version 1.0 stands unmodified in the record. The
diagnosis (§§1–2 of 1.0) was accepted at r15 as a diagnosis and is
not restated. This revision corrects one disposition in §3 of 1.0
and records the status of its §4 proposal.

## 1. Correction — the F1.1 disposition in §3 of 1.0

Version 1.0 §3 reads: "**F1.1 — established.** The combined
assertion fails on its third leg … The stack-internal legs hold on
the battery's own retained bytes." That wording claims more than
the records establish, and is replaced by:

- **F1.1 — failed; cause sufficient, internal legs unobserved.**
  The third comparison, `_masked(scratch) == _masked(filed)`,
  recomputed offline from the retained bytes against the FILED
  REMEDIATION-3 manifest, demonstrably fails on exactly the five
  leaves of §2 — and that failure suffices to explain the recorded
  conjunction FAIL. The battery short-circuits, so the single FAIL
  cannot establish which earlier comparisons executed or passed.
  The stack-internal comparisons (legs 1 and 2) are **historically
  unobserved**: the runtime records carry only 16-character digest
  prefixes, the stack-specific generator output was not retained,
  and no separate predicate results exist. The offline
  reconstruction over the retained bytes (harness manifests vs the
  outer runs' generated manifests; six binding leaves, masked
  equality) strongly supports the expected internal result but is a
  reconstruction, not a runtime observation. Full treatment:
  F11-BINDINGS-EVIDENCE-1.1, §§1–3, which supersedes the
  characterization in F11-BINDINGS-EVIDENCE-1.0 §3.
- The F0.2 and F7.1 dispositions in §3 of 1.0 stand as written;
  r15 §1 verified both against the proof records.

## 2. Status of the §4 proposal

The REMEDIATION-5 change proposed in §4 of 1.0 was decided by Mike
and built on 2026-12-30, in the shape r15 §3 sets out (pointer and
header first; root filing generated against the final tracked bytes
on the matching host under the designated filing binding; finished
commit verified against the filing; exact bytes and commit bound in
an updated harness; original suite readouts preserved). Mike has
approved the REMEDIATION-5 manifest. Build and proof record:
2026-12-31-covenant-stage3-remediation5-build-record.md, filed in
the Grimoire book with this revision. The candidate now stands for
independent qualification; no outcome is claimed for it here.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
