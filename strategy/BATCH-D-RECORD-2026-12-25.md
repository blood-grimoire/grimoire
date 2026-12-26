# Batch D — the record

This record closes Batch D on 2026-12-25.
SOL's Batch C review ordered the batch.
The order stands at `strategy/SOL-BATCHC-REVIEW-2026-12-25.md`, section 8.
The reconnaissance stands at `research/batch-d-recon-2026-12-25.md`.
The closing pass ran on Mike's release of 2026-12-25 21:14 PT.
The release covered tests, cross-checks, the registry checker, and git commands in blood-xrpl, blood-ward, and this repo.
Every count below comes from a run in this pass or from the stage records it verifies.

## Stage D.1 — Xahau definitions as a protocol profile

The package stands at blood-xrpl `2b30c1d`.
Profiles own data, never algorithms.
One generated module stands per profile behind a digest-pinned generator manifest.
The manifest refuses on mismatch.
Deliberate tampering in both directions earned the refusal, and nothing was written.
The regenerated XRPL `fields.blood` stands byte-identical to the frozen module.
Its SHA-256 is `f69a825ed9d4782818b3be19ac32187558e2c52fb03a505efcef43b8ae58ed05`.
The Xahau module carries 338 field names, 29 types, 76 transaction types, and 37 ledger entry types, with 0 collisions.
The profile travels as an immutable value from preparation through evaluation.
No mutable global selection exists.
The Xahau testnet configuration carries reserve_base_drops 1000000, reserve_increment_drops 200000, base_fee_drops 10, and network_id 21338.
All seven court SetHook blobs stand captured in the repo as fixtures.
The capture ran before the blobs aged out of the node's retained range.

## Stage D.2 — Xahau transaction preparation

The package stands at blood-xrpl `52767ed`.
The prepare layer works under a named profile.
A probe over 100 real types opens 82 under XRPL and refuses the 18 Xahau-only by absence.
The same probe opens 76 under Xahau and refuses the 24 XRPL-only by absence.
Shared types take their profile codes.
The profile and NetworkConfig agreement check refuses mismatches mechanically.
That check covers SUB-05.
Enablement stands evidenced from the network itself.
The node's feature answer at ledger 15247326 names 117 amendments, 91 enabled.
ClaimReward, CronSet, SetRemarks, Remit, SetManifest, Import, URIToken, and the Hooks family stand enabled on the Xahau testnet.
The Escrow, PayChan, NFToken, and MultiSign families stand reported NOT enabled.
Prepared does not stand for network-accepted.
The SetHook evidence package stands at 20 of 20 cases and 50 checks.
Serialization evidence stands separate from Hook safety analysis.
No line in the package claims a Hook is safe.

## Stage D.3 — the Ledger completion

Eight spells cast on 2026-12-25.
Each chapter carries check ok, lint 0 findings, its tests, its cross-check, and `independent_review: pending`.

- Blood Forge, chapter `f66e5a6`. Tests 18 of 18. Cross-check AGREE 23 of 23. Twelve refusals, zero reaching Mock. The spell asks. It never installs.
- Blood Memory, chapter `9db84be`. Tests 3 of 3. Cross-check AGREE 7 of 7. The live read-backs of PRICE, LTIME, and UPDN agree key for key.
- Blood Reward, chapter `f8d2e9a`. Tests 3 of 3. Cross-check AGREE 8 of 8. All four court accounts read live: not_opted_in, as found.
- Blood Lineage, chapter `d0efe93`. Tests 3 of 3. Cross-check AGREE 6 of 6. The live walk surfaces both Ribcage installs in order. The page cap of 10 stands declared and honored.
- Blood Hookscan, chapter `13a9dcc`. Tests 5 of 5. Cross-check AGREE 23 of 23. The spell consumes the shared package as a path dependency. No codec stands embedded.
- Blood Imprint, chapter `89cd63a`. Tests 6 of 6. Cross-check AGREE 7 of 7. The live proof over live Hookscan output stands at MATCH 6 of 6.
- Blood Emission, chapter `f477139`. Tests 3 of 3. Cross-check AGREE 18 of 18. Real emitted transactions stand in the evidence. No constructed fixture carries the claim.
- Blood Sentinel, chapter `10032c8`. Tests 6 of 6. Cross-check AGREE 6 of 6. The windows render FIRED, SILENT, and UNPROVEN, each on its own evidence.

The Ledger writing stands complete: 28 of 28 cast.
The census stands at 49 of 65 cast.
The Second writing stands at 16 proposed, untouched by this batch.

## The closing regression

The closing pass re-ran the full battery in blood-xrpl at `52767ed`.
The frozen floor is `BASELINE.md` at commit `f07134d`.
Every line stands at or above its floor.

