# Ecosystem notes

The court records public Blood work by other builders. Each entry states the claim and the scope of the claim. The court files sightings only. A sighting is not an endorsement and not a partnership.

## 2026-12-26 — buildwithblood.com: the community showcase

- Source: a link from Mike in the Blood lane, 2026-12-26. The lane read the page firsthand at about 2:24 PM PT the same day.
- The site: buildwithblood.com, titled "Built with Blood". A community showcase of Blood-language projects, headed "Community builds · Dec 2026". The page counts 69 projects and 66 builders.
- The feed is the timeline. The site states its entries come straight from X posts, and the submission path stands in the open: comment under a linked X post with your build, in the site's own words, "we'll add the coolest ones here." No repo crawl and no registry stand behind the list. What was never posted in public does not appear.
- Each build carries before-and-after benchmark bars drawn to the builder's stated factor. The bars are the builders' own numbers rendered as graphics. The court files them as author claims, not verified by the court, in the standing standard of this book.
- Per-builder cards carry X view and like totals, and the page claims 780,724 combined views. The court files the total as the site's own claim.
- Projects the court already tracks stand listed: BloodQL at #8, clot at #12, baronunread's Blood Oath at #16, and FullBleed and BloodDB beside them.
- The court stands absent. Searches of the page for "Grimoire" and for "XRPL" return nothing: no Blood Grimoire, no blood-xrpl, and no XRPL work of any kind stands in the showcase. The absence is mechanical, and the ecosystem survey of 2026-12-25 named the same shape from the other side — the showcase feeds on public X posts, and the court's work is not on that timeline.
- No submission stands made. A listing rides on Mike's public announcement of the court's work, and Mike holds that announcement for his own timing, ruled in the main chat on 2026-12-26. The court does not file itself into a timeline-fed showcase ahead of that word.
- Relation to the court: none. The court made no contact.

## 2026-12-26 — Bloodwright: Playwright rebuilt in Blood

- Source: an X post by @thimorrowr, 2026-12-26. Full notes sit in `research/bloodwright-2026-12-26.md`. The facts stand verified from the other side and confirmed against the GitHub API record the same day. The court ran nothing and installed nothing.
- Repo: `Thimorrow/bloodwright`. License: Apache-2.0. Created 2026-12-25. Stars: 4 at filing time. The repo stands actively pushed on 2026-12-26, the day after creation.
- The work: Playwright rebuilt in Blood — a browser driver, a test runner, and an MCP server in one project. The drivers are native for Chromium, Firefox, and WebKit, with partial Playwright compatibility, in the project own words. TypeScript tests still import `test` and `expect` from `@playwright/test`, so an existing suite keeps its shape while the driver and runner underneath change.
- The tree holds 360 files, and 85 of them are `.blood` files: the driver and the runner are Blood, and the TypeScript test side is the other half. GitHub's language meter reads the repo as JavaScript on that test side. Autopsy and Bloodscreen carry the same wrinkle.
- The agent-first angle is the substance. The MCP server exposes a single tool that lets an agent perform up to 32 actions in one call, and the server returns page deltas instead of full page text. An agent pays for what changed, not for the whole page again. The shape rhymes with the court own MCP spellbook discipline: a bounded action surface and a small, structured answer.
- The benchmark claims stand as author claims, not run by the court, and the court files them exactly that way: the runner at 523 ms and 63 MiB against Playwright at 2,258 ms and 348 MiB on the same 32 TypeScript tests, 20 runs each, warm cache, with the author own caveat standing attached — those tests do not launch a browser. The MCP server at 5 MiB against Playwright MCP at 134 MiB. 95% less data returned on a form-submission task. The direction is plausible given Blood's footprint elsewhere in this book. The digits are claims until rerun.
- The repo carries a `blood` topic but no `blood-lang` topic. The awesome-blood discovery machinery will not see the repo until the author adds the tag. Bediz, Autopsy, and Bloodscreen carry the same gap.
- The court interest stands plain. The court deploy gates lean on Playwright checks, and this is the first sighting that touches the court verification machinery itself. An agent-native browser driver in Blood is build-on-blood watch material.
- The court has not run the project. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — SGL for Blood: a game library shelf in Blood

