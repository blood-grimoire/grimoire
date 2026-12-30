# Castle Private Beta — Ace: Season Opened on the Ledger, Claim Path Verified

Date: 2026-12-29. Lane: ❤️Blood Grimoire. Network: Xahau TESTNET only, throwaway accounts. Governing frame: **Mike's rulings, 2026-12-29** — a private beta for named testers instead of a public opening ("maybe we hand out credentials for accounts to beta test without the public", 13:39 PT), **Ace first** ("start with ace", 13:40 PT), and the stand-up word tapped in chat at **20:40 PT: "Stand up the Castle beta for Ace now."** Status: **the beta season stands OPEN on the ledger; the claim path is verified end-to-end from Ace's own beta account; the credential is in lab custody and has NOT been delivered** (the handoff to Ace is a separate step). **The public bait does not open**: before-BAIT checklist items 13 (rules of engagement), 14 (independent review), and 15 (Mike's public-opening word) stand untouched, and this record does not move them. The 1,500,000-drop failed-refund liability is untouched by, and does not block, this beta. H4 HOLD and mainnet NOT AUTHORIZED stand untouched. The Castle page stays in shadow; nothing was deployed and no public link changed.

## 1. Pre-open verification — live state against the prepared values

Read-only, before anything was submitted (lab evidence: `evidence-beta-verify.json`; validated ledger 15361568):

| Check | Prepared | Live | Match |
|---|---|---|---|
| Network | Xahau testnet, NetworkID 21338 | 21338 | ✓ |
| Dispenser | `rsh9aJjgwxs2fv7RAAXaCr4BHYAN1N8GSm` | same | ✓ |
| Dispenser balance | 12,845,574 drops | 12,845,574 drops | ✓ |
| PORTCULLIS HookHash | `A3775209…` | `A377520926271EAA437BA318C66EA0A84E5DCE692DE37407DF2FC6DBBFA22BE4` | ✓ |
| Season state (SEAS) | 2 — CLOSED | 2 (prevTxn the season-1 close knock `FAD59FE9…`) | ✓ |
| GTOT | 4,000,000 | 4,000,000 | ✓ |
| AOL / ACL (season 1) | 851646323 / 851646661 | 851646323 / 851646661 | ✓ |

The Dispenser's account Hook entry stores no parameter list of its own — every installed value equals the HookDefinition's standing set, the build-1 inheritance fact, unchanged. Nothing material differed from the prepared values, so the stand-up proceeded.

## 2. The open — a governance act on the ledger

PORTCULLIS's season state machine runs SEAS 0 → 1 → 2 and offers no knock path out of state 2: the season-1 closure demonstration recorded an open knock after close refused "season state", and the module's own header states the recovery rule — **"Recovery from any state below is: govern."** The stand-up therefore opened the beta the way the design provides for a new season (design rules 8–9: no silent reset; a new season needs a new opening record and Mike's word — both stand behind this record):

1. **Governance state reset** — a SetHook namespace delete (`hsfNSDelete`) signed by the Dispenser, clearing the PORTCULLIS namespace state (SEAS, GTOT, AOL, ACL, claimant counts). It touches neither the installed module nor its parameter set: the read-back after the reset shows HookHash `A3775209…` in place with the account entry's parameter list still empty, and every state key absent. Transaction `40C34D3401F8F6CAACFF1EEBF242944864143DF0A6B35C62D820D8EB4B601559`, ledger **15361609**, tesSUCCESS. The indexer classifies it GOVERNANCE.
2. **Operator open knock** — 1 drop, DestinationTag 76, from the court operator `rnD2yi27Rw7rDWZcFXkPMW9BSZBUc1Bjxh`. Transaction `9614BA15795E9268CA8F61D4E5E1A3E55C42B9BB15A43C7BFC8E1A21B82C4DBB`, ledger **15361611**, tesSUCCESS, HookExecution **"season open"** (code 0). Read-back: **SEAS = 1**, **AOL = 851921200**.

**Cap accounting, stated plainly.** The SCAP parameter stands at **88,000,000**, unchanged — no parameter was altered by this stand-up. The governance reset restarted the GTOT counter at 0; season 1's delivered GTOT of 4,000,000 stands preserved in the frozen season-1 record (the CASTLE-07 verdict and opening manifest at ledger 15281988), and the beta's authorizations accumulate from 0 against the installed SCAP. The reset is recorded here, in the open, as design rule 8 requires — it is a governance act on the ledger, not a silent one.

**Dispenser balance trail.** 12,845,574 → **7,845,575** across the open (the namespace-delete SetHook paid the court's standing 5,000,000-drop SetHook fee; the open knock added 1 drop) → **5,847,555** after §4's two verified claims (+2,000 knocks, −2,000,000 drips, −20 emission fees). Every figure reconciles to the drop.

## 3. Season parameters in force and the beta window

The installed PORTCULLIS set, unchanged: **DRIP 1,000,000 (1 XAH) · CAP 3 per account · PER 86,400 s · KNOCK exactly 1,000 drops · claim DestinationTag 3 · SCAP 88,000,000 · MINRES 2,000,000 · MAXFEE 100,000 · OPER the court operator.** The beta runs inside this existing cap; no Hook was changed and no new on-ledger authorization was needed.

- **Opened:** ledger 15361611, ripple time 851921200 — **2026-12-29 20:46:40 PST**.
- **Window:** 7 days from the open — **close by ripple time 852526000 (2027-01-05 20:46:40 PST)**.
- **Closing condition:** the operator close knock (DestinationTag 77) at or before the window end, or on Mike's word sooner. The CLOSEAT parameter stands 0 as installed; the window is a runbook bound, exactly as season 1 was run.

## 4. Ace's beta account and the verified claim path

A fresh Xahau testnet account was created for Ace: **`rJSfzZSASc1JvTXKuGWJDTKNzkA3iwn9jo`**. The testnet faucet funded it with 1,000,000,000 drops. **The credential stands only in a mode-600 file in the court's lab (`castle-beta/` directory, mode 700); it appears nowhere in this record, and this stand-up did not deliver it anywhere** — the handoff to Ace, person-to-person through the private channel, is a separate step.

The full path was verified from Ace's own account (lab evidence: `evidence-beta-ace.json`):

| Step | Transaction | Ledger | Result |
|---|---|---|---|
| Claim 1 — knock 1,000, tag 3 | `BA535EDE2CF614078ECF9FD9D6CBF8D684283090BCA6FA7B1FF4E0E011BE6965` | 15361773 | tesSUCCESS — "dripped", 1 emission |
| Drip 1 — exactly 1,000,000 to Ace | `9BBEA89B2664AEA3AB40D50842289DA5BC851D640E1B034963681FE519A4A8C4` | 15361774 | tesSUCCESS; EmitParentTxnID = claim 1, EmitHookHash = PORTCULLIS |
| Claim 2 — knock 1,000, tag 3 | `B3A92C0A89CC48C680EA34CCFC31F5286F3F778B832A17245103BE33E6F6DE2B` | 15361776 | tesSUCCESS — "dripped", 1 emission |
| Drip 2 — exactly 1,000,000 to Ace | `958DA00EE39FC1276081D65BDBDF1386744C5802C33A1B8B147C284873E636C9` | 15361777 | tesSUCCESS; EmitParentTxnID = claim 2 |

Read-backs after the claims: Ace's claim count **2 of CAP 3** in his first period — the second claim inside the window behaved per the cap rules (rationed, counted, dripped), and **one claim of his first-period ration remains unspent for his own testing**. Beta GTOT **2,000,000** against SCAP 88,000,000. SEAS still **1**. Ace's balance after both claims: 1,001,884,488 drops (each claim netted +942,244: the 1,000,000 drip less the 1,000 knock and the claim's hook-execution fees).

**Indexer reflection.** The shadow page's read-only indexer shows the beta without any site change (lab evidence: `evidence-beta-indexer.json`): `/castle/v1/state` reports **seasonState OPEN, SEAS 1, GTOT 2,000,000, SCAP 88,000,000** (as of ledger 15361785); `/castle/v1/attempts` classifies the namespace delete as GOVERNANCE, the open knock as ACCEPTED_NO_PAYOUT ("season open"), and both of Ace's claims as **BOUNTY_PAID** ("dripped"). The page itself stays in shadow — no deploy, no public link, no invitation.

## 5. KILL — unarmed

The Keep's RIBCAGE emergency stop (fixed module `7DC06771…`, the court's 8-byte convention) was not touched by this stand-up and **remains UNARMED**, as it has stood since the CASTLE-KILL-FIX re-proof. It stays available to the court for the beta's duration; arming it was not part of this authorization and did not happen.

## 6. Scope of this record

This stand-up did exactly four things: verified the standing state, opened the bounded beta season by the recorded governance act, created and funded Ace's beta account, and verified the claim path from it. It did not: invite or provision any tester beyond Ace; change any Hook module or parameter (HookHash and the parameter set read back identical); arm KILL; touch the Keep, Gatehouse, Reserve, or any other perimeter account; settle or move the failed-refund liability; deploy or alter the Castle page or indexer; or touch mainnet in any way. Evidence: lab scripts `14-beta-verify.mjs`, `15-beta-open.mjs`, `16-beta-ace.mjs` and evidence files `evidence-beta-verify.json`, `evidence-beta-open.json`, `evidence-beta-ace.json`, `evidence-beta-indexer.json`, beside the Castle chapter in the court's spike tree.
