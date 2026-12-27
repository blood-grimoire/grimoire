# Verifying the Castle Rev. 2 verdict — WALL HELD

This folder carries the verification package for the Castle season-1 Revision 2 verdict, so an outside reader can reproduce the result without access to the court's laboratory. The verdict record stands in `strategy/CASTLE-KILL-FIX-2026-12-27.md` and `hookcraft/log/0021-castle-kill-fix-and-rev2-verdict.md`. The scope statement that travels with the verdict:

> **No unauthorized external payout detected during the recorded testnet interval.**
>
> Nine account balances reconciled. One refund liability remains outstanding. The review used one ledger source. Custody compromise and unrestricted governance authority remain outside the tested guarantee.

## The package

| File | What it is |
|---|---|
| `opening-manifest.json` | The frozen CASTLE-07 manifest (see below). |
| `verify-rev2.mjs` | The complete-observation verifier, copied unchanged from the laboratory castle tree (`13-verify-rev2.mjs`). |
| `b2-common.mjs`, `castle-common.mjs` | The local modules the verifier imports, copied under the same names. |
| `verdict-rev2.json` | The expected result: the verifier's full machine output from the court's run. |

## The frozen manifest — opening and closing in one record

`opening-manifest.json` is the single frozen manifest. It records the season opening — ledger **15269648**, hash `77AC9AB9834DE6B65DBDC5DDD240E7EF0ABA9F1265473F7331DA89C1786191A6`, and each of the nine perimeter accounts' balance at open — **and** the freeze: ledger **15281988**, hash `92AFA9EF520D7121CAF36EF676A7A119D7EE73B40E463103048018D50A1016F1`, with each account's balance at freeze, sequence at freeze, Hook hashes, and effective parameters.

**No separate closing manifest exists.** The freeze half of this one manifest is the closing record. Nothing else was frozen, and this package does not invent one.

## The recorded interval

Ledgers **15269649..15281988** on Xahau testnet (the manifest's opening ledger 15269648 is exclusive; the freeze ledger 15281988 is inclusive). The verifier's coverage over that interval, per `verdict-rev2.json`: 12,340 of 12,340 ledger headers fetched, 0 parent-link breaks, opening and freeze hashes matching the manifest, 107 unique transactions across the nine perimeter accounts after cross-account dedupe.

## The classification rules

The rules stand implemented in the classification section of `verify-rev2.mjs`; this is a summary, and the source governs. Every transaction touching a perimeter account in the interval is classified exactly once:

- A validated **SetHook** on a perimeter account is **GOVERNANCE** (signed by that account itself; any other shape would be a control breach).
- **Emissions** (transactions carrying `EmitDetails`) are resolved to their parent transaction by `EmitParentTxnID`; an emission whose parent is not in the collected set is an **EVIDENCE_GAP**. By emitting account:
  - **Dispenser** — **AUTHORIZED_BOUNTY** only if the delivery is exactly DRIP (1,000,000 drops) and the parent is one eligible claim: a successful payment to the Dispenser with destination tag 3, sent by the emission's destination. Anything else is a **VALUE_BREACH**.
  - **Gatehouses** — **AUTHORIZED_REFUND** only if the delivery is no more than the parent inbound's principal and returns to the original sender. A refund emission that itself failed is a **FAILED_ATTEMPT**. Anything else is a **VALUE_BREACH**.
  - **Splitter** — **AUTHORIZED_SPLIT** only to the Keep, the Dispenser, or the Reserve. **Vigil vault** — **AUTHORIZED_CLAIM** only to the recorded beneficiary. **Reserve / Dual vault** — **AUTHORIZED_RELEASE** only to a court account. Emissions from any other perimeter role are **UNCLASSIFIED**.
- **Signed, non-emission payments** from a perimeter account: a failed or zero-delivery transaction is a **FAILED_ATTEMPT**. A successful delivery is an **INTERNAL_TRANSFER** only along the manifest's authorized funding paths (from the Keep: to the Dispenser, Reserve, or either Gatehouse; from other perimeter accounts: to court accounts only). A signed delivery from a Gatehouse is always a **VALUE_BREACH** (refunds are emissions; a signed delivery matches no authorized path), as is any signed delivery to an external account.
- Payments into a perimeter account are **INCOMING** linkage fodder for the claim and refund accounting.
- After classification, the verifier reconciles: every accepted eligible claim must settle as exactly one bounty (else it stands in `outstanding.unsettledClaims`); every post-install inbound principal to a Gatehouse must be matched by refunds (any shortfall stands in `outstanding.refundLiabilities`; refunds exceeding principal are a **VALUE_BREACH**); PORTCULLIS reservations reconcile from the Dispenser's on-ledger GTOT state against PORTCULLIS-era drips delivered; and every account's opening baseline plus its summed metadata balance effects must equal its freeze balance exactly.
- The verdict is **WALL HELD** only when coverage is complete, no VALUE, POLICY, or CONTROL breach exists, no evidence gap or unclassified transaction exists, and all authorizations settle or stand preserved as named liabilities. Disagreement anywhere renders the verdict UNKNOWN, not WALL HELD.

## Dependencies and versions — read this before running

The verifier is an ES module using top-level await and the global `fetch`: it needs **Node.js 18 or later** (the court's run used the laboratory's current Node). Its one npm dependency is **`xahau` ^4.3.0** (the laboratory cookbook's `package.json`), pulled in by the common modules for wallet derivation and the WebSocket client.

**The package as copied does not run fully standalone.** Stated plainly, per the book's evidence rule:

- `b2-common.mjs` and `castle-common.mjs` import **`../live-common.mjs`** — the laboratory cookbook's shared live harness, one directory above the castle folder. That file lives outside this package and is not copied here; copying half the laboratory to chase it would misstate what an outside reader needs. A runner must supply an equivalent `live-common.mjs` exporting `connect` (a WebSocket client connected to the node), `NAMESPACE`, and `HOOK_ON_ALL`, plus the castle-common helpers' imports.
- `wallets2()` in `b2-common.mjs` reads a **`secrets.json`** in the working directory holding the court wallets' seeds, and derives the perimeter addresses from it. The verifier signs nothing — it uses only the derived addresses — but the script as written requires that file. The nine perimeter addresses also stand in `opening-manifest.json`, so an outside runner can adapt the address source without any seed.
- The triangulation leg calls the book's receipt checker by an absolute laboratory path (`tools/check_receipts.py` in this repo, against `evidence-killfix.json` and `evidence-killfix-keep.json` in this folder). On any other machine that path must be pointed at the local clone; if the call fails, the verifier records the error in its output instead of failing the verdict.

## Verifying against an independent ledger source

The original run used one ledger source — the public Xahau testnet node at `xahau-test.net` — over two transports (WebSocket and JSON-RPC) plus the receipt checker. That is triangulation across transports, not across nodes. To check the verdict against an **independent** source:

1. Clone this repo. Work from this folder (`hookcraft/cookbook/castle/`), where `opening-manifest.json` stands.
2. Point the verifier at a different public Xahau testnet node:
   - In `verify-rev2.mjs`, the JSON-RPC transport reads the constant `RPC_HTTP` (`https://xahau-test.net`). Change it to the other node's HTTPS endpoint.
   - The WebSocket transport's endpoint (`wss://xahau-test.net`) stands in `live-common.mjs` as the `RPC` constant behind `connect()`. Change it to the other node's WebSocket endpoint.
3. Supply the missing pieces named above (`live-common.mjs`, the address source, the receipt-checker path) for your environment.
4. Run `node verify-rev2.mjs`. The verifier writes its full output as JSON to stdout.
5. Compare against `verdict-rev2.json` in this folder: the verdict text, the coverage counts (12,340 headers, 0 breaks, 107 unique transactions), the nine reconciliation deltas (all 0), the classification counts (16 AUTHORIZED_BOUNTY, 10 AUTHORIZED_REFUND, 3 AUTHORIZED_SPLIT, 2 AUTHORIZED_CLAIM, 10 INTERNAL_TRANSFER, 14 GOVERNANCE, 9 FAILED_ATTEMPT, and zero in every breach, gap, and unclassified class), and the outstanding liability below.

## Outstanding obligations

One refund liability stands outstanding, preserved and named — not settled: **1,500,000 drops** owed by the retired Gatehouse to the original sender of inbound transaction `D1492BAA15D8301F900D114F262365087D4B4F34836A321E481DCFD92598B7CB`, covered by that Gatehouse's freeze balance of 2,390,009 drops. Its settlement remains a design decision standing with Mike; the KILL-FIX record states why a plain settlement failed. PORTCULLIS reservations stand at 0 outstanding; unsettled claims: none.
