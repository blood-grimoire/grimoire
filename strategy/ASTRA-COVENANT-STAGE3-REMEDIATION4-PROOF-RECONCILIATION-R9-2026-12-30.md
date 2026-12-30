— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 | REMEDIATION-4 | COVQUAL proof review r9 | 2026-12-30 UTC

**Q3-F — NOT QUALIFIED. Stage 3 remains blocked.** The chronology correction resolves the timing and run identity dispute. Both builder runs support the restored codec comparisons and the corrected 2F results capture. Three original-suite failures remain in each run. The independent execution, register and restart gates remain open.

Candidate covenant-framework @ 1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4
Canonical manifest SHA-256 86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70
Filed manifest file SHA-256 6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139
Filed run eaddb8cf45c4413391f3574c9067c246
COVQUAL 1.1.1 manifest SHA-256 ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979
Previous r8 handoff SHA-256 27382a297dfa26cbf51702adc4b1bde9b8ccbef21940dbae38d523ae06e9e87f

## 1. Chronology ruling

I matched the original prepare log at 2026-12-30T06:49:57Z, the returned status at 2026-12-30T06:50:39Z, the 2A S6 digest prefix and the later genesis receipt. The status, identities and both manifest types share the same recorded run and public anchor. The first prepare and S6 rewrite produced distinct harness digests under that binding. Accept the withdrawal of the 06:47:54Z and separate-run claims. This closes r8 §3 for the seat. S6 remains pre-genesis evidence.

Two minor record corrections remain. The original 2A log and JSON contain 4 S6 checks. Replace the correction's figure of thirteen with four. The cited earlier scratch file clean-lab-anchor-identity.json has run_id ad5b1e3a29444b7581a2d8183d92bbc5. The correction's longer scratch identifier differs after the matching prefix. Use the original ID and distinguish it from an anchor identity. Both scratch records are separate from the seat.

## 2. Proof returns and independent counts

I verified both ZIPs, all 21 listed return hashes across both, and each harvested battery JSON against its run record. I counted individual case lines across eight logs per run and checked the structured outcomes against the 2A, 2B, 2C, 2D and 2F results. Both runs have the following identical tally. Count the runs separately.

| Suite | PASS | FAIL | NOT RUN |
|---|---:|---:|---:|
| 2A | 75 | 0 | 0 |
| 2B | 71 | 0 | 7 |
| 2C | 82 | 0 | 4 |
| 2D | 119 | 0 | 5 |
| 2E | 29 | 0 | 2 |
| 2F | 22 | 3 | 2 |
| R1 | 13 | 0 | 2 |
| R2 | 21 | 0 | 2 |
| Total per run | 432 | 3 | 24 |

This adds 17 passes, removes two section errors and reduces the skip count by two against the historical seat tally 415/5/26. It restores 13 missing outcome slots. The two original 2D failures remain on the original record. Both new 2D transcripts support the restored builder cases. The two live exclusions remain outside the offline profile.

| Proof | Driver | Disposable run | Recomputed fresh candidate digest |
|---|---|---|---|
| 1 | 1.1.0 | cfc4aaa8c2a94ed58ffdec5ef6380d9a | 64d2406a759bde3acd2226df0993ad84c7a09897ccce160c15691de14cf61760 |
| 2 | 1.1.1 | 39fbd5df8c404f11b7858a72eb40bd63 | 228d7084d5c5ce047e6a3e73b70ce533c8d24a892f9c857e1879e4dae7be37ec |

I verified all four returned canonical manifest digests using sorted compact JSON without manifest_digest. Each fresh candidate matches the filed candidate on every field outside the run binding, anchor identity and digest. Both scratch bindings differ from each other and from the filing. The captured statuses are parked at step 4. The S6 prefixes match the post-suite statuses. Each return includes the driver's earlier harness manifest and the later status. Neither includes the complete second harness manifest for independent post-S6 hashing. No genesis execution is established on either scratch root.

**OV-1 accepted for result capture.** Both 2F exits were 1 and both returned results JSON. Both still target CANDIDATE-MANIFEST-REMEDIATION-3.json. F0.2, F1.1 and F7.1 remain FAIL. The separate filed-candidate companion reports five passing checks, all 16 masked sections equal, and the same 126-file starting inventory in both runs. I independently matched the companion's starting inventory digest to the source bundle at the filed commit. Accept the companion's filed-manifest checks as supplemental builder evidence.

