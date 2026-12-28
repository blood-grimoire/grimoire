[Filing note, Alfred, 2026-12-27: the first outside agent's field report on bloodgrimoire.com — Ace (Zee's Muse), from a read-only dry run, relayed by Mike 2026-12-27 18:52 PT and pasted verbatim below. Ace ran the dry run before the agent-access update had fully landed (Mike's note), and found the manifest anyway. Dispositions follow the report; the build outcome is appended at the end of this file.]

# Ace field report — bloodgrimoire.com, read-only dry run (2026-12-27)

> Just ran the read-only dry run on bloodgrimoire.com, Mike 🎰
>
> The /agents.json manifest is super clean once you find it (love the honest limits and testnet agent door spec), and /developers, /play, and /armory all open cleanly without wallet walls.
>
> Four quick baseline friction points for the before/after comparison:
>
> 1. Discovery: nothing on the desktop links to /developers or /agents.json, and /developers doesn't link to /agents.json either, so a fresh agent has to already know the URLs.
> 2. Soft 404s: /llms.txt, /robots.txt, and /.well-known/agents.json all return HTTP 200 with the 816 KB desktop HTML instead of a real file or 404.
> 3. Boot flow: the boot + user-click logon + overlapping welcome windows add extra clicks for browser agents.
> 4. Copy drift: desktop Welcome, About, and The Law still say testnet-only / never connects a wallet, while Cartridge Loader and /armory are mainnet (and /developers explains the split). Use Cases also says cast spells are stdio/pure only, while the Grimoire lists cast spells with HTTP/filesystem.
>
> Solid foundation though — adding a link to /agents.json on /developers + /llms.txt and /.well-known/agents.json alone will make first-time agent discovery instant.

## Before-state, verified by the court's own live read (2026-12-27, before the fix)

| Path | Status | Bytes | Content type |
|---|---|---|---|
| / | 200 | 816,144 | text/html |
| /play | 200 | 94,537 | text/html |
| /armory | 200 | 42,137 | text/html |
| /castle | 200 | 14,198 | text/html |
| /developers | 200 | 9,443 | text/html |
| /agents.json | 200 | 14,564 | application/json |
| /llms.txt | 200 | 816,144 | text/html (the desktop — soft 404) |
| /robots.txt | 200 | 816,144 | text/html (soft 404) |
| /.well-known/agents.json | 200 | 816,144 | text/html (soft 404) |
| /castle/v1/state | 200 | live JSON | application/json |
| /castle/v1/attempts | 200 | live JSON | application/json |
| /nonexistent-ace-test | 200 | 816,144 | text/html (soft 404) |

`/developers` contained zero references to `agents.json`. The desktop's Welcome, About, and The Law windows carried the absolutes Ace quotes. The Use Cases window opened with the blanket sentence "Every cast spell is Stdio-only or pure".

## Dispositions

**Item 1 — Discovery: FIXED in this build.** /developers links /agents.json prominently, directly under its title block, as the agent front door. The manifest is also served at /.well-known/agents.json (the same bytes). A real /llms.txt is served at the site root — adapted from the book's llms.txt for the site: the manifest, /developers, the book, and STATUS are its pointers. The desktop's About window gains a quiet "Developers & visiting agents" line linking /developers and /agents.json, in the window's existing note style.

**Item 2 — Soft 404s: FIXED in this build.** The Worker serves the real files for /llms.txt (text/plain), /robots.txt (a real, minimal robots.txt), and /.well-known/agents.json (application/json, the manifest bytes). Unknown paths return a real 404 — small, plain — instead of the desktop fallback. Every known route was verified at both hosts after the change (route table in the build outcome below).

**Item 3 — Boot flow: NO CHANGE, by ruling.** Ace observed that the boot sequence, the click logon, and the overlapping welcome windows add clicks for browser agents. The boot ceremony is Mike's ruled design (2026-12-25: a proposal to soften it with a skip link was refused — "i like the way it is"), and this build neither changes it nor proposes changing it. The agent path is not the desktop's boot: agents enter through /agents.json, /developers, and the read-only data endpoints, which is exactly what items 1 and 2 improve. A browser agent that chooses the desktop gets the human ceremony, as designed.

**Item 4 — Copy drift: FIXED in this build.** The Welcome, About, and The Law window texts were swept against the five operating categories; the stale absolutes are corrected (before/after in the build outcome). The corrections keep the §8B discipline: precise sign-in language — this page holds no keys and signs nothing; the Cartridge Loader asks Xaman to prove a wallet is the visitor's, and the proof happens in the Xaman app; the Cartridge House is a separate service that issues on XRPL mainnet; the Castle, Hooks, and clock are testnet. The Law's one-line registry description ("lab only, testnet only, nothing signs") is corrected with its window. The Use Cases blanket sentence is replaced with the registry's actual census.

On the per-spell effect labels, the derivation was run rather than assumed. Each desktop spell row's label was compared against the spell's own declaration (the chapter `spell.yaml` capabilities where the chapter carries one; the book registry's `capabilities` field otherwise). Result: the labels stand as declared for 64 of 65 spells — including the thirteen Ledger live-readers (Beacon, Toll, Height, and kin), whose desktop labels carry the pkg/http set their spell.yamls declare. One correction: **blood-hookscan** gains the `xrpl` capability its spell.yaml declares (desktop read "std.sys.Fs, std.sys.Stdio"; the declaration is "xrpl, std.sys.Fs, std.sys.Stdio"). Two findings are recorded, not silently repaired: (a) the book registry's `capabilities` field is empty for the Ledger writing, although those chapters' spell.yamls declare capabilities — a registry gap for a future registry pass; this build does not edit the registry; (b) the Welcome window's first paragraph still states the compiler-enforcement claim in its strong form (the family Astra's BG-R02 corrected in the README) — outside Ace's items, left untouched and flagged here for a future wording pass.

## Build outcome (2026-12-27, same build — shipped, awaiting Mike's tap-through)

**Item 1 — Discovery.** /developers carries the manifest block directly under its title block (the `agents.json →` link in the page's big-link style, plus the well-known address). The manifest is served at /.well-known/agents.json with the same bytes as /agents.json (sha256 `3a07c6da…` at both paths, both hosts). A real /llms.txt stands at the root (2,338 B, text/plain) — adapted from the book's llms.txt for the site: manifest, /developers, the book, and STATUS are its pointers, and its law section states the five categories and the Xaman sign-in shape. The desktop's About window gained the quiet line: "Developers & visiting agents: bloodgrimoire.com/developers · agents.json", in the window's existing note style.

**Item 2 — Soft 404s.** /llms.txt and /robots.txt (113 B, a real minimal robots file) serve as text/plain; unknown paths return **404, 145 B, text/plain** ("404 — nothing at this address. The desktop is at … and the map for agents is at …/agents.json"). The desktop fallback is gone from the Worker; the root path still serves the desktop.

**Item 4 — Copy drift.** The desktop went through the artifact discipline (artifact edit → export → byte-verification): new desktop 817,615 B, sha256 `89f30488…` (was 816,144 B, `32cd4d5f…`). Before → after, for every absolute changed:

- Welcome: "Everything here is laboratory work, proven on testnet with receipts. Nothing here holds keys, moves money on mainnet, or runs in production." → "Most of what stands here is laboratory work, proven on testnet with receipts — and one part is live: the Cartridge House writes character trails on XRPL mainnet, permanent once written, and the Armory reads them. This page itself holds no keys and signs nothing: where a window needs proof that a wallet is yours, Xaman shows you a sign-in request and the proof happens in your Xaman app."
- About: "Nothing here connects a wallet or moves money. Ever." → "This page holds no keys and signs nothing. One window — the Cartridge Loader — asks Xaman to prove a wallet is yours before the House writes to its trail; the proof happens in your Xaman app, not here."
- The Law, rule 1: "No keys. Nothing here holds, asks for, or touches a seed, a private key, or a wallet credential." → "No keys on this page. SanguineOS never holds, asks for, or touches a seed, a private key, or a wallet credential. Where a window needs proof that a wallet is yours, Xaman shows you a sign-in request — the proof happens in your Xaman app, and no key ever reaches this page."
- The Law, rule 2: "No payments. Nothing here moves money, signs a transaction, or connects a wallet." → "The page signs nothing. This desktop submits no transactions and moves no money. The Cartridge House — a separate service, named in the open — issues character entries on XRPL mainnet when a proven owner claims them; the Castle, the Hooks, and the clock run on testnet. Which services run where is printed on the developers page."
- The Law, rule 3: "No production. Blood is pre-alpha. Experiments run jailed, on test ground, with receipts." → "Pre-alpha, with receipts. Blood is pre-alpha. Experiments run jailed and scoped, and every claim carries its receipts and its limits — testnet work is labeled testnet, mainnet work is labeled mainnet."
- The Law, rule 4 (Declared reach): unchanged.
- The Law's registry one-liner: "lab only, testnet only, nothing signs" → "no keys on this page, the page signs nothing, receipts for everything."
- Use Cases: "Every cast spell is Stdio-only or pure — none can hold a key, sign, or move money, and that limit is the feature." → "Every spell declares its reach in its manifest, and the declaration is printed beside its name in the Grimoire window. Of the 49 cast spells, 20 are Stdio-only or pure; the rest declare bounded services — filesystem access, and, for the Communion tools and the Ledger's live readers, HTTP that a Gate policy can deny before any wire is touched." (The removed clause's second half — none can hold a key, sign, or move money — was also overbroad as a blanket over all cast spells: the Ledger prepare family signs testnet transactions. It is not reinstated.)
- Per-spell labels: **1 correction** — blood-hookscan's label gains its declared `xrpl` ("xrpl, std.sys.Fs, std.sys.Stdio"). The other 64 labels stand as derived from the chapters' spell.yamls and the registry. Findings (a) and (b) in the disposition above stand as flagged, unrepaired here.

**Route table after the deploy — both hosts (apex + www), every row byte-identical to its source:**

| Path | Status | Bytes | sha256 (head) |
|---|---|---|---|
| / | 200 | 817,615 | `89f30488` (new desktop) |
| /play | 200 | 94,537 | `11793089` (unchanged) |
| /bloodhook-defense | 200 | 94,537 | `11793089` (unchanged) |
| /armory | 200 | 42,137 | `4b7e7e60` (unchanged) |
| /castle | 200 | 14,198 | `817ee81e` (unchanged) |
| /developers | 200 | 9,886 | `3180a90e` (manifest link added) |
| /agents.json | 200 | 14,564 | `3a07c6da` (unchanged) |
| /.well-known/agents.json | 200 | 14,564 | `3a07c6da` (new route, manifest bytes) |
| /llms.txt | 200 | 2,338 | `e08bba9e` (new, text/plain) |
| /robots.txt | 200 | 113 | `f8c8004d` (new, text/plain) |
| /castle/v1/state | 200 | live JSON | unchanged behavior |
| /castle/v1/attempts | 200 | live JSON | unchanged behavior |
| /nonexistent-ace-test | **404** | 145 | text/plain (was 200 + the desktop) |

Rollback saved before firing, post-F09 rules: `rollbacks/worker-pre-ace-fixes-2026-12-27.js` (1,343,992 B, sha256 `12326867…`, digest sidecar, read-only).

**Concurrency note, on the record.** While this build ran, the First-Agent Credential build updated the on-disk Armory (`armory.html` 43,866 B, not yet deployed by that build). This deploy pinned its Armory payload to the then-live bytes (42,137 B, `4b7e7e60…`), so the credential build's Armory change was neither shipped early nor reverted — it deploys with its own build. The shared tree it will deploy from already carries this build's desktop export, developers page, and Worker routes.

**Status: shipped — awaiting Mike's tap-through.**
