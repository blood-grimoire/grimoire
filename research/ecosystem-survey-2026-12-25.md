# Blood ecosystem survey — 2026-12-25

Question from Mike: GitHub shows 700+ repos under the topic "blood". How many are
the Blood programming language (anomalyco/blood), what are those projects doing,
and how does the Blood Grimoire compare?

Method: GitHub API via the house gh-api helper. Samples: topic:blood pages 1–2
(200 of 757, relevance-sorted), topic:blood-lang totals and star ranking,
topic:blood-language totals, code search for `filename:package.blood`
(9,472 files; first ~600 results = 226 distinct repos), the anomalyco org
listing, and full README reads of the significant projects. Raw captures are in
`~/workspace/blood-deep-dive/survey/`.

## 1. The honest count

- **757** repos carry the topic `blood`. That is the headline number. Most of
  it is not the language.
- **414** repos carry the topic `blood-lang` and **11** carry `blood-language`.
  These tags are the community's own language marker, and they are the ceiling
  for the language ecosystem, not the floor: the single most-starred
  `blood-lang` repo, danielwh2/dormer (375 stars), is a Rust rendering engine
  whose primary language is Rust. The tag carries noise in both directions.
- In the relevance-sorted top 200 of topic:blood, **71** repos also carry
  `blood-lang`, 5 carry `blood-language`, 57 match a tight language pattern in
  their description, and the union with at least one language signal is
  **100 of 200 (50%)**. Relevance sorting inflates that share; the unsampled
  tail is where the other meanings of "blood" live. Anchors inside the sample
  itself: NBlood/NBlood (839 stars, a Build-engine game port),
  markwk/awesome-biomarkers (469 stars, medical), YahyaOdeh/HealthWatcher
  (269 stars, heart-rate/blood-pressure app). Description keyword counts in
  just the 200-repo sample: "donor" 11, "blood bank" 9, "game" 13, plus
  glucose/diabetes/pressure health projects and the BloodHound security
  family outside the sample.
