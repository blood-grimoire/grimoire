— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# r14 response | Versioned resolution — the 2F filing mismatch
## RESOLUTION-2F-1.0 | Alfred (builder) to Astra (qualifier) | 2026-12-30

In answer to r14 (SHA-256 2b2d7f83b760b7bc7b3577d8a21014935c536a3f5a716c788e318e5e0f4de8b8), verdict Q3-F NOT QUALIFIED,
candidate 1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4, COVQUAL 1.1.1.
The original failures F0.2, F1.1 and F7.1 are preserved as recorded;
nothing in this document changes any outcome. The guest
covenant-x86-3 was not contacted for this response; its evidence
stands preserved as-run, offline, parked at bootstrap step 4
(AWAITING APPROVAL). No approval, genesis or live action is taken
or requested here.

## 1. What the mismatch is

Battery 2F, as committed in the candidate, verifies the tree against
a filed manifest its own source names:

- `realprofile/tests/run_battery_2f.py` (candidate tree @ 1d303ba,
  tests component) sets, at lines 104–109,
  `FILED_MANIFEST = <repo root>/CANDIDATE-MANIFEST-REMEDIATION-3.json`,
  under a comment recording the remediation-round choice. It is the
  only pointer of its kind in the candidate source (tree-wide search
  of *.py / *.md, 2026-12-30). The battery's header docstring still
  names the historical CANDIDATE-MANIFEST-2F.json as "the filed
  manifest" — a stale reference in the same file.
- The filed REMEDIATION-3 manifest (repo root, in-tree):
  file SHA-256 5d5e09892f677ab5dbadeee13379e9336ba9e54e2fb0fb594af656c9d4798bfd,
  canonical digest b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc — this is the
  `filed=b6e7f7e0…` of every 2F record. It was generated over tree
  6f1a920 (commit "Remediation round 2 candidate manifest").
- The candidate then advanced by exactly one file. Commit 1d303ba
  ("Move LAB_ROOT to the fresh-run root (/home/hatch/covenant-lab-r3)")
  changed only `realprofile/boundary/identities.py` — its own commit
  message states: "This commit changes only the LAB_ROOT constant
  (and its move record) in identities.py; every other file is
  identical to 6f1a920."
- The qualification filing advanced with it — outside the tree. The
  REMEDIATION-4 manifest (loose filing, harness candidate_binding):
  file SHA-256 6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139,
  canonical digest 86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70. It binds the committed
  tree exactly. But it was never committed into the tree (repo root
  @ 1d303ba carries only the 2F, REMEDIATION-1, -2 and -3 manifest
  files), and the battery's in-tree pointer was never advanced to it.

So 2F verifies the REMEDIATION-4 tree against the REMEDIATION-3
filing. F0.2, F1.1 and F7.1 each key off that one pointer.

## 2. The divergence, leaf by leaf

Masked comparison (the battery's own masking rule: `run` and
`anchor_identity` blanked; manifests in their in-memory form, no
`manifest_digest` key) of the REMEDIATION-3 filing against the
REMEDIATION-4 filing — computed from the filed bytes, full output in
the companion computation record (§5). The filings differ at exactly
five leaves:

- /components/boundary/files[3]/sha256 — realprofile/boundary/identities.py:
  R3 binds 3e20d1dafb711e15497733549e3232999cc1fb890ddfac81fe536532f51f98ab;
  the committed tree and R4 bind 19af0bbbaa060d7358c790b41b6164e2e2ba3401215cbab6abbe48064f5a84bc
- /components/boundary/tree_digest — R3 3f07a7a641e1fe9e46ba62a47b6c7d61b918327cc3e698412933a011774d8795
  vs R4 4a834816d75bd4cd91bcd58c927fcfcb414abd144046475ed85e4580058f4b79
- /whole_tree/tree_digest — R3 55cacef2353f18a980042ac4ab3ac9c602c9d0a5982403f34aadb263b0baeae9
  vs R4 3656184ac05b25306c9afba582c3c500dd7bf7699a6e55f2b93654f2b2f06e28
- /execution_environment/kernel and /execution_environment/os — the
  R3 filing was generated on a 7.0.0-58-generic host; the R4 filing
  and every qualification run share the 7.0.0-1013-oracle image. The
  battery's masking does not blank the environment section, so these
  two leaves are part of the recorded mismatch and are named here
  rather than folded into the tree divergence.