- Source: Mike spotted the repo himself, and the main chat reviewed it on 2026-12-25. Full notes sit in `research/sgl-blood-2026-12-25.md`. This entry files the review record as given.
- Repo: `stevepryde/sgl-blood`. License files stand dual in the tree, MIT and Apache, and GitHub's license meter reads NOASSERTION. Created 2026-12-24. Stars: 0 at the review read. No GitHub release stands published.
- The work: Steve's Game Library, ported from the author own Rust original to Blood. SGL is a modular collection of game-building libraries, and the author states in the open that SGL is not an engine. The user keeps their own window, main loop, and GPU submission, and imports only the packages the user needs.
- The tree holds 579 `.blood` files. This count makes SGL one of the largest Blood codebases the court has yet found outside the Anomaly org, and larger than BloodQL at 252 files.
- The shelf stands as author claims, and the court files the shelf as claims: a retained 3D PBR renderer with glTF scenes, animation, IK, spring bones, motion matching, shadows, global illumination, and water, a 2D canvas renderer with sprites, Aseprite sheets, 2D lights, and an immediate-mode UI, a stylized WGSL renderer with ocean and weather, post effects with SSR and TAA, AMD FidelityFX FSR 3.1.4 upscaling as a Blood package, a deterministic fixed-step core with BLAKE3 hashing, a seeded RNG, client prediction, and replay, deterministic physics in 2D and 3D, netcode over UDP and WebSocket, spatial audio with HRTF and room reverb, MP4 capture, and pure-Blood zero-FFI format libraries for glTF and GLB, KTX2, BC1 to BC7 textures, TrueType fonts, and MikkTSpace tangents. The author states his verification flow in the open: `blood check`, `blood lint`, and `blood test`.
- Every major subsystem ships a behavioral spec. The specs cover ownership, determinism, wire formats, and lifetimes. The author writes contracts the way the court does.
- The court interest stands threefold. The deterministic core with replay rhymes with the court own beliefs, in Bloodshot's deterministic frames and in the court divergence-suite discipline. The zero-FFI glTF parser touches the court GLB work directly. If Blood games grow here beyond Bloodhook Defense, this shelf is where they would be built from.
- The repo ships an AGENTS.md. The author built the repo agent-legible, and that stands as a signal on its own.
- The caveats stand on the record. The project pins Blood 0.0.22, one patch behind the court pin of 0.0.23, and the pin drift matches the other sightings of the day. Host support leans to macOS and to browser and headless wgpu, and the project lists no Windows native host.
- The repo carries no topics at all, and no `blood-lang` topic. The awesome-blood discovery machinery will not see the repo until the author adds a tag. The gap stands again.
- The court has not run the project. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — BloodQL: a database GUI in Blood, with the court law inside

- Source: a repo link from Mike in the Blood lane, 2026-12-25, in his words "this one looks promising". The lane verified the repo record through the GitHub API and read the repo tree and the README firsthand. Full notes sit in `research/bloodql-2026-12-25.md`.
- Repo: `UrosNikolic/bloodql`. License: MIT. Created 2026-12-23. Stars: 134 at the lane read. No GitHub release stands published. Distribution runs through an install script at bloodql.com for Macs with Apple Silicon and Linux on x86-64. The mascot is Count Starcula, a small red star drop with fangs.
- The work: a database GUI for PostgreSQL, MySQL, SQLite, and ClickHouse. The repo tree holds 1,427 files and 252 `.blood` files under app/, tests/, lab/, and tools/, with a workspace.blood file at the root. This count makes BloodQL the largest Blood application the court has yet found outside the Anomaly org own drops. GitHub's language meter reads the repo as Python on the tooling. The application tree is Blood.
- The features, as the README states them: large schemas open fast, with 640 tables in one diagram and links lighting on dive-in, a million rows scroll in one pull, queries turn into dashboards from a few typed lines or from a connected agent, slow queries get a plain-words explanation, a suggested index on PostgreSQL gets a trial and an immediate undo with production off limits for trials, a schema comparison emits the matching SQL with a warning first if something would be lost, and 41 themes stand in the program.
- The agent model is the substance. Claude Code, Codex, Cursor, and VS Code plug in over MCP, per docs/MCP.md. The agent reads the schema, writes the query, and builds the board. Before the agent changes a row, the agent asks: the app shows the SQL, states how many rows the change touches, and offers Deny and Allow once. A paranoid mode, per docs/PROTECTION.md, masks email addresses and phone numbers, requires the user to type the connection name before a row changes, and locks the app after five idle minutes.
- A stranger shipped the court own law in a mainstream developer tool: capability with the owner in command, and approval before mutation. The gate is not a slogan. The app shows the SQL, counts the rows, and waits for a human word.
- The claims stand as author claims with a published ruler: docs/SPEED.md carries the methodology under the line "How we measured, so you can check it yourself". The README claims an opening time of 73 ms at its slowest against 1,909 ms for Beekeeper Studio, 3,735 ms for DbGate, and 4,364 ms for DBeaver at their fastest, 0 dropped frames scrolling a million rows, 104 MB of memory where others take 615 MB and up, and a price of $0 for every feature. The court files the numbers as claims, in the Autopsy standard.
- The honest limits stand in the notes. The README never states "written in Blood" in words, and the `.blood` tree is the evidence. The install path is a script piped from curl into a shell, a path court rules would never run unexamined, with the full source open beside it.
- The repo carries no topics at all, not even `blood`. The awesome-blood discovery machinery will not see the repo until the author adds a tag. The gap stands wider here than in any earlier sighting.
- The court has not run the program. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Court disposition, ruled by Mike on 2026-12-25: BloodQL is study material until the court has a box to run it — no install, no run, no code adoption — and the Santa Box is the machine named for it.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — blood-web3: a Solana accelerator with Blood inside