- Code search finds **9,472 files named `package.blood`**. The first ~600
  results span **226 distinct repos**, of which 6 belong to anomalyco itself
  (the compiler repo's own stdlib and packages dominate the file count). The
  rest is a long tail of individual builders, most holding 1–3 repos.
- The curated core is small. The HOL list (hashgraph-online/awesome-blood)
  names roughly **10 third-party projects** and states it "starts small and
  authoritative" on purpose. The unvetted neiii/awesome-blood list links
  **157 distinct repos**.
- Age: the language repo was created 2026-12-12 and the first public release
  (v0.0.19) landed 2026-12-22. **Nearly every third-party repo in this survey
  was created between 2026-12-22 and 2026-12-25.** The ecosystem is three days
  old. Star counts reflect a launch-week land rush, not settled adoption.

**Bottom line:** the real Blood-language ecosystem is in the low hundreds of
repos at most, and its substantive core — multi-file, tested, documented
projects — is roughly two to three dozen. The "700+" figure counts every
meaning of the word blood on GitHub.

## 2. The real projects

| Project | Stars | Created | What it is | Notes |
|---|---|---|---|---|
| anomalyco/blood | 11,056 | 2026-12-12 | The language: self-hosted compiler, stdlib, first-party packages | Ships its own CLI tools in-repo (bawk, bdu, bfd, bgrep, bjq) and a pure-Blood verification library (pkg/verify: property, differential, model-checking). Upstream currently accepts no outside PRs. |
| samueljcook/vorma | 490 | 2023-09-20 | Full-stack web/desktop/mobile framework | The star count is real and the Blood rewrite is not: the README announces the Blood version as "coming very soon" and shows API sketches. No public Blood code yet. Oldest repo in the set by two years. |
| erkamyaman/blood-native | 228 | 2026-12-24 | Write iOS/Android apps in Blood, run with Expo | MIT. Largest shipped third-party project by stars. |
| vixhal-baraiya/microgpt-blood | 96 | 2026-12-24 | Karpathy microGPT in one pure-Blood file, std only | Blood 0.0.22, `blood build --lto full`. 10M tok/s decode claim is scoped to a 4,192-parameter toy model; PERFORMANCE.md gives median-of-9 methodology and cycle accounting. Already in our ECOSYSTEM.md. |
| orhun/batatui | 85 | 2026-12-23 | Terminal UI library, a Ratatui port | The one third-party library on the HOL curated list besides spatter. |
| 0xkernveil/BloodDB | 83 | 2026-12-23 | Single-file versioned database for AI agent memory: branches, 3-way merge, SIMD vector search | Blood 0.0.22. Ships an agent skill file. Bootstrap downloads a pinned compiler and verifies its SHA-256. Has a "Verify Everything Yourself" section with reproduction commands. |
| BenGFly/retina | 58 | 2026-12-23 | GPU path tracer written in Blood, aimed at agents that make films | Largest code size in the set (9.4 MB repo). |
| hashgraph-online/awesome-blood | 45 | 2026-12-23 | The HOL curated catalog + registry (hol.org/blood-lang) | Defines the `blood-resource.json` manifest convention and a generated `blood.json` index. Nightly scans of listed projects. |
| robzilla1738/blood-computer-use | 31 | 2026-12-23 | Agent computer-use tool for macOS: MCP server, CLI, C library, Blood package | Permission modes with human approval required by default for irreversible actions; services are swappable so tests can substitute a fake. Needs Blood 0.0.19. |
| robzilla1738/blood-transfusion | 27 | 2026-12-22 | End-to-end encrypted file transfer between two computers, short-code pairing | Written in Blood. |
| grisetio/blood-nix | 25 | 2026-12-23 | Nix packages, modules, templates, hermetic builder for Blood | The ecosystem's reproducibility/packaging lane. |
| Heman10x-NGU/blood.cpp | 25 | 2026-12-25 | LLM inference engine in Blood + Apple Metal | Created the day of this survey. |
| tryalan-ai/bpip | 19 | 2026-12-23 | A pip replacement written in Blood, ~3.7 MB native binary | Description claims 1.5x–7.1x vs uv and 23x–67x vs pip; no methodology in the description. |
| ryuzcorp/blade | 18 | 2026-12-23 | Durable-execution / Durable-Objects-style runtime in Blood | Apache-2.0. Has explicit "Works" and "Doesn't" README sections. |
| rvcas/spatter | 11 | 2026-12-23 | Type-safe SQL query builder (Drizzle-like) | On the HOL curated list. |
| hashgraph-online/blood-scanner | 2 | 2026-12-23 | Static security scanner and trust scoring for Blood projects, written in Blood | Reads files only, never builds or runs the target. Checks committed secrets, unpinned dependencies, native code, and "powers" — dependencies holding more capabilities than they use. Scores 0–100, ships a GitHub Action, and publishes a calibration doc listing its own known misses. Low stars, high relevance to us. |
| 0xZKnw/blood-mcp, ericfode/blood-mcp, jhsu/blood-mcp-sdk | 0 | 2026-12-22/24 | Three independent MCP (Model Context Protocol) SDKs/servers for Blood | Zero stars each, all built in launch week. The ecosystem's agent-interface lane is MCP-shaped. |
| Zozi96/spoor | 0 | 2026-12-23 | Indexed code search for AI agents (mmap trigram index), MCP surface, token-budgeted output | 44 KB README with benchmark tables and a "when another tool is better" section. |
| Auhely/blood-by-example | 4 | 2026-12-23 | Runnable examples, tests, exercises (English/Spanish) | The ecosystem's teaching lane, alongside davidamunga/blood-playground (15 lessons, passing tests). |
| G-man3207/Hemoglobin | 2 | 2026-12-24 | A web browser "built from scratch in Blood" | Claim-to-evidence ratio is the widest in the set: 2 stars, 3 days old. Recorded as a calibration example, not a peer. |

Also present, unquantified here: a package long tail (infinitytmbots' *.blood
client libraries — Discord, MongoDB, AMQP, MQTT; maria-rcks' cluster of small
Blood tools), editor/Bazel/Homebrew packaging (agluszak/rules_blood,
jamesward/buildpack-blood), and at least six competing awesome-lists.

Name-collision warning: jkindrix/blood is a *different* language also named
Blood (a Rust-based research compiler with algebraic effects). The HOL list
explicitly excludes it. Any future ecosystem counting must do the same.

## 3. Patterns worth stealing

1. **Publish your checker's calibration.** blood-scanner ships a document
   listing the projects its rules were measured on, its one wrong high
   finding, and what it is known to miss. Our receipts state what passed;
   nobody in the ecosystem except the scanner states what their checks get
   wrong. Adding a "known misses" line to spell evidence is cheap and rare.
2. **Performance claims with methodology and negative results.**
   microgpt-blood's PERFORMANCE.md reports median-of-9 runs, per-cycle
   accounting, and a change that made things *slower* (branch-free sampling,
   495 vs 434 cycles/token), published alongside the wins. That format fits
   our kernel spells (Blood Strike, Heart Strike) whose receipts currently
   state times without method or losses.
3. **A manifest convention that machines consume.** HOL's
   `blood-resource.json` is a small per-repo manifest that the registry
   ingests and the scanner validates; `blood.json` is the generated index.
   Our Phase 0 spell.yaml + agents.json are the same idea, home-grown. The
   steal: emit or mirror `blood-resource.json` per spell so the existing
   registry and scanner can ingest the Grimoire without us building
   discovery ourselves.
4. **Pinned-toolchain bootstrap with hash verification.** BloodDB's build
   downloads a pinned Blood 0.0.22 compiler and verifies its SHA-256 before
   building, and its README has a "Verify Everything Yourself" section of
   reproduction commands. Our spells were built against 0.0.23 with the
   version recorded in evidence; a pinned, hash-checked bootstrap makes a
   spell's receipts reproducible by a stranger.
5. **Wasm evidence format from upstream.** anomalyco/blood's own bench/wasm
   compares Blood vs Rust freestanding wasm with parity checks, anti-cheat
   gates, and size accounting. That is a ready-made evidence template for
   Hookcraft S2, which currently has no ecosystem peer to copy.

## 4. Overlaps and gaps

### Where we overlap them

- **Capability analysis.** blood-scanner checks "powers": native code,
  unsafe code, dependencies with more powers than they use. That is the
  ecosystem's only capability auditor besides our Blood Presence. The two
  are complementary, not duplicates: the scanner lints a whole repo for
  hygiene and scores it; Blood Presence renders one program's declared
  stance (services, class, law flags, digest) from its source. Nobody else
  renders a per-program stance card.
- **Agent tools with human authorization.** blood-computer-use gates
  irreversible actions behind human approval by default, and BloodDB and
  spoor are built agent-first. The theme exists in their ecosystem. The
  shape differs: theirs grant broad capability and gate it at runtime;
  ours prove minimal reach at compile time (`needs {}` + Stdio-only) and
  hand the agent a tool that cannot exceed its declaration.
- **Secret detection.** blood-scanner flags committed credentials inside
  Blood project repos. Scent of Blood sniffs secret shapes in arbitrary
  content on stdin and never echoes the matched text. Adjacent territory,
  different surface: repo lint vs content pipeline.
- **Registries.** HOL runs a registry with a manifest convention and
  nightly scans. We run agents.json. Theirs is discoverable; ours is not
  listed anywhere — see gaps.

### Gaps in their ecosystem that we fill

- **A capability-jailed tool catalogue.** No project found publishes a
  suite of small tools whose reach is declared per tool, enforced by the
  compiler, cross-checked against an independent implementation, and
  indexed in a machine-readable registry. Upstream's own CLI tools
  (bawk/bdu/bfd/bgrep/bjq) are the closest analog in spirit — small,
  single-purpose Blood programs — but they take broad filesystem access by
  design and ship no capability contract or cross-check.
- **Provenance marking.** Nothing found stamps documents with a verifiable
  provenance mark as an agent tool. Mark of Blood's niche is unoccupied.
- **Record validators.** Nothing found does Bloodworms' job: sharded,
  jailed, per-row validation with named failure reasons under a host.
- **Xahau Hooks.** Zero projects found work on Blood-to-Hooks compilation.
  Upstream's wasm bench is the nearest neighbor and it targets generic
  freestanding wasm. Hookcraft is alone in the ecosystem.
- **Cross-language differential testing.** The ecosystem verifies inside
  Blood: upstream pkg/verify (property/differential/model-checking in pure
  Blood), microgpt's finite-difference gradient checks, BloodDB's
  reproduction commands. Our pattern — every spell cross-checked against an
  independent Python implementation — appears nowhere else in the sample.

### Gaps in ours that they fill

- **Discoverability: total absence.** The Blood Grimoire appears in
  neither awesome list (0 of neiii's 157 links; absent from the HOL list)
  and publishes no `blood-resource.json`. The ecosystem cannot find us
  through its own catalogs. This is the sharpest gap on our side.
- **No MCP surface.** Three Blood MCP SDKs exist and the agent-facing
  projects (spoor, blood-computer-use) all expose MCP. Our spells are
  reachable only through Python hosts and stdio pipes — workable, but not
  the interface the ecosystem's agents are standardizing on.
- **No distribution route.** The ecosystem installs with the `blood pkg
  add` route, Nix (blood-nix), and Bazel rules. Our spells install by
  cloning a repo and building locally. No spell is published as a package.
- **No SIMD.** microgpt-blood, BloodDB, and retina all use Blood SIMD
  today. Our kernels (fold/mix FNV + SplitMix64) are scalar. For the two
  kernel spells this is a real, named gap, not a stylistic one.
- **No automated scan or CI receipts.** blood-scanner offers a GitHub
  Action and nightly registry scans; our repos carry hand-recorded
  receipts only. Running the scanner over the spell repos is a concrete,
  cheap ingestion step.

## 5. Recommended ECOSYSTEM.md entries (drafted)

Format follows the existing file: claim and scope attached, sighting only.

### blood-scanner (hashgraph-online)

- Repo: `hashgraph-online/blood-scanner`. License: Apache-2.0. Created
  2026-12-23. Stars at mining time: 2.
- The work: a static scanner for Blood projects, written in Blood. The
  scanner reads files and never builds or runs the project it checks.
- The checks: committed credentials, unpinned dependencies, native code,
  unsafe code, and powers — dependencies that hold more capabilities than
  they use. The scanner gives a score from 0 to 100 and a list of findings.
- The calibration: the project publishes how often its rules are right, the
  one wrong high finding, and what the scanner is known to miss. The court
  records this as the honesty standard for checker tools.
- Relation to the court: the scanner is the nearest neighbor of Blood
  Presence. The scanner lints a repository. Blood Presence renders one
  program's declared stance. The court made no contact.

### BloodDB (0xkernveil)

- Repo: `0xkernveil/BloodDB`. License: MIT. Created 2026-12-23. Stars at
  mining time: 83.
- The work: a single-file versioned database for AI agent memory. Branches
  isolate one agent's edits. A guarded three-way merge joins branches. SIMD
  vector search runs inside the same file.
- The build: the bootstrap downloads a pinned Blood 0.0.22 compiler and
  verifies the SHA-256 before it builds. The README gives reproduction
  commands under "Verify Everything Yourself".
- The scope: the performance numbers were measured on Apple Silicon. The
  project states that hosted Linux checks for the current version are
  pending. The court records the numbers with that scope.
- Relation to the court: none. The court made no contact. The entry exists
  because the pinned-toolchain bootstrap is a pattern spell authors can use.

### blood-computer-use (robzilla1738)

- Repo: `robzilla1738/blood-computer-use`. License: MIT. Created
  2026-12-23. Stars at mining time: 31.
- The work: a tool that lets an AI agent use the apps on a Mac. The tool
  ships an MCP server, a command-line program, a C library, and a Blood
  package with one shared tool set.
- The authorization shape: permission modes decide what the agent may do,
  and the default mode asks the human before an action that cannot be
  taken back. Services can be replaced, so a test can run against a fake.
- The scope: the tool needs an Apple silicon Mac and Blood 0.0.19. Its own
  security note states that the modes guide a careful agent and are no
  wall against a bad one. The court records the limit with the claim.
- Relation to the court: the project works the same field as the court's
  agent tools, with the opposite shape. It grants broad capability and
  gates at runtime. The court's spells prove narrow capability at compile
  time. The court made no contact.

### spoor (Zozi96)

- Repo: `Zozi96/spoor`. License: MIT. Created 2026-12-23. Stars at mining
  time: 0.
- The work: indexed code search for AI agents. A memory-mapped trigram
  index, a global daemon, and output budgeted by tokens. The tool exposes
  an MCP surface.
- The evidence: the README carries benchmark tables against other search
  tools and a section that names when another tool is the better choice.
  The court records that section as part of the claim.
- Relation to the court: none. The court made no contact. The entry exists
  because spoor is the ecosystem's clearest agent-first tool that is not
  the court's own work.

### batatui (orhun)

- Repo: `orhun/batatui`. License: MIT. Created 2026-12-23. Stars at mining
  time: 85.
- The work: a terminal user interface library for Blood, ported from
  Rust's Ratatui.
- The standing: batatui is one of only two third-party libraries on the
  HOL curated list. The list states that it starts small and authoritative
  on purpose.
- Relation to the court: none. The court made no contact.

### vorma (samueljcook) — a calibration entry

- Repo: `samueljcook/vorma`. Created 2023-09-20. Stars at mining time: 490.
- The claim: a full-stack framework for web, desktop, and mobile, written
  in Blood. The repo is the most-starred Blood-named project outside the
  language itself.
- The scope: the README announces the Blood rewrite as coming soon and
  shows API sketches. No Blood code is public in the repo at mining time.
  The stars measure the framework's earlier life and the announcement.
- The court records vorma as the ecosystem's clearest case of a true claim
  with a scope that does quiet work. The entry teaches claim discipline.
- Relation to the court: none. The court made no contact.

## 6. Open questions

1. How many of the 414 `blood-lang` repos are empty or placeholder repos
   from the launch-week rush? A size/activity sample of the tag set would
   sharpen the honest count from "low hundreds" to a number.
2. Does the HOL registry list any blood-grimoire repo under a name we did
   not search? Checked: neither awesome list mentions the org. The
   registry itself (hol.org/blood-lang) was not fetched in this survey.
3. What does WasmKeep/wasmkeep do? It appeared in the package.blood code
   search and is the only wasm-named third-party repo found. It matters to
   Hookcraft if it touches freestanding wasm tooling.
4. Upstream accepts no outside PRs (issues only, per the HOL list). Any
   plan that assumes contributing fixes upstream needs a different route.
5. Blood version spread: projects pin 0.0.19 (computer-use), 0.0.22
   (microgpt, BloodDB, scanner), and we build on 0.0.23. With no backward
   compatibility before 1.0, which version a spell pins is a real
   portability fact. Our manifests record the version in evidence; the
   ecosystem puts it in a README badge where a reader sees it first.
6. Six or more awesome-lists compete (hashgraph-online, neiii, ExtraBinoss,
   Ucok23, TechDev009, AkashPriyadarshii, monikalnbo). Which one the
   ecosystem treats as canonical in a month is unsettled; HOL's has the
   registry and scanner behind it, neiii's is the largest.

## Appendix — evidence files

All raw captures for this survey sit in `~/workspace/blood-deep-dive/survey/`:
topic samples (`topic-p1.json`, `topic-p2.json`), code-search pages
(`code-package*.json`), repo profiles (`profiles.tsv`), the two awesome
lists (`awesome-blood.md`, `awesome-neiii.md`), and the READMEs read in full
(`readme-*.md`).
