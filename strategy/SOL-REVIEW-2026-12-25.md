# SOL strategic review — 2026-12-25

Source: SOL, in a sit-down with Mike, from a helpful "I want you to succeed" perspective. Filed by the court as the source document for STRATEGY.md. Markdown rendering: every section, table, and proposal preserved; some connective prose trimmed. The full original was delivered to Mike in chat on 2026-12-25.

---

Mike, I think Blood could become a new development lane for the entire ecosystem we have been building, rather than just another programming language we experiment with.

The direction I would pursue is to make Blood Grimoire an open-source library of small, composable, independently tested programs — spells — that humans and AI agents can discover, understand, verify and execute.

There are three natural areas of development:

* Blood × Xahau: Deterministic programs, Hooks, ledger events and on-chain automation.
* Blood × XRPL: Ledger inspection, transaction construction, validation and cryptographic operations.
* Blood × AI agents: Controlled execution, capability restrictions, reusable tools and human authorization.

The important distinction is that we should not simply translate everything we have already built into Blood. We should identify where Blood provides a technical advantage and establish interoperability with our existing tools.

## 1. What makes Blood interesting for us

You already have 31 repositories listed, with SanguineOS reporting 14 spells cast and 16 proposed. The organization has a clear identity: Agents bound by Blood.

That identity fits particularly well with the technical direction of the Blood language, developed by the OpenCode team.

| Blood feature | Application to our work |
|---|---|
| Typed effects | Declare which services a spell requires. |
| Explicit failure types | Establish predictable failure paths. |
| WebAssembly compilation | Investigate compatibility with Xahau Hooks. |
| Native compilation | Build lightweight local agent tools. |
| Structured concurrency | Manage concurrent agent operations. |
| Property-based testing | Discover unexpected input and state combinations. |
| Model checking | Verify finite-state governance and authorization rules. |
| Incremental compilation | Accelerate development and testing. |
| No garbage collector | Reduce runtime overhead and dependencies. |

These are documented features of the language, although its implementation is still in early pre-alpha.

The feature I am most interested in is typed effects and capabilities.

We have spent considerable time establishing what our agents can do, what they cannot do, and when they require human authorization. Blood gives us an opportunity to express some of those restrictions directly in the program's design.

It does not eliminate the need for external security controls, but it could give us another layer of enforcement.

## 2. The Blood ecosystem

I would organize the ecosystem around four layers, with SanguineOS as the interface that brings them together.

- **SanguineOS** — the human and agent interface
- **Blood Grimoire** — discovery, documentation, versions, evidence
- **Blood Core** — reusable computation and validation
- **Blood Agents** — restricted agent capabilities
- **Blood Hooks** — Xahau execution and verification
- **Blood Ledger** — XRPL and Xahau operations
- **Shared security and verification** — capability policies, test vectors, execution receipts, human approval

Proposed architecture — not an assertion of current implementation.

Each spell should remain useful independently. Developers should not need to install SanguineOS or use blockchain technology to benefit from the Grimoire.

That gives us a much larger potential developer community.

## 3. Blood × Xahau — Hookcraft

I see that you and Alfred have already established Hookcraft as a research lane, and Zee is now a co-owner of the Grimoire. That is a good foundation for collaborative development.

There is a genuine technical opportunity here. Blood compiles to WebAssembly, and Xahau executes Hooks as WebAssembly modules.

However, ordinary WebAssembly compatibility is not sufficient. Xahau imposes specific execution restrictions:

* No heap allocation.
* Restricted function imports and exports.
* Mandatory loop guards with fixed bounds.
* No recursion.
* Compliance with the Hook API and its return conventions.

These requirements are documented in Compiling Hooks and Loops and Guarding (Xahau Docs).

The first major research milestone: **BloodHook** — a dedicated compilation profile or toolchain that converts a restricted subset of Blood into valid Xahau Hooks.

Pipeline: Blood source code → restricted Hook-compatible subset → BloodHook toolchain (API bindings, guard enforcement, compilation) → WebAssembly artifact → import/export/instruction inspection → Xahau Hook validation (guard checker and VM validation) → Xahau testnet (execution receipts and comparison tests).

Xahau also has a relatively new RPC method called hook_validate, which can validate a candidate Hook without installing it. It is disabled by default on networked nodes but enabled by default in standalone mode. This could become part of our automated development pipeline.

