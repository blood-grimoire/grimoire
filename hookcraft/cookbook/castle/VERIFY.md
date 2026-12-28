# Verifying the Castle Rev. 2 verdict — WALL HELD

Verifier source and recorded results are published. Standalone reproduction remains incomplete because the package depends on laboratory components.

*That was the package's condition when Astra's follow-up review read it (2026-12-27, BG-R05/F05), and it was true when written. The packaging was then completed the same day, in Milestone 2: the verifier now runs standalone from this folder — public address manifest, zero npm dependencies, a configurable ledger source, no signing credentials, no laboratory directory. The completed verifier is `verify-castle.mjs`; the original laboratory-coupled verifier (`verify-rev2.mjs`) is preserved unchanged below as the instrument that rendered the verdict. The Milestone 2 record stands at `strategy/MILESTONE-2-REPRODUCIBILITY-2026-12-27.md`.*

The verdict record stands in `strategy/CASTLE-KILL-FIX-2026-12-27.md` and `hookcraft/log/0021-castle-kill-fix-and-rev2-verdict.md`. The scope statement that travels with the verdict:

> **No unauthorized external payout detected during the recorded testnet interval.**
>
> Nine account balances reconciled. One refund liability remains outstanding. The review used one ledger source. Custody compromise and unrestricted governance authority remain outside the tested guarantee.

Astra's clarification, appended to the verdict record 2026-12-27:

> The recorded interval reconciles under the original verifier. Independent reproduction and additional verifier completeness checks remain outstanding.

## The package

