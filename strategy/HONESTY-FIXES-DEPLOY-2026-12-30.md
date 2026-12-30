# Honesty Fixes — Deploy Record — 2026-12-30

**Status: shipped — awaiting Mike's tap-through.**

## Authorization

Mike, Blood Grimoire chat, 2026-12-30 14:09 PT (tap + confirming text): "Deploy the honesty-fixes candidate to bloodgrimoire.com" — his explicit word for this exact deploy, under the lane's Deploy Gate List. The fixes themselves came out of an outside returning-user review (Gemini, relayed by Mike); the drafts stand at `~/workspace/your_files/honesty-fixes-drafts-2026-12-30.md` and Mike approved implementing them as a build at 14:07 PT, deploy separately gated. Two of the review's five suggestions did not survive verification and were not built: the /castle BREACH-banner caption (the banner renders only when the indexer reports a breach; it reports zero — the premise was stale) and the boot-screen hook (declined against Mike's 2026-12-25 boot ruling). The /castle history restructure was parked to the public-opening checklist.

## What shipped

- **/castle footer links:** the four plain-text strategy references in the Castle page footer are now links — CASTLE-DESIGN-2026-12-26.md, SOL-CASTLE-REVIEW-2026-12-26.md, CASTLE-BUILD-2026-12-26.md, CASTLE-BUILD-2-2026-12-26.md → their `github.com/blood-grimoire/grimoire/blob/main/strategy/…` blob URLs, filename as link text, in the page's existing gold link styling. Nothing else on the page changed; the BREACH banner, the Evidence Drawer, and every state-driven element are byte-untouched.
- **/developers mainnet note:** one paragraph added under the network table, after the existing ".sub" paragraph, verbatim as approved: "**Mainnet, stated plainly:** the Cartridge House custodies nothing. Characters are house-issued ledger records — no token layer exists, so nothing a player holds can be transferred or sold. The house holds no player keys and takes no deposits; players sign only their own game transactions. Payouts come from the house's own float, and issuance is capped at one creation and ten claims per address per day, two hundred entries a day globally. The most the mainnet house can lose is its own money." The flagged in-memory cap-enforcement caveat was NOT added — unruled, neither claimed nor hidden in the note.

## Candidate and deploy

- Candidate Worker: `worker-candidate-honesty-fixes-2026-12-30.js`, SHA-256 `8eb4425e03eb02f84e140d84d460d1595e6785ffd7d0b8a551ce1f4d3f439f83` — re-verified by digest immediately before firing, and a fresh `--build-only` rebuild from the site sources reproduced it byte-for-byte (cmp identical), so the `--write` upload is provably the verified candidate. (On-disk measure 2,674,624 B; deploy.py's own report 2,674,579 B — the known str-vs-UTF-8 size-reporting difference; the hash governs.)
- Build verification before deploy: candidate vs live differed in exactly two embedded payloads — CB64 (castle, 14,521 → 14,941 B) and DB64 (developers, 9,886 → 10,397 B); the other 17 payloads byte-identical, including the desktop.
- Deploy: `python3 deploy.py --write` from `~/workspace/bloodgrimoire-site/` — worker upload success; custom domains bloodgrimoire.com and www.bloodgrimoire.com attached. No 429, no errors.

## Domain verification (real custom domain, never *.workers.dev)

- `/castle` — plain first fetch served the new payload: 14,941 B, SHA-256 `19e83a426981300bb7540d2e7d19fe4555e80a2debf4faedd1d10e439d429632`, byte-identical to the candidate's decoded CB64; all four strategy filenames present as `<a href>` links to the verified blob URLs.
- `/developers` — plain first fetch served the new payload: 10,397 B, SHA-256 `658a9b6dc18443db521e8f5336d58e90fa7dd8599164300cf193a0eb974ac7ea`, byte-identical to the candidate's decoded DB64; the note present, including "the Cartridge House custodies nothing" and the closing "The most the mainnet house can lose is its own money."
- `/` — 828,169 B, SHA-256 `cf6244be421e50ae2410c98c5f120bdb73a7b0ba91ef8d352721091493ff3bb6` at both apex and www — the v61 desktop, byte-identical, untouched by this deploy.
- Spot checks, unchanged against the standing record: `/play` 94,537 B, SHA-256 `11793089df4dbfb7bbd3da45618ac2d48c83d02199c43ce4cec8a15a672008a9`; `/agents.json` 14,564 B, SHA-256 `3a07c6dac2342f38fb0148cad870ba6376bf4bd5eb2f9de70bd245a838896a37`.
- No stale-cache fetch was observed; the plain first fetches already served the new build.

## Rollbacks

- Pre-deploy: `rollbacks/worker-pre-honesty-fixes-2026-12-30.js` (2,673,568 B, SHA-256 `758ed8071f4bc61b99e08960ec46006402726987b0a888d4ff04034112de542c`, + `.sha256` sidecar, read-only) — captured before the build.
- Post-deploy: `rollbacks/worker-post-honesty-fixes-2026-12-30.js` (2,674,808 B, SHA-256 `68d2ced7b1e5e24a4c70580e92f6b22331c743a03bbbdc9ce2c3a07348a57610`, + sidecar, read-only) — the script-GET multipart capture in the lane's established form; the candidate bytes (SHA-256 `8eb4425e…`) are contained verbatim inside it, proving the deployed script is the candidate.

## Notes

- The fixes live in `castle.html` and `developers.html` in the site tree, so future builds carry them.
- No real-browser pass exists on this VM; the pages' rendered feel is Mike's tap-through, which is why the status above stands until he confirms.