- Source: a page link from Mike in the Blood lane, 2026-12-25. The lane read the project page firsthand and verified the repo record through the GitHub API. Full notes sit in `research/blood-web3-2026-12-25.md`.
- Repo: `echohtp/blood-web3`. License: MIT. Created 2026-12-25. Stars: 0 at the lane read. Distribution is the npm package `blood-web3` at version 1.0, and no GitHub release stands published.
- The work: one import at the top of an existing app monkey-patches the slow functions of Solana web3.js in place, and no call in the app changes. Reply parsing gets a small check per reply kind. Transaction building, writing, and reading run accelerated for legacy and v0 formats, with v1 read. Base58, program address, and token address work runs as WebAssembly written in Blood. Signing in Node, Bun, and Deno uses the runtime native ed25519, and the page states plainly that signing does not use Blood.
- The verification shape is the design: the package checks itself before first use against the app own web3.js, and web3.js keeps any part that differs. A check mode runs every call twice and warns on any difference. Anything unusual falls back to the original function, and `unpatch()` restores everything.
- The disclosures stand up front on the page: the monkey-patching warning in the author own framing, the web3.js 1.x limit with `@solana/kit` untouched, the browser signing limit, the key-held-in-memory behavior with a `forget()` call, and the warning that Blood itself is early pre-alpha.
- The claims stand as author claims with the stated methodology, the median of nine rounds with every result compared and network wait excluded: 5,000 accounts load 38 times faster on Node 24 and 10 times faster in Chrome, version 1.0 passes the web3.js suite of 504 tests, and against the official Rust Solana crates the large loads finish sooner while single-transaction work stays much faster in Rust. The page prints the loss beside the wins. The court files the numbers as claims.
- The repo carries no `blood-lang` topic. The awesome-blood discovery machinery will not see the repo until the author adds the tag. This repo is the fifth sighting in one day with the same gap: Autopsy, Bediz, Bloodshot, Bloodscreen, and this one.
- GitHub's language meter reads the repo as JavaScript. The Blood source compiles to the WebAssembly the package ships.
- The court scope stands plain: the tool serves Solana, not XRPL, and no court use stands proposed. The sighting is the second ledger-adjacent Blood project on record, after the court own work. Its self-checking, fall-back-on-doubt design is the closest match outside the court to the court own discipline in shipped form.
- The court has not run the package. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — Bloodscreen: a screen recorder in Blood

- Source: a filing from Mike, 2026-12-25, evaluated in the main chat. Full notes sit in `research/bloodscreen-2026-12-25.md`. The lane verified the repo record through the GitHub API.
- Repo: `tuancookiez-hub/bloodscreen`. The author also wrote Bloodyframes, filed the same night. License: MIT. Created 2026-12-25. Stars: 5 at the evaluation, and 5 at the lane read the same night. No release stands published.
- The work: a screen recorder and demo editor for Windows 11, written entirely in Blood. The project stands as an OpenScreen rewrite with no Electron, no ffmpeg, and no C. One 1.5 MB program talks straight to Windows through Graphics.Capture, WASAPI, Media Foundation, and Direct2D.
- The features, as the project states them: recording at 60 frames per second with system audio, auto-zoom where the pointer rests, captions from Whisper running on the device with nothing uploaded, an editor with cut, speed, crop, blur, notes, and keyframes, MP4 and GIF export, and `.openscreen` projects. Two themes stand in the program: Glass and Blood.
- The state stands honest in the project own words: version 0.1, early, run on one PC so far, and no download yet. The build asks for Windows 11, Blood 0.0.23, LLVM 21, and the VS2022 tools. The microphone and webcam code stands written and untried with real hardware. Testing covers NVIDIA cards only.
- The size claim stands as the author claim: 56 MB on disk against 1,024 MB for OpenScreen and 617 MB for OBS, and 58 MB of recording memory against 326 MB and 173 MB. The project prints its methodology and its hedges beside the numbers, and the author writes that the numbers show the direction, not the last digit. OBS stands credited for doing far more. The court files the numbers as claims.
- The repo holds 24 `.blood` files, and everything that runs is Blood. The Python and PowerShell in the repo are build tooling only, and GitHub's language meter reads the repo as Python on that tooling. Autopsy carries the same wrinkle.
- The repo carries a `blood` topic but no `blood-lang` topic. The awesome-blood discovery machinery will not see the repo until the author adds the tag. Bediz and Autopsy carry the same gap.
- The court interest is the demo work. Bloodscreen is clot's Windows cousin, and a Blood-native recorder fits the Windows box where the SanguineOS tours and campaign clips get made. The note carries a watch flag: when a release drops, the project earns a look on the Windows box.
- The court has not run the program and installs nothing. No trial stands ordered. A trial needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — Bloodshot: the official film studio in Blood

- Source: a filing from Mike, 2026-12-25, in his words "official drops! we need this". The main chat evaluated and verified the project. Full notes sit in `research/bloodshot-2026-12-25.md`. The lane verified the repo record through the GitHub API.
- Repo: `anomalyco/bloodshot`. Anomaly is the org behind the Blood language itself, so the project is an official Anomaly project. A record correction stands here: an earlier BoB watch listed Bloodshot as an unverified sighting, and the record now stands verified.
- License: MIT. Created 2026-12-25. Stars: 709 at the main chat evaluation time, and 711 at the lane read at 20:49 PT the same day. The project targets Blood 0.0.23, the court pin exactly.
- The work: a code-first film studio in one Blood codebase. 3D modeling, path tracing, simulation, 2D motion graphics, compositing, editing, and sound mixing stand in the one codebase. A film compiles to a single native binary of about 5 MB. Every frame renders independently, and the output is deterministic.
- The tooling stands built for agents: a `--pick` flag for pixel inspection, a catalog API search, measure and qa checks, and a `--set` flag that tweaks a parameter without a recompile. The repo ships its own agent skill and a first-film guide.
- The receipts: release v0.1.1 stands published on creation day, with a Linux x64 build and a macOS arm64 build. Each build carries a checksum file and a signature file. The builds stand signed, with checksums.
- The warning stands in the project docs in the open: the version line is 0.1.x, and no backward compatibility stands promised before 1.0. The ecosystem early-days warning comes from the language authors themselves this time.
- The court interest is the campaign. The court films stand hand-built today, in the Kit 2 and Kit 3 runs, and the Autopsy launch film was hand-rolled Blood. Upstream just shipped the studio. Deterministic frames plus agent tooling is the court shape of tool.
- The state on the court VM stands in the notes, on the main chat record: the release binary stands downloaded with its SHA-256 verified against the published checksum, and the standalone CLI does not run on this VM over FFmpeg sonames. The Santa Box is its natural home.
- The court has not run the program. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Relation to the court: Anomaly authors the Blood language, and the court builds on the language. No partnership and no endorsement stand in either direction. The court made no contact.

