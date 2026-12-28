# Reproduce the Grimoire — three components, unaided

The court's cycle objective: **a stranger must be able to reproduce our strongest claim without asking us for anything.** This page is the whole ask. Three published results, reproduced from public materials only:

1. **Mark of Blood** — a minimal Blood build with a deterministic output.
2. **Blood Sigil** — input validation with negative tests, cross-checked against an independent implementation.
3. **The Castle verifier** — an independent reconstruction of a published claim (the season-1 WALL HELD verdict).

You need **no wallet, no login, no signing authority, no private repository, and no help from the court.** If any step below fails, assumes something unstated, or produces different output, that is a defect in these instructions or the packaging — please report it (see the end).

## Prerequisites

- `git`, Python 3, and Node.js ≥ 18.
- Network access to GitHub and PyPI (and, for the Castle's optional network mode, a public Xahau testnet node).
- The Blood toolchain at the court's pinned version, **0.0.23**. The upstream installer takes an exact version:

```sh
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh
sh install.sh --version 0.0.23
export PATH="$HOME/.blood/bin:$PATH"
blood --version
# expected: blood 0.0.23 (#304e45c1, store vintage #ce5d0f30)
```

(The installer's default is the latest upstream release. The court's published results were produced under 0.0.23; reproduce against the pin. In the court's own clean-room self-test of 2026-12-27 the then-current 0.0.25 also reproduced both spell components byte-for-byte — recorded as an observation, not a qualification; compiler-transition qualification is separate court work.)

## 1 — Mark of Blood

```sh
git clone https://github.com/blood-grimoire/mark-of-blood
cd mark-of-blood
blood build        # expect: ok: built mark_of_blood.main -> mark_of_blood
blood test         # expect: picked=3 executed=3 passed=3 failed=0
```

The deterministic vector — the same input always stamps the same mark:

```sh
printf 'hello grimoire\n' > /tmp/doc.txt
python3 mark.py stamp stranger /tmp/doc.txt /tmp/doc-stamped.txt
cat /tmp/doc-stamped.txt
# hello grimoire
# <!-- mark-of-blood v1 handler=stranger fnv1a64=14668236607708788663 -->

python3 mark.py check /tmp/doc-stamped.txt
# MARKED handler=stranger digest_ok=true     (exit code 0)
```

**Reproduced** when: the build succeeds, the tests pass 3/3, and your stamped file carries `fnv1a64=14668236607708788663`.

## 2 — Blood Sigil

Tier 1 needs only the Blood toolchain:

```sh
git clone https://github.com/blood-grimoire/blood-sigil
cd blood-sigil
blood build        # expect: ok: built blood_sigil.main -> blood_sigil
blood test         # expect: picked=9 executed=9 passed=9 failed=0
./blood_sigil < fixtures/addresses.txt
# SIGIL ok=21 invalid=16        (exit code 1 is correct: the binary exits 0 only when invalid=0)
```

Note: `fixtures/addresses.txt` is the **hand-listed** fixture file (37 lines). It is not the chapter's full 266-line corpus — that corpus is assembled by `sigil.py` (hand-listed + generated X-address grid + generated mutations), which is Tier 2.

Tier 2 — the full corpus, cross-checked against xrpl-py (an independent implementation of the same rules). Needs Python's `venv` (on Debian/Ubuntu: `python3 -m venv` may ask for the `python3-venv` package):

```sh
python3 -m venv /tmp/sigil-venv
/tmp/sigil-venv/bin/pip install xrpl-py
/tmp/sigil-venv/bin/python sigil.py check
# AGREE stdout=13918B exit=1 lines=266 corpus=266 refused=214 mutations=196 mutations_refused=196
# ORACLE AGREE on 265 lines (xrpl-py <version>)
```

**Reproduced** when: Tier 1 matches exactly, and Tier 2 prints both AGREE lines with the same counts (the xrpl-py version string may differ; the counts may not).

## 3 — The Castle verifier

The book itself is the package; no build step.

```sh
git clone https://github.com/blood-grimoire/grimoire
cd grimoire/hookcraft/cookbook/castle
```

Offline reproduction, from the preserved evidence set (no network beyond the clone):

```sh
node verify-castle.mjs --mode offline
# expect, at the end of the JSON: "verdict": "WALL HELD"
# classification counts: 16 AUTHORIZED_BOUNTY, 10 AUTHORIZED_REFUND, 3 AUTHORIZED_SPLIT,
# 2 AUTHORIZED_CLAIM, 10 INTERNAL_TRANSFER, 14 GOVERNANCE, 9 FAILED_ATTEMPT,
# and 0 in every breach / gap / unclassified class; all nine reconciliation deltas "0";
# the outstanding refund liability: exactly one entry, 1500000 drops.
```

The regression fixtures (each must report PASS; 16 cases):

```sh
node verify-castle.mjs --fixtures
# fixtures: all 16 PASS
```

Optional — independent network comparison, fetching the interval live from a public Xahau testnet node (takes several minutes; add `--rpc2 <another node URL>` for a sampled cross-check against a second endpoint):

```sh
node verify-castle.mjs --mode network
# expect the same verdict and the same counts
```

Full documentation of the package — the classification rules, the coverage table, the evidence rules, and the verdict's exact scope — stands in `hookcraft/cookbook/castle/VERIFY.md`. Read the scope statement before quoting the verdict: it covers public adversary resistance on a testnet interval, reconciled from one ledger source; custody compromise and unrestricted governance authority are outside it.

**Reproduced** when: the offline run renders WALL HELD with the counts above, and all 16 fixtures pass.

## If it hurt

Every place these instructions failed you — a missing prerequisite, an unstated assumption, an output that differs — is the most valuable output of the exercise. The court keeps a standing request for exactly that report; see `strategy/EXTERNAL-REPRODUCTION-REQUEST-2026-12-27.md` in the book, or open an issue on the repository where you got stuck.
