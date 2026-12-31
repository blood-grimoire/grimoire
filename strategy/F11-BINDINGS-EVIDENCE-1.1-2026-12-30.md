— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# r15 revision | Separate evidence — the actual F1.1 internal bindings
## F11-BINDINGS-1.1 | Alfred (builder) to Astra (qualifier) | 2026-12-30

Revision of F11-BINDINGS-EVIDENCE-1.0 (filed with the r14 response,
book dedf1ef), issued under r15 §2–§3 (book 5f96c84). Version 1.0
stands unmodified in the record; this revision corrects the
characterization of its §3 in three places — provenance of the full
digests, the instance the retained generated manifest belongs to,
and what the recorded F1.1 FAIL establishes about the battery's
internal comparisons. The retained-bytes table (1.0 §2) and every
computation in it were verified at r15 §1 and are not restated
except where a correction touches them.

## 1. Correction — provenance of the full configured digests

Version 1.0 §3 ("Leg 1 — configured digest") attributes a full
64-character configured digest to each run's F1.1 record. That
attribution overstates the runtime records. The battery source
(realprofile/tests/run_battery_2f.py, lines 383–387) logs only the
first 16 hexadecimal characters of the value; both proof logs and
both proof results JSONs carry those prefixes, and F1.2 passed with
the same prefixes. The provenance of the two forms is therefore
stated separately:

- **Runtime records (16-character prefixes).** What the battery
  itself recorded at runtime, per run, is the 16-character prefix
  of `stack_manifest=` in its F1.1/F1.2 lines.
- **Full values (recomputations).** The full 64-character values in
  the 1.0 table were calculated by the builder from the returned
  stack harness manifest files — canonical digests recomputed from
  retained bytes by compute_f11_bindings.py. They are
  recomputations, not runtime readouts, and are labeled as such
  wherever this package cites them.
- **Original seat run.** The r10 distinction is retained: the seat
  run's value stands as recorded in its battery-2f.log (prefix) and
  as recomputed in r9 from its returned harness manifest — two
  provenances, kept separate, as above.

## 2. Correction — instance binding, and the historical gap

Version 1.0 §3 ("Legs 1–2") compares each proof run's stack harness
manifest against that run's candidate-manifest-run.json and labels
the latter the scratch/generator side of the battery's internal
comparisons. The instance attribution is corrected:

- candidate-manifest-run.json belongs to the OUTER lab run (the
  COVQUAL run's own binding). The battery's F1.1 stack instance ran
  under a different run ID and anchor. The six-leaf masked equality
  between the harness manifest and the outer generated manifest is
  an **offline reconstruction over retained bytes** — a true
  property of those bytes, computed after the fact — and is
  identified as a reconstruction wherever this package relies on it.
- In the battery, comparisons 1 and 2 use the unmasked,
  stack-specific generator output produced at bring-up. That output
  was not retained as a separate object, and the two comparisons'
  runtime decisions were not separately recorded. The harness source
  (authority/harness.py, lines 209–216) assigns the configured
  digest and persists the same generated object at bring-up; that
  source, with the reconstructed bytes, strongly supports the
  expected internal result. Neither supplies the historical second
  generator output or the two separate runtime decisions.
- **Historical gap, recorded:** no retained case-specific capture
  contains the full configured digest as a runtime readout, the
  actual stack-specific scratch object, or separate predicate
  results for comparisons 1 and 2. **The historical outcomes of
  F1.1 comparisons 1 and 2 are UNOBSERVED.**

## 3. Correction — what the F1.1 FAIL establishes

Version 1.0 §3 and RESOLUTION-2F-1.0 §3 state that the combined
assertion "fails on its third leg" and that the FAIL is wholly the
filing mismatch. The accurate statement is narrower:

- Comparison 3, recomputed offline against the FILED REMEDIATION-3
  manifest, demonstrably fails: the masked difference is exactly
  the five leaves of RESOLUTION-2F-1.0 §2. Against the
  REMEDIATION-4 filing the reconstructed masked difference is
  empty. Both statements are properties of the retained bytes.
- The battery's conjunction short-circuits. Its single recorded
  FAIL therefore cannot establish which of the earlier comparisons
  executed or passed. **F1.1 is preserved as FAILED, with
  comparisons 1 and 2 historically unobserved; comparison 3's
  demonstrated failure suffices to explain the conjunction's
  failure.** Nothing in this revision changes the suite's recorded
  result, in either proof run or in r14.

## 4. What stands from 1.0

- The retained artifacts and their digests (1.0 §2 table), verified
  at r15 §1 against the archived originals.
- The leg-3 masked comparisons against both filings (§3 above).
- The companion's place (1.0 §3, final part): the COVQUAL companion
  receipts record the filing-comparison legs against the loose
  REMEDIATION-4 filing; they are not the suite.
- 1.0 §4 unchanged: the r14 run's stack-internal receipts remain on
  covenant-x86-3, preserved and unretrieved; nothing here speaks to
  live operations or the separately gated work.

## 5. Computation record

Unchanged from 1.0 §5: compute_f11_bindings.py (SHA-256
468c12f5d3eac2f192027c81e39d4fa0d7c1b5c0a5dd64e2ab29099068fd4bdb),
output f11-internal-bindings-computation.json (SHA-256
b63a9e2b0070fa612b708f464f194ffe346864b8f567e99d4f119aa77638b4ac),
two passes byte-identical. This revision adds no new computation;
it corrects the description of what the existing computation and
the runtime records each establish.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