### A spell for every Hook API function

Rather than starting with complicated Hooks, we could build an executable reference library.

| Spell family | Functions to explore |
|---|---|
| Transaction | otxn_type, otxn_field, otxn_id |
| Ledger | ledger_seq, ledger_last_time |
| State | state, state_set |
| Execution | accept, rollback, _g |
| Emission | emit, etxn_reserve, etxn_details |
| Account | hook_account, util_accid |
| Cryptography | util_sha512h, util_verify |
| Arithmetic | XFL operations |
| Serialization | STO operations |
| Randomness | dice, util_random |

Each function gets its own example, documentation, positive tests, negative tests and execution evidence.

Eventually, we could have a Blood Hook Cookbook that teaches developers both Blood and Xahau simultaneously.

## 4. Blood × XRP — the Ledger Grimoire

We do not need to replace xrpl.js. We can complement it with small native programs that perform specific operations.

I would start with these proposed spells. The names are working names, not existing repository names.

| Proposed spell | Function |
|---|---|
| Blood Sigil | Validate an XRPL account address. |
| Blood Scale | Convert XRP and drops without floating-point errors. |
| Blood Census | Read account information. |
| Blood Ties | Inspect trust lines. |
| Blood Relic | Inspect NFT ownership. |
| Blood Echo | Inspect a validated transaction. |
| Blood Mirror | Compare independent ledger responses. |
| Blood Covenant | Validate an unsigned transaction against a policy. |
| Blood Oath | Bind an approval to an exact transaction digest. |
| Blood Seal | Produce a structured verification receipt. |
| Blood Ward | Reject prohibited transaction fields. |
| Blood Oracle | Return normalized ledger observations with provenance. |

The first versions should operate on synthetic fixtures or public ledger data. Network access can remain in an existing trusted adapter, with Blood responsible for computation and validation.

Later, subject to qualification, these could form the foundation of a native Blood XRPL SDK.

## 5. How Blood fits into our existing projects

- **XRPL Muse / Clavi5** — transaction inspection, policy evaluation and approval-digest comparison. Keep the existing signer independent.
- **HookSentinel** — ledger evidence parsing, observation-window checks, HookHash comparison and monitoring receipts.
- **HashLock / Secret Agent Drop** — non-secret metadata validation, lifecycle-state verification and synthetic format testing. No migration of live cryptographic operations.
- **Governance Game** — deterministic simulation kernels, card validation, economy invariants and independent match verification.
- **XAO Passport** — independent policy checks, membership fixture validation and slip lifecycle models.
- **XAH Autobot** — independent pre-signing checks, exposure calculations and simulated circuit-breaker verification.
- **C0BRA / Jumbie / Rufus** — local spell discovery, execution, resource restrictions and structured agent responses.

Each project becomes a potential source of new spells. Each new spell becomes available to the other projects.

We stop writing the same validation logic over and over.

## 6. Blood agents — the biggest opportunity

Imagine Alfred, Zee, Zora or any other agent having access to a catalogue of hundreds of independently tested spells.

The agent does not need to generate new code every time it wants to perform an operation. It selects an existing spell with known inputs, outputs, restrictions and failure conditions.

For example, an agent wants to inspect an XRPL account and prepare a payment:

1. Agent receives the request — establish the intended operation.
2. Blood Sigil — validate the destination address.
3. Blood Census — retrieve account observations through an approved adapter.
4. Blood Scale — calculate the exact payment amount.
5. Blood Covenant — validate the unsigned transaction.
6. Blood Oath — bind the requested approval to the transaction.
7. Human authorization — independent approval and signing service.
8. Blood Echo — inspect the validated ledger result.

The agent coordinates the work. The spells perform the work. The human retains authority.

That separation is important.

I would eventually expose qualified spells through MCP, command-line interfaces and a machine-readable registry. An agent could search the Grimoire for a capability rather than write an untested implementation from scratch.

## 7. The anatomy of a spell

Before the organization grows to hundreds of repositories, I would establish a common spell manifest.

Example proposed manifest for Blood Sigil:

```yaml
name: blood-sigil
version: 0.1.0
status: laboratory
purpose: Validate an XRPL account address
capabilities:
  - stdio
prohibited:
  - network
  - filesystem
  - signing
  - transaction_submission
deterministic: true
inputs:
  address: string
outputs:
  valid: boolean
  reason: string
limits:
  input_bytes: 256
  execution_ms: 1000
verification:
  unit_tests: required
  negative_tests: required
  property_tests: required
  independent_review: required
```

This is a proposed registry format, not Blood language syntax.

Each repository could follow the same structure:

```
blood-sigil/
├── README.md
├── SPELL.md
├── SKILL.md
├── spell.yaml
├── package.blood
├── src/
├── tests/
├── fixtures/
├── evidence/
├── SECURITY.md
├── CHANGELOG.md
└── LICENSE
```

The manifest describes the intended restrictions. The compiler, external execution environment and independent tests must enforce or verify them.

That distinction prevents a spell from claiming security merely because its manifest says it is secure.

## 8. The Grimoire as an open learning environment

Your Learning Hub could become one of the most important parts of the project.

I would make every spell an executable lesson, not just a software package.

- **The Library** — language concepts, tutorials and working examples.
- **The Laboratory** — experiments, benchmarks and failed approaches.
- **The Forge** — spell templates, builds and development tools.
- **The Court** — independent audits, rulings and qualification evidence.
- **The Archives** — historical versions, compiler changes and research receipts.
- **Hookcraft** — on-chain programming and Xahau research.

One thing I would insist on is preserving failed experiments.

If we spend two days trying to compile a Blood Hook and discover that the compiler introduces an incompatible runtime function, that is valuable research. Publish the source, the failure, the compiler version and the eventual correction.

The next developer does not have to repeat our mistakes.

## 9. The development roadmap

| Phase | Objective | Exit condition |
|---|---|---|
| 0 — Foundation | Common spell specification | Standard manifests and repository templates |
| 1 — Core | Pure computation spells | Reproducible tests and restricted execution |
| 2 — Ledger | Read-only XRPL/Xahau tools | Independent ledger comparisons |
| 3 — Hookcraft | Blood-to-Hook compatibility | Validated WASM and testnet execution |
| 4 — Agent integration | Agent-callable spell registry | Capability enforcement and execution receipts |
| 5 — Composition | Multi-spell workflows | End-to-end policy and failure tests |
| 6 — Community | External contributions | Documented review and qualification process |
| 7 — Production | Selective production adoption | Mature dependencies and independent security qualification |

These phases can run in parallel where they do not depend on each other.

## 10. Security — the law of the Grimoire

Your existing Grimoire README already establishes a sound laboratory boundary. I would retain it.

Blood's developers explicitly acknowledge ownership-checker defects, unaudited cryptographic and TLS implementations, and possible breaking changes before version 1.0.

Consequently, I would distinguish spell maturity levels:

- **Proposed** — concept and intended behavior.
- **Cast** — implemented and tested in the laboratory.
- **Verified** — independent evidence confirms specified behavior.
- **Qualified** — approved for a specific environment and use case.
- **Sealed** — execution prohibited pending correction or requalification.

A verified laboratory spell is not automatically qualified for production.

Compiler-level capability declarations must also not be confused with operating-system sandboxing. We should enforce both where appropriate.

Current limitations: I reviewed the public project pages and upstream documentation. I have not independently compiled your existing spells, inspected every repository or demonstrated Blood-to-Xahau compatibility. The architecture, spell names and maturity classifications above are proposals for discussion.

## The long-term vision

I would not put a ceiling on the number of spells.

- **100** — a useful toolkit: foundational functions and practical utilities.
- **1,000** — a development ecosystem: ledger operations, agent tools, security and general computation.
- **10,000** — a community knowledge base: composable capabilities contributed by developers and agents.

Those are illustrative milestones, not targets we need to rush toward.

What matters is that every spell contributes something reusable, understandable and verifiable.

You also have an advantage in that the language is young. We can document the development process from its earliest days, contribute reproducible bug reports upstream, and help establish practical patterns for secure agent development.

I would make Blood Grimoire a flagship research project alongside our existing work, with Hookcraft and capability-restricted AI agents as its two initial technical specialties.

And I would keep the philosophy you have already established at the center of it:

Agents bound by Blood. Power with a heart in it. Capability granted and never taken.