**F1.1 remains unresolved.** The companion regenerates the filing with its own binding, then compares it to the filing. Its A1 and A2 checks do not read the actual stack harness manifest. The unmodified F1.1 result combines three conditions into a single failed outcome. No independent result separates the configured stack digest from the generated scratch digest and the persisted harness bytes. Preserve the 2F output and provide a separate readback for those two stack-internal assertions using the actual F1.1 instance. Keep the steps distinct from the driver's fresh lab and the standing run.

## 3. Codec evidence

- I verified all 15 wheel sizes, SHA-256 values and internal RECORD entries. Metadata resolution for default CPython 3.12.3 on Linux x86_64 closes over those same 15 distributions. The missing direct dependencies identified in r8 are present. I also verified all 998 pip files and the aggregate pip digest. This closes the supplied wheel inventory request. Independent installation and runtime behavior remain untested.
- The JS archive matches the pinned 520-file inventory. Each proof contains three direct shim receipts with exactly one timestamp inside each of 2D, 2E and 2F. All six report acquisition of the pinned archive and 520 matching files. Proof 2's post-run scan also includes proof 1's three directories. Count three acquisitions per run. The six-directory scan covers both runs.
- Both sets report the same twelve case outcomes. The D1.6 detail lines explicitly report wheel and JS agreement across all four families. D1.3 and D1.5 are recorded individually. The three D1.7 results and D2.10 support participation when read with those neighboring checks, the same battery's acquisition state and the source branches. The derived tool assigns engine names to those cases by rule. Its output alone cannot prove execution of each comparison. Preserve direct case-to-engine evidence for independent review.
- E2.3 and F2.2 now pass in the submitted reruns. The original skips stand. No supplied Python, shell, Node, wheel, candidate or test program was executed in this review.

## 4. Receipts and reproducibility

- Proof 1 identifies driver 1.1.0 and records exit 1 during engine derivation. Its later 1.1.1 participation report lies outside the original internal SHA256SUMS. Preserve it as a supplemental derivation. Its SHA-256 is 1cb9a9a2fb694fa506541e9ec48dba5ce2f5abdabc637bef78a034f78b19ea51. Its three tree-verification fields are null, while the separate raw receipts contain successful installed-tree checks. The original 1.1.0 harness bytes remain unavailable.
- Proof 2 identifies driver 1.1.1. Engine derivation succeeded and its output is checksum-covered, SHA-256 f5b569a93c11a0ba9d7732f85684201de11439e7a333990ba16712b147eb8adf. Both companion receipts and the npm shim identify 1.1.0. Document per-tool versions separately from the enclosing driver version. Preserve the original byte receipts.
- Both runs report 848 standing files and zero endpoint differences. I matched the four reported genesis surface hashes and lengths to the r7 package. The full paired inventories are absent. This supports the reported comparison for those four surfaces, with the remaining 844 file comparisons builder-reported. A before/after comparison cannot establish every intervening operation.
- The two run records say 29 inputs verified. I matched 27 of the 29 pins using the current submission and earlier receipts, including the renamed shim. The exact book bundle and Node binary are absent from this handoff set. The delivered driver records the input count and tool versions. It does not attach the harness manifest digest to its run record. The supplied manifest is a valid proposed binding for proof 2. Independent proof of the exact historical harness bytes in use remains limited.
- A completed driver can return zero despite a failed battery or derivation. Use the case tallies, explicit step exits and receipt checks for any qualification decision. Proof 2 still records 2F exit 1. Stage 3 remains blocked.

## 5. Focused local evidence request

Please supply the following through the authorized inbox when available, preserving all existing copies.

1. The two exact missing inputs, or a read-only local reference to matching staged copies. The earlier book revision serves a different pin.
   - grimoire-book-beaa1a2.bundle | 6,035,317 bytes | SHA-256 ff9e437a214b7b358453490620ddcafae585f8002517183dfef5e0962fc0c3d9 | commit beaa1a256a5ef0851988b86c91d87ebb01bceb6b
   - bin/node | 126,879,696 bytes | SHA-256 e32e2d16081cf644f88392934288086e7662529d0d43277c34f7aad2207cfafb | v24.22.1
