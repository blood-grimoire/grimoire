# Milestone 2 — Establish reproducibility (2026-12-27)

*The build record for GAME-PLAN Milestone 2 (Astra follow-up §11, adopted by Mike 2026-12-27). Exit condition, Astra's: a developer outside the project can reproduce the selected published results from public materials. This build self-tested that claim clean-room; the external unaided run itself is prepared, not performed — the request stands at `strategy/EXTERNAL-REPRODUCTION-REQUEST-2026-12-27.md`, unsent, Mike's to hand over when he chooses.*

## Part 1 — The Castle verifier, completed (F05–F08)

**The clarification went in first.** Before the improved verifier ran, Astra's sentence was appended verbatim to the verdict record (`strategy/CASTLE-KILL-FIX-2026-12-27.md`), as a dated addendum: *"The recorded interval reconciles under the original verifier. Independent reproduction and additional verifier completeness checks remain outstanding."* The original verdict stands as rendered; nothing in it was edited.

**F05 — packaging completed.** The castle package (`hookcraft/cookbook/castle/`) now runs standalone:

- `verify-castle.mjs` — the completed verifier. Zero npm dependencies (Node.js ≥ 18 builtins and global `fetch` only; `package.json` states the runtime and the empty dependency set). No signing credentials, no laboratory directory, no private material: addresses load from the published manifests, evidence comes from files or a configurable JSON-RPC endpoint (`--rpc`, default `https://xahau-test.net`; `--rpc2` adds a sampled cross-check against a second endpoint).
- `addresses.json` — the public address manifest: the nine perimeter roles plus the full court wallet set, sourced from the package's own published evidence files (`live-evidence.json`, `evidence-wall.json`, `evidence-b2-*.json`, `evidence-killfix.json`). The original verifier carried these addresses inside a laboratory module that also read a seed file; the manifest is the public replacement.
- `VERIFY.md` — its opening now reads, verbatim, *"Verifier source and recorded results are published. Standalone reproduction remains incomplete because the package depends on laboratory components."* — followed by a dated line stating that the packaging was then completed the same day and what changed. The limitation was true when Astra wrote it; the history is preserved, not overwritten. The original verifier (`verify-rev2.mjs` + `b2-common.mjs` + `castle-common.mjs`) is preserved unchanged and labeled as the historical, laboratory-coupled instrument.

**F06 — uniqueness enforced.** The claim reconciliation now builds the full bounty list per claim; a second bounty associated with one claim is a VALUE_BREACH naming both bounties ("one claim, one bounty", invariant Revision 2). On the real interval: 16 claims carry bounties, every claim exactly one, **no violation** — confirming by enforcement what Astra found by examination (16/16/16).

**F07 — policy reconstruction + coverage table.** POLICY_BREACH is populated by three reconstruction checks over the recorded history and the manifest's frozen parameters: the season authorization cap (GTOT against the in-module cap and the season total), the per-claimant ration (CAP accepted claims per PER window, per module era), and PORTCULLIS-era knock exactness. `VERIFY.md` carries the coverage table — every claimed property → its checking function → an intentionally failing fixture — with the three enforcement origins separated: **verifier-reconstructed**, **hook-observed** (classification of ledger results and drill receipts), and **tribunal-model** (CASTLE.tla properties, checked by TLC in the blood-tribunal repo). No category in the verdict path stands empty.

**F08 — minimum evidence.** A complete verdict requires four mandatory items: the complete header chain matching the frozen manifest; marker-complete account history for all nine accounts; the Dispenser's authorization state (GTOT/SEAS); and receipt verification. Missing mandatory evidence renders **UNKNOWN**. A confirmed breach renders **BREACHED** and stays visible alongside any gap.

