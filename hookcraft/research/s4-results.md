# S4 Results — A Blood Hook With a Real Rule

## Objective

Mike authorized S4 on 2026-12-25.
This stage writes a Blood Hook with one real rule.
This stage installs the Hook on the Xahau testnet.
This stage tests both branches of the rule with live payments.
The stage touches the Xahau testnet only.
The stage uses two fresh throwaway accounts only.
The stage never touches a mainnet endpoint or a user key.

## The rule

The Hook governs Payments.
The Hook accepts a non-Payment transaction at once.
The Hook accepts an outgoing Payment at once.
An outgoing Payment has the hook account as its sender.
The Hook accepts an incoming native Payment at or below 100 XAH.
The Hook rolls back an incoming native Payment above 100 XAH.
The rollback carries the message "over the blood limit".
The rollback carries the return code 1.
The rule states no accept path for a non-native amount.
The Hook therefore fails closed on that case.
The Hook rolls back an issued-currency Payment with the message "not native XAH".
The Hook uses the return code 2 for that rollback.
The Hook also rolls back when the amount read fails.

## The Blood source

The source sits in the folder `hooks-spike/s4`.
One extern service declares six Hook API functions.
The functions are `_g`, `accept`, `rollback`, `otxn_type`, `otxn_field` and `hook_account`.
The source declares the `_g` return type as i32.
The S2 stage proved that type against the testnet validator.
Every other function returns i64 in the source.
Slice parameters carry the buffer arguments.
A slice parameter lowers to a pointer and a length.
The compiled import types match the C signatures exactly.
The field constant for Amount is 393217.
The value packs type code 6 and field code 1.
The field constant for Account is 524289.
The value packs type code 8 and field code 1.
The limit constant is 100000000 drops.
The hook reads the sender field into a 20-byte buffer.
The hook reads its own account into a second 20-byte buffer.
Equal buffers prove an outgoing Payment.
The hook reads the Amount field into an 8-byte buffer.
A native amount writes exactly 8 bytes.
An issued-currency amount writes 48 bytes.
The host refuses the small buffer for a 48-byte field.
The host returns a negative code for that refusal.
A return value other than 8 therefore marks a non-native amount.
The hook decodes the 8 bytes as a big-endian integer.
The decode masks the top two flag bits.
The low 62 bits hold the drops value.
The hook compares the drops value against the limit.
The compiler unrolled the 20-byte compare loop in full.
The hook body holds no loop after compilation.

## Build facts

The toolchain is blood 0.0.23.
The build target is wasm32-unknown-unknown.
The build flag `BLOOD_CPU=-mno-simd128` disables SIMD output.
The baseline module holds 3,730 bytes.
The baseline module defines 13 functions.
The baseline module imports the six API functions with exact types.
The baseline module holds 1 `call_indirect` instruction.
The baseline module holds 1 `memory.grow` instruction.
The baseline module holds 4 loops.
The baseline module declares 0 element segments.
The baseline module holds 0 table-writing instructions.

## The indirect-call proof for this module

Four facts prove zero targets for this module.
The team re-verified each fact on this module.
Fact one: the module declares 0 element segments.
Fact two: no instruction writes the table.
Fact three: the module neither imports nor exports the table.
Fact four: no function carries the dispatch type `(i32, i64) -> ()`.
The function types in this module are 1 through 12 plus the import types.
Type 0 names the dispatch type and appears in no function.
Every table entry therefore stays null for the life of the module.
An indirect call through a null entry traps.
The pipeline replaces the instruction with three drops and one `unreachable`.
The replacement preserves the trap behavior exactly.

## The pipeline

The pipeline copies the S2 steps onto this module.
Step one edits a text form of the module.
The edit replaces the single `call_indirect` instruction.
The edit deletes four exports.
The deleted exports are `blood_alloc`, `blood_free`, `__blood_last_trap_ptr` and `__wasm_call_ctors`.
Step two runs Binaryen dead-code elimination.
The elimination removes the whole allocator chain.
The final module holds 0 `memory.grow` instructions.
Step three runs Binaryen inlining.
The inlining folds every reachable runtime function into `hook`.
The final module defines exactly 1 function.
Step four inserts one loop guard.
One runtime loop survives inlining.
The loop scans bytes on the trap-recording path.
The guarded path cannot run during normal hook execution.
The guard reads `i32.const 2`, `i32.const 4096`, `call _g`, `drop`.
The Xahau documents sanction mechanical guard insertion into compiled output.