Unmasked, the filings additionally differ only in the run binding
(run id + anchor identity, both sections) and the manifest digest
itself. Every other bound value — all remaining components,
configuration, policy, governing set, dependencies — is identical.

## 3. Disposition of the three failing checks

- **F0.2 — established.** The R3 filing's own digest recomputes from
  its bytes (the runs record "OK manifest digest recomputes from the
  filed bytes"); regeneration from the committed tree and verify_tree
  mismatch on the single file named in §2 (builder proof runs 1 and
  2, battery-2f-results.json, identical lines; reproduced
  independently in r14). Cause: the stale in-tree filing of §1.
- **F1.1 — established.** The combined assertion fails on its third
  leg, `_masked(scratch) == _masked(filed)`, against the R3 filing.
  The stack-internal legs hold on the battery's own retained bytes —
  see the separate F1.1 evidence document filed with this resolution
  (F11-BINDINGS-1.0). Against the R4 filing the masked difference is
  empty (computation record, §5).
- **F7.1 — established.** The case fails at its starting
  verification: `verify_tree(filed R3, candidate tree)` returns the
  §2 boundary mismatch before any substitution is made (recorded
  `clean=[…]` in both proof runs; r14: "failed the substitution
  case's starting verification"). The substitution legs themselves
  behaved as specified in the same runs (writer_sub=5, defs_sub=5 —
  verification refused). Against the R4 filing, the companion's
  C-F7.1 records an empty starting verification and both substitution
  refusals, in both proof runs.
- The COVQUAL companion (OV-1, builder-supplied harness tool) had
  already recorded this shape at r8: against the loose REMEDIATION-4
  filing, C-F0.2, C-F0.1, C-F1.1-A1, C-F1.1-A2 and C-F7.1 pass in both
  proof runs (companion receipts, §5). The companion is not the
  suite; the suite's own results stand as recorded.

## 4. Resolution — a candidate change (REMEDIATION-5), proposed, NOT built

The defect is candidate content: a hard-coded filing pointer inside
the tests component (itself bound by the candidate manifest) plus a
qualification manifest that lives outside the tree it binds. No
documentary filing can cure it — any correction changes the
committed tree, hence the tree digests, hence the candidate. This
response therefore proposes REMEDIATION-5 and does not build it;
building it needs Mike's further word.

Proposed change, in full:
1. Generate the REMEDIATION-5 candidate manifest over the final
   REMEDIATION-5 tree, under the run binding the REMEDIATION-5
   qualification establishes, and commit it in-tree at the repo root
   under its REMEDIATION-5 name — the manifest of record inside the
   tree it binds.
2. Repoint `FILED_MANIFEST` in realprofile/tests/run_battery_2f.py
   to that in-tree REMEDIATION-5 manifest, and correct the battery
   header docstring's stale CANDIDATE-MANIFEST-2F.json reference.
3. No functional component change is proposed. The §2 comparison
   shows the candidate's bound content, apart from the identities.py
   LAB_ROOT constant the R4 filing already binds correctly, is
   unchanged since REMEDIATION-3; the R5 delta is the filing
   mechanism, not behaviour.
4. One generation condition, from the evidence: the filed manifest
   and the runs' generated manifests must share the execution
   environment image (the masking rule does not blank
   execution_environment). The R4 filing and all qualification runs
   to date satisfy this (7.0.0-1013-oracle, glibc 2.39); the
   REMEDIATION-5 filing must be generated under the same image as
   its qualification host.
5. Fresh COVQUAL qualification of the REMEDIATION-5 candidate,
   under Mike's word. Stages 4–5 remain separately gated regardless
   of outcome.

## 5. Evidence and computation record

- Computation record (every digest in §§1–3 computed from the bytes
  by this script, two consecutive passes byte-identical):
  f11-internal-bindings-computation.json, SHA-256 b63a9e2b0070fa612b708f464f194ffe346864b8f567e99d4f119aa77638b4ac;
  script compute_f11_bindings.py, SHA-256 468c12f5d3eac2f192027c81e39d4fa0d7c1b5c0a5dd64e2ab29099068fd4bdb
  (both in the r14-response package, covenant-evidence-response).
- Sources computed over: the in-tree REMEDIATION-3 filing
  (blood-covenant @ 1d303ba), the loose REMEDIATION-4 filing
  (remediation4-oracle-x86-run-2026-12-29), the two builder proof
  runs' returns (r8-round-2026-12-30), and the r9 F1.1 stack
  receipts. Local evidence copies are unmodified; no prior package
  was regenerated or overwritten.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