| Suite | Frozen floor | Batch D floor | Closing re-run |
| --- | --- | --- | --- |
| blood check | ok | ok | ok |
| blood lint | 0 findings | 0 findings | 0 findings |
| blood test | 75 of 75 | 83 of 83 | 83 of 83 |
| RIPEMD-160 | 9 of 9 | 9 of 9 | 9 of 9 |
| Keys | 30 of 30 | 30 of 30 | 30 of 30 |
| Codec | 15 of 15 | 15 of 15 | 15 of 15 |
| Sign | 18 of 18 | 18 of 18 | 18 of 18 |
| secp256k1 | 40 of 40 | 40 of 40 | 40 of 40 |
| Amounts | 293 of 293 | 293 of 293 | 293 of 293 |
| Types | 81 of 81 | 81 of 81 | 81 of 81 |
| Transaction ID | 4 of 4 | 4 of 4 | 4 of 4 |
| X-address | 103 of 103 | 103 of 103 | 103 of 103 |
| Decode | 188 of 188, adversarial 5 of 5 | 188 of 188, adversarial 5 of 5 | 188 of 188, adversarial 5 of 5 |
| xrpl.js fixtures | 18 of 18, 157 of 157, 18 of 18 | same | 18 of 18, 157 of 157, 18 of 18 |
| Prepare cross-check | 70 of 70 | 70 of 70 | 70 of 70 |
| Prepare sweep | 400 sampled, 0 failed | 400 sampled, 0 failed | 400 sampled, 0 failed |
| Xahau prepare | — | 127 of 127 AGREE | 127 of 127 AGREE |
| Xahau decode | — | 42 of 42, refusals 7 of 7 | 42 of 42, refusals 7 of 7 |
| SetHook package | — | 20 of 20 cases, 50 checks | 20 of 20 cases, 50 checks |
| fields.blood identity | — | SHA-256 f69a825e…58ed05 | SHA-256 f69a825e…58ed05 |

No line fell short.
No regression stands against the frozen baseline.

## The blood-ward finding — open, recorded, unfixed

The closing pass verified the D.3 observation inside blood-ward's own scope.
The finding reproduces.
No fix stands in this pass.
No code in blood-ward changed.

The evidence stands as follows.

- `blood test` in blood-ward at `c1e9e31` passes 121 and fails 1.
- The failing test is `strict profile rejects an unknown type and an unsupported field`, at `main.blood` line 733.
- The failure reads `2 != 1` at `main.blood` line 737.
- The test feeds a Payment blob with TransactionType 999, an unassigned code.
- The test expects a blocked verdict with reason `strict_unknown_type` and exit code 1.
- The current source returns exit code 2, the `WARD_ERROR bad_blob` path.
- A direct probe in blood-xrpl proves the mechanism.
- The package's `decode_blob` returns None for that blob under the current package.
- Batch D taught the profile decode to refuse unknown-type blobs whole at the codec layer.
- The D.1 cross-check counts that behavior as a win: 7 of 7 SetHook blobs refused whole under the XRPL profile.
- At C.1 close, `decode_blob` returned the fields, and Ward's strict layer classified the blob itself.
- The spell's cross-check still passes whole.
- `ward.py check` reports Level 1 agreement 216 of 216, Level 2 adversarial 20 of 20, and the strict corpus 27 of 27.
- The strict corpus holds the identical unknown-type case, and it passes against the repo's pre-built `blood_ward` binary.
- That binary predates Batch D, and it still returns the blocked verdict with exit code 1 on the same blob.
- The safety direction is fail-closed.
- The blob earns a refusal under both behaviors.
- Nothing clears that should block.
- What changed is the verdict kind and the exit code, and the loss of the `strict_unknown_type` classification at the spell layer.
- Ward's own test suite stands red on exactly this one test until Mike or SOL judges the repair.
- The repair is not authorized in this pass, and none stands attempted.

## Questions standing open for SOL

- Q1 stands OPEN. The definitions pin is the xahau.js `main-xahau` head. The release line carries different definitions. No re-pin decision stands taken.
- Q2 stands OPEN. The Xahau transaction formats source is partial. The derivation from xahau-py models covers 55 of 77 types. The other 22 carry stage-1 and existence checks, with the limitation named.
- Q5 stands OPEN. Full pseudo-type decode stands unscoped. Blood Emission's scope is the EmittedTxn and metadata path only.

## Settled sub-items

The grimoire repo's MIT LICENSE stands present.
Its line reads Copyright (c) 2026 Blood Grimoire.
Nothing is owed there.
The org profile README in the `.github` repo carries the census as a manual-sync surface.
That surface still reads 41 cast.
The sync of that surface stands owed by hand.
This pass held no authorization for that repo.

One friction stands named.
The GRIMOIRE.md section header for the third writing keeps the checker's keyed form.
The checker defines the writings by that exact header string.
Renaming the header to CAST broke the Ledger count in the checker, and the rename was reverted.
The completion stands stated in the section text instead: 28 of 28 cast, zero proposed.
The C.1 closure line carries the same lesson, and it held here.

