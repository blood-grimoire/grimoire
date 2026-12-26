<p align="center">
  <img src="assets/logo.png" alt="The Grimoire" width="320">
</p>

# The Grimoire

**Agents bound by Blood.**

**Written in Blood.**

The Grimoire is a book of blood magic: tools built with the [Blood language](https://github.com/anomalyco/blood) — small, fast, native programs whose reach is proven at compile time by the language's effects system. A tool in this book can only touch what it declares. Nothing else flows.

Look closely at the cover. The veins form a heart. That's the whole idea: good guys in the wolf suit — power with a heart in it, discipline over appetite, capability granted and never taken.

## How the book is organized

**Each spell gets its own repo.** This repo is the book itself: the index, the law, and the founding receipts.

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
- **tools/check_registry.py** — the census checker. `agents.json` is the one canonical registry. The script prints the census from the registry and names any count in this book that disagrees. Run it after any cast, inscription, or authorization change: `python3 tools/check_registry.py`.

## Court projects

Projects of the court that are not spells:

- [Bloodhook Defense](https://github.com/blood-grimoire/bloodhook-defense) — a lane-defense game in Blood, V1 BUILT AND LIVE at bloodgrimoire.com/play on the day the seed was laid. Shoot the red hooks, let the green hooks pay, upgrade the boom booms. The game rule is the S4 Hook rule. The Blood core holds zero host imports. Major Blood commands.

## The law

Blood is early pre-alpha: no backward compatibility before 1.0, an ownership checker with known gaps, and unaudited cryptography/TLS. Everything in this book is **laboratory work** — no keys, no payments, no production, no real secrets. Claims are only what the receipts show.

## The court

Founded by Mike Mingucci and Alfred, his Muse. Zee — whose Blood experiments ran in parallel from the first night — joins as co-owner.

## Hookcraft and the learning hub

- [Hookcraft](hookcraft/README.md) — the work to write Xahau Hooks in Blood, with research and a numbered log. Failures and fixes stand in the open.
- [The Learning Hub inventory](LEARNING-HUB.md) — what the castle has, what the castle lacks, and the cost of each missing part.
