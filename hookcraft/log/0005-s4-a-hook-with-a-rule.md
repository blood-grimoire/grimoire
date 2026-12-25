# 0005 — S4: a Hook with a rule

Date: 2026-12-25. Stage: S4. Result: PASS. A Blood Hook now decides.

## The rule

The Hook governs payments. An incoming payment in native XAH at or below 100 XAH passes. An incoming payment above 100 XAH fails with a rollback. Any other transaction type passes. The Hook holds no accept path for a non-native amount. A non-native amount fails closed with a rollback. A failed amount read also fails closed.

## The module

- Size: 1,924 bytes. The cap is 65,535 bytes.
- Static instructions: 759. The validator counts a worst case of 53,991. The cap is 65,535. The margin is 11,544.
- Imports: six, all from `env`, all with exact Hook API types. The source declares `_g` with the `i32` return type. The S2 lesson now lives at the source level.
- The pipeline re-proves the `call_indirect` fact for this module. The proof holds on this module's own facts. Inlining leaves one defined function. The allocator chain dies with the stripped exports. One guard enters the one surviving loop.
- The validator returns `valid: true`.

## The behavior check

A Node check with stub imports passes six cases of six. A non-payment passes. An incoming payment of 10 XAH passes. An incoming payment of exactly 100 XAH passes. An incoming payment of 200 XAH rolls back with the text "over the blood limit". An outgoing payment of 200 XAH passes. An incoming IOU payment rolls back with the text "not native XAH".

## The live test

- Hooked account: `rEqGQnc41DGxMvKiNF6Quh9oWKjfBKQtps`. Payer account: `rnTVbsZRKis1Yu9kE1tbjA9tpCQ4W6dkMn`. The faucet funded both accounts. The seeds sit in one file in the spike folder with mode 600.
- SetHook transaction: `011017066D6DE6247219E46B091CE6B30766DBB3AB1F46F3179849EB265CB345`. Ledger 15234599. Result: tesSUCCESS. HookHash: `0DEB58950D262747756051A6A7999FF236D5A4D176CF3AFDB34ADCD3C1BA58DA`.
- Payment of 10 XAH: transaction `1B1B1EDC51ACE4CD26E2617F573F7CBEEEF86CA957190ED6B9B024713B72916E`. Ledger 15234602. Result: tesSUCCESS. The delivered amount is 10,000,000 drops. The HookExecution shows result 3, return code "0", return text "ok", and 161 instructions.
- Payment of 200 XAH: transaction `CB06FEB05B665C073308F17112AF0C4F6694CA915ABC56DC2394FE73740F4B7A`. Ledger 15234604. Result: tecHOOK_REJECTED. The HookExecution shows result 2, return code "1", and the return text "over the blood limit". The instruction count is 160. The payment delivers no amount. The payer loses only the fee.
- Balances reconcile to the drop.

## The honest split

The live test proves the two incoming native branches. The Node check proves the boundary case, the outgoing case, the non-payment case, and the IOU case. The results file states the split in the open.

## Failures and fixes

Failure 1: Binaryen rejects the default build. Blood emits SIMD v128 instructions for the buffer work. Hooks allow no SIMD. The fix rebuilds with the CPU flag `-mno-simd128`. The pipeline does not use the `--all-features` flag. The S2 log records the corruption that flag causes.

Failure 2: a constant bug in the Node harness. The harness is at fault, not the module. The fix corrects the harness.

Failure 3: a name and index slip in the guard insertion step. The fix corrects the step.

Failure 4: the faucet rate limit. The limit holds for 57 seconds. The fix retries the faucet request after the wait.

## Boundary

The stage ran on the testnet only. The stage used no mainnet endpoint. The stage used no account of Mike. The stage used no key of Mike.

## State of the lane

The direct path now stands proven end to end. A Blood source with a real rule compiles, transforms, validates, installs, and decides on a live ledger. The name for the pipeline is BloodHook. The cookbook of Hook API spells stands as Phase 3 work ahead.