## Boundaries held

The signing boundary never moved.
Blood prepares, and Python submits.
Xahau work ran on the Xahau testnet only.
No spell gained a signer.
No MCP authorization changed.
The census moved only where the evidence stands.

*Agents bound by Blood.*

## Addendum, 2026-12-25 — the blood-ward finding is CLOSED

The finding section above stands as written.
This addendum closes it.
Nothing in that section was rewritten.

Mike's ruling stands given in the lane chat, in plain words: "Restore Ward's classification — give strict judges an inspection decode path."
The ruling came at 22:46 PT on 2026-12-25.
The work ran under that ruling.

The mechanism stands as the finding recorded it.
Batch D taught the gated profile decode to refuse unknown-type blobs whole, at the codec layer.
Ward's strict layer never saw the fields.
Its verdict degraded from blocked with `strict_unknown_type` at exit 1 to `WARD_ERROR bad_blob` at exit 2.
The safety direction stayed fail-closed throughout.

The fix stands in two commits.

- blood-xrpl at `f13b4d2`. A new inspection decode stands beside the profile decode: `decode_blob_inspect_p`, with its un-profiled form `decode_blob_inspect`. The inspection path returns the decoded field list for a blob whose TransactionType or LedgerEntryType names a code the profile does not assign. Structural faults still refuse on the inspection path. The default decode path does not change. The package README names the surface judge-facing, and the rule stands stated there: inspection decode returns fields for classification; it never makes a blob valid, and no serialization or prepare path accepts its output as a validated bag.
- blood-ward at `d05be2a`. The strict profile classifies through the inspection path. The gated decode still answers first. The inspection decode answers only when the gated decode refuses. The limited profile does not change.

The package regression re-ran whole after the fix.
Every line stands at or above both floors.

| Suite | Frozen floor | Batch D floor | Ward-fix re-run |
| --- | --- | --- | --- |
| blood check | ok | ok | ok |
| blood lint | 0 findings | 0 findings | 0 findings |
| blood test | 75 of 75 | 83 of 83 | 84 of 84 |
| RIPEMD-160 | 9 of 9 | 9 of 9 | 9 of 9 |
| Keys | 30 of 30 | 30 of 30 | 30 of 30 |
| Codec | 15 of 15 | 15 of 15 | 15 of 15 |
| Sign | 18 of 18 | 18 of 18 | 18 of 18 |
| secp256k1 | 40 of 40 | 40 of 40 | 40 of 40 |
| Amounts | 293 of 293 | 293 of 293 | 293 of 293 |
| Types | 81 of 81 | 81 of 81 | 81 of 81 |
| Transaction ID | 4 of 4 | 4 of 4 | 4 of 4 |
| X-address | 103 of 103 | 103 of 103 | 103 of 103 |
| Decode | 188 of 188, adversarial 5 of 5 | same | 188 of 188, adversarial 5 of 5 |
| xrpl.js fixtures | 18 of 18, 157 of 157, 18 of 18 | same | 18 of 18, 157 of 157, 18 of 18 |
| Prepare cross-check | 70 of 70 | 70 of 70 | 70 of 70 |
| Prepare sweep | 400 sampled, 0 failed | same | 400 sampled, 0 failed |
| Xahau prepare | — | 127 of 127 AGREE | 127 of 127 AGREE |
| Xahau decode | — | 42 of 42, refusals 7 of 7 | 42 of 42, refusals 7 of 7 |
| SetHook package | — | 20 of 20 cases, 50 checks | 20 of 20 cases, 50 checks |
| fields.blood identity | — | SHA-256 f69a825e…58ed05 | SHA-256 f69a825e…58ed05 |

The blood test count rose by one.
The new test is the inspection test.
It proves the type-999 fields return under both profiles, the gate refuses the same blob under both profiles, and structural faults refuse on the inspection path too.
The Xahau decode refusals exercise the default path.
Those refusals still pass.

The ward evidence stands against fresh source and a rebuilt binary.

- `blood test` in blood-ward passes whole, with 0 failed. The suite stood at 121 passed and 1 failed at the finding. The failing test was this one.
- The failing test returns to its C.1 verdict form. The type-999 blob earns blocked, `strict_unknown_type`, exit 1.
- `ward.py check` against the rebuilt binary reports Level 1 agreement 216 of 216, Level 2 adversarial 20 of 20, and the strict corpus 27 of 27.
- A direct probe of the rebuilt binary confirms the split. The strict profile returns the blocked verdict at exit 1 on the type-999 blob. The limited profile returns `WARD_ERROR bad_blob` at exit 2 on the same blob.
- Source and binary agree again. Ward's chapter records the inspection decode and the agreement.

The classification is restored.
The gate keeps its refusal.
A judge sees the fields and names the defect.
The finding is closed.
