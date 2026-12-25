# 0009 — Transfusion, the Splitter

Date: 2026-12-25. Stage: backlog build 3. Result: PASS. The Splitter stands built and live-fired. The chapter stands at `hookcraft/cookbook/transfusion/`.

## The run

The backlog names the Splitter as the third Hook to develop. Mike ruled the build order: Cage, Oracle Keeper, Splitter, Tip Jar. The working name is Transfusion. The automated pipeline from log entry 0006 builds the module. The chapter reuses the Chapter 7 emission pattern, the Chapter 3 parameter pattern, and the per-chapter WAT surgery from Chapter 7 and the Pulse.

## The rule set

The Hook splits an incoming native payment by fixed percentage shares. The shares ride in parameters: DST1 to DST3 hold 20-byte account IDs, PCT1 to PCT3 hold 1-byte percentages, and MIN holds the split floor in drops. A share counts only when both halves stand. The counted percentages must sum to 100 or less. A sum over 100 accepts the payment unsplit with "bad split config" and code 11. A payment below MIN accepts unsplit. Each share is the floor of drops times pct over 100, computed with the division first so no product overflows. A zero share emits nothing. A share to the hook account emits nothing. The Hook reserves exactly the emissions it will make. Each emission patches one 238-byte template, writes the EmitDetails in place through a slice view, prices the fee, and emits. A failed emission step rolls the whole payment back with "emit failed" and code 10. A successful split accepts with "split sent".

## Module facts

The module is 6,212 bytes. The validator counts a worst case of 55,747. The cap is 65,535. The margin is 9,788. The validator returns `valid: true`. The module holds 2,515 static instructions, 12 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 17 cases of 17, with all 238 template bytes verified per emission and the call order verified per share.

## Live fire

The run installed the Hook on a fresh throwaway account, `rNJCXchxURSZVwwVgc3eJXoNn5GZsHmFAX`. The payer account is `rKv42KxZp3fc6ipL75Rupck3BRZMasBsuu`. Share account 1 is `rseevK2tdQkwQRFvbFLpfeDgNSsjonk3t9`. Share account 2 is `rDaNUAnCefB5BgQdcd7xRCvYWnYoGr8FHU`. The parameters set DST1 to share account 1, PCT1 to 60, DST2 to share account 2, PCT2 to 40, and MIN to 10000000 drops. The install transaction is `64A7FBD3CE5F47E5F3BD2C40A3C2210310758975525B45C802C5811B0C302441`.

A payment of 100 XAH accepted in transaction `7CD1449DD086A0AB2313806B055E94EAA9713FC643D64FECACCF27FA5A2DAED3`. The Hook returned "split sent". The emit count was 2. The emitted payment `D5506DCC9BF6174AC269EE22CB7B1A22B803AFC5E1D221F66D61CF1D1995F1FB` paid 60000000 drops to share account 1. The emitted payment `C24D83B0B2B515AFAA787C279F61AF4E63C1EEA35531E9C5C217475FE96851E9` paid 40000000 drops to share account 2. Each emission paid a fee of 20 drops. The hooked balance fell by exactly 40 drops. The reconciliation closes to the drop. A payment of 5 XAH accepted in transaction `FC3D95986E0376C27461ACF11DA397D8A158E4D9DB087F993F935F707B9C7D7A`. The Hook returned "ok". The emit count was 0. The hooked balance rose by exactly 5000000 drops, and the share balances did not move. A payment of 50 XAH accepted in transaction `7293ABADEFF25B38F922E6443F0E4FE4BD577426D045F67541359B8A00C2BC60`. The Hook returned "split sent". The emit count was 2. The emitted payments `9A675410567468FEBE6FC459FA96A11CBED44CB185E31019A2AC102619A23A52` and `2F5C8EDDD5421FFAA3A1EC488D7FA69BA3D136AC21634834FF0565F07915C27A` paid 30000000 and 20000000 drops. Each emission paid a fee of 20 drops. The reconciliation closes to the drop again.

## Failures and fixes

