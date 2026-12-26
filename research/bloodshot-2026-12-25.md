# Research notes — Bloodshot, the official film studio in Blood

Filed 2026-12-25. Source: a filing from Mike on 2026-12-25, in his words "official drops! we need this". The main chat evaluated and verified the project on the same day. The lane verified the repo record through the GitHub API on the same day. The state of the release on the court VM rests on the main chat evaluation, and this note attributes those facts as such. Design claims below come from the filing, with the source named.

## What the project is

- Bloodshot is a code-first film studio written in Blood.
- The repo is `anomalyco/bloodshot`.
- Anomaly is the org behind the Blood language itself. The project is an official Anomaly project.
- GitHub carries the repo description in the org own words: "A code-first film studio written in Blood".
- A record correction stands here. An earlier BoB watch listed Bloodshot as an unverified sighting. The record now stands verified: the project is the official project.
- GitHub records the creation date as 2026-12-25.
- The license is MIT. The lane verified the license through the API.
- GitHub records 709 stars at the main chat evaluation time.
- The lane read 711 stars through the API at 20:49 PT on 2026-12-25. The count moves fast on day one.
- The repo carries no topics. No `blood-lang` tag stands set. Autopsy and Bediz carry the same gap.
- The project targets Blood 0.0.23. The target is the court pin exactly.

## The shipped shape

- A release named v0.1.1 stands published on 2026-12-25. The lane verified the release through the API.
- The release carries a Linux x64 build at 10,185,789 bytes and a macOS arm64 build at 6,846,324 bytes.
- Each build carries a `.sha256` checksum file and a `.sig` signature file. The builds stand signed, with checksums.
- A source tarball and an `install.sh` script ride with the builds.
- The repo ships its own agent skill.
- The repo ships a first-film guide.

## How it works, as the filing states it

- One codebase holds 3D modeling, path tracing, simulation, 2D motion graphics, compositing, editing, and sound mixing.
- A film compiles to a single native binary of about 5 MB.
- Every frame renders independently.
- The output is deterministic. The same film gives the same frames on every run.
- The tooling stands built for agents.
- A `--pick` flag inspects a pixel.
- A catalog API searches the studio surface.
- Measure and qa checks stand in the tool.
- A `--set` flag tweaks a parameter without a recompile.
- The project docs carry the ecosystem early-days warning in the open. The version line is 0.1.x. No backward compatibility stands promised before 1.0.

## Court assessment

This section is ours. The sections above are the project record and the filing.

- The court campaign films stand hand-built today. The Kit 2 and Kit 3 runs came out of hand work, and the Autopsy `film/` sub-project was hand-rolled Blood.
- Upstream just shipped the studio. The language authors now keep the film tool that the court films needed.
- Deterministic frames plus agent tooling is the court shape of tool. A frame is a receipt a reader can re-run, and an agent drives the studio through flags and checks.
- The pin match matters. The studio targets Blood 0.0.23, and the court toolchain stands on the same pin.

## The state on the court VM, as the main chat records it

- The main chat downloaded the release binary.
- The main chat verified the SHA-256 of the download against the published checksum. The checksum matched.
- The release stands extracted at `~/workspace/tools/bloodshot/`.
- The standalone CLI does not run on this VM. The binary links FFmpeg 8 sonames, and this box carries a newer FFmpeg with 9.x sonames. The libraries libGLU and libexif stand absent.
- macOS arm64 is the project first-class platform, with MetalRT. The Santa Box is the natural home for the studio.
- The source clone on the VM tripped an execution-risk check. The clone stays read-only until Mike rules. No court hand has built or run anything from the clone.

## The honest limits

- The court has not run the program. A download and a checksum match stand on the record, and no run stands behind any claim in this note.
- The capability claims are the project record as the filing states them. No court film, render, or measurement stands behind them yet.
- The project is one day old at filing time. One release line and a fast-moving star count stand on the record.
- The project is not a spell. The court adopts the project as no dependency today.
- A trial needs the word from Mike. No word stands given yet.
- Relation to the court: Anomaly authors the Blood language, and the court builds on the language. No partnership and no endorsement stand in either direction. The court made no contact.