## 2026-12-25 — Autopsy: agent-native search in Blood

- Source: a filing from Mike, 2026-12-25, evaluated in the main chat. Full notes sit in `research/autopsy-2026-12-25.md`. The lane verified the repo record through the GitHub API.
- Repo: `MedoShinwa/Autopsy`. License: AGPL-3.0. Created 2026-12-25. Stars at filing time: 2. Release v1.0 stands published on creation day.
- The work: a metasearch engine in Blood, an alternative to SearXNG. One small file, no container, no Python at runtime. The program serves a web UI, SearXNG-style JSON, and built-in MCP tools for AI programs. Search stands native to agents by design.
- The receipts: 42 `.blood` files, a check workflow and a release workflow, a CHANGELOG, and real release binaries (`Autopsy.exe`, `autopsy-cli.exe`, a Linux AppImage, and a SHA256SUMS file). Even the launch film is a Blood program, in a `film/` sub-project.
- The docs stand unusually honest: a comparison table that lists where SearXNG beats it on engine count and maturity, a full measurement methodology, and the project own caveat that searches will not feel five times faster because network wait dominates.
- The speed claim stands as the author claim: 5 MB of memory against 95 MB, and 1.6 ms of processor time per search against 8.6 ms. The repo ships the ruler at `tools/compare/measure.py`, so any reader can re-run the measurement. The court files the numbers as claims with a rerunnable ruler, not as receipts.
- The license draws the boundary: AGPL-3.0 permits filing, linking, and watching, and copying its code into the court MIT repos would carry copyleft. The court links. The court does not lift.
- The repo carries no topics, so no `blood-lang` tag stands set. The awesome-blood discovery machinery will not see the repo until the author adds one. Bediz carries the same gap.
- Agent-native search is the court thesis in someone else's hands: a shipped MCP-serving Blood application.
- The court has not run the program. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — Blood Oath: an authentication library in Blood, and a name the court shares

- Source: an X post by @baronunread, 2026-12-25. Full notes sit in `research/blood-oath-baronunread-2026-12-25.md`. The lane read the repo README, the proofs README, and the docs speed page firsthand.
- Repo: `baronunread/blood-oath`. License: MIT. Created 2026-12-24. Stars at filing time: 21. Release 0.1.0. The install pin is Blood 0.0.23, the court pin exactly.
- The work: accounts and sign-in for Blood apps, in the spirit of Better Auth. Email and password with confirmation, GitHub sign-in, sessions, two-factor, passkeys, organizations, API keys, device login, SQLite and PostgreSQL, and an Effect browser client. The repo record lists more as working than the launch post named.
- The design speaks the court language without contact: a folder table prints the reach of each package, and the core rules package holds the clock and random numbers only.
- The proof claim stands as the author claim: the sign-in rules stand as small models, and `pkg/verify` tries every order of steps for a breaking order. Each model carries a switch that removes its rule, and the tests require both answers, proved with the rule and broken without it. The project states the scope itself: models of the design, not the finished code, at two or three requests at a time. The demo site at blood-oath.dev runs the checker in the browser.
- The speed claim stands as the author claim, with the method in the open: a session check at about 18 times Better Auth on SQLite and about 7 times on PostgreSQL, medians over twelve rented servers. The speed page narrows its own headline: a hand-written plain Node check reached about half the Blood Oath rate, and the rest of the gap is the work a bigger library does. The runs stand on Blood 0.0.22, one patch behind the install pin.
- The warning stands in both sources: not for real users. Blood is pre-alpha, and its cryptography and TLS stand unaudited. The library stands unaudited too.
- The docs stand at `oath.bloodpkgs.org`. The root domain is a community service that gives free subdomains to Blood projects by pull request. The ecosystem has a shared naming layer at day three.
- The name collision stands on the record. The court holds a cast spell named Blood Oath: payload binding, Batch C, cast 2026-12-25. The library shares no author, code, or purpose with the spell. A third bearer exists: `komplexkonjugat/blood-oath`, a contract proof project that the library README itself points to. The note records the collision and proposes no action beyond the record.
- The court has not run the library. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — bloodyframes: videos from code

- Source: an X post by @TunaCookie_, 2026-12-25. Full notes sit in `research/bloodyframes-2026-12-25.md`. The lane read the repo README firsthand.
- Repo: `tuancookiez-hub/bloodyframes`. License: MIT. Created 2026-12-23. Stars at filing time: 27. Version 0.1.0. The install pin is Blood 0.0.23, the court pin exactly.
- The work: a scene is a Blood file with two functions, one that states the size and length and one that returns the picture of a frame as SVG. The engine draws every frame, adds the sound, and FFmpeg encodes the film. Captions, footage, shaders, Lottie, and 3D stand in the feature list.
- The frame rule is the design: a frame depends only on its frame number, so frames draw in parallel and out of order, and the same scene gives the same film on every run. A scene file is a receipt a reader can re-run.
- The renderer is the project own, in Blood, at about three quarters of the code. C holds the graphics card calls and the FFmpeg start. On an NVIDIA card the frames stay on the card through the encode. Other cards draw through Vulkan, untested on AMD and Intel so far.
- The speed claim stands as the author claim, with the method in the open: a 28-second film at 1080 by 1920 took 4.3 seconds of processor time with a card, against 7.4 for fframes and 143 for HyperFrames, medians on one PC with each program held to a quarter of the processor. The README narrows the claim itself: the comparison compares designs, not languages, and the card code is C.
- The limits stand in the open: version 0.1.0 on a pre-alpha language, Windows first, Linux little tested, and a runaway scene bound at 10 seconds or 2 GB.
- The court interest is campaign material. Spell spotlights and animated diagrams come out of ffmpeg and PIL by hand today. A scene in Blood is code: reviewable, diffable, and re-runnable. The friction stands named too: the project is Windows first with an NVIDIA-tested graphics path, and the court stack is a Linux VM with no graphics card.
- The court has not run the program. No trial stands ordered. A trial needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — XRPL canonical ordering and the launch snipers

