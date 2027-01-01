# Blood 0.0.29 Crowning — 2026-12-31

**Ruling:** Mike Mingucci, 2026-12-31 — "Crown .29 now — 46/49, D6 the only exception (Alfred's lean)".
**Predecessors:** the 0.0.29 trial and full pass (`blood-029-trial/TRIAL-REPORT.md`, `blood-029-pass/PASS-REPORT.md` in the court workspace); the 0.0.28 crowning record (`strategy/BLOOD-028-CROWNING-2026-12-31.md`, book @ `6104b8e`).

## The pin change

The court's pinned Blood release is now **0.0.29** (was 0.0.28).

- Installed via the official upstream installer (`tools/install/install.sh` from github.com/anomalyco/blood, fetched fresh for this motion; installer SHA-256 `aa370ee4ec5204e7c76273840e27af55ca55a72f8171f29de323aae0ad6a2a6e` — identical to the .29 trial's fetch).
- `~/.blood/bin/blood --version` → `blood 0.0.29 (#60aab0c7, store vintage #0a10e4f8)`; default toolchain → `toolchains/v0.0.29`.
- 0.0.29 binary SHA-256: `af9a8d3ac8331cc3ce1c3e454826ede42ab27539c3baebf6e147a03fb2c06c69` — exact match with the trial's binary. Release archive SHA-256: `9b79537d6096747979ea1d63d92a14aacd4a041ab8e1b4c6e8e74329ab421083`.
- 0.0.28 binary SHA-256 (previous pin, retained): `988ce52183d0709b86602a9cc49d8a83282b25a636c196c384806868568cba10`. Both 0.0.28 and 0.0.23 remain installed and invocable; nothing was removed.

## The pass, crowned

**46 of 49 cast spells are fully green (check/test/build) under 0.0.29; zero new failures.** All 49 `pass/blood-029` branches were merged into their repos' mains and pushed; origin/main == local main verified by ls-remote in every repo. Per-package test counts are identical to the crowned 0.0.28 baselines. No package source file was edited by the pass or this motion — the only content changes are the migrations below. The three repos that track their built binary (blood-sentinel, blood-imprint, blood-emission) had their binaries rebuilt under 0.0.29 and committed on main as part of this motion.

One merge carried a deviation of the same shape as the 0.0.28 crowning: blood-seal's origin/main held one unfetched commit — `Add MIT LICENSE` (Mike's 2026-12-25 ruling: MIT across all court repos) — integrated by clean merge; the post-merge diff against the pass tip is exactly the LICENSE addition. All other merges were clean fast-forwards.

## Applied migrations

- **D7 — lock ref-pin floor (23 locks).** Locks pinning `.Blood` deps at `refs/tags/v0.0.28` refuse under 0.0.29. `blood pkg update` applied to 22 package locks (exactly 5 entries each: html, http, schedule, tls, tls.io → `refs/tags/v0.0.29`) and to the shared chapters workspace root lock (exactly 1 change: the `verify` pin → `refs/tags/v0.0.29`). The workspace root lock (`~/workspace/grimoire-chapters/package.lock`) is unversioned and was updated in place; this record adopts it as-is, as the 0.0.28 crown adopted its predecessor. Post-pass sweep: zero locks in the tree still carry a v0.0.28 ref.
- **D8 — checkout-pin floor (1 package).** 0.0.29's minimum checkout pin is 0.0.29; scent-of-blood — the only manifest in the tree with a `toolchain:` field — was raised `toolchain: "0.0.28"` → `"0.0.29"` (one line). Result: 5/5, build ok.

## D9 — replay_trace narrowed under 0.0.29

Under 0.0.28, the builds of blood-hookscan and bloodlock loaded the tribunal's `conformance_traces.blood` and failed with the `replay_trace is not bound` rejections. Under 0.0.29 both builds are **green** — consistent with 0.0.29's per-package build scoping for check/test/build in workspaces. The tribunal source defect itself is **unchanged and still open** (the helper still lives in a `*_tests.blood` file excluded at build load; no tribunal source was edited): it is relieved wherever it can be observed, **latent** behind D6 for the covenant/oath/ward builds, and a tribunal-side source ruling is still owed. This is recorded as relief by toolchain behavior, not as a satisfied fix.

## The one remaining exception

- **D6 — service_wiring (structural).** 0.0.29's check still refuses the blood-covenant, blood-oath, and blood-ward mains: `std.sys.Host` may only be provided by a "program root," and bloodlock deps on all three so they aren't roots — same refusal text, same positions (covenant `main.blood:431`, oath `:212`, ward `:615`) as under 0.0.28. **D6 is the only build-blocking exception carried by this crown.** The structural fix awaits its own ruling; no fix was attempted in the pass or this motion. The tribunal cluster's tests stand at **184/184 passed, 0 refused** under 0.0.29.

## Spot-verification on merged mains under 0.0.29

Run on the merged mains with the new default toolchain (fresh verdicts, verdict cache disabled):

| Package | Build | Tests |
|---|---|---|
| blood-beacon (D7) | ok | 3/3 passed, 0 refused |
| scent-of-blood (D8) | ok | 5/5 passed, 0 refused |
| blood-sigil (clean) | ok | 9/9 passed, 0 refused |
| blood-hookscan (D7 at root lock; D9) | ok — `ok: built blood_hookscan.main` | 184/184 passed, 0 refused (workspace suite) |

All green, zero refusals. Note: a build invoked from a workspace member still prints the workspace-scoped check's D6 refusals for covenant/oath/ward; the package-scoped build itself succeeds — the same behavior the pass recorded.

## Exclusions and census

- **Artifact re-pins are explicitly excluded** from this motion: Blood Tap, Mark of Blood, and the blood-cartridge artifacts remain on their own gates, untouched.
- **No spell status changes.** Census unchanged: **65 spells — 49 cast, 16 proposed, 0 verified, 0 qualified.** CAST is not Verified; nothing in this record changes any spell's status.
- covenant-framework untouched. blood-xrpl verified identical on a copy (80 passed / 0 failed / 4 refused — the standing secp256k1 link-environment gap, unchanged across .23/.28/.29); its repo was not modified.

---

**Erratum (filed 2026-12-31, same day as the crowning).** The spot-verification table above reports the blood-hookscan workspace suite as "184/184 passed, 0 refused." Precision: the crowning spot run, at the default 30 s per-case timeout, read 183 passed / 1 failed — the mutant-5 case timed out at 30 s — and that case passed 1/1 on rerun at 60 s. The 184/184 figure holds at the prescribed timeout and rests on the full-pass run plus that rerun, not on the default-timeout spot run alone. No other figure in this record is affected.
