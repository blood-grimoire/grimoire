# Strategy — the bigger picture

This page records the adopted strategy of the Blood Grimoire. SOL wrote the source review on 2026-12-25. The review sits in `strategy/SOL-REVIEW-2026-12-25.md`. Mike adopted the good leans the same day. This page states what the court adopted, what the court lacks, and where the work stands.

## The direction

The Grimoire is an open library of small programs. Each program does one job. Each program declares its reach. Humans and agents discover, read, verify, and run the programs. The court does not translate old tools into Blood without a reason. The court builds in Blood where Blood gives a technical advantage. The court keeps interoperation with the existing tools.

Three areas lead:

1. Blood × Xahau. Deterministic programs, Hooks, ledger events, on-chain automation.
2. Blood × XRPL. Ledger inspection, validation, and exact arithmetic.
3. Blood × AI agents. Controlled execution, capability restriction, reusable tools, human authorization.

## The architecture

- **SanguineOS** — the human and agent interface.
- **Blood Grimoire** — discovery, documentation, versions, evidence.
- **Blood Core** — reusable computation and validation.
- **Blood Agents** — restricted agent capabilities.
- **Blood Hooks** — Xahau execution and verification.
- **Blood Ledger** — XRPL and Xahau operations.
- **Shared security and verification** — capability policies, test vectors, execution receipts, human approval.

Each spell stays useful on its own. A developer needs no SanguineOS install and no blockchain to use a spell.

## The maturity ladder (adopted 2026-12-25)

- **Proposed** — concept and intended behavior.
- **Cast** — implemented and tested in the laboratory.
- **Verified** — independent evidence confirms the specified behavior.
- **Qualified** — approved for a specific environment and use case.
- **Sealed** — execution prohibited pending correction or requalification.

Current position, stated honestly: 37 spells stand at Cast. The court cross-checks each spell against an independent Python implementation. The same author wrote both sides. That evidence supports Cast. Verified requires a second pair of eyes — a reviewer who did not write the spell. No spell stands at Verified today. No spell stands at Qualified. Production use requires Qualified, and Qualified requires evidence the court does not yet hold.

## The law, amended

A compiler declaration is not an operating-system sandbox. The court enforces both layers where the work requires both. A manifest describes intent. Only the compiler, the execution environment, and independent tests enforce a claim. No spell claims security from its manifest alone.

## The gap interview

| SOL proposal | State on 2026-12-25 | Adopted action |
|---|---|---|
| Maturity ladder | Partial. The book used Proposed, Cast, Written. | Adopted. The ladder has five levels. The book uses it from this date. |
| Spell manifest (`spell.yaml`) | Missing. Repos hold README, AGENTS.md, package.blood. | Phase 0. The court writes the manifest spec and the repo template first. New spells follow the template. Cast spells gain manifests in a later pass. |
| Repo anatomy (SPELL.md, SKILL.md, fixtures, evidence, SECURITY.md, CHANGELOG.md) | Missing. | Phase 0, with the manifest. |
| Layered architecture | Partial. The pieces exist without a stated map. | Adopted. This page is the map. |
| BloodHook toolchain | Partial. Hookcraft S0 and S1 are complete. S1 gave a conditional go. | The S2 stage builds the post-processing pipeline. BloodHook names the result. The hook_validate RPC joins the pipeline at S2. |
| A spell per Hook API function | Missing. | Phase 3 plan. The court writes the cookbook after BloodHook proves the path. No chapter repos stand for API functions today. |
| The Ledger Grimoire (12 spells) | Missing. | Adopted and inscribed. The third writing names 12 spells. Each spell has a chapter repo. All 12 stand at Proposed. |
| Project integrations (HookSentinel, Governance, XAO Passport, XAH Autobot, C0BRA) | Partial. The map exists in the review. | Recorded as opportunity, not assignment. Each project keeps its own gates. A spell enters a project only through that project's own process. |
| Agent-callable registry (MCP, CLI, machine-readable) | Partial. `agents.json` and `llms.txt` exist. No MCP server exists. | Phase 4. The Learning Hub inventory already lists the MCP server as missing. |
| Learning hub wings (Library, Laboratory, Forge, Court, Archives, Hookcraft) | Partial. The hub inventory exists. The wings have no names in the hub. | Adopted as the hub's organizing names. LEARNING-HUB.md gains the wings in its next revision. |
| Preserve failed experiments | Present. The hookcraft log already records failures and fixes in the open. | Kept and extended to all lanes. |
| Roadmap phases 0–7 | Missing as a single page. | Adopted below, with current positions marked. |

## The roadmap, with positions

- **Phase 0 — Foundation.** Common spell specification. Exit: standard manifests and repo templates. *Status: exit condition met on 2026-12-25. SPELL-SPEC.md states the manifest and the anatomy. The template stands in `template/`. Mark of Blood carries the full anatomy as the proof spell. The retrofit pass for the remaining thirteen cast spells is open work, one pass per spell, documentation and evidence only.*
- **Phase 1 — Core.** Pure computation spells. Exit: reproducible tests and restricted execution. *Status: substantially done for the first writing; its 14 spells stand at Cast.*
- **Phase 2 — Ledger.** Read-only XRPL and Xahau tools. Exit: independent ledger comparisons. *Status: opened. The third writing names the 12 spells. The Inscription Loader in SanguineOS already reads the live ledger, in JavaScript, as interface proof.*
- **Phase 3 — Hookcraft.** Blood-to-Hook compatibility. Exit: validated wasm and testnet execution. *Status: S0, S1, and S2 complete. S2 passed all three proofs on 2026-12-25. The public testnet validator accepts the transformed module. The module is 1,251 bytes. S3 complete on 2026-12-25. The accept-all Hook stands on a fresh testnet account. A real payment fired the Hook. S4 complete on 2026-12-25. A rule-bearing Hook validates, installs, and decides on the testnet. Both branches carry ledger evidence. The pipeline name is BloodHook. The Hook API cookbook is the Phase 3 work ahead.*
- **Phase 4 — Agent integration.** Agent-callable spell registry. Exit: capability enforcement and execution receipts. *Status: not started. agents.json is the seed.*
- **Phase 5 — Composition.** Multi-spell workflows. Exit: end-to-end policy and failure tests. *Status: not started. SOL's account-inspection workflow in the review is the reference shape.*
- **Phase 6 — Community.** External contributions. Exit: documented review and qualification process. *Status: not started. Zee holds a co-owner invitation. The review process is a Phase 0–4 by-product.*
- **Phase 7 — Production.** Selective production adoption. Exit: mature dependencies and independent security qualification. *Status: closed. The law bars production until this phase opens on evidence.*

## The horizon

SOL named three scale marks: 100 spells make a toolkit, 1,000 make an ecosystem, 10,000 make a knowledge base. The court records the marks as a horizon, not as targets. The court counts quality in evidence, not in repo totals.

*Agents bound by Blood. Power with a heart in it. Capability granted and never taken.*