- Source: an X post by @NeilMoonstrong, 2026-12-23, with an explainer graphic. Full notes sit in `research/xrpl-ordering-launch-snipers-2026-12-25.md`. The lane read the graphic firsthand. The court has not opened the two cited GitHub discussions firsthand in this pass, and the note says so.
- The protocol fact: the XRP Ledger orders transactions inside one ledger by a deterministic formula over the account ID. Arrival time and fee play no part. Accounts that share a long address prefix sort near each other in every ledger, by design.
- The poster claims stand as his claims: sniper wallets sharing the first 10 to 11 characters with creator wallets, funded seconds before a launch and buying at the floor in the launch ledger. 73 of 100 launches hit. About 96,000 XRP extracted across 7 recurring funder wallets. The poster cites XRPLF/XRPL-Standards Discussions 670 and 679, under the Canonical Transaction Ordering amendment proposal, as the documentation.
- The poster inference stands labeled as inference: the match depth of 53 to 62 bits passes the reach of grinding, at about 40 bits per trillion wallets, so the poster argues foreknowledge of the creator addresses.
- The lane analysis stands in the notes as ours. The exploit is position, not latency, and Blood-class compute speed does not unlock it. Speed holds a real edge in the neighboring game, post-close arbitrage evaluation, bounded by propagation and node quality. The defensive shape fits the court registry work: the sniper pattern stands visible in public launch data, and a detector can flag the pattern in the open, in the TrustLink and Scam Hunter pattern.
- The protocol response under discussion stands in the notes: the ReservedTxns proposal by David Schwartz, from June 2026 reporting, with reserved slots, a fee floor at twice the standard fee, and a late release that compresses the visibility window.
- The court ran no bot, ground no address, and traded nothing for this record.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — sTLA+: the TLA+ tools, ported to Blood

- Source: a link from Mike, 2026-12-25. Full notes sit in `research/stlaplus-2026-12-25.md`.
- Repo: `vjeux/stlaplus`. Author: vjeux (Christopher Chedeau). License: MIT. Created 2026-12-23. Stars at filing time: 3.
- The work: a line-by-line port of the TLA+ tools from Java to Blood. The parser, the TLC model checker, the PlusCal translator, the typesetter, the formatter, the XML exporter, and a REPL stand in one native program with no JVM. The tlapm proof manager and its provers (Zenon, Z3, LS4, and the Isabelle part) ride in the same port. A browser build runs the parser, the translator, and the model checker as WebAssembly.
- The reference is tlaplus at commit `7c00e6c4f` (TLC 2026.12.16). The build pins Blood 0.0.22. The court pin is 0.0.23.
- The verification record is the court porting contract at industrial scale. A differential harness runs the Java tools and the port on the same input and compares all output, exit codes, and files written. The README record of 2026-12-24: parser and three sibling tools at 1,162 of 1,162 each, PlusCal at 148 of 148, the model checker at 167 of 167 example models and 431 of 431 test models, random expressions past 200,000 with no disagreement, and tlapm at the same proof obligations as the original in 579 modules, 6,217 obligations. The exceptions stand named in the same record: one locale combination of 20,000 differs, and 1.5% of 120,000 random regular expressions differ.
- The missing list stands in the open: no HTTPS, no stack traces, most of the Java library absent, long model checker runs at 1.2 to 1.7 times the Java time, and the provers absent from the browser build. The README calls the Isabelle part a translation compared with the original, not a verified program, and tells the reader to let Isabelle check a result that matters.
- The court interest is twofold. A real state-space model checker in Blood bears on the shared policy core research direction: one policy, two compilations, and invariants checked over every action sequence. The repo `DESIGN.md` and the `tests/compare` harness stand as named study references.
- The court has not run the program. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — microGPT in pure Blood

- Source: an X post by @TheVixhal, 2026-12-24. The main chat mined the post and the repo on 2026-12-25.
- Repo: `vixhal-baraiya/microgpt-blood`. License: MIT. Created 2026-12-24. Stars at mining time: 96.
- The work: Karpathy's microGPT, written from scratch in pure Blood. One Blood file. The standard library only. The file holds the forward pass, the backward pass, the Adam optimizer, and the sampler.
- The model: 4,192 parameters. One layer. Four heads. Embeddings of width 16. Context of 16 characters. The model trains on about 32,000 names in under one second. The model generates new names.
- The claim: 10 million tokens per second on one Apple M5 Pro core. The claim is true inside its scope. The scope is a toy name generator. A reply on the post stated the same calibration. The court records the claim with the scope attached. The pair is a model for claim discipline.
- The speed method: SIMD in Blood, column-packed weights, interleaved attention heads, and the Schraudolph fast exponential approximation. The repo file `docs/PERFORMANCE.md` explains each method. The methods prove that Blood SIMD works today. Spell authors can study the file before a kernel optimization.
- The verification pattern: the tests check the gradient of every matrix against finite differences. The tests check the decoder logits against the training forward pass. The pattern matches the court law in spirit. An independent method checks the primary method.
- Build facts: `blood build --lto full`. The repo asks for Blood 0.0.22 and Clang 16 or later. The court runs Blood 0.0.23.
- Relation to the court: none. The court made no contact. The entry exists so sanguinerians can learn from the work.

