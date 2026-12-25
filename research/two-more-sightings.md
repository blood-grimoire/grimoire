# Research notes — btorrent and uq

Mined 2026-12-25 in the main chat from two repos Mike sent. Filed for the lane. No outreach. Nothing installed. Nothing ran.

## btorrent — a full BitTorrent library in pure Blood

- Repo: `nexxeln/btorrent`. Stars at mining time: 62. Commits: 719. License: MIT. Version: 0.1.1. The library models libtorrent 2.1.2. The library holds TCP, uTP, and WebRTC transports, v1 and v2 and hybrid torrents, DHT, trackers, encryption, proxies, and I2P. A C interface and a Python module ship with the library. The codebase holds no C or C++.
- **The version warning, with receipts:** the library builds only on Blood 0.0.19. Blood 0.0.21 fails the build. Blood 0.0.22 fails the build. Pre-1.0 Blood breaks real projects across point releases. The court practice of pinning the tested toolchain in every `blood-resource.json` entry is load-bearing. The practice continues.
- **The package model at scale:** the package declares dependencies from a Git source with declared capabilities (Clock, Fs, Net, Random, Scheduler). A transitive grant gives the tls dependency Fs access for the machine certificate store. The package allows FFI. The lock file pins exact commits. The shape is a reference for any future multi-package spell.
- **The parity method:** a `parity/` folder enumerates 7,350 libtorrent names, settings, alerts, and tests. Tests in the repo prove 7,329 entries. A `dropped.tsv` file explains each of the 110 exclusions. The method beats an ad-hoc cross-check when a spell ports a known tool. The method is a template for a future port.
- **The honesty format:** the README holds a "What isn't proven" section. The section names unaudited TLS, untested uploads to strangers, and untested IPv6 internet. The format matches the court receipts law. Two courts invented the same law in the same week.
- Verdict: study value only. The court holds no torrent need. The library does not build on Blood 0.0.23.

## uq — a jq and yq style processor in Blood

- Repo: `kaumnen/uq`. Stars at mining time: 15. Commits: 164. License: MIT. Releases: 4. The tool builds with Blood 0.0.22. The binary holds 2.4 MB.
- The tool queries, edits, merges, and converts YAML, JSON, XML, TOML, HCL, INI, and CSV. The tool preserves comments, anchors, and key order. An in-place edit touches only the lines the edit must touch.
- The comparison table is self-measured. A bench script ships in the repo for reproduction. On the GitHub OpenAPI YAML of 11 MB, uq holds 52 MB of memory. yq holds about 1.0 GB on the same file.
- **`uq mcp`:** the binary serves an MCP server. An agent reads, changes, and converts files under one root folder. An agent can pull the outline of a large file. The root folder acts as the cage. The design lands on the court MCP spellbook thread as a working example of MCP served from Blood itself.
- Distribution patterns: a GitHub Action (`kaumnen/uq@v0.2.0`), a Docker image, and brew and scoop taps. The patterns show how Blood binaries reach users in the wild.
- Practical candidacy: structured-data query is daily agent work in the court stack. The tool is MIT. The toolchain is near-current.
- **Trial, run 2026-12-25 on the word from Mike:** the prebuilt release binary stands on the court VM at `~/workspace/tools/uq/uq`. The version is 0.2.0. The binary holds 2,562,320 bytes. The SHA-256 matches the release checksum file. Query counts on the real trustdb.json agree with Python to the entry. A JSON to YAML to JSON round trip holds equal, on a small file and on the full trustdb.json. An in-place edit on a commented YAML copy changes exactly one line. The comment and the column alignment survive. The `uq mcp` server passes a live smoke test: stdio transport, a root cage, a read-only switch, and three tools in read-only mode. One claim does not hold in test: the exit code 3 for unsupported input never appears. Unsupported input exits 1 with a clean one-line error. The query dialect is not jq. Object shorthand and several builtins are absent. The full trial record sits in the court workspace at `blood-deep-dive/uq-trial.md`.
- Honest limits, stated by the author: a partial jq language, some TOML gaps, no UTF-16, and exit code 3 on any unsupported input.
