# Research notes — clot: an agent camera written in Blood

Filed 2026-12-25 from a first-hand read in the main chat. Mike found the repo and asked for a review. The court downloaded nothing and installed nothing.

## The facts

- Repo: isthisben/clot. Author: Ben. License: MIT. Created 2026-12-25. Stars at read time: 17. Commits: 11. One release stands.
- The tool is a native macOS screen recorder. The tool is also an MCP server. Size: 350 KB.
- The tool records a chosen Mac window to MP4. A camera eases in on each click and back out. Recordings are silent and local. No upload step exists. No background service exists.
- Two doors stand: a human CLI and an MCP server over stdio. The pitch line: "Give an agent a camera." An agent calls record_demo and receives a local MP4 path.
- The pipeline: Blood drives an Objective-C session layer. ScreenCaptureKit captures. A Metal compositor runs the camera spring on a presentation clock. VideoToolbox encodes in hardware. AVAssetWriter writes the file. An exclusive rename makes the file visible only after each compressed sample timestamp passes a check.
- The bootstrap pins the Blood compiler at 0.0.19 by SHA-256.
- The receipts culture is strong: the benchmark notes publish earlier runs that missed the freshness target. The README states honest limits: ad hoc signed; Developer ID signing, notarization, and clean-Mac Gatekeeper behavior are separate checks, not done.

## The keeper: MCP scoping design

The server is caged at launch. Flags bind the scope: --allow-window takes a window id, --allow-app takes a bundle id. An unscoped server never returns a full desktop inventory. A local pick approves exactly one take inside a five-minute window. Output stays confined to a filename inside the server chosen directory. The server never overwrites an existing file; a recovery path returns instead.

The design is approval-gate thinking applied to an MCP tool surface. The philosophy matches the court cages. The work was done independently, in the wild. The Grimoire MCP spellbook takes the design as doctrine input: scope at launch, one-take approvals, confined output, no overwrites.

## Two more uses

- The repo is another Blood MCP server for the cluster count. The cluster already holds three blood-mcp projects, hyper-blood, and Necronomicon.
- The host-split pattern stands in a native edition. Blood conducts. A thin native layer does the platform work. The genus matches the flow-lab JS host and the blood-native Expo host. The learning hub gains the example: Blood reach comes from what Blood conducts.

## The limits, stated plainly

- The tool is macOS-only: Apple Silicon, macOS 15 and later. The court stack cannot run the tool today: the VM runs Linux and Terratran1 runs Windows. The tool day is the Santa Box (the future Mac). The note files the tool as useful-later.
- The campaign use is future, not present: a click-following agent camera fits Mac-side demos of SanguineOS and the game. The use waits for a Mac in the stack.
- Map gap, for the record: clot topics are blood and bloodlang, not blood-lang. The TechDev009 auto-discovery keys on blood-lang. The map likely misses clot. The motherload map has edge gaps. Court copy that cites the map counts keeps the gap in mind; the dataset is a receipt with known edges, never a census.