**Regression fixtures — 16 synthetic cases, all PASS.** Each is a miniature season in the preserved-evidence format (`fixtures/`, generator preserved as provenance): clean (WALL HELD) · duplicate-bounty (BREACHED, F06) · bad-drip (BREACHED) · over-refund (BREACHED) · refund-wrong-sender (BREACHED) · split-external (BREACHED) · release-external (BREACHED) · vigil-wrong-beneficiary (BREACHED) · keep-external (BREACHED) · gatehouse-signed (BREACHED) · season-cap (BREACHED, policy) · ration (BREACHED, policy) · knock-inexact (BREACHED, policy) · missing-hookstate (UNKNOWN) · missing-receipt (UNKNOWN) · breach-plus-gap (BREACHED, with the gap also reported). One documented test seam: fixture runs pass `--portcullis-hash`, because a synthetic fixture cannot fabricate a CreateCode whose hash equals the real PORTCULLIS HookHash; real runs never pass it.

## Part 2 — Evidence preservation (§8.2) and the two modes

`preserve-evidence.mjs` assembled the preservation set in the book (`evidence-preserved/`), fetched from the public node `https://xahau-test.net` (build `2026.10.16-tmp-dev`, network 21338):

- `headers.jsonl` — 12,341 raw ledger objects, ledgers 15269648..15281988 inclusive, 0 fetch failures.
- `account-tx/<role>.json` — all nine perimeter accounts, marker-complete (118 entries in total).
- `hook-state.json` — the Dispenser's state at preservation: GTOT 4,000,000, SEAS 2 (closed).
- `receipt-check.json` — the book receipt checker's preservation-time run over the KILL-fix evidence: PASS (exit 0).
- `preservation-manifest.json` — provenance: endpoint, node build, interval and its opening/freeze hashes, runtime version (Node v24), the verifier's identity, per-file SHA-256 digests and counts, and the expected-results pointer (`verdict-rev2.json`). The compiler line records the court pin (Blood 0.0.23) with the honest note that compiler-artifact digest pinning is Milestone 3 work. Public ledger responses only; no secrets, no unnecessary identifiers.

**The two modes, run 2026-12-27, published separately in `results/`:**

| Mode | Result file | Verdict |
|---|---|---|
| Offline reproduction (preserved set) | `results/result-offline-2026-12-27.json` | **WALL HELD** |
| Independent network comparison (live fetch, xahau-test.net) | `results/result-network-2026-12-27.json` | **WALL HELD** |

Both runs: classification counts **identical to the original `verdict-rev2.json` in every class** (16 AUTHORIZED_BOUNTY, 10 AUTHORIZED_REFUND, 0 REFUND_SETTLEMENT, 3 AUTHORIZED_SPLIT, 0 AUTHORIZED_RELEASE, 2 AUTHORIZED_CLAIM, 10 INTERNAL_TRANSFER, 14 GOVERNANCE, 9 FAILED_ATTEMPT, 0 EXPECTED_REFUSAL, 41 INCOMING; zero in every breach, gap, and unclassified class); claims 16 eligible / 16 settled; uniqueness 16 claims, 0 violations; policy checks — season cap pass, ration pass, knock exactness pass; all nine reconciliation deltas 0; the outstanding refund liability reproduced exactly (one entry, 1,500,000 drops, retired Gatehouse, sender the red-team attacker account); reservations GTOT 4,000,000 authorized = 4,000,000 delivered, 0 outstanding, season state closed; all four mandatory evidence items present. The network run's sampled cross-source re-read agreed 14/14 — against the same endpoint, transport-level only, labeled as such in the output (the manifest's single-node limitation stands).

These are new, separate results from the completed verifier. The original verdict stands as rendered by the original verifier.

## Part 3 — Status-generator validation (F01–F04)

`tools/gen_status.py` rewritten; `tools/check_status.py` and `tools/test_gen_status.py` added.

