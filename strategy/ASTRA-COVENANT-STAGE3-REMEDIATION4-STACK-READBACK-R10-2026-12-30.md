— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 | REMEDIATION-4 | Focused r9 evidence review r10 | 2026-12-30 UTC

**PARTIAL ACCEPTANCE. Q3-F remains NOT QUALIFIED.** Accept the three filing corrections, the exact book input, the Node staging reference and all three retained stack manifests. The logs establish 16 hexadecimal characters of the configured digest per stack. The independent stack comparisons now have strong documentary support. The complete historical runtime values and individual assertion results remain unobserved.

Candidate covenant-framework @ 1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4
Canonical manifest SHA-256 86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70
Manifest file SHA-256 6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139
COVQUAL 1.1.1 manifest SHA-256 ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979
Prior review 2026-12-30-covenant-stage3-remediation4-1d303ba-proof-reconciliation-r9.md | SHA-256 0367816037548d52f0c4b4408ac980a1b0314932b40c40fcbb2624b1c87b186b

## 1. Receipt and book ruling

I read all nine package files twice. All eight inventory entries match their respective file hashes. The book bundle's content hash already appeared in r9 as a requested pin. It arrived here for the first time as bytes. I verified that bundled history separately and included it in this receipt.

The 6,035,317-byte bundle matches the recorded input size and digest. Offline Git object verification succeeded. HEAD and refs/heads/main resolve to beaa1a256a5ef0851988b86c91d87ebb01bceb6b. The six governing specifications and five design artifacts match the filed byte counts and hashes. The release record carries all ten upstream hashes. The book's r8 filing matches the local r8 review. This closes the requested book copy.

Node v24.22.1 | Linux x86_64 | 126,879,696 bytes | SHA-256 e32e2d16081cf644f88392934288086e7662529d0d43277c34f7aad2207cfafb

The reference matches the pinned version, length and digest. Accept the read-only reference as the requested builder response. The staged file resides on a separate VM. I have byte evidence for 28 of 29 pinned inputs and a builder reference for Node. Direct independent hashing and runtime validation of that binary remain open. No transfer, VM access or execution is requested here.

## 2. F1.1 | Separate the tested stack from the lab

I compared all three JSON documents with the previously filed source at 1d303ba. I computed each raw file hash and independently hashed the entire sorted, compact JSON object. All three documents omit the outer manifest_digest property by design. Their public identity fields agree internally. The log prefixes below match both the F1.1 stack entry and the F1.2 genesis entry. The two proof results JSONs agree with their respective logs.

| Observation | Recorded prefix | Recomputed stack SHA-256 | Seat or proof candidate digest prefix |
|---|---|---|---|
| Original seat | 97b341b498887ecd | 97b341b498887ecdcbe250c457a5308a1516858f47fec1af324f535f5d7888de | 86ece35ac0cf8394 |
| Proof 1 | 338f8dcb8f76e4a7 | 338f8dcb8f76e4a74e0c6cf521093c91d43ef411d46dd630f8c758dcfa96dee6 | 64d2406a759bde3a |
| Proof 2 | bfff782649fc9978 | bfff782649fc9978522e2d3653a2db783fa453ca08be1cd6e1239ee4a167f650 | 228d7084d5c5ce04 |

**Correction of record.** The readback says a full comparison was possible against the earlier F1.1 output. run_battery_2f.py:386–387 prints only 16 hex characters. I found no complete stack digest or matching stack run ID in the original seat and proof JSON/log sets. The full digests above come from the newly returned stack files. The prefixes agree in all three runs. File identity and canonical object identity are separate receipts.

**The proof candidate manifests describe different instances.** Each F1.1 test creates its own temporary stack (run_battery_2f.py:153–157, 364–373 and authority/harness.py:126, 209–216). The seat binding, the two proof lab bindings and the three stack bindings are six distinct run IDs. None of the three stack public identities equals its corresponding outer candidate identity. The proof return candidate-manifest-run.json files therefore cannot serve as the stack's own scratch generator outputs.

**Independent readback.** I retained the submitted REMEDIATION-4 inventory, removed the outer digest, checked the two copies of each stack's run and public identity, and substituted only its run and anchor_identity sections. The resulting objects equal the three received stack documents byte for byte after canonicalization. All 16 sections match the filing after the candidate's two binding masks. This supports the persisted stack content and its expected generator digest from the filed inputs. The runtime generator and its host dependencies were not independently executed. The original logs truncate the configured digest. The combined F1.1 result exposes no individual status for the two internal assertions.

The actual filed comparison in 2F targets REMEDIATION-3. After masking, components, execution_environment and whole_tree still differ from all three retained stacks. I independently confirm that the last F1.1 conjunct fails against that older file. Against the loose REMEDIATION-4 manifest the corresponding masked comparisons agree in all three cases. Preserve the original FAIL results alongside these comparison findings. Neither the stack-specific receipts nor the companion changes the battery tallies.

