# 0006 — The Hook API cookbook

Date: 2026-12-25. Stage: Phase 3 cookbook. Result: PASS. Eight chapters stand. Three chapters fired live. No chapter is a wall.

## The run

Mike gave the word on 2026-12-25. The word was: cook a cookbook for a Hook. The cookbook takes one Hook API function family per chapter. The BloodHook pipeline from Stage S2 builds every chapter. One pipeline script now automates the S2 steps. The script runs the Blood build, the zero-target proof, the `call_indirect` replacement, and the export strip. The script then runs the Binaryen passes, the `_g` type fix, the guard insertion, and the validation call. The script stops and names the loops when a chapter needs guard maxima. The cookbook lives in `hookcraft/cookbook/`. Each chapter holds the source, the module, the validator result, and a write-up.

## The chapters

Chapter 1 covers `accept` and `rollback`. The module is 1,510 bytes. The validator counts a worst case of 53,824. A stub check passes 5 cases of 5.

Chapter 2 covers `otxn_type` and `otxn_field`. The module is 1,805 bytes. The worst case is 53,934. A stub check passes 4 cases of 4.

Chapter 3 covers `hook_param`. The module is 2,102 bytes. The worst case is 54,055. A stub check passes 7 cases of 7. The chapter fired live. The record stands below.

Chapter 4 covers `state` and `state_set`. The module is 2,172 bytes. The worst case is 54,086. A stub check passes 8 cases of 8. The chapter fired live. The record stands below.

Chapter 5 covers the float family. The module is 1,705 bytes. The worst case is 53,860. A stub check passes 7 cases of 7.

Chapter 6 covers `hook_account` and `util_keylet`. The module is 1,551 bytes. The worst case is 53,830. A stub check passes 4 cases of 4.

Chapter 7 covers `etxn_reserve`, `etxn_details`, `etxn_fee_base`, and `emit`. The module is 3,470 bytes. The worst case is 60,113. The margin is 5,422, the thinnest in the cookbook. A stub check passes 6 cases of 6. The chapter fired live after one failed attempt. The record stands below.

Chapter 8 covers `util_accid` and `util_raddr`. The module is 2,537 bytes. The worst case is 54,206. A stub check passes 3 cases of 3 plus a codec cross-check.

Every validator result reads `valid: true`. Every chapter folder holds the result file.

## Live fire: Chapter 3

The install set the parameter "LIMIT" to 50,000,000 drops. Install transaction: `46912B5D714CDA39C31DCFB93FD3D7ED6945198216212609F0EEA0ECE7DB6E50`. A payment of 10 XAH passed in transaction `0869C5503A2B88A1B957107823BD3A687F0FC6026EB41F07452B71AC2F578FFA`. A payment of 75 XAH rolled back in transaction `F52F1E7F95E050FD48BF9BBA7AC796D07F2D44467543EBCE3354023761CA9E33`. A payment of 200 XAH rolled back in transaction `250B95E8653B1ED801D4E502A2B4D9760BC60430AD302D970BBB6CBC20F698BA`. The 75 XAH payment proves the parameter governs. The fallback limit is 100 XAH.

## Live fire: Chapter 4

Install transaction: `E1397F61FF526E7803BF441120C4985D8F972E8304E75E6147A0E9E977C779A4`. Three payments of 10 XAH fired. The Hook returned "count=1", "count=2", and "count=3" in order. The payment hashes are `F99255407AD33C8C5D22165879511D30FE143784B0C0717DEF617244E22B2AD4`, `1CED4B17F551B586552EF878AFE18C709242AC62D8FCDDE41C4C1DA386029DDA`, and `8508BDF8EA07BF6E99D06C375BAE3089F1C770B2DF9AF3ECB0DE4BD37453CD4D`. The metadata field HookStateChangeCount reads 0 on the first payment. The field reads 1 on the later payments. A `ledger_entry` request then read the state from the ledger. The HookStateData field holds `0000000000000003`. The count on the ledger is 3. The state object index is `83E6366357CFF1CEDCFF689F8E143CD52E73921C7741F5BD16A4195D093BA586`.

## Live fire: Chapter 7

