# Research notes — firecrawl-blood (fcb)

Mined 2026-12-25 in the main chat from an X post by @max_kelly (2026-12-23) and the repo. Filed for the lane. No outreach. No trial run. A trial needs the word from Mike.

## The project

- Repo: `kllymx/firecrawl-blood`. Tool name: `fcb`. Stars at mining time: 164. One commit. One release, v0.3.0. License: AGPL-3.0. One author. The author calls the project a personal experiment.
- The tool rewrites four Firecrawl Local commands in Blood: scrape, crawl, map, serve.
- The codebase is full-size. Files include fetch.blood, crawl.blood, html.blood, serve.blood, scrape.blood, cloud.blood, roots.blood. Test files exist: fcb_tests.blood, html_tests.blood. The html.blood file cleans HTML into Markdown.
- The codebase is the largest tested Blood codebase the court has found. The codebase serves as a study reference for HTTP fetch, URL resolution, and HTML cleaning in Blood.

## The open question: an http package

The court stdlib survey found no HTTP client in the Blood standard library. The fcb binaries bundle an `http` package. The package credit reads "MIT, Copyright (c) 2026 Anomaly." The question has an answer. The package lives in the anomalyco/blood repo at the path `pkg/http`. The package is a first-party package. The package is not part of the standard library. The full findings and a working proof sit in `research/http-in-blood.md`. A Blood program on the court VM fetched a page from a local server with the package. The fetch returned the exact served text.

## The benchmarks, with scope

- Local test: 1,478 saved pages. fcb finished in 0.26 seconds. The Rust original finished in 2.84 seconds.
- Live test: 100 live pages. The Rust tool finished in 1.34 seconds. fcb finished in 1.38 seconds.
- The README states the limit in plain words: "This compares two implementations, not two languages."
- The README lists the gaps: no JavaScript rendering, no local PDF parsing, no search, a simpler cleaner, less metadata.

## Caveats

- License: AGPL-3.0. Study and run carry no obligation for the court. A copy of code into a court project carries copyleft obligations. The court writes original code.
- Cloud fallback: the tool sends a full URL to Firecrawl Cloud on retry. The fallback stands ON by default. Any court trial runs with `FIRECRAWL_CLOUD=off`. No exception exists.
- TLS: Blood TLS is unaudited. The author states public pages only. The statement matches the court law.
- Open issue 1, filed 2026-12-24: the robots.txt matcher in crawl.blood misses anchored wildcards and query strings. The matcher never checks the seed URL. The crawler can fetch a disallowed page.
- Open issue 2, filed 2026-12-24: the scheme filter in html.blood is case-sensitive. A mixed-case `javascript:` or `data:` link survives into the Markdown output.
- A prebuilt Linux binary exists. The binary needs glibc 2.34 or later and an x86-64-v3 CPU. The court VM meets the glibc need. The CPU need is unverified. No install ran. No binary ran.

## Usability verdict (main chat, 2026-12-25)

The project is usable now as a study reference. As a tool, the binary avoids the Docker and memory blockers that parked the real Firecrawl on the court VM in November. The tool renders no JavaScript. The tool sits in the same class as the plain-fetch path of markdowner. The tool is not a capability jump. A trial waits for the word from Mike, with the cloud fallback off.