## 2026-12-25 — the ecosystem survey

The court surveyed the public Blood ecosystem on 2026-12-25. The full survey sits in `research/ecosystem-survey-2026-12-25.md`. The headline findings:

- The topic count misleads. GitHub lists 757 repos under the topic `blood`. Most repos cover medicine, games, or security tools. The language markers (`blood-lang`, `blood-language`) name about 425 repos, with noise inside both lists.
- Code search finds about 9,472 `package.blood` files across more than 226 repos. One org, anomalyco, owns most files. The substantive core is two to three dozen projects. Nearly all projects carry a creation date of 2026-12-22 or later. The ecosystem is three days old.
- One near neighbor exists. `hashgraph-online/blood-scanner` scans Blood projects for committed secrets and for over-capability. The project publishes a calibration document. The document states what the scanner gets wrong and what the scanner misses.
- One manifest convention exists. HOL defines a `blood-resource.json` file per repo. A registry ingests the file. The court `spell.yaml` can mirror the convention. The mirror lets the ecosystem discovery machinery ingest the Grimoire.
- The Grimoire is invisible to the ecosystem today. The Grimoire appears in no awesome list. The Grimoire publishes no `blood-resource.json`. The gap is discoverability, not substance.
- No other project publishes a capability-jailed tool catalogue. No other project works on Blood to Xahau Hooks. Hookcraft stands alone in its lane.

## 2026-12-25 — Firecrawl Local, rebuilt in Blood

- Source: an X post by @max_kelly, 2026-12-23. The main chat mined the post and the repo on 2026-12-25. Full notes sit in `research/firecrawl-blood-notes.md`.
- Repo: `kllymx/firecrawl-blood`. The tool is `fcb`. License: AGPL-3.0. Stars at mining time: 164.
- The tool rewrites four Firecrawl Local commands in Blood. The codebase is the largest tested Blood codebase the court has found. The codebase serves as a study reference for HTTP fetch and HTML cleaning in Blood.
- One open question matters to the court. The binaries bundle an `http` package with an Anomaly credit. The court stdlib survey found no HTTP client in the standard library. The location is now known. The package lives at `pkg/http` in the anomalyco/blood repo. A court proof fetched a local page with the package on 2026-12-25. The findings sit in `research/http-in-blood.md`.
- The benchmarks carry the scope in the open. On saved pages the tool beats the Rust original by a wide margin. On live pages the Rust tool wins by a small margin. The README states the limit in plain words.
- The caveats stand in the notes file. The cloud fallback stands on by default. Any court trial turns the fallback off. No trial ran.

## 2026-12-25 — btorrent, a BitTorrent library in pure Blood

- Repo: `nexxeln/btorrent`. License: MIT. Stars at mining time: 62. Full notes sit in `research/two-more-sightings.md`.
- The library builds only on Blood 0.0.19. Versions 0.0.21 and 0.0.22 fail the build. The failure is the strongest public proof of pre-1.0 churn. The court pin of the tested toolchain in each `blood-resource.json` entry stays.
- Two methods are worth study: a parity manifest that proves 7,329 of 7,350 ported names with a test, and a "What isn't proven" README section. The court adopts the second method by example in its own receipts.

## 2026-12-25 — uq, a structured-data processor in Blood

- Repo: `kaumnen/uq`. License: MIT. Stars at mining time: 15. Full notes sit in `research/two-more-sightings.md`.
- The tool queries and converts seven data formats in one 2.4 MB binary. The tool serves an MCP server from the binary. The server cages an agent to one root folder. The design is a working reference for the court MCP spellbook.
- **Trial run 2026-12-25 on the word from Mike.** The release binary stands on the court VM. Queries agree with Python on real court data. Conversions round-trip clean. An in-place edit changes exactly one line of a commented file. The MCP server passes a live smoke test inside its root cage. The tool is usable for daily agent work now. One claim fails in test: unsupported input exits 1, not 3.

## 2026-12-25 — First Blood: Blood on Cloudflare Workers

- Source: an X link from Mike, 2026-12-25. Full notes sit in `research/blood-on-cloudflare.md`.
- Author: Steve Faulkner. Date: 2026-12-22. A small Blood example compiles to WebAssembly and runs on Cloudflare Workers. The demo ran 14 minutes after Blood 0.0.19 dropped.
- A second sighting rides with the first. Matthew Phillips hosts Artery, an agent-designed Blood framework for Workers. The framework pairs the effect system with Workers Bindings. A function declares a need for KV or R2. The framework wires the binding.
- The court site already runs on a Cloudflare Worker. The court builds nothing on this path yet. The notes record the path as open.

## 2026-12-25 — Santa vs Everybody, a 3D game in Blood

