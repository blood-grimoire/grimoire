# 0010 — The Bloodbank, the Tip Jar with Memory

Date: 2026-12-25. Stage: backlog build 4. Result: PASS. The Tip Jar stands built and live-fired. The chapter stands at `hookcraft/cookbook/bloodbank/`.

## The run

The backlog names the Tip Jar with Memory as the tenth entry and the fourth build of the ruled order. Mike ruled the build order: Cage, Oracle Keeper, Splitter, Tip Jar. The working name is the Bloodbank. The automated pipeline from log entry 0006 builds the module. The chapter reuses the Chapter 4 state pattern, the Chapter 7 emission pattern in the Transfusion slice-view form, and the per-chapter WAT surgery from Chapter 7, the Pulse, and Transfusion.

## The rule set

The Hook counts tips per sender in Hook state. A tip is an incoming native Payment at or above the MIN parameter. The sender entry stands under the sender account ID as its key. The value is the count, 8 bytes, plain big-endian. A TOT entry holds the count of all counted tips. Every MILE-th counted tip from the same sender emits a thank-you of THX drops back to that sender. The parameters set MIN to 1000000 drops, MILE to 3, and THX to 1000000 drops in this run. A payment below MIN accepts uncounted. An issued amount accepts uncounted. A payment from the jar itself accepts uncounted. A failed state write rolls the payment back.

The emission failure policy is a deliberate choice, and the chapter states the reason. A failed emission step accepts the tip with "thanks failed" and code 12. The count stands. The tip is the purpose of the payment. The thank-you is a courtesy on top of a sound tip. Chapter 7 made the same choice for a tithe. Transfusion rolled the whole payment back, because a split is the purpose of that payment. The chapters disagree on purpose, and each states its reason.

## Module facts

The module is 4,766 bytes. The validator counts a worst case of 55,103. The cap is 65,535. The margin is 10,432. The validator returns `valid: true`. The module holds 1,871 static instructions, 14 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 23 cases of 23, with all 238 template bytes verified per emission and the state store persistent across firings.

## Live fire

The run installed the Hook on a fresh throwaway account, `rPieNRwRwQafVf6ctcrh4ByxskXU2NT17o`. The Alice account is `rfWfav3DP4ATKMP2WdcyWuT6iSszb1m8EP`. The Bob account is `r3WsjMsBnfxNtKuydHdABaibLSLS8vNtWe`. The install transaction is `A31F16A606AE7FDA3C1E8AEF7239C19D6A3898E6F3313667E7A23E6EF91E24FD`.

Alice tipped 2 XAH three times. Tip 1 accepted in transaction `805B6E042C65E83B532DBA43089F60E932FB195FBBEA89CDF7719E784A87DEEB`. The Hook returned "ok". The emit count was 0. Tip 2 accepted in transaction `FFC651C6E0B761152E175C9E590A54B34AF605EA16E03703B3B5FCFE01E80B43`. The Hook returned "ok". The emit count was 0. Tip 3 accepted in transaction `D0185B4DCDD0946DD4BB1B7A47E864BCF49EC75F7C7D9411904F851C58AE4AC7`. The Hook returned "thanks sent". The emit count was 1. The emitted payment `B8BEF7E69F180E026686A04E0C72506AD631D944660F7D632553569C859A325F` paid exactly 1000000 drops to Alice in ledger 15238510. The emission fee was 10 drops. The jar balance across the milestone case moved by exactly +999990 drops.

Bob tipped 2 XAH once. The payment accepted in transaction `E0A9120D01C3AD03E3B474F7107A06EE353256262040B461EC6E4F194DD94B9D`. The Hook returned "ok". The emit count was 0. Alice then paid 500000 drops, below MIN. The payment accepted in transaction `1766CE00D5801F26B8CABBA52AE909D115BB738B1E99B26DB400447603744428`. The Hook returned "ok". The emit count was 0. The state change count was 0.

The state read-backs close the proof. The read-back key is the state key right-aligned in a 32-byte field, the form the Ribcage run proved. The Alice entry reads `0000000000000003`. The PreviousTxnID names the milestone tip. The Bob entry reads `0000000000000001`. The PreviousTxnID names the Bob tip. The TOT entry reads `0000000000000004`. The below-MIN payment wrote nothing. The reconciliation closes to the drop. Alice moved by exactly −9500000 drops across the run: 6500000 in tips, 4000000 in her own fees, 1000000 back as the thank-you. Bob moved by exactly −3000000 drops.

## Failures and fixes

Failure 1: the first build generator draft wrote the fee field bytes with a wrong shift ladder. The ladder skipped the 32-bit shift and doubled the 8-bit shift. A hand review of the generated source caught the error before any build used it. The stub template check verifies the fee bytes per emission and would have caught the error at the next gate. The fix restores the ladder: 56, 48, 40, 32, 24, 16, 8, 0. The log records the catch because the cookbook pattern is byte-exact template work, and byte-exact work fails by transcription.

Failure 2: the first generator run stopped on a spot-check assertion. The assertion held the EmitDetails counting pattern starting at 1. The pattern starts at 0. The template bytes were never wrong. The assertion was. The fix corrects the assertion to the proven byte map. The Transfusion log records the same family of error in its generator.

Failure 3: the first pipeline run produced a module the validator rejects. The log names an invalid function type that no import and no entry point uses. The module kept the Blood trap-record helper, called at 5 sites. Chapter 7, the Pulse, and Transfusion met the same failure first. The record base in this build is 1048912, the Transfusion base. The fix is the per-chapter WAT surgery, copied from Transfusion unchanged. The surgery inlines the helper at its 5 call sites and deletes the helper.

## Design compromises, stated plainly

The state grows by one entry per distinct tipper. Each entry costs the jar account reserve. This Hook never deletes an entry. A popular jar accumulates entries without bound. The chapter states the growth in the open.

The milestone counts tips, not value. A tip at exactly MIN counts the same as a tip of a thousand XAH. The count is a plain counter. The Hook records no amounts, times, or memos per tip.

The live fire did not force an emission failure. The stub check forces a failing reserve and a failing emit. Both accept with "thanks failed" and the count stands. The discard and commit claims rest on the documented Hook semantics and the stub, not on a live failure.

The metadata state change count does not map one to one onto the state writes. This run read counts of 1, 3, 3, 2, and 0 across the five cases, against two writes per counted tip. The Ribcage and Pulse runs read the same family of mismatch. The log offers no theory. The ledger read-backs carry the proof.

The fallback values are policy choices of this chapter. An installer who sets no parameters gets a 1 XAH floor, a milestone of 3, and a 1 XAH thank-you.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 4 stands complete at proof level live-fired. The four builds of the ruled order stand done: the Cage as Ribcage, the Oracle Keeper as the Pulse, the Splitter as Transfusion, and the Tip Jar with Memory as the Bloodbank. Six backlog entries remain: the Offer Guard, the Time Vault, the Faucet Guard, the Invoice Gate, the Two-Key Rule, and the Heartbeat Vault. The Bloodbank pattern feeds the Faucet Guard directly: the same per-sender count, read against a cap instead of a milestone.

*Agents bound by Blood.*
