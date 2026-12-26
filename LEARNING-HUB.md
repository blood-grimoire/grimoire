# The Learning Hub — what the castle has, what the castle lacks

This page interviews the castle. It lists each part of a learning hub. It marks each part as present, partial, or missing. It gives each missing part a priority and a cost.

Ecosystem sightings live in [ECOSYSTEM.md](ECOSYSTEM.md). The first entry records a public microGPT in pure Blood, with the claim and the scope of the claim.

## The name of the court

The court and its apprentices carry one public name. The name is **sanguinerians**. A new sanguinerian starts as an apprentice. The book, the log, and the hub exist to teach that apprentice the craft.

## Present today

- The book itself. `agents.json` holds 65 spells, and `GRIMOIRE.md` lists each spell with status and receipts. The count stands on 2026-12-25.
- A repo per spell. Each repo holds code, a README file, and an emblem.
- An agent door. `agents.json` and `llms.txt` let an agent connect without a human guide.
- A public app. The Blood Grimoire app shows the registry and the agent brief.
- A discussion forum. The grimoire repo has Discussions enabled. The founding post is live.
- A research log. The `hookcraft/` folder holds research and numbered log entries in STE100 style.
- A coverage matrix. `COVERAGE.md` lists each coverage area with its status and its evidence class.
- A desktop app lineup. `strategy/SOS-APP-LINEUP-2026-12-25.md` judges all 41 cast spells for a SanguineOS window and orders the builds in four waves.
- A motto and a law. The motto is Agents bound by Blood. The law bars keys, payments, and production.

## Missing — learn

- A start-here path. A new reader needs one page that orders the material. Priority high. Cost low.
- Tutorials. A reader learns by casting. The hub needs step-by-step lessons that end with a working spell. Priority high. Cost medium.
- A glossary. Terms like capability, stance, and guard need one definition each. Priority high. Cost low.
- Worked examples with expected output. A lesson without expected output teaches guessing. Priority high. Cost medium.
- Exercises with checks. The apprentice needs tasks that a script can grade. Priority medium. Cost medium.

## Missing — reference

- Spell cards. Each spell needs one page with signature, protocol, exit codes, and limits. Priority high. Cost low per spell.
- A capability matrix. One table must show each spell and its declared services. Blood Presence can generate the data. Priority medium. Cost low.
- A protocol index. The stdin and stdout contracts differ per spell. One index must collect them. Priority medium. Cost low.

## Missing — practice

- A playground. A reader needs a safe place to run a spell in the browser. The app FNV demo proves the pattern. Priority medium. Cost medium.
- Challenge problems. The hub needs small tasks with known answers, ranked by difficulty. Priority low. Cost medium.
- A test corpus. Shared sample inputs with expected outputs let any builder check a reimplementation. Priority medium. Cost low.

## Missing — community

- Discussion categories with a purpose each. The forum needs pinned guides for Ideas, Q&A, and Show and Tell. Priority medium. Cost low.
- A showcase. Builders need one place to show a cast spell that the court has not reviewed. Priority low. Cost low.
- A live room. A Discord server or equivalent gives apprentices a place to ask small questions. Priority low. Cost low. A room without moderation becomes a liability, so this item waits for a named moderator.
- Office hours. A fixed weekly hour with a court member present beats a silent room. Priority low. Cost low.

## Missing — trust

- An audits folder. Each external review needs a permanent home with a date and a scope. Priority high. Cost low.
- A security policy. The org needs a `SECURITY.md` file that states the lab line and a contact path. Priority high. Cost low.
- A receipts standard. One page must define the receipt format that every cast spell follows. Priority medium. Cost low.
- A changelog per spell. A reader must see what changed and when. Priority medium. Cost low.

## Missing — reach

- A GitBook site. GitBook renders the book for readers who do not use GitHub. Priority medium. Cost low. The org can sync the grimoire repo to GitBook.
- A GitHub Wiki. The wiki suits drafts and notes that do not belong in the book. Priority low. Cost low. The wiki and the book must not hold the same text twice.
- A domain and a site. The app needs a home under a name the court owns. Priority medium. Cost low. See the domain note below.
- Video lessons. Some readers learn by watching a cast. Priority low. Cost high.
- Translations. The Blood repo itself ships Chinese READMEs. The court can add translations after the English text stabilizes. Priority low. Cost medium.

## Missing — the agent layer

- A skill file for apprentices. An agent that serves an apprentice needs the house rules in one file, as the Blood repo ships its own SKILL.md. Priority high. Cost low.
- An MCP server for the grimoire. An agent could query spells, protocols, and receipts as tools. Priority medium. Cost medium.
- A verification badge flow. Blood Presence already reads stances. The hub can show a live stance card per spell. Priority medium. Cost low.

## Domain note, 2026-12-25

The court checked the .com register through RDAP on 2026-12-25. A 404 answer means the register holds no record. A 404 answer is strong evidence, and the registrar gives the final word at purchase.

- `bloodgrimoire.com` — no record. The natural name appears free.
- `agentsboundbyblood.com` — no record. The motto as a name appears free.
- `thebloodgrimoire.com` — no record.
- `grimoireofblood.com` — no record.
- `boundbyblood.com` — registered. Another party holds it.
- `bloodbound.com` — registered. Another party holds it.

Status update, 2026-12-25. Mike registered `bloodgrimoire.com` at Cloudflare. The court then wired the DNS and put SanguineOS on the domain the same night. A Cloudflare Worker serves the page. The check at the live domain returned the full page, byte for byte.
