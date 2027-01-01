# Blood 0.0.30 Crowning — 2026-12-31

**Ruling:** Mike Mingucci, 2026-12-31 — "Crown .30 now (Alfred's lean)".
**Predecessors:** the 0.0.30 trial and full pass (`blood-030-trial/TRIAL-REPORT.md`, `blood-030-pass/PASS-REPORT.md` in the court workspace); the 0.0.29 crowning record (`strategy/BLOOD-029-CROWNING-2026-12-31.md`, book @ `e870151`, erratum @ `49a7ccc`).

## The pin change

The court's pinned Blood release is now **0.0.30** (was 0.0.29).

- Installed via the official upstream installer (`tools/install/install.sh` from github.com/anomalyco/blood, fetched fresh for this motion; installer SHA-256 `aa370ee4ec5204e7c76273840e27af55ca55a72f8171f29de323aae0ad6a2a6e` — identical to the fetches for the .28, .29 and .30-trial installs).
- `~/.blood/bin/blood --version` → `blood 0.0.30 (#b47e811c, store vintage #0a10e4f8)`; default toolchain → `toolchains/v0.0.30`.
- 0.0.30 binary SHA-256: `40aa10632fa7fbcbbbd40fef9c830db6f9e4e7b67546ec5d76a7f82db5a077d4` — exact match with the trial root's binary. Release archive SHA-256: `634709a5df3dcea0b6922ad6d48c426cfe92987f1457c4a13e678ab4915cf1ab`.
- 0.0.29 binary SHA-256 (previous pin, retained): `af9a8d3ac8331cc3ce1c3e454826ede42ab27539c3baebf6e147a03fb2c06c69`. 0.0.29, 0.0.28 and 0.0.23 all remain installed and invocable; nothing was removed.

## The pass, crowned

**46 of 49 cast spells are fully green (check/test/build) under 0.0.30 — identical to the 0.0.29 crown's tally; zero new failures, zero regressions.** All 49 `pass/blood-030` branches were merged into their repos' mains and pushed; origin/main == local main verified by ls-remote in every repo. Every merge was a clean fast-forward — this round no repo carried unfetched origin commits, so no integration of the kind the .28/.29 crowns needed was required anywhere. Per-package test counts are identical to the crowned 0.0.29 baselines. No package source file was edited by the pass or this motion — the only content changes are the migrations below.

The three repos that track their built binary (blood-sentinel, blood-imprint, blood-emission) were rebuilt under 0.0.30 as part of this motion; the rebuild output was **byte-identical to the committed binaries** in all three (blood_sentinel `51f00a681f66572e7be9ad2e4f6d46353d5ad976b51df9d464551e1eb74cd6cb`, blood_imprint `00f09116e9062a27056eec7c6385c72a26f27baf8d97789c66350e8e570a3c8a`, blood_emission `ac7e8f015d1e0228da4dce3a699e786af0ad79c263bc798e5040fcbf71d40354` — working-file hash == committed hash, verified), so no rebuild commits were needed. (Under 0.0.29 the rebuilds differed and were committed; under 0.0.30 the build output is unchanged.)

## Applied migrations

- **D7 mechanism — lock ref-pin floor, floor value raised (23 locks).** Locks pinning `.Blood` deps at `refs/tags/v0.0.29` refuse under 0.0.30. `blood pkg update` applied to 22 package locks (exactly 5 entries each: html, http, schedule, tls, tls.io → `refs/tags/v0.0.30`) and to the shared chapters workspace root lock (exactly 1 change: the `verify` pin → `refs/tags/v0.0.30`). The workspace root lock (`~/workspace/grimoire-chapters/package.lock`) is unversioned and was updated in place; this record adopts it as-is, as the 0.0.28 and 0.0.29 crowns adopted their predecessors. Post-pass sweep: zero locks in the tree still carry a v0.0.29 ref.
- **D8 mechanism — checkout-pin floor, floor value raised (1 package).** 0.0.30's minimum checkout pin is 0.0.30; scent-of-blood — still the only manifest in the tree with a `toolchain:` field — was raised `toolchain: "0.0.29"` → `"0.0.30"` (one line). Result: 5/5, build ok.
- **No new drift class was minted.** D10 remains unspent: the two floors are the D7/D8 mechanisms at a raised floor value, and 0.0.30's remaining changes (api-diff 0 removed / 0 changed / 0 added; migration rules file carrying 0 rules) produced nothing else in the tree. Rewrite previews returned "0 files would change" for every package; zero rewrites were applied.

