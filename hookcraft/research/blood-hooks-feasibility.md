# Blood → Xahau Hooks Feasibility Report

**Question:** Can we be the people who make "Blood Hooks" — Xahau Hooks authored in the Blood programming language?
**Date:** 2026-12-25 · **Scope:** research only. Nothing was built, installed, or submitted. Everything below is testnet-only in outlook; no keys, no mainnet.
**Evidence key:** **[V]** verified from a cited source read during this research · **[I]** inferred from sources, not directly confirmed · **[U]** unknown — must be measured in a spike stage.

---

## 0. Verdict up front

- The Hooks validator judges **bytes, not source language** [V]. There is no rule that a Hook must be written in C. The door is legally and architecturally open to Blood.
- Blood has a real, CI-tested **freestanding `wasm32-unknown-unknown`** target [V] and a full FFI surface that can declare arbitrary external symbols and export functions with exact C signatures [V]. The two hardest *interface* requirements (exact `hook`/`cbak` exports, `env`-module Hook API imports) are expressible in Blood's documented FFI model — with one unverified detail (the import module name Blood/wasm-ld assigns; §3.2).
- The hard part is not the interface. It is the **runtime shape** the validator demands: no calls to locally-defined functions, no `call_indirect`, no `memory.grow`, no bulk-memory ops, no custom sections, ≤ 65,535 bytes, worst-case instruction count < 65,535, and a literal guard byte-pattern at the top of every loop. Stock Blood wasm output carries a runtime (allocator, trap bookkeeping, ctor export) that collides with several of these [V from Blood's own prebuilt modules, §1.4]. Every collision is a known *class* of problem — the Xahau docs' own non-C language guide lists the same failure modes for Rust/AssemblyScript/Zig and gives a workflow for them [V] — but none of them is yet *measured* for Blood.
- **Bottom line:** plausible, unproven, and decidable cheaply. A one-binary spike (Stage S1) answers the five questions that determine everything. The fallback value is real even if the direct path fails: Blood tooling *for* Hooks developers (§4b) uses only capabilities already proven in the Blood Grimoire work.

---

## 1. Blood's WebAssembly target as it exists today

Sources: local clone `~/workspace/blood-deep-dive/repo` — `docs/guide/ffi.md`, `docs/targets.md`, `docs/blood-defaults.md`, `docs/guide/concurrency.md`, `docs/guide/perf.md`, `skills/blood/references/language.md`, `bench/wasm/`, `site/wasm-bin/`. Blood version in hand: 0.0.23 (pre-alpha; no backward compatibility before 1.0).

### 1.1 Targets and build commands [V]

| Target | Triple | Notes |
|---|---|---|
| `wasm32-unknown` | `wasm32-unknown-unknown` | Freestanding. Outputs `exe`, `cdylib`, `ir`. **Tested in CI** (ui-preview). Needs `wasm-ld`. |
| `wasm32-wasi` | `wasm32-wasip1` | Cross-compile; "no syscalls linked"; on this target only `std.sys.Stdio` is available. |

Build shapes (ffi.md, "WebAssembly"):

```sh
blood build app.main --target wasm32-wasip1 -o app.wasm
blood build app.main --target wasm32-unknown-unknown --emit cdylib --export-memory
```

Wasm link flags available: `--allow-undefined`, `--export-memory`, `-L<dir>` (via the package's `Ffi` `Link` `ld_flags`, in a package of its own), or a replacement linker via `BLOOD_WASM_LD`. Toolchain requirement: Clang with `wasm32` + `wasm-ld` (targets.md).

### 1.2 Imports and exports — the FFI surface [V]

- **Exports:** `@export("name") pub fn f(...)` — non-generic, no `fails`, `needs` may only name `extern service`s. Slice params `[T]`/`mut [T]` lower to `(ptr, size_t)`; scalar types map to their C ABI equivalents. An `i64` return and a single `u32` param — exactly the Hook entry-point shape — is ordinary FFI usage.
- **Imports:** `extern service Name { fn op(p: T) -> R = "c_symbol"; }` declares external functions by exact symbol name and signature, gated by `ffi: Ffi { symbols: [...] }` in the package manifest. On wasm, imports come from `extern service` + the symbols list, linked with `--allow-undefined`.
- **Raw memory access:** `std.ffi.Ptr`/`MutPtr` with `from_raw`/`read`/`write` exist (behind `std.Unsafe`, local FFI only) — the read_ptr/write_ptr style of the Hook API is expressible.
- **Inlining control:** `@inline` is a hint, **`@inline(always)` forces inlining**, `@inline(never)` forbids it (docs/guide/perf.md). This is a real, documented lever for the Hooks "no internal calls" rule — though see §3.4 for its limits.

### 1.3 What the wasm runtime looks like [V]

- Single-threaded: `Tasks.width() == 1` on wasm32; `PoolTasks` runs inline. No threads to strip.
- No garbage collector, no hidden reference counts (blood-defaults.md). Small strings (≤ 23 bytes) don't allocate. But Blood **does** have a runtime allocator and free-list caching on native targets; on wasm the runtime exports its allocator (see §1.4).
- Traps: Blood checks overflow and bounds by default (bench/wasm README: "compiler overflow traps enabled by default"). On wasm, exports include trap bookkeeping (`__blood_last_trap_ptr`, `blood_last_trap_code()`), i.e. traps are a runtime mechanism, not just a bare `unreachable`.
- Default wasm CPU features (blood-defaults.md): **SIMD128, bulk memory, mutable globals, sign-extension, saturating conversions**. `BLOOD_CPU=generic` drops the SIMD flag but *keeps the other four, including bulk memory*. Values starting with `-` pass straight to Clang, so `-mno-bulk-memory`-style flags are *plausibly* reachable [I] — undocumented for this purpose.
- Default wasm stack: current builds use an explicit **1 MiB stack** (bench/wasm README, resolver-probe note).

### 1.4 Measured evidence: Blood's own prebuilt wasm modules [V]

The repo ships prebuilt Blood wasm binaries (`site/wasm-bin/`, built for the web, not for Hooks). Their section structure was parsed directly for this report:

| Module | Total size | Code section | Import section | Custom sections | Element section |
|---|---|---|---|---|---|
| `universe.wasm` | 13,446 B | 13,198 B | **none** | **none** | none |
| `airlock.wasm` | 65,698 B | 63,528 B | **none** | **none** | none |
| `derived.wasm` | 528,699 B | 483,815 B | none | none | present |
| `beat-ui.wasm` | 843,210 B | 813,938 B | none | none | present |

Findings:

- **Size is not automatically fatal.** A small real Blood program (`universe.wasm`) is 13.4 KB total — comfortably under the 65,535-byte Hook cap. A medium one (`airlock.wasm`, 65,698 B) is *just over* the cap. Blood wasm size is workload-dependent, like C's, not inherently bloated like a GC'd language's.
- **No custom sections** in any of the four modules — Blood/wasm-ld output, at least in these builds, does not carry the name/debug custom sections that are the usual non-C rejection cause. (hook-cleaner strips them anyway; §2.5.)
- **No imports at all** in these builds — freestanding Blood programs that use no extern services import nothing. Good hygiene, but it means the import *module name* question (§3.2) is not answered by these artifacts.
- **Every module exports the Blood runtime surface:** `memory`, `__wasm_call_ctors`, `blood_alloc`, `blood_free`, `__blood_last_trap_ptr`, plus the program's own `@export`s. Extra exports are harmless to the validator [V, §2.2], but their presence proves the runtime is *in* the binary: an allocator and trap machinery that Hooks code must never *call* at runtime in un-inlined form.
- **Element sections appear in the two larger modules** — i.e. some Blood programs do use tables (the substrate of `call_indirect`). The two smaller ones don't. Whether a *minimal* program avoids tables is a spike question [U].
- A crude raw-byte scan of the code sections finds byte sequences matching `memory.copy`/`memory.fill` encodings in the larger modules (expected: bulk memory is a default feature). Raw-byte scanning can false-positive on immediates and data, so this is indicative only — the authoritative check is disassembly in Stage S1 [U].

### 1.5 What breaks or is constrained on Blood wasm [V/I]

- **Threads/tasks:** none on wasm32 (inline only) — a non-issue for Hooks, which are single-shot.
- **WASI:** the wasip1 target links no syscalls and offers only Stdio; any std service that pulls host imports beyond the declared extern set would poison a Hook module. Hook work must target `wasm32-unknown-unknown` with `caps`-style discipline: pure compute + declared externs only.
- **Allocation:** Blood programs allocate through the runtime allocator (`blood_alloc`). Hooks forbid `memory.grow` and calls to defined functions. If Blood's allocator is itself a defined function called from user code, that is `CALL_ILLEGAL` unless inlined; if it ever grows memory, that is `MEMORY_GROW`. Whether a minimal Blood module's allocator path survives these two rules is **the** central unknown [U].
- **Panics/traps:** Blood's trap path (overflow, bounds, NULL-entry traps "including wasm32") writes trap state via the runtime. Trap *code* in the binary is fine; trap code that *calls* defined functions is not. Unknown until disassembled [U].
- **Strings/collections:** Blood `str`, `Vec`, formatting, etc. pull runtime support. The bench shows Blood can run "zero host imports" freestanding, but Hook legality is about *internal* calls, a stricter bar than imports.

---

## 2. The Xahau Hooks contract

Sources: Xahau Hooks Docs — Overview (https://docs.xahau.tools/overview), Compiling Hooks (https://docs.xahau.tools/compiling), Developing Hooks in Languages Other Than C (https://docs.xahau.tools/other-languages), HookOn (https://docs.xahau.tools/sethook-fields/hookon); Xahau Docs HookOn Field (https://xahau.network/docs/hooks/concepts/hookon-field/); Compiling Hooks, xahau.network (https://xahau.network/docs/hooks/concepts/compiling-hooks/).

### 2.1 What a Hook is [V]

A Hook is a single WebAssembly module stored in `sfCreateCode` of a `SetHook` transaction, executed by xahaud in a WasmEdge VM when a transaction touches the account. It can read the originating transaction (`otxn_*`), read/write namespaced hook state (`state`, `state_set`), read ledger objects via slots/keylets, emit new transactions (`etxn_*`, `emit`), do XFL fixed-point math (`float_*`), and terminate with `accept` or `rollback`.

### 2.2 Entry points and exports [V]

```c
int64_t hook(uint32_t reserved);   // required
int64_t cbak(uint32_t reserved);   // optional — only if the hook emits
```

- The validator looks up exports literally named `hook` and `cbak`; each must have type **exactly one `i32` param, exactly one `i64` result** (`PARAM_HOOK_CBAK` / `RETURN_HOOK_CBAK` on mismatch); if both exist they must share the *same* function type (`HOOK_CBAK_DIFF_TYPES`).
- The module must also export `memory`.
- **Extra exports are silently skipped, not rejected.** (Blood's runtime exports are therefore not, by themselves, a problem.)
- Hooks don't meaningfully "return": they terminate by calling `accept()`/`rollback()`, which never return.
- `HookApiVersion` field is required on create; the only accepted value is `0` (the guard-type ABI).

### 2.3 Imports: the `env` whitelist [V]

Every imported function must come from module **`env`** and be a whitelisted Hook API name (`IMPORT_MODULE_ENV` / `IMPORT_ILLEGAL` otherwise). The API is declared in `hook/extern.h`; all functions return `int64_t` and take pointer/length-style arguments, e.g.:

- Control: `accept(uint32_t read_ptr, uint32_t read_len, int64_t error_code)`, `rollback(...)` (same shape), `hook_account(write_ptr, len)`, `hook_again()`, `_g(uint32_t id, uint32_t maxiter)`.
- Transaction: `otxn_field`, `otxn_type`, `otxn_id`, `otxn_param`, …
- State: `state`, `state_set`, foreign-state variants.
- Emit: `etxn_reserve`, `etxn_details`, `etxn_fee_base`, `emit`.
- Plus `slot_*`, `util_keylet`, `float_*`, `trace`/`trace_num`/`trace_float`, ledger accessors (`ledger_seq`, `fee_base`, …).

Memory convention: the host reads/writes the hook's linear memory at raw pointers the hook passes (`read_ptr`/`write_ptr` + lengths — the `SBUF(x)` macro in C is just `(x, sizeof(x))`). There are no handles, no marshalled strings, no heap contract: C hooks use stack buffers. Max limits include: 255 slots, 255 emitted txns, 256 state modifications per execution, state values 256 B × scale (≤ 4096 B), 16 hook parameters (keys ≤ 32 B, values ≤ 256 B).

### 2.4 The Guard system [V] — the heart of the contract

- **Every `loop` instruction must open with the literal instruction sequence** `i32.const <guard_id>`, `i32.const <maxiter>`, `call <_g import index>` — parsed as a *byte pattern* at the top of the loop body by the SetHook validator (`GUARD_MISSING`). `maxiter` must be a **non-zero literal constant**; guard ids should be unique per loop site (C uses `__LINE__` via the `GUARD` macro).
- **`_g` must be imported even if the hook has no loops** (`GUARD_IMPORT`) — in practice every hook calls `_g(1,1)` first thing.
- At runtime, exceeding a guard's count returns `GUARD_VIOLATION` (-16).
- Cap: **1,025 static `_g` call sites per function**.
- **Worst-case instruction count** — computed by multiplying each loop's body instruction count by its `maxiter`, recursively through nesting — must be **< 65,535** (`INSTRUCTION_EXCESS`). Block/loop/if **nesting depth ≤ 32** (`NESTING_LIMIT`).

### 2.5 The rest of the validator [V]

Enforced at `SetHook` preflight (statically, identically on every node), then by a WasmEdge load smoke test:

| Rule | Rejection |
|---|---|
| Module size ≤ **65,535 bytes** | `WASM_TOO_BIG` (79) |
| **No custom sections** (any, incl. name/debug) | `CUSTOM_SECTION_DISALLOWED` (86) |
| Imports only from `env`, whitelist only | `IMPORT_MODULE_ENV` (46) / `IMPORT_ILLEGAL` (44) |
| `_g` imported | `GUARD_IMPORT` (27) |
| **No `call` to any locally-defined function** — all logic must be inlined into `hook`/`cbak` at the WASM level | `CALL_ILLEGAL` |
| **`call_indirect` unconditionally rejected** | `CALL_INDIRECT` |
| **`memory.grow` rejected**; memory is fixed, ≥ 1 page, ≤ 64 pages min-declared | `MEMORY_GROW` / `MEMORY_EXCESS` / `MEMORY_MISSING` |
| **`memory.copy` / `memory.fill` rejected** (bulk memory) | (guard checker) |
| `table.init/copy/grow/fill` rejected; total table min elements ≤ 1,024 | `TABLE_EXCESS` |
| Every loop guarded (§2.4) | `GUARD_MISSING` (28) |

Toolchain: the reference pipeline is **hooks-compiler** (one `npx` command wrapping clang + `wasm-opt` + **hook-cleaner**), or by hand: wasmcc → hook-cleaner → hex-encode into `sfCreateCode`. **hook-cleaner is language-agnostic** — it operates on the WASM binary (strips custom sections and non-`hook`/`cbak` exports) and works on output from any toolchain [V, other-languages page]. Before installing, the **`hook_validate` RPC** runs the same checks as SetHook preflight against a node and reports the worst-case instruction count — a free, no-transaction oracle. Disassembly inspection with `wasm2wat` (wabt) is the documented pre-install ritual.

### 2.6 SetHook installation [V]

- Installed via `SetHook` with `Hooks: [{ Hook: { CreateCode, HookOn, HookNamespace, HookApiVersion: 0, Flags, … } }]` (`hsoCREATE`; also `hsoINSTALL` by hash, `hsoUPDATE`, `hsoDELETE`, `hsoNSDELETE`).
- **`HookOn`** is a 256-bit mask (64 hex chars), one bit per transaction type, **active-low** — bit = 1 means *do not fire* — **except bit 22 (`ttHOOK_SET`), which is active-high**. All-zeros fires on everything except SetHook. (The HookOn Calculator exists because everyone gets this backwards once.) Newer amendments add the directional pair `HookOnIncoming`/`HookOnOutgoing` (mutually exclusive with `HookOn`) and `HookCanEmit` for emit permissions.
- Fees scale with both ceilings: creation charges **500 drops per byte** of CreateCode; execution fees derive from the stored guard-computed worst-case instruction count — verbose non-C codegen pays more, forever, on every firing.
- Testnet: Xahau testnet (`wss://xahau-test.net`) + faucet; the docs' dev loop is compile → hook_validate → SetHook → fire test transactions → read `sfHookExecutions` metadata.

### 2.7 The non-C precedent [V]

The Hooks docs carry a dedicated page, *Developing Hooks in Languages Other Than C*, whose entire premise is that Rust, Zig, AssemblyScript, and hand-written WAT can and do install — and whose checklist is written generically for "anything that can emit a freestanding, fully-inlined, statically-bounded wasm32 module." It also names the two sanctioned strategies for guards from a non-C toolchain: (a) source-level guard calls verified in the disassembly, or (b) **mechanical post-processing of the compiled output** (insert guard sequences into the `.wat`/binary as a build step). Blood would be a new entry in an existing category, not a new category.

---

## 3. Gap analysis: Blood wasm output vs. the Hooks contract, line by line

| # | Hooks requirement | Blood today | Status |
|---|---|---|---|
| 3.1 | Export `hook` (and `cbak`) with type `(i32) -> i64`, same type for both; export `memory` | `@export("hook") pub fn hook(reserved: u32) -> i64` is ordinary documented FFI; Blood wasm exports `memory` (seen in all prebuilt modules [V]). Extra runtime exports are ignored by the validator. | **Expressible [V]** — exact emission unverified until S1 [U] |
| 3.2 | All imports from module `env`, exact Hook API names/signatures | `extern service` declares arbitrary symbols by exact name/signature with `(ptr, len)`-style lowerings that match the Hook API's shape [V]. **But:** no Blood doc read states which *module name* wasm imports are emitted under. wasm-ld's convention for undefined symbols is `env` [I], and Blood links through wasm-ld — plausible but unproven. If Blood emits another module name (or none), a link-level fix (custom `BLOOD_WASM_LD` wrapper / post-processing) is needed. | **Probably OK [I]; verify in S1 [U]** |
| 3.3 | `_g` imported and called at least once | Trivially expressible as an extern (`_g(1,1)` as first statement) [V]. | **Fine [V]** |
| 3.4 | **No `call` to any defined function** — everything inlined into `hook`/`cbak` | Blood has `@inline(always)` for *user* functions [V]. But a Blood module also contains *runtime* functions — allocator (`blood_alloc` is exported and presumably called), trap handling, string/Vec support, `__wasm_call_ctors`. Whether a minimal program's code section contains *zero* illegal calls after Blood's own optimization is unknown. LLVM inlining is aggressive at release settings but not contractual, and the runtime is a library, not source the user can annotate. This is the single most likely hard blocker for a *stock* build. | **Likely blocker stock; [U] until S1 disassembly** |
| 3.5 | No `call_indirect` | Larger Blood modules carry element sections (tables) [V]; the smallest don't [V]. Closures, trait/service dispatch, and generic machinery are candidate sources. A minimal hook program avoiding those features *may* emit none. | **[U] — feature-discipline dependent** |
| 3.6 | No `memory.grow`; fixed memory ≤ 64 pages min | Blood's allocator model on wasm is undocumented in the guides read. The runtime exports `blood_alloc`/`blood_free`; native Blood caches freed blocks rather than returning them, which is compatible with a fixed arena *if* the wasm allocator never grows. Blood's default 1 MiB stack also implies a multi-page static memory — within the 64-page *minimum-declared* cap only if the declared minimum stays ≤ 64 pages (1 MiB stack alone = 16 pages; plus data/heap arena must fit the declaration). | **[U] — S1 must read the memory section and scan for `memory.grow`** |
| 3.7 | No `memory.copy` / `memory.fill` | **Bulk memory is a default Blood wasm feature** [V] — LLVM is *allowed* to emit these, and larger prebuilt modules show matching byte sequences (heuristic scan). `BLOOD_CPU` passthrough flags (`-mno-bulk-memory`) are a plausible off-switch [I]; small constant-size copies lower to load/store loops anyway [V per Hooks docs]. | **At risk by default; plausible flag fix [I/U]** |
| 3.8 | No custom sections | All four prebuilt Blood modules have **none** [V]. hook-cleaner strips them regardless. | **Fine [V]** |
| 3.9 | Size ≤ 65,535 B | Small real Blood module: 13,446 B [V]. Medium: 65,698 B — 163 bytes *over* [V]. A minimal hook (few API calls, no formatting, no collections) should land far under; any std-heavy code will not. | **Feasible for minimal hooks [V/I]** |
| 3.10 | Worst-case instruction count < 65,535 (guard-derived) | Depends on how much runtime code ends up *inside* the guarded loops and what `maxiter` values honest bounds require. Runtime support code inflates per-loop instruction counts. Only measurable once a candidate module exists. | **[U]** |
| 3.11 | Every loop opens with literal `i32.const, i32.const, call _g` | Blood source cannot promise this byte pattern: Blood's compiler/LLVM decides instruction scheduling, and Blood *itself generates loops* (copies, string ops, allocator paths) that no source-level `_g` call can guard. Source-level guards (strategy (a) in the Xahau docs) are therefore **insufficient alone** for Blood; the documented **post-processing strategy (b)** — mechanical guard insertion into the `.wat`/binary — is the realistic route, and it must also handle compiler-generated loops. | **Hard from source [V reasoning]; post-processing path sanctioned by Xahau docs [V]** |
| 3.12 | Nesting depth ≤ 32 | Blood desugaring (matches, closures, effect `provide` blocks) can nest deeply [I, per the other-languages page's general warning]. Measurable in S1. | **[U]** |
| 3.13 | Terminate via `accept`/`rollback` (never return) | Both are ordinary extern calls [V]. Blood's `@export` entry "returning" after a never-returning host call is a source-level fiction the compiler tolerates in C the same way (unreachable tail). Trap-on-entry semantics for NULL pointers etc. don't apply — args are scalars. | **Fine [V]** |
| 3.14 | No heap assumptions; stack buffers; read/write raw pointers | Blood can work with raw pointers via `std.ffi.Ptr`/`MutPtr` and fixed buffers [V]. Idiomatic Blood (owning `str`/`Vec`) allocates — hook code would need a deliberately un-idiomatic, fixed-buffer style, plus Blood Presence-style discipline about which std parts are touched. | **Engineering work [V]** |
| 3.15 | Deterministic, XFL for float math | Blood has floats; Hooks guidance says use XFL via `float_*` host calls (host functions, so just more externs). Validator does not reject float opcodes [V]. Avoid native float math in hook logic. | **Fine with discipline [V]** |

**Hard blockers vs. engineering work, precisely:**

- **Hard blockers (would kill the direct path if S1 confirms them):** (i) runtime/internal `call`s that cannot be eliminated by any Blood-supported means (§3.4); (ii) allocator requiring `memory.grow` (§3.6); (iii) import module name not `env` with no link-level remedy (§3.2). None is confirmed today; each is cheaply testable.
- **Engineering work (known techniques, real effort):** guard post-processing incl. compiler-generated loops (§3.11), bulk-memory suppression (§3.7), size/instruction budget discipline (§3.9/3.10), fixed-buffer coding style (§3.14), a `hookapi` extern binding package for Blood (the `hookapi.h` equivalent — pure Blood source, no compiler changes).
- **Non-issues:** export signatures, `_g` import, custom sections, extra exports, termination convention, XFL.

---

## 4. Fallbacks if the direct path is blocked

### 4a. Blood as authoring layer + thin C/wasm shim

Shape: Blood expresses the hook logic; a mechanical pipeline produces the installable module. Three variants, in descending order of "still really Blood":

1. **Blood → wasm → post-process (no C at all).** Blood compiles the whole hook; a build step then (i) runs wasm-opt-style inlining to eliminate defined-function calls, (ii) inserts guard sequences at every loop in the `.wat`, (iii) strips/renames via hook-cleaner, (iv) verifies with `wasm2wat` + `hook_validate`. This is strategy (b) from Xahau's own non-C guide, generalized. Keeps Blood as the sole authoring language; the "shim" is a build pipeline, not code. **Most aligned with the goal.**
2. **Blood logic inlined into a C shell.** A minimal C file provides `hook`/`cbak` (with `_g(1,1)` and accept/rollback) and the Blood-compiled logic is linked and *inlined* into it at link/LTO time. Fragile: any residual cross-module `call` is `CALL_ILLEGAL`, so this only works if the link step fully inlines — in practice variant 1 with extra steps and a C accent.
3. **Blood emits C.** A transpiler/codegen that lowers a restricted Blood subset to C, then the stock hooks-compiler pipeline. This is a compiler project of its own — out of scope unless the org later chooses it deliberately. Not recommended as a plan; noted for completeness.

### 4b. Blood tools *for* Hooks developers (works with today's proven Blood)

All of these are Stdio-only or pure-kernel spells in the pattern the Grimoire already ships — no wasm target needed, no validator risk:

- **HookOn calculator** (Blood Tap-class converter): transaction-type names → the inverted 256-bit mask, with the bit-22 exception handled and explained. The ecosystem's most-tripped-over field, as a jailed tool.
- **Guard checker / stance reader for hook wasm** (Blood Presence's sibling): read a `.wat`/wasm and report unguarded loops, illegal calls, `call_indirect`, bulk-memory ops, custom sections, size and a worst-case instruction estimate — a local pre-flight before `hook_validate`.
- **Hook API binding generator**: from `hook/extern.h`, generate extern declarations for C *and* for Blood (feeds §4a/§3 directly).
- **DRW for hooks**: twin-verify a candidate module's guard/instruction accounting with two independent implementations before submission.

### 4c. Wait and watch upstream

Blood is pre-alpha and moving fast (0.0.19 → 0.0.23 in days during the original deep dive). A `wasm32` "bare" profile, allocator-free mode, or guaranteed-inlining flag could land upstream and collapse §3.4/§3.6. Watching costs nothing and the S1 spike's findings double as a well-formed upstream feature request/issue — a credible way for the org to be *the people who raised Blood Hooks* even before being the people who shipped them.

---

## 5. Staged plan — testnet only, no keys, no mainnet

Each stage has a gate. Failing a gate stops the line and routes to §4; it does not get argued with.

### S0 — Inventory (this report) ✅ done
- **Evidence:** this document — Blood wasm surface, Hooks contract, gap table, all claims sourced or marked [U].
- **Gate:** the five unknowns (§3.2, §3.4, §3.5, §3.6, §3.10) are named and each has a measurement in S1. ✔

### S1 — Minimal wasm spike (the decisive experiment)
Build the smallest possible Blood program for `wasm32-unknown-unknown --emit cdylib --export-memory`: one `@export` named `hook` with signature `(u32) -> i64`, one `extern service` declaring `_g` and `accept`, body = call `_g(1,1)`, call `accept`, return 0. No std beyond what's forced. Then inspect — do not submit anything anywhere:
- Parse the import section: module names and function names. *(Answers §3.2.)*
- `wasm2wat` disassembly: count `call`s to defined functions *(§3.4)*, `call_indirect` *(§3.5)*, `memory.grow`/`memory.copy`/`memory.fill` *(§3.6/§3.7)*, read the memory declaration (pages) *(§3.6)*, measure total size *(§3.9)*, deepest nesting *(§3.12)*.
- Repeat with `BLOOD_CPU` passthrough attempts (`-mno-bulk-memory`, `-mno-simd128`) and with/without `@inline(always)` on any helper, recording which knobs move which numbers.
- **Evidence produced:** a one-page spike memo with the actual import list, opcode counts, size, and memory declaration — replacing every [U] above with a number.
- **GO gate:** imports under `env` (or a demonstrated link-level fix); zero or mechanically-eliminable illegal calls; no `memory.grow`; size ≤ ~20 KB for the trivial program (headroom for real logic under 65,535).
- **NO-GO →** route to §4a variant 1 (post-processing pipeline as the product) or §4b, per which specific check failed.

### S2 — Guard & pipeline experiment
Take the S1 module (or its `.wat`) and build the mechanical pipeline: guard insertion at every loop (the trivial spike may have compiler-generated loops even with no source loops — find out), hook-cleaner, then **`hook_validate` RPC against a Xahau testnet node** — validation only, no transaction, no account, no keys.
- **Evidence:** `hook_validate` log output with zero rejection codes and the reported worst-case instruction count.
- **GO gate:** `hook_validate` passes the S1 module end-to-end. This is the moment "Blood Hooks" stops being a theory.
- **NO-GO →** the log code names the failing check; one iteration of pipeline fixes is in-scope, then re-gate.

### S3 — Testnet SetHook: trivial accept-all hook
With a **fresh testnet account funded from the faucet** (testnet only; the account is created for this purpose, holds nothing of value, and its credentials never enter chat or the repo): install the accept-all hook via SetHook (`HookApiVersion: 0`, `HookOn` = all-zeros except bit 22 semantics — fires on everything except SetHook), fire a test Payment at the account, and read `sfHookExecutions` in the metadata.
- **Evidence:** the SetHook tx hash, the hook hash, and a HookExecution record showing ACCEPT.
- **GO gate:** hook installs and fires on testnet. **NO-GO →** rejection code from the transaction log drives one fix cycle, then re-gate.

### S4 — A real read-only hook
The smallest hook that *does* something without emitting or moving value: e.g. read `otxn_field` (Amount / Destination), compare against a HookParameter, `accept` or `rollback` accordingly — a payment filter. Still testnet. Exercises: real Hook API calls beyond `_g`/`accept`, a source-level loop with an honest `maxiter` (e.g. a bounded byte-compare) through the S2 pipeline, `state` read (not write) if simple.
- **Evidence:** testnet transactions showing both an accepted conforming payment and a rolled-back non-conforming one, with HookExecution metadata for each.
- **Gate for anything beyond:** S4 passing is the ceiling of this plan. Emitting hooks (`cbak`, `etxn_*`), state writes, and any mainnet thought are **separate decisions for Mike, on separate evidence** — not continuations of this plan.

### Standing constraints (all stages)
Testnet only · no mainnet · no keys in chat, files, or repo (any testnet credential lives only in the approved vault flow, if a later stage is authorized at all) · Blood remains pre-alpha lab tooling — the org's law applies unchanged · every stage's evidence is filed before the next stage is discussed.

---

## Sources

**Blood (local clone, `~/workspace/blood-deep-dive/repo`):**
- `docs/guide/ffi.md` — FFI, `@export`/`extern service`, WebAssembly build commands and link flags
- `docs/targets.md` — wasm32 target table, CI status, wasm-ld requirement
- `docs/blood-defaults.md` — wasm CPU features (bulk memory default), memory/allocator model, no-GC statement
- `docs/guide/concurrency.md`, `skills/blood/references/language.md` — wasm32 single-thread, freestanding vs wasip1
- `docs/guide/perf.md` — `@inline(always)` semantics
- `bench/wasm/README.md` — freestanding wasm duel setup, 1 MiB stack, zero-host-import Blood builds
- `site/wasm-bin/*.wasm` — prebuilt Blood modules; section structure parsed for §1.4

**Xahau Hooks (web, read 2026-12-25):**
- Overview: The Xahau Hook Model — https://docs.xahau.tools/overview
- Compiling Hooks — https://docs.xahau.tools/compiling
- Developing Hooks in Languages Other Than C — https://docs.xahau.tools/other-languages
- HookOn — https://docs.xahau.tools/sethook-fields/hookon
- HookOn Field — https://xahau.network/docs/hooks/concepts/hookon-field/
- Compiling Hooks (xahau.network) — https://xahau.network/docs/hooks/concepts/compiling-hooks/
