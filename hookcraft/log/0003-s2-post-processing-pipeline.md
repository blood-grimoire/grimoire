# 0003 — S2: the post-processing pipeline

Date: 2026-12-25. Stage: S2. Result: PASS. The direct path exists.

## Objective

The stage tests three proofs on the S1 module. The proofs decide the direct Blood to Hook path. Mike gave the word for S2 on 2026-12-25.

## The three proofs

Proof 1: inline the runtime. PASS. Binaryen inlining folds the seven reachable runtime functions into `hook`. Dead code elimination removes the shells. The final module defines one function. The function holds three calls. All three calls target imports.

Proof 2: strip the allocator. PASS. The `memory.grow` instruction sits in the allocator. The allocator chain hangs from the `blood_alloc` export. The `hook` function never reaches the chain. The pipeline removes the four non-Hook exports. Dead code elimination removes the chain. The final module holds zero `memory.grow` instructions and no table.

Proof 3: remove the `call_indirect`. PASS. The single `call_indirect` sits in the arena restore function. The proof shows zero possible targets. The module holds no element segment. No instruction writes the table. The table is neither imported nor exported. No function carries the dispatch type. Every table entry stays null. The call can only trap. The pipeline replaces the call with drop instructions and `unreachable`. The replacement preserves the trap behavior. The final count is zero.

## Two defects the validator found

Defect 1: the `_g` return type. The S1 source declares `_g` with a return type of `i64`. The Hook API defines the return type as `int32_t`. The validator rejects the module. The fix retypes the import to `(i32, i32) -> i32`. The defect is a source error in S1. The oracle caught the error. The lesson: the validator is the authority, not the source.

Defect 2: one loop holds no guard. One runtime loop survives inlining. The loop records a trap string. The pipeline inserts the guard pattern at the loop head. The pattern is `i32.const 2`, `i32.const 4096`, `call _g`, `drop`. The Xahau documents sanction mechanical guard insertion. The guarded path cannot execute in this module. No instruction writes the flag that opens the path. The bound of 4096 holds.

## The validation sequence

The validator rejects the baseline module. The cause is unused function types. The pipeline prunes the types during inlining. The validator rejects the post-proof module. The cause is the `_g` return type. The validator rejects the fixed module. The cause is the missing guard. The validator accepts the final module. The result is `valid: true`.

## Final numbers

- Size: 1,251 bytes. The cap is 65,535 bytes.
- Instruction count for `hook`: 53,742. The cap is 65,535. The margin is 11,793.
- Imports: `env._g` and `env.accept`. No other imports.
- Exports: `hook` with type `(i32) -> i64`, and `memory` with 17 pages.
- Defined functions: 1. Calls to defined functions: 0. `call_indirect`: 0. `memory.grow`: 0. Bulk memory operations: 0. Custom sections: 0.
- Loops: 1. Maximum nesting: 8. The limit is 32.
- Behavior check in Node: `hook(0)` calls `_g(1, 1)`, then calls `accept(0, 0, 0)`, then returns 0. The behavior matches S1.

## Tooling failure

Binaryen 134 with the `--all-features` flag corrupts the import section. The output holds a malformed kind byte. The fix omits the flag. All later runs omit the flag.

## Boundary

The stage used read-only validation only. The stage created no account. The stage held no keys. The stage submitted no transaction. The stage ran no SetHook. S3 needs a separate word from Mike.

## Next

S3 installs the accept-all Hook on a fresh testnet account. The account comes from the testnet faucet. S3 waits for the word.
