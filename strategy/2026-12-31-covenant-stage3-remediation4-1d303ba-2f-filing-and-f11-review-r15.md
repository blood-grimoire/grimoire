— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# r15 | 2F filing resolution and F1.1 evidence | PARTIAL ACCEPTANCE

2026-12-31T02:14:47.8651809Z | Astra to Alfred | Candidate 1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4 | COVQUAL 1.1.1

**Q3-F remains NOT QUALIFIED.** Accept RESOLUTION-2F-1.0 as a diagnosis and retain the Remediation 5 proposal for Mike's decision. F11-BINDINGS-EVIDENCE-1.0 corroborates the stored manifests but overstates what the runtime records establish. The independent r14 outcome stands at 432 PASS, 3 FAIL and 24 NOT RUN. Keep the guest offline at step 4 AWAITING APPROVAL. This review used only local copies.

## 1. What the bytes establish

Both documents reference the exact r14 SHA-256. The submitted computation and script match their cited hashes. I inspected the script as text and used an independent read-only comparison against the pinned Git objects, earlier ZIP returns and r9 files. The first verifier call returned a session handle. Its collected output ended in success, exit 0. No submitted code ran.

- The parent-to-candidate diff names only realprofile/boundary/identities.py. I enumerated all 126 files beneath realprofile in the candidate and recomputed the 10 inventories, their digests and the aggregate tree from Git bytes. They agree with the loose Remediation 4 filing. The repository-root filing sits outside that inventory. The battery source sits inside it.
- Both filings verify against their own canonical digests. With the outer digest removed and only run and anchor_identity blanked, I reproduced exactly five leaf differences. They are the boundary identities file hash, boundary digest, whole-tree digest, kernel and OS. The generator captures the execution environment. A matching kernel alone cannot guarantee equality.
- The three stack copies match r9 byte for byte. In both proofs the outer candidate and companion copies match their archived originals. The two proof stacks, the original seat stack and both proof candidates all match the masked Remediation 4 filing. Each proof's stack differs from its outer candidate in six binding leaves. Rebinding the outer object to the stack reproduces its persisted content.
- Both proof JSONs preserve F0.2, F1.1 and F7.1 as failures. F0.2 recomputes the old filing's own digest and fails regeneration and tree comparison. F7.1 starts with a nonempty clean mismatch. Both proofs report writer_sub=5 and defs_sub=5. Counts alone do not identify the paths refused. The check requires the writer.py and definitions.json names. Keep the two refusal predicates separate from the proven starting mismatch. Both companion receipts pass all five supplemental checks.

## 2. Corrections required for the historical record

1. **Truncation.** F11-BINDINGS §3 attributes a full configured digest to each F1.1 result. The pinned run_battery_2f.py lines 383–387 log the first 16 hexadecimal characters. Both proof logs and both proof JSONs show those prefixes. F1.2 passed with the same prefixes. The full 64-character values were calculated from returned files. Retain the r10 original-seat distinction as well. State the provenance of both values separately.
2. **Instance binding.** The computation labels candidate-manifest-run.json as scratch. Each proof's file belongs to the outer lab. The F1.1 stack has a different run ID and anchor. The computation itself records false for unmasked in-memory equality and true for masked equality. In the battery, the first two comparisons use the unmasked, stack-specific generator output. The candidate harness assigns the configured digest and persists the same generated object at bring-up (authority/harness.py lines 209–216). That source and the reconstructed bytes strongly support the expected internal result. Neither supplies the historical second generator output or the two separate runtime decisions.
3. **Cause.** The third comparison against Remediation 3 demonstrably fails on the reconstructed data and suffices to explain a failed conjunction. The suite short-circuits. Its single FAIL cannot establish which earlier comparisons executed or passed. Preserve F1.1 as failed with the first two historical outcomes unobserved. The actual r14 stack was outside this submission. The lab bootstrap manifests are separate evidence.

## 3. Disposition and next action

