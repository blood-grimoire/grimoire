# Research notes — the TechDev009 catalog: the ecosystem map of record

Filed 2026-12-25 from a full review in the main chat. Mike sent the repo and the site and asked for a full review, a comparison to the Grimoire, and every useful item filed. Basis: the main chat read the entire README and pulled the full dataset, data/repos.json with 1,335 entries, and analyzed the data direct.

## What the catalog is

- Repo: `TechDev009/awesome-blood`, with a searchable site over the same data. License: MIT. Stars: 9. Created 2026-12-25, 06:32 UTC.
- The index holds 1,335 repos. The curated layer holds 316 repos. The featured layer holds 32 repos.
- The claim: 36.1M deduplicated Blood lines of code across 870 builders.
- The categories count 12. The largest: CLI and System Tools 290, Libraries 238, Games 172, Desktop and Mobile 153, Tooling 130, AI and Agents 107.
- The data comes from anomalyco/blood-watch and GitHub search. A daily Actions sync refreshes the data at 06:00 UTC.
- The catalog is the biggest map of the ecosystem. The map is structured. The map outgrows the court topic survey.

## The finding about the court: absence, with a mechanical cause

Zero entries match blood-grimoire, build-on-blood, or terramike across all 1,335 repos. The cause is mechanical. Automatic discovery needs the `blood-lang` topic on the repo, plus a one-line description and a README. The court repos carry no such topic.

The fix is prepared and waits for the word from Mike: add the `blood-lang` topic to the Grimoire spell repos, the book, and build-on-blood/bloodline. The next daily sync picks the repos up. No PR. No outreach. Topic edits are repo writes, and repo writes wait for the word.

**Update, 2026-12-25:** Mike gave the word the same day. All 44 blood-grimoire org repos now carry the `blood-lang` topic (44 tagged, 0 already tagged, 0 failed; existing topics preserved). The next daily sync at 06:00 UTC picks the court up. The build-on-blood/bloodline tag stands outside the order Mike gave — that repo lives in Zee's org; the tag is a word for that house, not this one.

The curated and featured tiers are a separate door: human review through an issue submission.

## The comparison

- The catalog model is breadth: each repo the topic search finds, ranked by stars, lines, and Blood share. The Grimoire model is depth: 42 spells, each cast, tested, and cross-checked, each carrying a blood-resource.json with capabilities in plain words. The index tells a reader a repo exists. The registry tells a reader what a spell may touch and whether the spell stands proven. A map and a spellbook are different instruments. The map makes the spellbook easier to find, after the tag lands.
- The catalog word "verified" is loose. The dataset bloodShare field: 625 repos at 90 percent Blood or more, 452 repos at 50 to 90 percent, near 299 repos under 50 percent or unmeasured. The curated pages still hold strays: a "botnet, written in blood" entry, a Go tool, a Bend library. The curated 316 is the usable layer. The 1,335 is a headline.
- Snapshot skew: the catalog core-release stamp reads v0.0.22. The court toolchain stands on 0.0.23.

## Useful finds, by lane

### The MCP cluster, for the spellbook thread

- Three projects carry the name blood-mcp. AndreaGriffiths11 offers an MCP server written in Blood: 16 stars, 100 percent Blood share, MIT. jamesward offers a Bloody MCP library. scaryrawr offers blood-mcp-sdk, a native Blood MCP SDK over stdio.
- hyper-blood is a web framework. One API definition yields a web service and an MCP server.
- Necronomicon is an ecosystem tracker. The tracker sorts projects into chapters. The tracker serves the chapters to agents over MCP. The concept stands adjacent to the Grimoire spellbook server. The lane studies the design before the spellbook design hardens.

### Agents and memory

- Dracula: 24 stars, MIT. A resumable agent engine for Blood with typed tools, approval gates, and SQLite recovery. Approval gates as a language-level pattern stand square in the court cage philosophy.
- BloodDB: 79 stars, MIT. Git for local data and AI agent memory: a single-file versioned database, branches, 3-way merge, SIMD vector search, WASM. Agent-memory storage is a live theme for the court.

### Secrets

- bloody-secrets, Tooling: Yelp detect-secrets rewritten in Blood. The claim: same output, up to 2,200 times faster. The claim stands unverified. The tool is a direct LeakCheck neighbor. The difference stands for Bloodline positioning: the port chases speed and output parity. LeakCheck ground is the capability cage: Stdio-only, compiler-proven no file, env, or net, and the secret never echoes.

### Testing and tooling

- bandage: 38 stars. Dead code, unused deps, and import cycles in Blood workspaces.
- pathogen: mutation testing in Blood.
- blood-testcontainers: test containers for Blood.
- tick: local CI that pushes only on green. The court CI law stands as a tool.
- paint2blood and blood-anything: porting tools that check the port against the behavior of the original. The parity discipline, productized.

### Games, for Bloodhook Defense and Major Blood

- BLOOM: the DOOM shareware episode as a 34 KB wasm engine, playable inside an X post.
- bp: 2D rigid-body physics. The claim: same input, same bits, native and in the browser. Determinism as a feature.
- Engines: Bones, Bloody, bitey, BloodEngine. Bindings: raylib-blood.
- Audio: Soundloom and Groove extend the crystal-objects DSP sighting.

### Workers and edge

- artery: on the court radar from the Cloudflare thread.
- BLADE: a Durable Objects runtime in Blood.
- First Blood: a 51-line study of a Blood wasm module on Workers. The smallest teaching example of the pattern.

### Capability-cage libraries

- blood-hnsw: a SIMD vector index. blood-bm25: full-text search. blood-xlsx: spreadsheet read and write. Each stands as pure Blood with an empty capability list. The no-capability library style scales past toy size. The shape matches the court spells.

### Hardware

- Strata: a power-loss-safe journal for sensor readings, with a simulator that pulls the plug. Failure-simulation verification stands as the embedded cousin of blood-fault.

## The court position

The catalog is the ecosystem map of record for now. The court sends no outreach. The court installs nothing. The tagging decision came from Mike on 2026-12-25 and stands executed for the blood-grimoire org.
