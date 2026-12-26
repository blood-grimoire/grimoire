<p align="center">
  <img src="assets/logo.png" alt="The Grimoire" width="320">
</p>

<h1 align="center">The Grimoire</h1>

<p align="center"><strong>Agents bound by Blood.</strong></p>

<p align="center"><strong>Written in Blood.</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/Blood-0.0.23%20pinned-8a0303" alt="Blood 0.0.23 pinned">
  <img src="https://img.shields.io/badge/spells-41%20of%2065%20cast-8a0303" alt="41 of 65 spells cast">
  <img src="https://img.shields.io/badge/network-testnet%20only-3a3a3a" alt="Testnet only">
  <img src="https://img.shields.io/badge/status-CAST%20%E2%80%94%20not%20qualified-b8860b" alt="CAST — not qualified">
</p>

The Grimoire is a book of blood magic: tools built with the [Blood language](https://github.com/anomalyco/blood) — small, fast, native programs whose reach is proven at compile time by the language's effects system. A tool in this book can only touch what it declares. Nothing else flows.

The court builds capability-jailed tools for agent work on XRPL and Xahau. The position stands in one line: **ledger capability without unrestricted authority.**

Look closely at the cover. The veins form a heart. That's the whole idea: good guys in the wolf suit — power with a heart in it, discipline over appetite, capability granted and never taken.

<p align="center">
  <img src="assets/divider.svg" alt="" width="560">
</p>

## Start here

1. **The book** — [GRIMOIRE.md](GRIMOIRE.md): the spell list, the law, and the receipts.
2. **Learn** — [LEARNING-HUB.md](LEARNING-HUB.md): what the castle has, what the castle lacks, and the cost of each missing part.
3. **The receipts** — [COVERAGE.md](COVERAGE.md): each coverage area, its status at its proven scope, and the evidence class under the claim.
4. **The desktop** — [bloodgrimoire.com](https://bloodgrimoire.com): SanguineOS, the court's desktop. The book, the game, and the live Pulse stand behind its icons.
5. **The tongue** — [anomalyco/blood](https://github.com/anomalyco/blood): the Blood language itself.

## The greeting runs

The greeting below is not copy. The greeting is the verbatim output of [welcome.blood](welcome/main.blood), a Stdio-only Blood program that stands in this repo. The program declares Stdio and nothing else. It can greet you. It can do nothing else.

```text
Blood Grimoire
Agents bound by Blood.

A book of capability-jailed tools, written in Blood, for agent work
on XRPL and Xahau. Ledger capability without unrestricted authority.

The book holds 65 spells: 41 cast, 24 proposed.
Cast is not qualified. The receipts stand in COVERAGE.md.

Start here:
  The book    https://github.com/blood-grimoire/grimoire
  Learn       LEARNING-HUB.md, in the book
  Receipts    COVERAGE.md, in the book
  The desktop https://bloodgrimoire.com
  The tongue  https://github.com/anomalyco/blood

This greeting is a Blood program. It declares Stdio and nothing else.
It can greet you. It can do nothing else.
```

## The three pillars

| Pillar | What stands |
|---|---|
| **Blood XRPL** | The package lane: [`blood-xrpl`](https://github.com/blood-grimoire/blood-xrpl) — codec, keys, and signing, proven end to end on testnet with throwaway keys, both curves. |
| **Blood Covenant** | The flagship: a mandate framework an agent cannot expand. Inscribed in the strategy and sequenced behind its substrate. Not built. |
| **Hookcraft** | Xahau Hooks written in Blood: the S0–S4 proof ladder, the Hook API cookbook, and four ruled Hooks live-fired on testnet. The log stands in [hookcraft/](hookcraft/README.md). |

## The writings at a glance

**Each spell gets its own repo.** This repo is the book itself: the index, the law, and the founding receipts.

| Writing | Spells | Cast | Proposed |
|---|---|---|---|
| First writing | 14 | 14 | 0 |
| Communion writing | 8 | 8 | 0 |
| Second writing | 16 | 0 | 16 |
| Ledger writing | 28 | 20 | 8 |

Blood Census stands in two writings, the Communion writing and the Ledger writing. The census counts the spell once.

The table below holds the first writing only. The fourteen founding spells stand in the table.

| Spell | Repo | State |
|---|---|---|
| Mark of Blood | `blood-grimoire/mark-of-blood` | ✅ Cast — provenance stamper, verified |
| Scent of Blood | `blood-grimoire/scent-of-blood` | ✅ Cast — detection sniffer, verified |
| Bloodworms | `blood-grimoire/bloodworms` | ✅ Cast — swarm row-checkers, verified |
| Blood Strike | `blood-grimoire/blood-strike` | ✅ Cast — core kernel, verified |
| Heart Strike | `blood-grimoire/heart-strike` | ✅ Cast — cleaving kernel, verified |
| Blood Tap | `blood-grimoire/blood-tap` | ✅ Cast — conversion tap, verified |
| Vampiric Blood | `blood-grimoire/vampiric-blood` | ✅ Cast — surge governor, verified |
| Blood Boil | `blood-grimoire/blood-boil` | ✅ Cast — batch purge, verified |
| Blood Presence | `blood-grimoire/blood-presence` | ✅ Cast — stance reader, verified |
| Dancing Rune Weapon | `blood-grimoire/dancing-rune-weapon` | ✅ Cast — shadow twin, verified |
| Rune Tap | `blood-grimoire/rune-tap` | ✅ Cast — light self-heal, verified |
| Death Strike | `blood-grimoire/death-strike` | ✅ Cast — heavy self-heal, verified |
| Hysteria | `blood-grimoire/hysteria` | ✅ Cast — budgeted overclock, verified |
| Will of the Necropolis | `blood-grimoire/will-of-the-necropolis` | ✅ Cast — degraded-mode guard, verified |

The full census stands in `GRIMOIRE.md` and `agents.json`. The census holds 65 spells. 41 spells stand cast across three writings. The count stands on 2026-12-25.

## What's here

- **GRIMOIRE.md** — the spell list: what blood magic can do, the spell-to-code vocabulary, and the order of work.
- **REPORT.md** — the founding deep dive: hands-on verification of Blood 0.0.23 — install, effects, the capability-lockdown replication, Python interop (pipe + C ABI), timings, and the honest limits.
- **COVERAGE.md** — the coverage matrix: each coverage area, its status at its proven scope, and the evidence class under the claim.
- **STRATEGY.md** — the strategy: the layered architecture, the maturity ladder, and the phases.
- **welcome/** — the greeting as a running Blood program. Its output stands at the top of this page.
- **tools/check_registry.py** — the census checker. `agents.json` is the one canonical registry. The script prints the census from the registry and names any count in this book that disagrees. Run it after any cast, inscription, or authorization change: `python3 tools/check_registry.py`.

<details>
<summary><strong>Court projects</strong></summary>

Projects of the court that are not spells:

- [Bloodhook Defense](https://github.com/blood-grimoire/bloodhook-defense) — a lane-defense game in Blood, V1 BUILT AND LIVE at bloodgrimoire.com/play on the day the seed was laid. Shoot the red hooks, let the green hooks pay, upgrade the boom booms. The game rule is the S4 Hook rule. The Blood core holds zero host imports. Major Blood commands.

</details>

<details>
<summary><strong>Hookcraft and the learning hub</strong></summary>

- [Hookcraft](hookcraft/README.md) — the work to write Xahau Hooks in Blood, with research and a numbered log. Failures and fixes stand in the open.
- [The Learning Hub inventory](LEARNING-HUB.md) — what the castle has, what the castle lacks, and the cost of each missing part.

</details>

## The law

Blood is early pre-alpha: no backward compatibility before 1.0, an ownership checker with known gaps, and unaudited cryptography/TLS. Everything in this book is **laboratory work** — no keys, no payments, no production, no real secrets. Claims are only what the receipts show.

A declaration is not an enforcement. Each spell's page states what the compiler enforces, what the environment enforces, and what stands on discipline alone. CAST is a statement about evidence. CAST is not qualified, and CAST is not authorized.

## The court

Founded by Mike Mingucci and Alfred, his Muse. Zee — whose Blood experiments ran in parallel from the first night — joins as co-owner.

Apprentices of the court are sanguinerians.
