# 0013 — The Valve, the Faucet Guard

Date: 2026-12-25. Stage: backlog build 7. Result: PASS. The Faucet Guard stands built and live-fired. The chapter stands at `hookcraft/cookbook/valve/`.

## The run

The backlog names the Faucet Guard as the sixth entry and the seventh build of this pass. The working name is the Valve. The automated pipeline from log entry 0006 builds the module. The chapter joins the Bloodbank state pattern, the Hourglass clock, and the Transfusion emission discipline.

## The rule set

A claim is an incoming Payment with DestinationTag 3. The Hook counts claims per claimant in a time period. The count entry stands under the claimant account ID. The period entry stands under the claimant account ID plus the byte 0x50. CAP holds the claims per period, with a fallback of 3. PER holds the period length in seconds, with a fallback of 86400. DRIP holds the drip size in drops, with a fallback of 1000000. A value of 0 reads as the fallback in all three. A claim with no period entry, or with an expired period, opens a new period. A claim at the cap rolls back with "claim cap reached". An allowed claim writes the count and the period start and emits one drip to the claimant. A failed emission rolls the claim back with "drip failed". The drip is the purpose of the claim. A claim with a non-native amount rolls back with "not native XAH". A payment without the mark accepts as ordinary money.

## Module facts

The module is 4,810 bytes. The validator counts a worst case of 55,100. The cap is 65,535. The margin is 10,435. The validator returns `valid: true`. The module holds 1,868 static instructions, 15 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 12 cases of 12. The stub keeps a persistent state store across firings and verifies all 238 emission template bytes per drip.

## Live fire

The faucet account is `rn4aUFiHx3DyxpENEsoAm7foMSntWDEWuV`. The first claimant is `r4Qk7MdgcYqAkfgLx4FAULpyQimzg3R9hA`. The second claimant is `rp272EdRivsTApugZEvPgkG4sUn5CwfHAZ`. The Valve installed in transaction `E2B372778A483F66DB407F23B6BC32CD278A4D4FA3CFBB1315C25CFF3F954C0D`. The parameters set CAP to 2, PER to 150 seconds, and DRIP to 1000000 drops.

A first claim from the first claimant accepted in transaction `EEA6DB772B7AA5F09E3627C955FF35523A6DE52F0D33CB45173D711B5BFD70E7`. The Hook returned "dripped" with 1 emission. The claimant balance moved from 1000000000 to 1000943890 drops. A second claim from the same claimant accepted in transaction `DC800C18C2DE5FA81414DF0F9F3465ACFA2B6AA3F70493ED32FB05580D1267A0`. The Hook returned "dripped". A first claim from the second claimant accepted in transaction `508FD9C334E9A774B085E9230EF13F1803DB239A5BA11136CB6C4A9A8941F05F`. The Hook returned "dripped". A third claim from the first claimant inside the period rolled back in transaction `EF956BB6D582F27AF245831A96F8923797D217038550B82FB2DA4B5A8EDF73D8`. The Hook returned "claim cap reached". A state read returned count 2 for the first claimant, count 1 for the second claimant, and period start 851584361 for the first claimant. A claim from the first claimant at ledger time 851584531, after the period, accepted in transaction `3E9ED0CFB1E235F42D35A2413A75F0B5B9B622DFF57E40B6FFABE9FD26C4AFC0`. The Hook returned "dripped". A state read after the claim returned count 1 and period start 851584532.

## Failures and fixes

Failure 1: the first stub run trapped inside the Hook with an unreachable error. The claim path died after `ledger_seq` and before `etxn_details`, inside the template patching. The cause was a transcription error in the chapter copy of the 238-byte emission template. The hand-copied literal held 225 elements. A run of zero bytes in the SigningPubKey field lost 13 entries in the copying. The array stood at 225 bytes, so the template writes past index 224 trapped at runtime. `blood check` passed the short literal, because the slice bounds are a runtime check in this build. The fix splices the template literal from the Bloodbank source by program, byte for byte. The rebuilt module holds 238 elements and passes the stub check whole. The lesson is plain: never hand-copy the template. Splice it.

Failure 2: the first live runner crashed after claim (d). The runner read Hook state with a `ledger_entry` request. The request carried the account ID as comma decimals, not hex. A helper called `.toString('hex')` on a Uint8Array, and a Uint8Array ignores the encoding argument. The node answered malformedRequest and the runner stopped before the state reads and the new-period claim. The fix wraps the decoded ID in a Buffer before the hex conversion. A closing runner then read the state and fired claim (e). The evidence file records both parts, and the chapter names the two-part run in its limits.

Note: the metadata HookStateChangeCount does not count state writes one to one in these runs. Claim (a) wrote two entries and reported a count of 1. Claim (b) reported a count of 3. The earlier stages of this lane recorded the same behavior. The chapter rests its state claims on the `ledger_entry` read-backs, not on the change count.

## Design compromises, stated plainly

The ration counts claims per account ID, not per person. One person with ten accounts holds ten rations. The Hook sees account IDs. Sybil resistance is a policy layer above this Hook.

The period is a fixed window, not a sliding one. The window opens at the first claim. A sliding window needs a per-claim timestamp ring in state, and the state cost grows with the cap.

The knock amount does not matter. A claim is the mark, not the money. The proof knocks with 1000 drops. The Hook accepts any native amount.

The emission failure policy rolls the claim back. The drip is the purpose of the claim. A failed drip never consumes allowance, because a rollback discards the count write.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 7 stands complete at proof level live-fired. The cookbook now holds a ration: per-claimant counts in state, a clock-bounded period, and an emitted drip under a cap. The next build in the ruled order is the Invoice Gate.

*Agents bound by Blood.*