## The final module

- The module size is 1,924 bytes.
- The Hooks cap is 65,535 bytes.
- The module imports 6 functions.
- Every import uses the module name `env`.
- The import `_g` has type `(i32, i32) -> i32`.
- The imports `accept` and `rollback` have type `(i32, i32, i64) -> i64`.
- The import `otxn_field` has type `(i32, i32, i32) -> i64`.
- The import `hook_account` has type `(i32, i32) -> i64`.
- The import `otxn_type` has type `() -> i64`.
- The module exports `memory` and `hook`.
- The export `hook` has type `(i32) -> i64`.
- The module holds 759 static instructions.
- The module holds 11 call instructions.
- Every call targets an import.
- Zero calls target a defined function.
- The module holds 0 `call_indirect` instructions.
- The module holds 0 `memory.grow` instructions.
- The module holds 0 bulk-memory instructions.
- The module holds no table.
- The module holds 0 custom sections.
- The module holds 1 loop.
- The deepest control nesting is 8 levels.
- The Hooks nesting limit is 32 levels.
- The memory declaration asks for 17 pages at minimum.
- The Hooks limit for the declared minimum is 64 pages.
- The final module sits at `hooks-spike/out/hook-s4.wasm`.

## The Node behavior check

Node instantiates the final module with stub imports.
The stubs emulate the host field reads.
The stubs write crafted bytes into module memory.
Six cases run against the module.
Case one sends a non-Payment type.
The module accepts with the message "ok".
Case two sends an incoming Payment of 10 XAH.
The module accepts.
Case three sends an incoming Payment of exactly 100 XAH.
The module accepts.
The case proves the at-or-below boundary.
Case four sends an incoming Payment of 200 XAH.
The module rolls back with the message "over the blood limit".
The module uses return code 1.
Case five sends an outgoing Payment of 200 XAH.
The module accepts.
The case proves the direction check.
Case six sends an incoming issued-currency Payment.
The stub returns the host too-small error code.
The module rolls back with the message "not native XAH".
The module uses return code 2.
All six cases pass.

## The hook_validate verdict

This stage posts the final module to `https://xahau-test.net`.
The request carries only the module hex in the field `code`.
The response field `valid` reads `true`.
The response field `instruction_count_hook` reads `53991`.
The response field `instruction_count_cbak` reads `0`.
The response log line reads `GuardCheck Total worse-case execution count: 53991`.
The cap for the worst-case count is 65,535.
The margin is 11,544 instructions.

## Accounts and funding

A local script generated both accounts with the xahau.js library.
The seeds sit in one file inside the S4 folder.
The file holds mode 600 permissions.
No report prints a seed.
The hooked account is `rEqGQnc41DGxMvKiNF6Quh9oWKjfBKQtps`.
The payer account is `rnTVbsZRKis1Yu9kE1tbjA9tpCQ4W6dkMn`.
The faucet funded the hooked account with 1000 XAH.
The hooked funding transaction is `5627ABECA0F6129F52A5325618393ED20B63F6FED0BB065BBFC976D3C66ED05D`.
The faucet funded the payer account with 1000 XAH.
The payer funding transaction is `267873AB6C625C2523ECB5935428FD70EF7179B50E63551D1C1A72CD1672EBB1`.
The payer funding validated in ledger 15234591.

## The SetHook transaction

The CreateCode field carries the final module as uppercase hex.
The module holds 1,924 bytes.
The HookApiVersion field carries the number 0.
The HookNamespace field carries the SHA-256 hash of the text blood-grimoire.
The namespace value matches the S3 install.
The HookOn field carries 64 zero characters.
The all-zero value enables firing on every type except SetHook.
The transaction carries NetworkID 21338.
The SetHook transaction hash is `011017066D6DE6247219E46B091CE6B30766DBB3AB1F46F3179849EB265CB345`.
The transaction validated in ledger 15234599.
The validated result is `tesSUCCESS`.
The transaction paid a fee of 5,000,000 drops.
The metadata records one created HookDefinition node.
The metadata records one created Hook node.
The installed HookHash is `0DEB58950D262747756051A6A7999FF236D5A4D176CF3AFDB34ADCD3C1BA58DA`.

## The accept test

The payer account sent 10 XAH to the hooked account.
The amount field carries 10,000,000 drops.
The payment transaction hash is `1B1B1EDC51ACE4CD26E2617F573F7CBEEEF86CA957190ED6B9B024713B72916E`.
The payment validated in ledger 15234602.
The validated result is `tesSUCCESS`.
The payment paid a fee of 1,000,000 drops.
The metadata field delivered_amount reads 10000000 drops.
The metadata holds exactly one HookExecution entry.
The entry names the HookHash from the install.
The entry reports HookResult 3.
The entry reports HookReturnCode `0`.
The entry reports HookReturnString hex `6F6B`.
The hex decodes to the text "ok".
The entry reports HookInstructionCount hex `a1`.
The count equals 161 instructions in decimal.
The entry reports HookEmitCount 0.
The entry reports HookStateChangeCount 0.

## The rollback test

The payer account sent 200 XAH to the hooked account.
The amount field carries 200,000,000 drops.
The payment transaction hash is `CB06FEB05B665C073308F17112AF0C4F6694CA915ABC56DC2394FE73740F4B7A`.
The payment validated in ledger 15234604.
The validated result is `tecHOOK_REJECTED`.
The payment paid a fee of 1,000,000 drops.
The metadata holds no delivered_amount field.
Only the payer AccountRoot node changed in the metadata.
That change is the fee alone.
The metadata holds exactly one HookExecution entry.
The entry names the HookHash from the install.
The entry reports HookResult 2.
The entry reports HookReturnCode `1`.
The entry reports HookReturnString hex `6F7665722074686520626C6F6F64206C696D6974`.
The hex decodes to the text "over the blood limit".
The entry reports HookInstructionCount hex `a0`.
The count equals 160 instructions in decimal.
The entry reports HookEmitCount 0.
The entry reports HookStateChangeCount 0.
The Hook rejected the payment on the live network.
The rejection carries the exact rule message.

## The balances

The hooked account starts at 1,000,000,000 drops.
The payer account starts at 1,000,000,000 drops.
The hooked account ends at 1,005,000,000 drops.
The payer account ends at 988,000,000 drops.
The hooked arithmetic is funding minus the SetHook fee plus the accepted payment.
The payer arithmetic is funding minus two payment fees minus the accepted payment.
Both balances match the arithmetic exactly.
The rejected payment moved no funds.

## Failures and fixes

Failure 1. The first Binaryen run rejected the SIMD build.
The compiler emitted v128 instructions for the buffer work.
The Binaryen validator demands an enable flag for SIMD.
This stage does not use the `--all-features` flag.
The S2 stage proved that flag corrupts the import section.
The fix rebuilds the source with `BLOOD_CPU=-mno-simd128`.
The rebuilt module holds zero v128 instructions.
Every later pipeline step runs without feature flags.

Failure 2. The first Node behavior run crashed in the harness.
The harness reassigned a constant variable.
The crash sits in the test script and not in the module.
The fix declares the variable with `let`.
All six cases pass after the fix.
The first case already passed before the crash.

Failure 3. The first guard insertion named a missing function.
The text form uses numeric function indices.
The name `$_g` does not exist in that form.
The fix writes the numeric call `call 0`.
The module then assembles cleanly.

Failure 4. The faucet refused the second funding request.
The faucet rate-limits requests per source address.
The refusal asks for a 57 second wait.
The first script only polled the account after one request.
The fix retries the faucet request itself with waits.
The payer funding lands on the next attempt.

## Coverage honesty

The live test proves the two incoming Payment branches.
The Node check proves all six rule cases.
The Node check alone covers the exact-limit case.
The Node check alone covers the outgoing case.
The Node check alone covers the non-native case.
The Node check alone covers the non-Payment case.
No live test covers those four cases in this stage.

## Verdict

Verdict: S4 passes in full.

A Blood Hook with a real rule now runs on the Xahau testnet.
The Hook accepts an incoming Payment of 10 XAH.
The Hook rejects an incoming Payment of 200 XAH.
The ledger metadata proves both outcomes.
The rejection carries the rule message "over the blood limit".
The full evidence sits in the S4 folder as three JSON files.
The next stage needs a new decision from Mike.
This stage authorizes nothing beyond itself.
