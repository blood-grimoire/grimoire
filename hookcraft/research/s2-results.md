# S2 Results — Post-Processing the Blood Hook Module

## Objective

This stage tests three mechanical fixes on the S1 module.
The fixes run on the compiled module only.
No compiler change takes part in this stage.
The stage sends no transaction and uses no keys.
One read-only validation call goes to a public testnet node at the end.

## Method

1. Copy the S1 baseline module.
2. Never edit the baseline copy.
3. Replace the single `call_indirect` instruction in a text form of the module.
4. Remove four exports from the module.
5. Run Binaryen dead-code elimination on the module.
6. Run Binaryen inlining on the module.
7. Fix one import type in the module.
8. Insert one loop guard into the module.
9. Re-inspect the module after each step.
10. Run the module in Node with stub imports after each behavior-relevant step.
11. Send the final module to the `hook_validate` RPC on the Xahau testnet.

The tools are wabt 1.x and Binaryen 134 from npm.
The local Python parser from S1 performs every inspection.
The final module sits at `hooks-spike/out/hook-s2.wasm`.
The working files sit in `hooks-spike/s2/work/`.
The full run log sits in the spike folder in the file `LOG.md`.

## Proof 1 — Inline

Result: pass.

The S1 `hook` body holds 4 calls to defined functions.
Seven defined runtime functions can run from `hook` in total.
Binaryen inlining folds all 7 functions into `hook`.
Dead-code elimination then removes the empty shells.
The final module defines exactly 1 function.
That function is `hook`.
The final module holds 3 call instructions.
All 3 calls target imports.
Two calls target `env._g`.
One call targets `env.accept`.
Zero calls target a defined function.

## Proof 2 — Allocator

Result: pass.

The S1 module holds 1 `memory.grow` instruction.
The instruction sits in `.L__blood_wasm_alloc`.
Only the `blood_alloc` export reaches that function.
The `hook` call chain never reaches that function.
This stage removes the `blood_alloc` export.
This stage also removes the `blood_free`, `__blood_last_trap_ptr`, and `__wasm_call_ctors` exports.
Dead-code elimination then removes the whole allocator chain.
The final module holds 0 `memory.grow` instructions.
The final module holds no table.
The final module holds 0 table instructions.

## Proof 3 — Indirect call

Result: pass.

The S1 module holds 1 `call_indirect` instruction.
The instruction sits in `__blood_arena_restore`.
Four facts prove that the instruction has zero possible targets.
Fact one: the module declares 0 element segments.
Fact two: no instruction in the module writes the table.
Fact three: the table is neither imported nor exported.
Fact four: no defined or imported function carries the dispatch type `(i32, i64) -> ()`.
Every table entry therefore stays null for the life of the module.
An indirect call through a null entry traps.
This stage replaces the instruction with three `drop` instructions and one `unreachable` instruction.
The replacement preserves the trap behavior exactly.
The final module holds 0 `call_indirect` instructions.

## Two more defects found and fixed

### Defect A — The `_g` return type

The S1 source declares `_g` with the return type `i64`.
The Hook API defines `_g` with the return type `i32`.
The official compiling example shows the type `(i32, i32) -> i32` for `_g`.
The testnet validator rejects the S1 declaration.
The validator message reads `_g definition return type incorrect`.
This stage changes the import type to `(i32, i32) -> i32`.
The `hook` body drops the guard result.
A drop accepts either width.
The change alters no other behavior.

### Defect B — The missing loop guard

One loop survives inlining.
The loop sits in the trap-recording path of the runtime.
The loop opens without the guard byte pattern.
The testnet validator rejects the module at this loop.
The validator names hook byte offset 1042.
This stage inserts the guard at the head of the loop.
The guard reads `i32.const 2`, `i32.const 4096`, `call _g`, `drop`.
The Xahau documents sanction mechanical guard insertion into compiled output.
The guarded path cannot run in this module.
No instruction writes the flag that opens the path.
The promise of 4096 iterations therefore holds for this module.

## The final module

- The module size is 1,251 bytes.
- The Hooks cap is 65,535 bytes.
- The headroom is 64,284 bytes.
- The module imports 2 functions.
- Both imports use the module name `env`.
- The import `_g` has type `(i32, i32) -> i32`.
- The import `accept` has type `(i32, i32, i64) -> i64`.
- The module exports `memory` and `hook`.
- The export `hook` has type `(i32) -> i64`.
- The module holds 510 static instructions.
- The module holds 1 loop.
- The deepest control nesting is 8 levels.
- The Hooks nesting limit is 32 levels.
- The module holds 0 `memory.copy` instructions.
- The module holds 0 `memory.fill` instructions.
- The module holds 0 `memory.init` instructions.
- The module holds 0 custom sections.
- The memory declaration asks for 17 pages at minimum.
- The Hooks limit for the declared minimum is 64 pages.

## Behavior check

Node instantiates the final module with stub imports.
The stub `_g` returns the number 0.
The stub `accept` returns the bigint 0.
The call `hook(0)` returns the bigint 0.
The stub log shows `_g(1, 1)` first.
The stub log shows `accept(0, 0, 0)` second.
The behavior matches the S1 baseline exactly.

## The hook_validate verdict

This stage posts the final module to `https://xahau-test.net`.
The node runs build `2026.10.16-tmp-dev`.
The node reports network id 21338.
The request carries only the module hex in the field `code`.
The response field `valid` reads `true`.
The response field `instruction_count_hook` reads `53742`.
The response field `instruction_count_cbak` reads `0`.
The response log line reads `GuardCheck Total worse-case execution count: 53742`.
The cap for the worst-case count is 65,535.
The margin is 11,793 instructions.

Three earlier posts show the validator working as an oracle.
The S1 baseline fails with an unused function type error.
The module after the three proofs fails with the `_g` return type error.
The module after the type fix fails with the missing guard error.
Each fix answers exactly one error.
The fourth post passes.

## Failures and fixes

Failure 1. Binaryen with the flag `--all-features` corrupts the import section.
The output module carries a malformed import kind byte.
Wabt rejects that output with an error at byte 55.
The fix drops the flag.
Binaryen then emits a valid module.
Every later Binaryen run omits the flag.

No other tool failure occurs in this stage.
Two validator rejections appear above as defects A and B.
Both rejections end in fixes inside this stage.

## Verdict

Verdict: go to S3, on Mike's separate word.

All three S2 proofs pass.
Proof 1 removes every call to a defined function.
Proof 2 removes the allocator chain and its `memory.grow` instruction.
Proof 3 removes the single `call_indirect` instruction with a zero-target proof.
The pipeline also fixes two further defects.
The real testnet validator accepts the final module.
The direct path from Blood source to a valid Hook now exists as a mechanical pipeline.
The pipeline steps are copy, replace, prune, eliminate, inline, retype, guard, validate.
S3 remains a separate decision.
S3 installs an accept-all Hook on a fresh testnet account.
This stage authorizes nothing beyond itself.