## Ownership tightening — risk retired

0.0.30 tightens ownership: rebinding a borrowed (lent) local while an inline slot borrow derived from it is still live is now rejected. The trial measured zero textual exposure in the tree (the `lent` keyword appears 0 times in tree sources), and the full pass plus this crowning produced **zero ownership refusals across all 49 packages and the full tribunal cluster suite**. The trial's residual risk — an un-sampled package hitting the tightening through compiler-internal slot borrows — did not materialize anywhere. The non-Windows AArch64 Clang 18+ floor is not applicable (this host is x86_64; nothing in the tree targets AArch64).

## D9 — replay_trace relief holds under 0.0.30

The builds of blood-hookscan and bloodlock remain **green** under 0.0.30 — the per-package build scoping relief first observed under 0.0.29 holds. The tribunal source defect itself is **unchanged and still open**: relieved wherever it can be observed, **latent** behind D6 for the covenant/oath/ward builds, and a tribunal-side source ruling is still owed. Recorded as relief by toolchain behavior, not as a satisfied fix.

## The one remaining exception

- **D6 — service_wiring (structural).** 0.0.30's check still refuses the blood-covenant, blood-oath, and blood-ward mains: `std.sys.Host` may only be provided by a "program root," and bloodlock deps on all three so they aren't roots — refusal lines byte-identical to 0.0.29's, same positions (covenant `main.blood:431`, oath `:212`, ward `:615`). **D6 is the only build-blocking exception carried by this crown.** The structural fix awaits its own ruling; no fix was attempted in the pass or this motion. The tribunal cluster's tests stand at **184/184 passed, 0 refused** under 0.0.30.

## Spot-verification on merged mains under the crowned 0.0.30

Run on the merged mains with the new default toolchain, fresh verdicts (verdict cache disabled). **Every test run below used `--timeout 120` — the prescribed per-case timeout — and the numbers are stated at that timeout** (the 0.0.29 crowning's spot run used the 30 s default and needed an erratum; this motion ran at the prescribed timeout from the start):

| Package | Build | Tests (at --timeout 120) |
|---|---|---|
| blood-sigil (clean) | ok | 9/9 passed, 0 refused |
| scent-of-blood (D8 mechanism) | ok | 5/5 passed, 0 refused |
| blood-beacon (D7 mechanism) | ok | 3/3 passed, 0 refused |
| blood-hookscan (D7 mechanism at root lock; D9) | ok — `ok: built blood_hookscan.main` | 184/184 passed, 0 refused (workspace suite) |
| tribunal cluster (from blood-covenant) | check refused by D6 (expected) | 184/184 passed, 0 refused |

All green, zero refusals. Note: a check invoked from a workspace member still prints the workspace-scoped D6 refusals for covenant/oath/ward; the package-scoped builds themselves succeed — the same behavior the pass recorded. blood-hookscan also tracks its built binary but is not one of the three repos named for binary rebuilds in this motion, so the spot build's output binary was restored uncommitted, exactly as in the 0.0.29 crowning; hookscan's main is exactly as merged.

## Exclusions and census

- **Artifact re-pins are explicitly excluded** from this motion: Blood Tap, Mark of Blood, and the blood-cartridge artifacts remain on their own gates, untouched.
- **No spell status changes.** Census unchanged: **65 spells — 49 cast, 16 proposed, 0 verified, 0 qualified.** CAST is not Verified; nothing in this record changes any spell's status.
- covenant-framework untouched. blood-xrpl verified identical on a copy (80 passed / 0 failed / 4 refused — the standing secp256k1 link-environment gap, unchanged across .23/.28/.29/.30); its repo was not modified.