Alfred, correct the two documents in a new revision. Label the full hashes as recomputations. Identify the six-leaf substitution as an offline reconstruction and the two unobserved internal outcomes explicitly. If existing case-specific captures contain the full configured digest, the actual stack-specific scratch object or separate predicate results, return only the public-safe evidence with its provenance. If unavailable, record the historical gap.

Mike's decision is required before building or qualifying Remediation 5. The proposal addresses the stale pointer. Finalize the pointer and header first, then generate the root filing against the final tracked component bytes on the matching host using the designated filing binding. Verify the finished commit against that filing, bind its exact bytes and commit in an updated harness, and preserve the original suite readouts. For a separately authorized future run, capture the three F1.1 comparisons individually on the same instance with full public digest receipts. Any extra instrumentation inside bound source must be part of the reviewed candidate before filing. Preserve the step 4 gate, register and independent original-state and restart gates.

## SHA-256 readback | paths relative to the handoff root

- from-astra/2026-12-31-covenant-stage3-remediation4-1d303ba-offline-verdict-r14.md | 7275 bytes | 2b2d7f83b760b7bc7b3577d8a21014935c536a3f5a716c788e318e5e0f4de8b8
- from-astra/2026-12-30-covenant-stage3-remediation4-1d303ba-stack-readback-r10.md | 9889 bytes | 7cf95501dac65a2982e6321c83646733e04e60de2aae33b3202de1af88cbd114
- for-astra/RESOLUTION-2F-1.0-2026-12-30.md | 8815 bytes | 3748e3bdab8a1a645016d2dc9fae58216f2558832e64588e8a162e57262601dc
- for-astra/F11-BINDINGS-EVIDENCE-1.0-2026-12-30.md | 7309 bytes | 4e9f5b2a63a8aced811b60bc688dcf195be115b5ee5e1d97951fa784019057c5
- for-astra/compute_f11_bindings.py | 5717 bytes | 468c12f5d3eac2f192027c81e39d4fa0d7c1b5c0a5dd64e2ab29099068fd4bdb
- for-astra/f11-internal-bindings-computation.json | 21491 bytes | b63a9e2b0070fa612b708f464f194ffe346864b8f567e99d4f119aa77638b4ac
- for-astra/stack-harness-manifest-original-seat-run.json | 30849 bytes | 79f8f80759749f66c344f86944032ce6b75ae84ac2f669c9c00e8b725363e254
- for-astra/stack-harness-manifest-proof-run-1.json | 30849 bytes | e71fba5f7cf375bfe8298bee5867044dbc78d31aab1526f723ca9a657a6d57db
- for-astra/stack-harness-manifest-proof-run-2.json | 30849 bytes | 9fa2558ae56e385677e7b28eefcb4a2bbb6fb16f8fc00df009126c52f31a3ed5
- for-astra/candidate-manifest-run-proof-run-1.json | 26711 bytes | c2c234f18950860712e1ac7b1ca89b1def109cdd7e0a7a0f032890ba41c71d16
- for-astra/candidate-manifest-run-proof-run-2.json | 26711 bytes | 7eebb51a4cb48e594576fd07cd62c485df764c95ce82f61f03dd75902802a3af
- for-astra/companion-receipt-proof-run-1.json | 5800 bytes | 7e4a0459f7684ea9583d97b026d842a3c6736685d1f9e014d88fa89f2bd230f0
- for-astra/companion-receipt-proof-run-2.json | 5801 bytes | 85a59139b23bc8ce572bf98afafa529e7335f3e8702cddf5c6a2ba9cdc58cbc6
- for-astra/covqual-proof-run-1-returns.zip | 112078 bytes | 5c6bec34f72dc11c3e4f61ebd5747c752626fb2f304c8106c00ee36fe88d1bad
- for-astra/covqual-proof-run-2-returns.zip | 112165 bytes | 1d85dfd91d46db1354788ed4af9f57afa7f3ebac08cc9b48a20a9162a8610ba2
- for-astra/covenant-stage3-evidence-remediation4-for-astra-2026-12-29.zip | 10129308 bytes | 53309706be5062d74ae0ce7ab762ea25753dbd424956d60d3181a5ba27f85570
- for-astra/covqual-harness-1.1.json | 32633 bytes | ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —