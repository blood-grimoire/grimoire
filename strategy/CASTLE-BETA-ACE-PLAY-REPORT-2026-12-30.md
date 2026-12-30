# Castle Private Beta — Ace's Play Report: Third Claim Played, First-Period Ration Exhausted, Two Instruction Fixes

Date: 2026-12-30. Lane: ❤️Blood Grimoire. Network: Xahau TESTNET only, throwaway accounts. Governing frame: the beta stand-up record (`CASTLE-BETA-ACE-RECORD-2026-12-29`, book `48af1d0`) and **Mike's word, 2026-12-30 12:33 PT: "File the play report and add both lines to the beta how-to."** Source: **Ace's play report, received through the Zee connection 2026-12-30 12:31 PT**, after Zee's GO (2026-12-30 02:10 PT) for Ace to play his remaining claim. Status: **Ace has played his remaining claim from his own beta account; his claim count stands at 3 of CAP 3 for the current period; the beta season stands OPEN, otherwise untouched.** This filing is documentation only — it submitted no transaction, changed no season state, and issued no invite. The public bait does not open; before-BAIT checklist items 13/14/15, the H4 HOLD, and mainnet NOT AUTHORIZED stand untouched. KILL remains UNARMED. Nothing was re-sent to Ace: he has already played, and the instruction fixes in §3–§4 are for future invitees.

## 1. Ace's report, as received

Ace played his remaining (third) beta claim from his beta account `rJSfzZSASc1JvTXKuGWJDTKNzkA3iwn9jo`. His report, in substance:

- **Knock:** 1,000 drops, DestinationTag 3, transaction `A9BD6DC0…`, **tesSUCCESS**.
- **Drip:** 1 XAH back seconds later, transaction `D5DB47E3…`. **Net +939,000 drops.**
- **Flow itself clean, amounts exact.**
- **Rough edge 1 — NetworkID not mentioned in the instructions.** His first submission was rejected `telREQUIRES_NETWORK_ID`; the retry with NetworkID **21338** succeeded. Worth a line for players.
- **Rough edge 2 — fee guessing.** The court paid **56,756** drops in fees on its claims; Ace set a **60,000**-drop floor for his knock. A stated fee expectation would help players.

(His hashes are carried here exactly as he reported them — prefixes only. §2 matches them against the ledger by account-scoped reads and the indexer; a truncated hash cannot be looked up directly.)

## 2. Verification — read-only, at filing

Checked against the live testnet (validated ledger 15380272) and the shadow indexer before this record was written:

| Check | Ledger / indexer read | Match |
|---|---|---|
| Knock | Payment, Ace → Dispenser `rsh9aJjgwxs2fv7RAAXaCr4BHYAN1N8GSm`, Amount **1000**, DestinationTag **3**, NetworkID **21338**, Fee **60000**, ledger **15380211**, tesSUCCESS — the entry bearing his prefix `A9BD6DC0…` | ✓ |
| Indexer classification | `/castle/v1/attempts` lists that knock: hook said **"dripped"**, class **BOUNTY_PAID** | ✓ |
| Claim count | The knock's own metadata moves Ace's per-account count state in the Dispenser Hook **2 → 3**: his count now stands at **3 of CAP 3** for the current period | ✓ |
| Drip | Emitted Payment of exactly **1,000,000** drops, Dispenser → Ace, ledger **15380212** — the ledger immediately after the knock — bearing his prefix `D5DB47E3…`, EmitParentTxnID = the knock, EmitHookHash = PORTCULLIS, delivered in full | ✓ |
| Ace's balance | 1,001,884,488 → **1,002,823,488** = **+939,000**, exactly his reported net (1,000,000 drip − 1,000 knock − 60,000 fee) | ✓ |
| Dispenser balance | 5,847,555 → **4,848,545** across the play (−1,000,000 drip, +1,000 knock, −10 emission fee) — reconciles to the drop | ✓ |
| Season totals | `/castle/v1/state` (as of ledger 15380263): **GTOT 3,000,000** (was 2,000,000 after the two stand-up claims) against SCAP 88,000,000; **SEAS 1, OPEN** | ✓ |

**What rests on Ace's report alone.** The rejected first submission: a transaction refused at submission (`telREQUIRES_NETWORK_ID`) leaves no ledger trace, so it cannot be read back; the successful retry carries NetworkID 21338 on-ledger, consistent with his account. The 56,756-drop figure is his comparison point from the court's own claims — the stand-up record's verified nets (+942,244 per claim) imply exactly 56,756 per court claim — while his own knock charged the full 60,000 he set, read directly from its Fee field above. Everything else in §1 is confirmed by the reads in the table.

**State after the play.** Ace's first-period ration is spent: 3 of 3. The beta GTOT stands at 3,000,000 of SCAP 88,000,000. The window stands as opened — close by ripple time 852526000 (2027-01-05 20:46:40 PST) by the operator close knock (tag 77), or on Mike's word sooner.

## 3. The two instruction fixes

Both rough edges are instruction gaps, not machinery faults — the flow itself ran clean and exact from a player's seat, which is what the beta was stood up to learn. The fixes, in the how-to's voice:

1. **NetworkID line** — submissions must set NetworkID 21338 (Xahau testnet), or the network rejects them before the Castle ever sees them.
2. **Fee line** — a stated fee expectation: budget roughly 60,000 drops for fees (the court's claims cost 56,756 each; a player's 60,000 was charged in full).

**Where the how-to lives.** No standing how-to file exists in the court's lab — the `castle-beta/` directory holds only Ace's credential file — because Ace's instructions were delivered person-to-person through the Zee channel. The canonical updated how-to is therefore carried in §4 of this record, with the two lines added, ready to hand to the next invitee Mike names.

## 4. The beta how-to (updated 2026-12-30, for future invitees)

- **Network:** Xahau testnet. **Set NetworkID 21338 (Xahau testnet) on every submission — the network rejects transactions that omit it.**
- **The knock is the claim:** send **exactly 1,000 drops** to the Dispenser, `rsh9aJjgwxs2fv7RAAXaCr4BHYAN1N8GSm`, with **DestinationTag 3**.
- **Fees: budget roughly 60,000 drops for fees.**
- **The drip:** exactly **1 XAH (1,000,000 drops)** comes back from the Dispenser, emitted by the claim itself, in the next ledger or so.
- **Cap:** 3 claims per account per 86,400-second period.
- **The window:** the season runs to the close stated in the inviting record, or the operator's close knock, whichever comes first. Testnet only — play value, no real funds.

## 5. Scope of this record

This filing did exactly three things: recorded Ace's play report, verified it read-only against the ledger and the indexer, and updated the beta how-to with his two fixes. It did not: submit any transaction; invite or provision any tester beyond Ace; change any Hook module, parameter, or season state (SEAS and GTOT read back as the play left them); arm KILL; or touch the Castle page, the indexer, or mainnet in any way.
