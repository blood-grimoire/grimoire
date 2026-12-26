# Research notes — Bloodwright, Playwright rebuilt in Blood

Filed 2026-12-26. Source: an X post by @thimorrowr on 2026-12-26 (https://x.com/thimorrowr/status/2136869712935924174), and the repo `Thimorrow/bloodwright` on GitHub. The facts below stand verified from the other side and confirmed against the GitHub API record on 2026-12-26. The court built nothing. The court ran nothing. The court installed nothing. Every benchmark number below is an author claim, labeled as such.

## What the project is

- Bloodwright is Playwright rebuilt in Blood: a browser driver, a test runner, and an MCP server in one project.
- The repo description states the shape in the author own words: "Experimental browser automation in Blood for AI agents and TypeScript test suites. Native Chromium, Firefox and WebKit drivers with partial Playwright compatibility."
- The drivers are native for three browser families: Chromium, Firefox, and WebKit.
- Playwright compatibility stands partial, in the project own framing. TypeScript tests still import `test` and `expect` from `@playwright/test`, so an existing suite keeps its shape while the driver and runner underneath change.
- The license is Apache-2.0.
- GitHub records the creation date as 2026-12-25. GitHub records 4 stars at filing time.
- The repo stands actively pushed on 2026-12-26, the day after creation.

## The shipped shape

- The repo tree holds 360 files, and 85 of them are `.blood` files.
- The driver and the runner are Blood. The TypeScript test side is the other half of the tree.
- GitHub's language meter reads the repo as JavaScript. The meter counts the TypeScript test side. Autopsy and Bloodscreen carry the same wrinkle: the meter names the host side, not the Blood core.
- The repo carries ten topics, among them `blood`, `playwright`, `browser-automation`, and `ai-agents`.
- No `blood-lang` topic stands set. The awesome-blood discovery machinery reads the `blood-lang` topic. The machinery will not see this repo until the author adds the tag. Bediz, Autopsy, and Bloodscreen carry the same gap.

## The agent-first design

- The MCP server is the substance. One tool lets an agent perform up to 32 actions in a single call.
- The server returns page deltas instead of full page text. An agent pays for what changed on the page, not for the whole page again.
- The design names its reader. The driver serves test suites, and the MCP server serves agents, and the two stand in one repo.
- The pattern rhymes with the court own MCP spellbook discipline: an agent gets a bounded action surface and a small, structured answer, not an open pipe and a page dump.

## The benchmark claims, as the author states them

These numbers are author claims. The court has not run Bloodwright and has not rerun any of them. They stand filed as claims, in the Autopsy standard, until a court hand reruns them.

- The runner: 523 ms and 63 MiB against Playwright at 2,258 ms and 348 MiB, on the same 32 TypeScript tests, 20 runs each, warm cache.
- The author caveat stands attached to that claim in the author own record: those tests do not launch a browser. The runner number prices the runner, not a browser session.
- The MCP server: 5 MiB against Playwright MCP at 134 MiB.
- The data claim: 95% less data returned on a form-submission task, the page-delta design priced in one task.
- The direction is plausible. Blood programs elsewhere in this book stand small and fast beside the incumbents they rebuild: Autopsy at 5 MB against 95 MB, bloodyframes against its field, BloodQL against its field. Plausible direction is not a receipt. The digits are claims until rerun.

## Court assessment

This section is ours. The sections above are the project record.

- The court deploy gates lean on Playwright checks. The Deploy Gate List asks for real-browser verification, and the court runs those checks through Playwright today. An agent-native browser driver written in Blood is the first sighting that touches the court verification machinery itself, not just the campaign or the ledger lanes.
- The MCP shape is the watch item. A single tool, a bounded batch of actions per call, and deltas back: that is a cage an agent can work inside, and it stands built by a stranger in the court own language.
- The compatibility stance is honest and partial, and the project says so in its own description. A court trial, if one is ever ordered, would start where the compatibility claim is thinnest, not where the benchmark shines.
- This sighting is build-on-blood watch material. No court lane adopts it, trials it, or depends on it on this record.

## The honest limits

- The court has not run this program. No court run, build, or trial stands behind any number in this note.
- The benchmark numbers are the author record, quoted with the method and the author caveat attached. No court hand has re-run them.
- The project is one day old at filing time. Playwright compatibility stands partial in the project own words.
- The project is not a spell. The court adopts the project as no dependency.
- A trial needs the word from Mike. No word stands given yet.
- Relation to the court: none. The court made no contact.