Failure 1: the first source draft named a variable `self`. Blood reserves the word. `blood check` rejected the file at the declaration. The fix renames the flag to `own`. The build records the lesson: the Blood keyword set binds source drafts, not only compiler internals.

Failure 2: the first pipeline run produced a module the validator rejects. The log names an invalid function type that no import and no entry point uses. The module kept the Blood trap-record helper, with the type (i32, i32) -> (). Chapter 7 and the Pulse met the same failure first. The record base in this build is 1048912. The fix is the per-chapter WAT surgery, copied from the Pulse and re-based. The surgery inlines the helper at its call sites and deletes the helper. This run generalized the surgery to any number of call sites. One draft below produced 3 sites. The final source produces 2.

Failure 3: the validator then rejected the module on the worst case. The count was 72,856. The cap is 65,535. The cause stands in the open: Chapter 7 copies the EmitDetails field from a scratch buffer in a stride walk, and one emission pays the walk once. This Hook emits up to three times, and Binaryen unrolled the emission loop. Three stride walks stood in the module. The first fix attempt made the count worse. An incremental stride walk, add 37 and subtract 116 on wrap, measured 82,292. The add-and-wrap body compiled heavier, not lighter. The log records the wrong turn with its number.

The working fix removes the copy. A Blood slice is a view into the parent array. A scratch experiment proved the view first: a stub wrote two marks through a slice, and the marks stood in the parent array at the slice positions. The Hook now passes the template tail, `txn[122..238]`, to `etxn_details`. The field lands in place. No copy loop stands in the module. The final module holds 1 loop, the runtime byte scan. The final worst case is 55,747.

Failure 4: the build generator stopped on its own spot-check assertions at the first run. The template length check held at 238. The hand-counted header offsets did not. The Account header stands at byte 78, not 77. The Destination header stands at byte 100, not 99. The generator reads the literal from the Chapter 7 source, so the bytes were never wrong. The assertions were. The fix corrects the assertions to the proven byte map. Chapter 7 records the same family of error: a hand-written template draft once carried 247 entries.

Failure 5: the stub check failed 8 cases on its first run. Every failure sat in the check order assertion. The assertion demanded a reserve call in cases with no emissions. The call log showed the Hook made no reserve call and emitted nothing, as designed. The check was wrong, not the Hook. The fix builds the expected call sequence only when a case expects emissions. The rerun passes 17 of 17. Log entry 0006 records the same family of catch: a stub bug found by its own check.

## Design compromises, stated plainly

The Hook rolls the whole payment back on an emission failure. Chapter 7 accepts on an emission failure. The chapters disagree on purpose. The tithe in Chapter 7 is a side effect of a sound payment. The split here is the purpose of the payment. A partial split is a broken promise, and a rollback discards the pending emissions, so the sender keeps the full amount. The live fire did not force a mid-split failure. The discard claim is the documented Hook semantics. This run did not measure the claim. The chapter states the exposure in the open.

The emission fees come out of the hooked account balance, on top of the shares. This run paid 20 drops per emission. Chapter 7 paid 10 drops per emission in its run. The fee is a network price, not a constant of the pattern. A split at exactly 100 percent on an account with no spare balance cannot pay its own emission fees. The payment then rolls back whole. The live fire ran on a funded account. The chapter states the exposure.

A share set over 100 accepts unsplit instead of rolling back. The sender did nothing wrong. The installer did. The accept message names the failure in the metadata, where an operator reads it. The money is not stranded by the error.

The MIN fallback of 10000000 drops is a policy choice of this chapter. The floor exists because each emission costs a fee and a firing costs instructions. A bank that loses money splitting dust is a bad bank.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 3 stands complete at proof level live-fired. Three builds of the ruled order stand done: the Cage, the Oracle Keeper, and the Splitter. The next build in the ruled order is the Tip Jar with Memory. The Splitter pattern feeds two backlog entries directly: the Invoice Gate refunds through the same emission path, and the Heartbeat Vault pays out through it.

*Agents bound by Blood.*