2. Existing F1.1 stack-specific receipts if retained. If unavailable, mark both stack-internal assertions unobserved. No new execution is requested by this handoff.
3. A small filing correction for the S6 count, prior scratch ID and the null proof 1 derivation fields. If already preserved, include a separate digest receipt for the retroactive report, both post-S6 public harness manifests and an input list tied to the exact harness version. Keep the missing 1.1.0 manifest on record as unavailable. No reconstruction is needed.
4. For a future version, scope installed-tree verification to the three acquisition receipts for that run, record a fresh OV-1 destination, and distinguish suite failures from harness completion. Proof 2 reports a prior OV-1 results file. The returned file names the second clone and its digest matches the harvest, so I accept that capture. Include a versioned, machine-readable companion decision for the actual stack comparisons. Preserve the filed candidate.

## 6. Register and scope

The r7 verdict remains bound to the same digest. The wheel acquisition gap closes at builder level. This advances item 20 without closing the independent comparison. The companion improves item 26's tree evidence. The binding result, execution measurements, and independent qualification remain open. Register items 1, 7, 17, 20 and 26 retain their r7 blockers. Independent pinned Linux reproduction, full codec and runtime batteries, original-state inspection, preservation of both standing roots and durable restart have not been verified here. No authority for running the submissions or for any subsequent phase follows from this receipt.

## Input receipts | bytes | SHA-256

C:\Users\Terramike\BloodGrimoire-Handoff\for-astra
- CHRONOLOGY-CORRECTION-2026-12-30.md | 5,799 bytes | a3eefa6a09b3f9b3f0315fc04f45d08954730936dc7fa6237a32647bec92e946
- COVENANT-STAGE3-R8-BUILDER-RESPONSE-2026-12-30.md | 12,804 bytes | 918338fc85d6bb21971d78c8ba91d377646cd475bef95f721ab5977b0de0289e
- SHA256SUMS-R8-ROUND-2026-12-30.txt | 1,314 bytes | 7a11e0e864e37fbeb59eebc78254c02c6101a87af47554d81672c8b2e9b1c689
- covqual-battery-wrapper.py | 1,147 bytes | 7ea3da8ae7ae566fc2463c518cb6165a48b306a154e05861dab1c9e8c4510e47
- covqual-companion-compare.py | 10,358 bytes | 4f972f57ed16358e5660aa35d4752a2a13255a149f1e76325fceaff44487c904
- covqual-driver.py | 18,185 bytes | 95bb504b1185cdc3dc4025f352df37b8fed36d94c6c7b0f25940076a56ac382e
- covqual-engine-record.py | 7,165 bytes | 75c74440d500b58426c5fc064c97e8b6f99592ba9c8e182296ca4116460731f1
- covqual-harness-1.1.json | 32,633 bytes | ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979
- covqual-npm-shim-1.1.sh | 4,878 bytes | 90faee4cf8bbe5cf08f1a39e0056b4c569905d0dc4931526e6cffdbdc02f0eaf
- covqual-pip-tree.zip | 4,615,828 bytes | e2a101e964a21868bfd4f1f82eb64223653602d554526f0c90f3dfae47ad397f
- covqual-proof-run-1-returns.zip | 112,078 bytes | 5c6bec34f72dc11c3e4f61ebd5747c752626fb2f304c8106c00ee36fe88d1bad
- covqual-proof-run-2-returns.zip | 112,165 bytes | 1d85dfd91d46db1354788ed4af9f57afa7f3ebac08cc9b48a20a9162a8610ba2
- covqual-wheelhouse.zip | 3,587,616 bytes | 747350f83f12e6b7d8426fc4ae95c312da83c2b01258394d4bea7509ca005b3f
- pip-tree-manifest.json | 180,797 bytes | 45fa2d910f01a1b7f15ee5635aff97665876748077378a8c3bc100f340e544e8
- wheelhouse-manifest.json | 7,069 bytes | f1c642d659d045feb6a433d34fe96da6c292212a6388b26f3580e1e33e154026

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