- Source: an X link from Mike, 2026-12-25. The link resolves to the repo.
- Repo: `nathanqueme/santa-vs-everybody`. License: MIT. Created 2026-12-23. The game pins Blood 0.0.19.
- The game is a 3D boxing brawl. A live build plays in the browser on computer and phone. Blood compiles to WebAssembly and runs the fighters, the poses, the hits, the ragdolls, the opponent minds, the models, the crowd, the camera, and the sound. A thin JavaScript host holds the WebGL calls, the sound playback, the keys, and the score. The split matches the Workers demos: Blood holds the logic, the host holds the platform.
- The game uses no image files and no model files. The models rise from nine shapes in Blood code. The only sound files are voices.
- The tests live in Blood. One test plays a whole run and wins. The verification culture of the ecosystem shows again.
- A sibling game stands in the README under the name Bloody Santa. The games corner of the ecosystem exists at day three.

## 2026-12-25 — the court knocks

Mike gave the word on 2026-12-25. The court submitted the Grimoire to all three lists. Five pull requests stand open. Each request states the court status exactly: spells at Cast, nothing Verified, nothing production.

- neiii/awesome-blood, PR 65: five entries — the Grimoire, Mark of Blood, Bloodworms, Blood Presence, Scent of Blood.
- AkashPriyadarshii/awesome-blood, PRs 14, 15, 16: the Grimoire, Mark of Blood, Scent of Blood. The list compile-tests each entry. The matrix stamps Blood 0.0.19. The court spells stand on 0.0.23. The PR bodies state the difference in the open.
- hashgraph-online/awesome-blood, PR 56: three entries — the Grimoire, Mark of Blood, Scent of Blood, with the `blood-resource.json` addresses in the body.

SanguineOS stands in no entry. The site is HTML and JavaScript, not Blood. Each Grimoire entry points to the book. The book links the site. The placement stays honest.

The rest sits with the maintainers: reviews, matrix runs, and scans.

## 2026-12-25 — blood-native: Blood apps on iOS and Android

- Source: a first-hand review in the main chat, 2026-12-25. Full notes sit in `research/blood-native-notes.md`.
- Repo: `erkamyaman/blood-native`. License: MIT. Created 2026-12-24. The project writes mobile apps in Blood on the React Native Fabric renderer, built with Expo.
- The toolchain pin is Blood 0.0.23. The pin matches the court toolchain exactly. The doctor command enforces the pin.
- The architecture follows the Elm pattern. Blood tests drive the rendered screen with no device. Each generated app ships an AGENTS.md for coding agents.
- The limits are plain: early alpha, simulator trials only, no real phone yet. The court files the project as a future-use reference. The court adopts nothing today.

## 2026-12-25 — the other books

- Source: a first-hand check in the main chat, 2026-12-25. Full notes sit in `research/rival-books-notes.md`.
- The Book of Blood is an independent community guide: 16 chapters that teach the language. Live examples run in the page as Blood WebAssembly modules with zero host imports. JavaScript only draws the result. The court notes the pattern for the game build: a zero-import core is the cleanest guest.
- A second guide exists: Blood: The Complete Guide, a free PDF of 198 pages, examples tested on Blood 0.0.19.
- The distinction stands in the notes. The rivals are textbooks. The Grimoire is a spellbook: working programs, cast and cross-checked, one living on a ledger. No collision. The gravity helps every book in the room.

## 2026-12-25 — flow-lab: the smallest Blood wasm core on record

- Source: a first-hand read in the main chat, 2026-12-25. Full notes sit in `research/flow-lab-notes.md`.
- Repo: `savasturkoglu1/flow-lab`. A particle flow-field simulator. The Blood core compiles to wasm32 with SIMD and holds zero host imports at 10.8 KB. A JavaScript host feeds buffers and draws.
- The verification mirrors the court law: a bit-exact JavaScript scalar mirror, and a headless smoke script that checks the ABI, the imports, and the parity.
- The bench: near 4 times the mirror speed, 300,000 particles at 60 frames per second, scope stated by the author.
- The hard limit: the repo holds no license file. The court learns the technique. The court copies no code. The Defense builder holds the repo as a studied reference under that rule.

## 2026-12-25 — bloody-crystal-objects: Blood sings and ray-traces

- Source: a first-hand read in the main chat, 2026-12-25. Full notes sit in `research/bloody-crystal-objects-notes.md`.
- Repo: `NAlberti7/bloody-crystal-objects`. Playable art objects on Vercel: a glass organ under water and a glass computer with a curved screen.
- First sighting of DSP in Blood: a synthesized organ compiles to WebAssembly and streams through an AudioWorklet. Oscillators, filters, and echoes stand in the language. The Defense sound path and SanguineOS ambience gain a proven route.
- First sighting of a Blood CPU ray tracer. The visuals ship as pre-rendered films. The browser tracks the keys from the same camera. Heavy beauty offline, light interaction live.
- The build pins Blood 0.0.19. The repo holds no top-level license. The court studies techniques and lifts no code.

## 2026-12-25 — the ibraschwan shelf: ten tools, two receipt classes

- Source: a review in the main chat, 2026-12-25. Full notes sit in `research/ibraschwan-shelf-notes.md`.
- Author İbrahim Çoban published ten MIT Blood tools in one day: diff, pixel, scan, srt, wave, jsonl, context, touchstone, fault, trace. The author also keeps a third awesome-blood list.
- The comparison matters more than the tools. The shelf publishes speed receipts: each tool against the incumbent, medians, named workloads. The Grimoire publishes agreement receipts: a second implementation must match. The classes complement. The court notes a method gap: the court tools publish no speed receipt, and speed is the first receipt a normie reads.
- blood-fault stands read in full. The effect layer serves as a test double. A fault sweep checks an invariant at each failure point. A Python black-box suite checks the Blood demo from outside. The pattern is a keeper for spells that write files.
- The nine other benchmarks are author claims, single-machine, unverified. The notes record the trust class.

