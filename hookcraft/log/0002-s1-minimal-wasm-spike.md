# Log 0002 — Stage S1, the minimal wasm spike

Date: 2026-12-25. Stage: S1. Status: complete. Verdict: conditional go to S2.

## Objective

The court required six answers about the smallest Blood wasm module with a Hook export. The full results file sits in `hookcraft/research/s1-results.md`.

## Method

1. The builder wrote the smallest Blood program with the Hook export signature.
2. The builder compiled the program for the freestanding wasm32 target.
3. The builder parsed the module sections with a Python parser.
4. The builder counted imports, exports, opcodes, and bytes.
5. The builder ran the module in Node with stub imports. The run confirmed the call sequence.

## Results

1. The import module name is `env`. Both imports use the exact Hook API shape. This answer passes.
2. The module holds 9 calls to defined functions. The `hook` body holds 4 calls. The calls enter the Blood runtime. Hooks forbid calls to defined functions. This answer fails.
3. The module holds exactly 1 `call_indirect` instruction. The instruction sits inside a runtime function that `hook` calls. Hooks forbid `call_indirect`. This answer fails.
4. The module holds no bulk memory operations. The counts for `memory.copy`, `memory.fill`, and `memory.init` are all zero. This answer passes.
5. The module has 2,870 bytes. The Hook limit is 65,535 bytes. The headroom is 62,665 bytes. This answer passes.
6. The module holds exactly 1 `memory.grow` instruction. The instruction sits inside the allocator chain. The `hook` path never reaches the allocator. This answer fails in the stock module, and the failure stays outside the `hook` path.

## Failures and fixes

Failure 1. The build rejected the flag `--export-memory`. Blood 0.0.23 has no such CLI flag. Fix 1. The builder placed the export in `package.blood` under `ld_flags`. The build then exported `memory` and succeeded.

Failure 2. Compiler flags did not remove the runtime calls. The builder tested release mode, full LTO, and two CPU flags. The flag builds matched the baseline byte for byte, except the LTO build. The LTO build still held 4 defined calls in `hook`. Fix 2. No flag fix exists. S2 must fix the module after the build, or S2 must change the source shape.

## What S2 must prove

1. A tool can inline the 7 reachable runtime functions into `hook`.
2. A tool can strip the allocator chain and its `memory.grow`.
3. A tool can remove or replace the single `call_indirect`.

Item 3 decides the direct path. If item 3 fails, the court falls back to tools for Hooks developers, per the S0 report.