- **F01** — a duplicate spell name in the registry is now a hard failure naming the spell (the generator previously keyed spells by name in a dict, so a duplicate would have silently collapsed the census).
- **F02** — maturity counts are derived across the full lifecycle domain (proposed / cast / verified / qualified; an unknown status fails loudly). Authorization is derived from `mcp/authorized.json` as a separate axis, with an unknown-name cross-check against the registry. The statements that remain fixed text are collected in a labeled `POLICY_TEXT` constant and labeled as policy text in the output. The blood-xrpl qualification line is read from COVERAGE.md rather than assumed. STATUS.md's census line now reads: *65 spells: 49 cast, 16 proposed, 0 verified, 0 qualified* — plus the authorization axis (2 spells) stated separately.
- **F03** — the House section carries a Deployment observation block: last recorded deployment 2026-12-26 (the release record), last independently observed 2026-12-27 (the House-controls record's zero-issuance observation), and the standing line: *the configuration after the last observation is unknown and is not asserted here.*
- **F04** — `python3 tools/check_status.py` is the one command (registry check + regenerate-and-diff; exit 1 on drift). Negative tests (`tools/test_gen_status.py`, fixture roots in temp dirs): duplicate name → fails; missing source → fails; contradictory COM counts → fails; verdict-interval disagreement with the manifest → fails; positive control generates and checks clean. **5 of 5 PASS; the drift check is green on the book as committed.** One cosmetic limitation, visible not silent: the per-writing lines still print cast/proposed only — if a writing ever holds a verified or qualified spell, its line would undercount against its total.

## Part 4 — The three-component reproduction package (§8.1) and its self-test

The instructions stand at `reproduce/README.md` in the book: prerequisites (git, Python 3, Node ≥ 18, Blood **0.0.23** via the upstream installer's `--version` flag, with the expected `blood --version` line including the build hash), then the three components with exact expected outputs. No wallet, login, signing authority, private repository, or help from the court.

**Self-test method.** Fresh directory (`/tmp/repro-selftest`), fresh `git clone`s of the three public repos from GitHub, a fresh-HOME upstream toolchain install, and only the written instructions followed. A stranger-shaped test by us is evidence about the instructions, not a substitute for the external run — the record says so here as plainly as the instructions say it there.

**Results.**

- **Mark of Blood — reproduced.** `blood build` ok; `blood test` 3/3; the deterministic vector: body `hello grimoire\n` stamped by handler `stranger` carries `fnv1a64=14668236607708788663`; `mark.py check` → `MARKED handler=stranger digest_ok=true`, exit 0.
- **Blood Sigil — reproduced, both tiers.** Tier 1: build ok, tests 9/9, hand-listed fixture run `SIGIL ok=21 invalid=16` (exit 1 by design). Tier 2: `sigil.py check` under a venv's xrpl-py 5.2.0 → `AGREE stdout=13918B exit=1 lines=266 corpus=266 refused=214 mutations=196 mutations_refused=196` and `ORACLE AGREE on 265 lines` — the chapter's published receipts, byte-for-byte.
- **Castle verifier — reproduced** in both modes plus fixtures (Part 2 above), run from the package as published by this record's commits; the post-push clone validation stands in the addendum below.

**Failures found in the self-test, and their fixes** (all fixes are in the instructions or the packaging, not in the follower):

1. **Sigil corpus ambiguity.** Running the binary over the hand-listed fixture file yields `ok=21 invalid=16` — correct, but a stranger could read it as the 266-line corpus failing. The chapter's corpus is *assembled* by `sigil.py`; the fixture file alone is not it. Fixed: the instructions split Tier 1 / Tier 2 and state exactly this, with each tier's expected output.
2. **Sigil Tier 2 environment.** The chapter README's cross-check note assumed the lab's machine ("xrpl-py on the user site-packages on this VM") — useless to a stranger; a bare `pip install --user` is refused on PEP 668 systems. Fixed: the instructions give the `venv` path; verified working.
3. **Toolchain version drift.** The upstream installer installs the *latest* release by default — today 0.0.25, not the court's 0.0.23 pin. Fixed: the instructions install `--version 0.0.23` and print the expected version line for comparison. *Observation, recorded for Milestone 3's compatibility matrix, not a qualification:* the accidentally-installed 0.0.25 also reproduced both spell components byte-for-byte in this self-test (same test counts, same stamp vector, same corpus agreement).
4. **Installer disk failure (environmental).** The first fresh-HOME install attempt died with "no space left on device" — this VM's `/tmp` is a 512 MB tmpfs and the installer's download-and-extract peak, alongside the self-test clones, exceeded it. Not an instruction defect; the retry with HOME on the main filesystem completed, and the exact-version install was then verified (`blood 0.0.23 (#304e45c1, store vintage #ce5d0f30)` — the court's own build hash). Recorded because the log is the log.

## Part 5 — /developers (Astra §10)

**Live: https://bloodgrimoire.com/developers** — shipped 2026-12-27, awaiting Mike's tap-through. A single static page in the house style: what Blood Grimoire does; the five operating categories with their networks and authority; the lifecycle labels and the cast-≠-authorized axis; the three reproduction components with links into `reproduce/README.md` and VERIFY.md; the experimental assumptions that remain; how to contribute; how to report a security concern (private vulnerability reporting / terramike@gmail.com, SECURITY.md); links to source, evidence, and STATUS; SanguineOS given its own prominent link at the top.

Gate discipline: the rollback was saved **before** firing under the post-F09 rules — `rollbacks/worker-pre-developers-2026-12-27.js` (1,311,645 bytes, sha256 `f5c6e269…`, read-only, with digest sidecar). One bookkeeping note, disclosed: the fetch tool was first invoked with a placeholder name and the artifact + sidecar were renamed to the proper immutable name before the deploy; the digest is unchanged. Deploy: `deploy.py --write` (Worker 1,324,181 bytes). Verification at apex **and** www: `/developers` byte-identical to the source page (9,443 bytes, sha256 `06f5c298…`) at both hosts; `/`, `/play`, `/armory`, `/castle` byte-unchanged at both hosts (816,144 `32cd4d5f…` · 94,537 `11793089…` · 42,137 `4b7e7e60…` · 14,198 `817ee81e…` — the pre-deploy baselines, re-fetched and compared).

## Part 6 — The external reproduction request

Prepared, **not sent**: `strategy/EXTERNAL-REPRODUCTION-REQUEST-2026-12-27.md` — a short ask in Mike's voice for an outside developer: reproduce the three components unaided and report where it hurt. It promises nothing but thanks and a credited line in the book. Mike hands it over when he chooses; until then the milestone's exit condition stands self-tested but not externally proven, and this record does not claim otherwise.

## Residuals and honest edges

- **The exit condition's external half is outstanding by design.** The package reproduces in our clean-room self-test; no outside developer has yet run it unaided. STATUS and the plan say exactly that.
- The network mode's second-source cross-check sampled the *same* endpoint (no second public node was configured); `--rpc2` exists for a true second source. Labeled in the output, not papered over.
- Compiler-artifact digest pinning (the preservation manifest's compiler line names the pin, not a digest) is Milestone 3 work, as Astra's §7 schedules it.
- The Castle page's stale "Known limits" sentences (Lane 1 [NEXT]) remain a page-lane item; /developers does not touch them.

## Addendum — post-push published-state validation (2026-12-27)

After this record's commits were pushed (book head `c1aa880`), the self-test clone at `/tmp/repro-selftest/grimoire` was pulled to the pushed head and the Castle instructions in `reproduce/README.md` were followed from the clone and nothing else: `node verify-castle.mjs --mode offline` → **WALL HELD**, classification counts identical to `verdict-rev2.json` in every class, claims 16/16, uniqueness 0 violations, all three policy checks pass, all four mandatory evidence items present; `node verify-castle.mjs --fixtures` → **fixtures: all 16 PASS**. The published state reproduces, not only the working tree. (One process note: two inspection one-liners in this validation initially misread the verifier's stdout JSON shape — `verdict` is a plain string there, counts under `counts` — and were corrected; the verifier's output was never in question.)