Attempt 1 failed. The Hook returned "emit failed" with code 10. The emit count was 0. Payment transaction: `08CC0E0C32D804A4E48C1E49B0EC951E706853D160B8713FCF208614B05D9FCB`. A debug variant with one code per step named the failing call. The failing call was `etxn_fee_base`, code 23 in payment `B19EB5377F3DE2CF818DC46DA2B90F1D3BFA885315CCA735DAC2EB4FC976D215`. A second probe proved the `etxn_details` length was exactly 116. A byte comparison against the `xahau-binary-codec` package found the fault at byte 35. The template fee field held eight zero bytes. Eight zero bytes are not a valid serialized amount. The pricing call parses the template and rejected the bytes. The fix writes a serialized zero amount into the fee field. Attempt 2 succeeded. Install transaction: `9608285C079A347A13B9C3DD1C82E3A19164E0546A881CCBB41F80DA03FED7D3`. Payment transaction: `AC0E7E9BA6A4F73C79693DBB8DF676F8BDD08B3B9FBCE0E961D89EB2CD6F3AB9`. The Hook returned "tithe sent" with code 0. The emit count was 1. The emitted transaction is `A4A3503A5E039D671B46D3927B7C0160E1D2885DD6C6B90D28D1F5C0F4836871`. The emitted transaction pays 1,000,000 drops to the tithe account. The tithe balance gained exactly 1 XAH. The emitted fee was 10 drops.

## Failures and fixes

Failure 1: the local `wasm2wat` build rejects the flag `--no-fold`. The flat output is the default in this build. The fix removes the flag from the pipeline.

Failure 2: a Python HTTP client receives 403 from the testnet node front door. The `hook_validate` call fails from Python. The fix sends the call from Node, as Stages S3 and S4 did.

Failure 3: Blood rejects a zero-length array repeat. Chapter 6 needs two unused buffers for `util_keylet`. The error reads "array repeat length must be positive". The fix passes two one-byte dummy buffers. The host ignores both buffers for the account keylet. The source records the friction.

Failure 4: the Chapter 7 baseline carries bulk-memory instructions. The compiler lowers two large array fills to `memory.fill`. The compiler lowers one copy loop to `memory.copy`. Hooks forbid bulk-memory instructions. A CPU flag against bulk memory makes the build worse. The fix builds the 238-byte template as one explicit literal. The fix builds the EmitDetails buffer as a counting pattern, not zeros. The fix copies the buffer with a stride-37 walk that the compiler cannot recognize as a copy. A hand-written literal draft held 247 entries with a shifted field map. A length assertion caught the error before any build used the draft. A script then generated the literal and verified every byte.

Failure 5: the validator rejects the first Chapter 7 module. The error reads "Invalid function type. Not used by any import or hook/cbak func." Binaryen keeps a 14-instruction trap-record helper un-inlined. The helper type serves no import and no entry point. The fix is a WAT surgery step. The surgery inlines the helper at its two call sites. The surgery writes the same trap-record stores with the same constants. The surgery then deletes the helper. A later Binaryen pass prunes the orphaned type. The surgery script asserts the helper shape before it edits any line.

Failure 6: the pipeline asserted one defined function after inlining. Chapter 7 keeps two defined functions before the surgery. The assertion was wrong as a law. Hooks allow many defined functions. The fix relaxes the assertion to a recorded fact.

Failure 7: the Chapter 5 stub check misreads every issued amount. The stub mask for the XFL conversion drops the exponent bits. Every value reads as near zero. The check itself caught the bug, because the boundary cases failed. The fix widens the mask to the low 62 bits. The stub then matches the documented layout.

Failure 8: the Chapter 8 stub check decodes no address. The stub uses the Bitcoin base58 alphabet. XRPL uses its own alphabet. The cross-check against the published codec caught the bug. The fix uses the XRPL alphabet. The two implementations then agree on the test address.

Failure 9: three state read routes fail for Chapter 4. A `ledger_entry` request with the raw 3-byte key returns a malformed-request error. An `account_objects` request with the type `hook_state` returns zero objects. HookState objects do not stand in the account owner directory. A hand-computed object index with a guessed type prefix returns entry-not-found. The working route is a `ledger_entry` request with a `hook_state` specifier. The specifier takes the account, the namespace, and the key in a 32-byte field. The key stands right-aligned in the field.

Failure 10: the Chapter 7 live emission fails on the first attempt. The fee field root cause and the fix stand in the live record above. The cookbook keeps the failed attempt in the chapter folder as `live-attempt-1.json`.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in JSON files in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim. The node traffic ran over the public endpoints as Stages S3 and S4 ran.

## State of the lane

Phase 3 has its cookbook. Eight families stand covered with working Blood spells. Three chapters carry live proof. Five chapters carry validator proof and stub proof, labeled as such. A later stage can fire the remaining five live, one chapter at a time. A later stage can also add a callback chapter. The `cbak` function stays uncovered in this cookbook.

*Agents bound by Blood.*