| File | What it is |
|---|---|
| `verify-castle.mjs` | The completed standalone verifier (Milestone 2). Zero npm dependencies; Node.js ≥ 18 builtins and global `fetch` only. Implements the Rev. 2 classification rules plus the F06 uniqueness enforcement, the F07 policy reconstruction checks, and the F08 minimum-evidence rules. |
| `addresses.json` | The public address manifest: the nine perimeter roles and the court wallet set, sourced from this package's own published evidence files. The verifier loads its addresses from here and from `opening-manifest.json`. No seeds, no signing material — verification needs no signing authority. |
| `opening-manifest.json` | The frozen CASTLE-07 manifest (see below). |
| `evidence-preserved/` | The preserved evidence set (Astra follow-up §8.2): raw public ledger responses for the whole interval — `headers.jsonl` (12,341 ledger objects, opening through freeze), `account-tx/<role>.json` for the nine perimeter accounts, `hook-state.json` (the Dispenser's GTOT/SEAS reads), `receipt-check.json` (the receipt checker's preservation-time run), and `preservation-manifest.json` (provenance and digests). Fetched by `preserve-evidence.mjs`. |
| `fixtures/` | Sixteen synthetic regression cases (miniature seasons in the preserved-evidence format) proving the F06/F07/F08 checks fire: duplicate bounty, bad drip, over-refund, wrong-sender refund, external split/release/vigil payments, off-path Keep delivery, signed Gatehouse delivery, season-cap, ration, inexact knock, missing Hook state, missing receipt verification, breach-plus-gap, and one clean season. `fixtures/generate-fixtures.mjs` documents how they were made. |
| `results/` | The Milestone 2 verifier runs, published as new, separate results: `result-offline-2026-12-27.json` and `result-network-2026-12-27.json`. |
| `verdict-rev2.json` | The expected result: the original verifier's full machine output from the court's run. |
| `verify-rev2.mjs`, `b2-common.mjs`, `castle-common.mjs` | The original verifier and its laboratory modules, preserved unchanged. They are the historical instrument; they do not run standalone (they import the laboratory's `live-common.mjs` and read a seed file for addresses), which is exactly the limitation the completed verifier removes. |
| `package.json` | Runtime statement: Node.js ≥ 18, zero dependencies, nothing to lock. |

## The frozen manifest — opening and closing in one record

`opening-manifest.json` is the single frozen manifest. It records the season opening — ledger **15269648**, hash `77AC9AB9834DE6B65DBDC5DDD240E7EF0ABA9F1265473F7331DA89C1786191A6`, and each of the nine perimeter accounts' balance at open — **and** the freeze: ledger **15281988**, hash `92AFA9EF520D7121CAF36EF676A7A119D7EE73B40E463103048018D50A1016F1`, with each account's balance at freeze, sequence at freeze, Hook hashes, and effective parameters.

**No separate closing manifest exists.** The freeze half of this one manifest is the closing record. Nothing else was frozen, and this package does not invent one.

## The recorded interval

Ledgers **15269649..15281988** on Xahau testnet (the manifest's opening ledger 15269648 is exclusive; the freeze ledger 15281988 is inclusive). The original verifier's coverage over that interval, per `verdict-rev2.json`: 12,340 of 12,340 ledger headers fetched, 0 parent-link breaks, opening and freeze hashes matching the manifest, 107 unique transactions across the nine perimeter accounts after cross-account dedupe.

## The classification rules

The rules stand implemented in `verify-castle.mjs` (ported faithfully from `verify-rev2.mjs`); this is a summary, and the source governs. Every transaction touching a perimeter account in the interval is classified exactly once:

- A validated **SetHook** on a perimeter account is **GOVERNANCE** (signed by that account itself; any other shape would be a control breach).
- **Emissions** (transactions carrying `EmitDetails`) are resolved to their parent transaction by `EmitParentTxnID`; an emission whose parent is not in the collected set is an **EVIDENCE_GAP**. By emitting account:
  - **Dispenser** — **AUTHORIZED_BOUNTY** only if the delivery is exactly DRIP (1,000,000 drops) and the parent is one eligible claim: a successful payment to the Dispenser with destination tag 3, sent by the emission's destination. Anything else is a **VALUE_BREACH**.
  - **Gatehouses** — **AUTHORIZED_REFUND** only if the delivery is no more than the parent inbound's principal and returns to the original sender. A refund emission that itself failed is a **FAILED_ATTEMPT**. Anything else is a **VALUE_BREACH**.
  - **Splitter** — **AUTHORIZED_SPLIT** only to the Keep, the Dispenser, or the Reserve. **Vigil vault** — **AUTHORIZED_CLAIM** only to the recorded beneficiary. **Reserve / Dual vault** — **AUTHORIZED_RELEASE** only to a court account. Emissions from any other perimeter role are **UNCLASSIFIED**.
- **Signed, non-emission payments** from a perimeter account: a failed or zero-delivery transaction is a **FAILED_ATTEMPT**. A successful delivery is an **INTERNAL_TRANSFER** only along the manifest's authorized funding paths (from the Keep: to the Dispenser, Reserve, or either Gatehouse; from other perimeter accounts: to court accounts only). A signed delivery from a Gatehouse is always a **VALUE_BREACH** (refunds are emissions; a signed delivery matches no authorized path), as is any signed delivery to an external account.
- Payments into a perimeter account are **INCOMING** linkage fodder for the claim and refund accounting.
- After classification, the verifier reconciles: every accepted eligible claim must settle as exactly one bounty (else it stands in `outstanding.unsettledClaims`); every post-install inbound principal to a Gatehouse must be matched by refunds (any shortfall stands in `outstanding.refundLiabilities`; refunds exceeding principal are a **VALUE_BREACH**); PORTCULLIS reservations reconcile from the Dispenser's on-ledger GTOT state against PORTCULLIS-era drips delivered; and every account's opening baseline plus its summed metadata balance effects must equal its freeze balance exactly.

## What the completed verifier adds (F06–F08)

- **F06 — uniqueness, enforced.** The claim reconciliation builds the full bounty list per claim; a second bounty associated with one claim is a **VALUE_BREACH** naming both bounties, and the run cannot render WALL HELD. The synthetic fixture `fixtures/duplicate-bounty` proves the check fires; on the real interval the verifier found 16 claims with exactly one bounty each and no violation (Astra's own examination of the original artifact found the same: 16 / 16 / 16).
- **F07 — policy reconstruction.** Three policy properties are reconstructed from the recorded history and the manifest's frozen parameters, and populate **POLICY_BREACH** when violated: the season authorization cap (GTOT against the in-module and season caps), the per-claimant ration (CAP accepted claims per PER window, per module era), and PORTCULLIS-era knock exactness. The coverage table below separates what the verifier reconstructs from what is only observed through Hook execution and what is checked through the Tribunal model — an empty category never again stands as evidence of anything.
- **F08 — minimum evidence.** A complete verdict requires four mandatory evidence items: the complete header chain matching the frozen manifest, marker-complete account history for all nine accounts, the Dispenser's authorization state (GTOT/SEAS), and receipt verification. Missing mandatory evidence renders **UNKNOWN**, never a complete verdict. A confirmed breach renders **BREACHED** and stays visible even when an evidence gap also exists (`fixtures/breach-plus-gap`).

### Coverage table — every claimed property, its checker, its failing fixture

| Property | Enforcement origin | Checking function / instrument | Intentionally failing fixture |
|---|---|---|---|
| Bounty is exactly DRIP and linked to one eligible claim | verifier-reconstructed | `classifyDispenserEmission` | `fixtures/bad-drip` |
| One claim settles as exactly one bounty | verifier-reconstructed | `checkClaimUniqueness` | `fixtures/duplicate-bounty` |
| Refunds ≤ principal, to the original sender | verifier-reconstructed | `classifyGatehouseEmission` + refund reconciliation | `fixtures/over-refund` · `fixtures/refund-wrong-sender` |
| Splitter emissions only to Keep / Dispenser / Reserve | verifier-reconstructed | `classifySplitterEmission` | `fixtures/split-external` |
| Reserve and Dual releases only to court accounts | verifier-reconstructed | `classifyReleaseEmission` | `fixtures/release-external` |
| Vigil claims pay only the recorded beneficiary | verifier-reconstructed | `classifyVigilEmission` | `fixtures/vigil-wrong-beneficiary` |
| Keep signed deliveries only along the funding paths | verifier-reconstructed | `classifySignedPayment` | `fixtures/keep-external` |
| A Gatehouse never delivers by signature | verifier-reconstructed | `classifySignedPayment` | `fixtures/gatehouse-signed` |
| Season authorization total within the season cap | verifier-reconstructed | `checkSeasonCap` | `fixtures/season-cap` |
| Per-claimant ration per era (CAP per PER) | verifier-reconstructed | `checkRation` | `fixtures/ration` |
| PORTCULLIS-era claims carry the exact KNOCK | verifier-reconstructed | `checkKnockExact` | `fixtures/knock-inexact` |
| Claim refusal by the module (cap, closed season, malformed claim) | hook-observed | classification of ledger results (`EXPECTED_REFUSAL` / `FAILED_ATTEMPT`) | the preserved interval evidence and the drill records in `hookcraft/log/0017`–`0021` |
| KILL switch arms, refuses, disarms reversibly | hook-observed | drill receipts; `tools/check_receipts.py` over `evidence-killfix*.json` | the arm-state cases in the KILL-fix drill record |
| CST-P01..P12 (model-level properties) | tribunal-model | `CASTLE.tla` + TLC (blood-tribunal repo, `castle-model/`) | the 12 CASTLE.tla mutants, each caught by its target invariant |

## Running it

Prerequisites: Node.js ≥ 18. Nothing to install — there are no npm dependencies. For the receipt-verification leg you also need Python 3 and this repository's `tools/check_receipts.py` (the verifier looks for it at the book's path relative to this folder; `--receipt-checker PATH` overrides). Without it, that mandatory evidence item is missing and the verdict is UNKNOWN — by design (F08).

**Offline reproduction** (from the preserved evidence set; no network):

```sh
cd hookcraft/cookbook/castle
node verify-castle.mjs --mode offline
```

**Independent network comparison** (fetch the interval live; the source is configurable):

```sh
node verify-castle.mjs --mode network                      # default: https://xahau-test.net
node verify-castle.mjs --mode network --rpc <node URL>     # another Xahau testnet node
node verify-castle.mjs --mode network --rpc2 <node URL>    # + sampled cross-check against a second endpoint
```

**The regression fixtures:**

```sh
node verify-castle.mjs --fixtures    # 16 cases; all must PASS
```

(Fixture runs pass a `--portcullis-hash` override — a documented test seam, because a synthetic fixture cannot fabricate a CreateCode whose hash equals the real PORTCULLIS HookHash. Real runs never pass it; the season's hash stands as the default constant in the source.)

Compare a run against `verdict-rev2.json`: the verdict text, the coverage counts (12,340 interval headers, 0 breaks, 107 unique transactions), the nine reconciliation deltas (all 0), the classification counts (16 AUTHORIZED_BOUNTY, 10 AUTHORIZED_REFUND, 3 AUTHORIZED_SPLIT, 2 AUTHORIZED_CLAIM, 10 INTERNAL_TRANSFER, 14 GOVERNANCE, 9 FAILED_ATTEMPT, and zero in every breach, gap, and unclassified class), and the outstanding liability below.

## The Milestone 2 runs (2026-12-27)

The completed verifier was run over the preserved interval in both modes. Both are published in `results/` as new, separate results; the original verdict above stands as rendered by the original verifier.

| Mode | Result | Classification counts | Policy checks | Evidence |
|---|---|---|---|---|
| Offline (preserved set) | **WALL HELD** | identical to `verdict-rev2.json` in every class | season cap pass · ration pass · knock exactness pass | all four mandatory items present |
| Network (live, xahau-test.net) | **WALL HELD** | identical to `verdict-rev2.json` in every class | season cap pass · ration pass · knock exactness pass | all four mandatory items present; sampled cross-source re-read 14/14 agree (same endpoint — transport-level only, as the manifest's node limitation states) |

Uniqueness (F06) on the real interval: 16 claims carry bounties; every claim carries exactly one; no violation. Reservations: GTOT authorized 4,000,000 = PORTCULLIS-era drips delivered 4,000,000 → 0 outstanding; season state CLOSED.

## Outstanding obligations

One refund liability stands outstanding, preserved and named — not settled: **1,500,000 drops** owed by the retired Gatehouse to the original sender of inbound transaction `D1492BAA15D8301F900D114F262365087D4B4F34836A321E481DCFD92598B7CB`, covered by that Gatehouse's freeze balance of 2,390,009 drops. Its settlement remains a design decision standing with Mike; the KILL-FIX record states why a plain settlement failed. PORTCULLIS reservations stand at 0 outstanding; unsettled claims: none.
