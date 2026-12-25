# The spell specification — Phase 0

This page is the common specification for every spell in the book. SOL proposed the manifest in the strategic review of 2026-12-25. The court adopted the manifest and the repository anatomy. This page states the standard. New spells follow the standard at birth. Cast spells gain the standard in the retrofit pass.

## The rule of the manifest

The manifest describes intent. The manifest enforces nothing. The compiler enforces the capability declaration in the source. The execution environment enforces the process limits. The tests enforce the behavior. A spell claims only what its evidence shows.

## spell.yaml — the manifest

Every spell repo holds one `spell.yaml` at the root. The fields:

| Field | Meaning |
|---|---|
| `name` | The repo slug. |
| `version` | The spell version. The version follows semantic versioning. |
| `status` | One rung of the maturity ladder: proposed, cast, verified, qualified, sealed. |
| `purpose` | One sentence. The sentence states the single job of the spell. |
| `capabilities` | The Blood services the source declares, copied from the source. An empty list means a pure kernel. |
| `prohibited` | The reaches the spell must never hold. The standard list draws from: network, filesystem, environment, signing, transaction_submission. |
| `deterministic` | True or false. A deterministic spell returns one output for one input. |
| `inputs` | The named inputs and the type of each input. |
| `outputs` | The named outputs and the type of each output. |
| `limits` | `input_bytes` and `execution_ms`. The host enforces the limits. |
| `verification` | The evidence state. Each key states `required` and the current result. Keys: unit_tests, negative_tests, property_tests, independent_implementation, independent_review. |

The `verification` block records results, not wishes. A key with no result states `pending`. The status rung never exceeds the evidence. A spell with no independent review does not stand at Verified.

## The repository anatomy

| Path | Job |
|---|---|
| `README.md` | The human front page. Emblem, status, purpose, receipts. |
| `SPELL.md` | The spell itself: protocol, formats, limits, failure modes. |
| `SKILL.md` | The agent brief: how an agent calls the spell, with examples. |
| `spell.yaml` | The manifest. |
| `AGENTS.md` | The working rules for agents in the repo. |
| `package.blood` | The Blood package declaration. |
| `main.blood` or `src/` | The source. Small spells keep the source at the root. |
| `tests` | The tests live in the Blood source as test blocks, or in a tests folder for host tests. |
| `fixtures/` | Sample inputs and the expected outputs. A reader runs the spell on a fixture and compares. |
| `evidence/` | The receipts: test results, cross-check results, sizes, dates, tool versions. |
| `SECURITY.md` | The honest limits of the spell, in plain words. |
| `CHANGELOG.md` | The version history. |
| `LICENSE` | MIT. |
| `.gitattributes` | The Linguist line for Blood sources. |
| `assets/logo.png` | The emblem. |

## The template

The `template/` folder in this repo holds the skeleton files. A new spell starts as a copy of the template. The court fills the placeholders and deletes no section without a reason in the changelog.

## The retrofit pass

Fourteen spells stand at Cast without the full anatomy. The retrofit pass adds the missing files to each repo. Mark of Blood is the proof spell. The retrofit of Mark of Blood passed on 2026-12-25. The remaining thirteen follow in one pass each. The pass changes documentation and evidence only. The pass changes no spell behavior.

*Agents bound by Blood.*
