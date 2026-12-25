# Gemini review of xrpl.blood (delivered by Mike, 2026-12-25)

Filed as a faithful rendering. Connective prose is trimmed. Every claim and offer stands. The lane check against the record stands in the lane record, not in this file.

## The thesis

xrpl.blood grants no new app type. The gain is compiler-enforced security guarantees and deterministic execution for autonomous agents and smart contracts. JS and Python agent stacks hold ambient authority: a dependency or a script can read environment variables, leak seeds over HTTP, or sign unauthorized transactions. Blood enforces capabilities at compile time through needs effects.

## Bucket 1 — capability-jailed autonomous agents (the biggest unlock)

Provable key isolation: a signing tool whose function cannot make network calls, read arbitrary files, or log the seed. The function accepts a serialized blob and returns a signed blob. Deterministic spending and policy rails: a jailed spell verifies destination allowlists, caps amounts, and checks ledger state before a transaction reaches a signer. Whole classes of supply-chain attack close.

## Bucket 2 — auditable, memory-safe Xahau Hooks

Hooks today are C (fast, small, prone to buffer and pointer defects) or JSHooks (easier, heavier on instructions and fees). Blood compiles to freestanding wasm with no garbage collector: C-like size and speed with algebraic types, pattern matching, and compile-time bounds checking. The same pure parsing and validation modules run off-chain and compile into Hooks on-chain. The off-chain and on-chain logic mismatch closes.

## Bucket 3 — verifiable financial infrastructure and micro-tools

Deterministic escrow and multi-sig coordinators as lightweight auditable binaries. High-throughput indexers and auditors as zero-dependency stream processors over ledger data. The review names property-based verification (pkg/verify) as part of the fit.

## What the SDK does not replace

Browser frontends stay in TypeScript and xrpl.js. Protocol limits stand unchanged: consensus, ledger close times, and native DEX mechanics do not move. The change is in who and what can be trusted to interact with the ledger automatically.

## The offers

Three offers close the review: design a flagship demo (an autonomous capability-jailed treasury agent that proves a prompt-injected model still cannot steal keys or bypass spending caps); write a Why xrpl.blood pitch for the README or community posts; map which remaining Grimoire spells pair best with blood-xrpl for an end-to-end agent workflow.

## Rulings (Mike, 2026-12-25: "go with your leans, green light")

1. **The demo concept stands inscribed into the Blood Covenant record.** When Covenant's substrate stands built, the flagship demonstration is the treasury agent under mandate: a prompt-injected model, live, still unable to steal keys or move past its caps. The inscription is the whole of the current act. The demo builds with Covenant, not before.
2. **The three offers stand declined.** Demo build, README pitch, spell mapping: ideas enter as evidence, hands stay ours. Public pitch copy is Mike's voice or nobody's.
3. **Two calibrations stand noted.** The review's proof language runs stronger than a pre-alpha language with upstream-acknowledged checker gaps earns; court phrasing stays compiler-enforced jail, declared versus enforced. The Hooks bucket omits the BloodHook pipeline; raw Blood wasm is not Hook-ready, and the pipeline is the bridge.