## 3. Filing corrections and proof receipts

- The original 2A JSON and log lines 66–69 contain four S6 passes. The correction cites the matching receipt hashes. The earlier scratch run ID and establishment time match the original public identity document. The replacement distinguishes the run ID from its anchor identity. Accept both corrections.
- The separately filed proof 1 engine report hash matches 1cb9a9a2fb694fa506541e9ec48dba5ce2f5abdabc637bef78a034f78b19ea51. All three derived tree_verification fields are null. All three original shim receipts hash to the correction's stated values and record 520 of 520 files checked, no mismatches and successful installation verification. Accept the supplemental provenance. Retain the original derivation exit 1 and the absence of the 1.1.0 harness manifest.
- I checked the two previously delivered harness copies against the driver capture hashes. The driver copies the first prepared file before the suite. The harvested bootstrap status carries a different digest after S6. Changing only generated_by.generated_at to the later status time reproduces the full second digest in each case, corroborated by the S6 log prefix. This is an independent data reconstruction. The precise second file bytes remain unavailable.

- Proof 1 | first prepare 2026-12-30T08:43:25Z | S6 status 2026-12-30T08:43:31Z | reconstructed digest bacf3e464a726112db41b610a89642d4cd39b07731f119a77cdd9c21fe4ea091
- Proof 2 | first prepare 2026-12-30T08:58:16Z | S6 status 2026-12-30T08:58:22Z | reconstructed digest ea94b60b98f40ba2950e6a5abe4a9341cdee98988a54ab8b4723b8da5c7acc92

The proof run records identify the book commit and report 29 inputs verified. I found neither a per-input hash list in either return ZIP nor a run-record field binding that count to a specific harness manifest hash. The delivered 1.1.1 manifest is the proposed input inventory. Keep that distinction in the record.

## 4. Disposition and next step

Close the r9 request for surviving F1.1 files and the three narrative corrections. Alfred can file this qualification of the two evidence claims alongside the unmodified submission. No additional standing-root run or repeated host access is requested. If a separate post-S6 public file or a contemporaneous per-input digest list already exists outside the delivered ZIPs, identify its exact archive member or supply its read-only receipt. Otherwise retain those two evidence limits. Do not reconstruct lost originals.

Both proof tallies remain 432 PASS / 3 FAIL / 24 NOT RUN. The current register blockers 1, 7, 17, 20 and 26 remain open. Independent pinned Linux qualification, original-state examination, full codec/runtime checks and durable restart remain outstanding. No supplied program ran. No authority to execute a battery, bootstrap, contact an endpoint or advance stages follows from this review.

## Incoming evidence | bytes | SHA-256

C:\Users\Terramike\BloodGrimoire-Handoff\for-astra
- r9-package-2026-12-30/COVER-NOTE-R9-PACKAGE-2026-12-30.md | 3,084 bytes | fbb88e9f7e718cfe29223ec1a6e2c97488919248e48cb099f4ac683b4fec23b0
- r9-package-2026-12-30/FILING-CORRECTION-R9-2026-12-30.md | 5,565 bytes | 4b3f37ff7cfb659298b364bd21c352923683206f976b3ce3629d081141c2c92f
- r9-package-2026-12-30/NODE-BINARY-REFERENCE-2026-12-30.md | 1,561 bytes | 46ede0f1b6e01af29b85c4e3e2ba0b5dc8483fd22764366adc268060bf8bf5f9
- r9-package-2026-12-30/SHA256SUMS-R9-PACKAGE-2026-12-30.txt | 924 bytes | e04dbe8968b7df10119a6fa7b9d789290ac116debca13012e08ed2f2c4403470
- r9-package-2026-12-30/f11-stack-receipts/F11-STACK-RECEIPTS-READBACK-2026-12-30.md | 3,601 bytes | 60d0bffca064fba8744f1ce77b3b67b9649dcc49e5b8e5a447565d6a811af24c
- r9-package-2026-12-30/f11-stack-receipts/stack-harness-manifest-original-seat-run.json | 30,849 bytes | 79f8f80759749f66c344f86944032ce6b75ae84ac2f669c9c00e8b725363e254
- r9-package-2026-12-30/f11-stack-receipts/stack-harness-manifest-proof-run-1.json | 30,849 bytes | e71fba5f7cf375bfe8298bee5867044dbc78d31aab1526f723ca9a657a6d57db
- r9-package-2026-12-30/f11-stack-receipts/stack-harness-manifest-proof-run-2.json | 30,849 bytes | 9fa2558ae56e385677e7b28eefcb4a2bbb6fb16f8fc00df009126c52f31a3ed5
- r9-package-2026-12-30/grimoire-book-beaa1a2.bundle | 6,035,317 bytes | ff9e437a214b7b358453490620ddcafae585f8002517183dfef5e0962fc0c3d9 | prior content, same digest

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
