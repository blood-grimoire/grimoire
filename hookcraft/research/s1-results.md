# S1 Results — Minimal Blood Hook Module

## Objective

This stage tests one question.
Can Blood build a minimal Hook module for the wasm32 target.
The module exports one function with the Hook signature.
The stage runs on this machine only.
The stage sends no transaction and uses no keys.

## Method

1. Write a Blood package with one extern service and one export.
2. Declare the symbols `_g` and `accept` in the package manifest.
3. Give the export `hook` the type `(u32) -> i64`.
4. Make the body call `_g(1, 1)` and then `accept(0, 0, 0)`.
5. Build the package for the target `wasm32-unknown-unknown` with the cdylib emit kind.
6. Parse the module with a local Python parser.
7. Count the opcodes that the Hooks validator checks.
8. Run the module in Node with stub imports.

The VM has no wabt tools.
A local Python parser reads the module instead.
The toolchain is Blood 0.0.23 with clang 23 and wasm-ld.
The full run log sits in the spike folder in the file `LOG.md`.

## Results

1. Import module name. Both imports use the module name `env`. The import `_g` has type `(i32, i32) -> i64`. The import `accept` has type `(i32, i32, i64) -> i64`. This item passes the Hooks rule.
2. Calls to defined functions. The module holds 9 call instructions to defined functions. The `hook` body holds 4 of those calls. The direct targets are `__blood_export_enter`, `__blood_arena_restore`, `__blood_arena_foreign_exit`, and `__blood_export_leave`. Three more runtime functions sit deeper in the same call chain. Seven defined functions in total can run from `hook`. This item fails the Hooks rule in the stock build.
3. Indirect calls. The module holds 1 `call_indirect` instruction. The instruction sits in `__blood_arena_restore`. The `hook` function calls that function. The module declares one table with a minimum of 1 element. This item fails the Hooks rule in the stock build.
4. Bulk memory opcodes. The module holds 0 `memory.copy` instructions. The module holds 0 `memory.fill` instructions. The module holds 0 `memory.init` instructions. The `BLOOD_CPU=-mno-bulk-memory` build matches the baseline byte for byte. This item passes the Hooks rule.
5. Total size. The module size is 2,870 bytes. The Hooks cap is 65,535 bytes. The headroom is 62,665 bytes. The S1 gate asks for 20,000 bytes or less. This item passes the gate.
6. Memory growth. The module holds 1 `memory.grow` instruction. The instruction sits in `.L__blood_wasm_alloc`. Only the `blood_alloc` export calls that function. The `hook` call chain never reaches that function. The memory declaration asks for 17 pages at minimum and sets no maximum. The Hooks limit for the declared minimum is 64 pages. This item fails the Hooks rule in the stock build.

More measurements:

- The module defines 13 functions.
- The function bodies hold 1,185 instructions in total.
- The `hook` export has the exact type `(i32) -> i64`.
- The `hook` body holds 0 loop instructions.
- The module holds 4 loop instructions in total.
- The deepest control nesting is 10 levels.
- The Hooks nesting limit is 32 levels.
- The default build has 0 custom sections.
- A Node run calls `_g(1, 1)` first and `accept(0, 0, 0)` second.
- The Node run returns the value 0 from `hook`.
- The `--release --lto full` build has 2,897 bytes.
- That build still holds 4 calls to defined functions in the `hook` body.
- The plain helper variant matches the baseline byte for byte.
- The `@inline(always)` helper variant also matches the baseline byte for byte.
- The compiler inlines the small user helper in both variants.

## Failures and fixes

Failure 1. The first build command uses the flag `--export-memory`.
The compiler rejects the flag with the message `unknown flag '--export-memory'`.
The command exits with code 2.
The cause is simple.
In Blood 0.0.23, `--export-memory` is a wasm-ld link flag and not a CLI flag.
The fix moves `--export-memory` into the `ld_flags` list in `package.blood`.
The next build succeeds after the fix.
The module exports `memory` after the fix.

No other build failure occurs in this stage.
The first `blood check` run passes.
All later builds exit with code 0.

## Verdict

Verdict: conditional go to S2.

The import names pass.
The size passes with wide headroom.
The bulk memory counts pass.
The stock module fails the direct call rule today.
The `hook` body calls defined runtime functions.
No tested flag removes those calls.
No tested attribute removes those calls.
The stock module also fails the indirect call rule today.
One `call_indirect` instruction sits inside the `hook` call chain.
The `memory.grow` instruction sits outside the `hook` call chain.
Only a post-processing step can remove that chain.

S2 must prove three mechanical fixes:

1. Inline the 7 reachable runtime functions into `hook`.
2. Remove the allocator chain and its `memory.grow` instruction.
3. Remove or replace the 1 `call_indirect` instruction.

Fix 3 has no known method today.
Fix 3 decides the direct path.
The fallback routes in section 4 of the research report stay open.
