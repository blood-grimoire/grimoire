# Blood 0.0.28 — Crowning Record

**Date:** 2026-12-31 · **Ruling:** Mike Mingucci, 2026-12-31 ~12:49 PT — "Crown now — 45/49, exceptions named (Alfred's lean)". **Predecessors:** the 0.0.28 trial, full pass, and fix batch of 2026-12-31 (workspace reports: `blood-028-trial/TRIAL-REPORT.md`, `blood-028-pass/PASS-REPORT.md`, `blood-028-pass/FIX-BATCH-REPORT.md`, `blood-028-pass/CROWNING-REPORT.md`).

## The pin

- **The court toolchain pin is now Blood 0.0.28** (was 0.0.23).
- 0.0.28 was installed side-by-side into the home toolchain root (`~/.blood/toolchains/v0.0.28`) via the official upstream installer (github.com/anomalyco/blood, `tools/install/install.sh`, installer SHA-256 `aa370ee4ec5204e7c76273840e27af55ca55a72f8171f29de323aae0ad6a2a6e`) and set as the default toolchain.
- Default toolchain: `blood 0.0.28 (#de7e0ab5, store vintage #b6a0044a)`; binary SHA-256 `988ce52183d0709b86602a9cc49d8a83282b25a636c196c384806868568cba10`; release archive SHA-256 `6722f48ec0407017595c0539682077132385607710f1657e3766884a6483365b`.
- **0.0.23 remains installed and invocable** at `~/.blood/toolchains/v0.0.23` (`blood 0.0.23 (#304e45c1, store vintage #ce5d0f30)`, binary SHA-256 `94a976eface5c6d2aa6e47ecc67791e0efbd041c6cc01b56c430428855e3d654`). Nothing was removed; the .23 record stands as history.

## The tally

- **45 of 49 cast spells are fully green (build + tests) under 0.0.28.**
- All 31 `pass/blood-028` branches were merged into their repos' `main` and pushed in this motion: 26 fast-forward merges and 5 already-contained (tribunal cluster members whose branch tips already equalled main). 13 repos additionally carried one outstanding origin/main commit not present locally — "Add MIT LICENSE" (Mike's ruling, 2026-12-25: MIT across all court repos), a single commit adding only the `LICENSE` file — integrated by clean merge (verified LICENSE-only against the pass tip in every repo) before pushing. After the motion, origin/main equals local main in all 31 repos.
- The chapters workspace-root `package.lock` (unversioned — the chapters root is not a git repo) already carries the .28 `verify` pin (`c3b7430d`, ref `refs/tags/v0.0.28`) from the fix batch's `blood pkg update`; it is adopted into this record as-is.
- Post-merge spot-verification under the new default toolchain, on the merged main trees: blood-beacon (D2 class) build ok, tests 3/3; blood-imprint (D3) build ok, tests 6/6; scent-of-blood (D5) build ok, tests 5/5; blood-sigil (clean class) build ok, tests 9/9.

## The two named exceptions

The tribunal cluster — blood-covenant, blood-oath, blood-ward, blood-hookscan, and bloodlock — is merged like the rest (its tests are green under .28; see below), but its **builds remain blocked** by two named items. Merging claims nothing otherwise.

1. **replay_trace — pre-existing, compiler-independent.** A source defect in the tribunal package: the helper `replay_trace` lives in `lifecycle-models/conformance_tests.blood`, a `*_tests.blood` file that is excluded when tribunal is loaded as a build source, while its caller `conformance_traces.blood` is not `*_tests`-named and is loaded — so the name is unbound at build load. It fires **identically under 0.0.23 and 0.0.28**; it is not .28 drift, and it blocked the cluster's builds under the old pin too. (The compiler's suggested target, `verify.Spec.replay_trace`, is a different function with an irreconcilable signature; the prescribed binding cannot typecheck and was not applied.) The fix is a tribunal-side source decision and requires its own ruling; no tribunal source was touched in the .28 programme.
2. **D6 — service_wiring (.28 drift, structural).** 0.0.28's check phase refuses the covenant/oath/ward mains: `std.sys.Host` may only be provided by a "program root," and bloodlock lists all three packages in its `deps`, so they do not qualify. Verified as genuine .28 drift (identical check on a pristine copy: green under 0.0.23, refused under 0.0.28). Any fix is structural (workspace membership / dep shape / where Host is provided) and is queued behind replay_trace for build purposes. Tests are unaffected.

**Cluster tests under .28:** the shared tribunal conformance suite executes 184 cases per member with **zero refusals**; 183 pass at a 60 s timeout and the single remaining case (mutant 5) passes at the tool's own suggested 120 s timeout — **184/184 at the prescribed timeout**, the same environmental-timeout class documented under .23.

## What this motion did not do

- **Artifact re-pins are not part of this motion.** Blood Tap, Mark of Blood, and blood-cartridge .28 rebuilds remain candidates on their own gates; the live authorized artifacts and pins stand exactly as before.
- **No spell status changes.** CAST remains CAST; verified remains 0; qualified remains 0. The crowning is a toolchain record, not a verification claim.
- No deploys. No tribunal source edits. No D6 fix attempted. blood-xrpl untouched (it needed no migration and carried no pass branch). The covenant-framework repository (Stage 3, parked) untouched.

## Open items after crowning

1. replay_trace ruling (tribunal-side source decision) — blocks the cluster's builds under both compilers.
2. D6 ruling (workspace program-root rule) — surfaces at build time immediately behind replay_trace.
3. Artifact re-pin rulings (Blood Tap, Mark of Blood, blood-cartridge) — on their own gates, as before.