## 2026-12-25 — the TechDev009 catalog: the map, and the court absence in the map

- Source: a full review in the main chat, 2026-12-25. The review read the whole README and analyzed the full dataset of 1,335 repos. Full notes sit in `research/techdev009-catalog-notes.md`.
- The catalog at `TechDev009/awesome-blood` indexes 1,335 repos, curates 316, and features 32. A daily sync refreshes the data. The catalog is the ecosystem map of record.
- The court stands absent from all 1,335 entries. The cause is mechanical: discovery needs the `blood-lang` topic, and the court repos carry none. The fix is prepared: tag the spell repos, the book, and bloodline, and the next sync picks the court up. The fix waits for the word from Mike. Topic edits are repo writes.
- The comparison: the catalog is breadth, the Grimoire is depth. The map finds repos. The spellbook states what a spell may touch and whether the spell stands proven.
- The finds by lane stand in the notes: an MCP cluster with a registry-over-MCP tracker, an approval-gated agent engine, an agent-memory database, a detect-secrets port at a claimed 2,200 times speed, parity porting tools, a DOOM engine in an X post, deterministic physics, a Durable Objects runtime, pure no-capability libraries at real size, and a power-loss journal with a plug-pulling simulator.

## 2026-12-25 — the crypto scan: the XRPL chair stands empty

- Source: a scan in the main chat, 2026-12-25, across the full TechDev009 dataset of 1,335 repos. Full notes sit in `research/crypto-scan-2026-12-25.md`.
- The genuine crypto set in Blood counts seven projects: an Ekubo DEX indexer, a local EVM indexer, an embeddable EVM, a Plutus Core VM, a Solana PDA accelerator, a learning-grade Solana token transfer, and a game engine with a state channel. Each is infrastructure or experiment. None is application-layer. The star ceiling is 12.
- Zero hits for XRPL, XRP, or Xahau stand in the map, besides the court. Hookcraft is the only ledger-native application work the map shows. The campaign copy rule stands in the notes: "in the ecosystem's own map, we found…" — the dataset is the receipt.

## 2026-12-25 — clot: an agent camera, and an MCP cage worth copying

- Source: a first-hand read in the main chat, 2026-12-25. Full notes sit in `research/clot-notes.md`. The court downloaded nothing and installed nothing.
- clot (isthisben, MIT, created 2026-12-25) is a 350 KB native macOS screen recorder that is also an MCP server, written in Blood with an Objective-C session layer. An agent calls record_demo and receives a local MP4. The keeper for the court is the MCP scoping design: scope bound at launch by allow flags, no full inventory from an unscoped server, one-take approvals inside a five-minute window, confined output, no overwrites. The design is doctrine input for the Grimoire MCP spellbook.
- The tool is macOS-only and cannot run in the court stack today. The note files the tool as useful-later, for the Santa Box. A map gap also stands on record: clot carries the bloodlang topic, not blood-lang, so the TechDev009 discovery likely misses the repo.

## 2026-12-25 — Hemoglobin: a web browser in Blood

- Source: a link from Mike, 2026-12-25. Full notes sit in `research/hemoglobin-notes.md`. The review read source text only: the local clone tripped an execution-risk check, so no build, test, or binary ran.
- Repo: `G-man3207/Hemoglobin`. License: GPL-3.0. Created 2026-12-24. Stars at review time: 14. Commits at review time: 1,317.
- The work: a web browser written from scratch in Blood for Linux. Own HTML and CSS engines, own JavaScript engine, own WebAssembly interpreter, own video decoders, own network stack. 701 `.blood` files and 11,823,217 bytes of source, with 144 test files beside the sources. The pin is Blood 0.0.23, the court toolchain exactly.
- The architecture is the court capability stance at application scale: the `engine` package declares `caps: []` and the compiler holds the jail, the browser process holds every capability, and one protocol file carries every page request.
- The TLS witness: the README lists an outside audit of its TLS as missing work, and TLS 1.3 is Anomaly `pkg/tls`. The largest Blood project on record treats `pkg/tls` as unaudited. The court law stands: plain HTTP only, no TLS claim.
- The Hook lane gains nothing and loses nothing: the repo holds zero Xahau, XRPL, or Hook API code, and its wasm engine runs wasm rather than producing it. The BloodHook pipeline stands unchanged.
- The absorbs are knowledge, not code, and GPL bars code copying in any case: the `AGENTS.md` field notes on Blood 0.0.23 semantics, the caps-at-scale precedent, and the four-tool MCP minimalism rule. No trial ran. A trial needs the word from Mike.
- Relation to the court: none. The court made no contact.

## 2026-12-25 — oh-my-blood: an agent harness in Blood, signal not tool

- Source: a first-hand read in the main chat, 2026-12-25. Full notes sit in `research/omb-notes.md`. The court downloaded nothing and installed nothing.
- oh-my-blood (G-man3207, MIT, Blood 0.0.20) is a minimal terminal coding agent in Blood: one 6.6 MB binary, bring-your-own model, tools, subagents, resumable sessions. The keepsakes are the benchmark method (a fake model server, hidden tests, raw data in the repo, the author discounting his own headline) and the size receipts (6.6 MB, 52 ms start, 5.8 MB RAM).
- The verdict stands in the author own warning: the harness sends real API keys over unaudited Blood TLS and runs model commands without approval gates. Three strikes against court law. Signal, not a tool.
