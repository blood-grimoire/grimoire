# Try Blood Door — Deploy Record — 2026-12-30

**Status: shipped — awaiting Mike's tap-through.**

## Authorization

Mike, Blood Grimoire chat, 2026-12-30 13:44 PT (tap + confirming text): "Deploy the Try Blood door to bloodgrimoire.com" — his explicit word for this exact deploy, under the lane's Deploy Gate List. The build itself was authorized by his playground "lean" ruling the same day (door from SanguineOS + campaign shout + examples as a drip); the build record stands in the SanguineOS artifact history (sanguineos v61) and the campaign record at `strategy/CAMPAIGN-PLAYGROUND-SHOUT-2026-12-30.md`.

## What shipped

A "Try Blood" window in SanguineOS (Hand Tools folder; the 9-icon top level unchanged), telling the Blood playground's story — real Blood compiled to WebAssembly running in the visitor's browser, nine examples with four Grimoire spells ("a checksum, not a signature"), the print-and-exit-only safety shape, and the Switchblade feature (Kit Langton at Anomaly) — with one external link out: "Open the Playground" → https://build-on-blood.github.io/blood-playground/. The playground remains build-on-blood's property; this window is a signpost, not a copy.

## Candidate and deploy

- Desktop export (artifact `sanguineos` v61): 828,169 B, SHA-256 `cf6244be421e50ae2410c98c5f120bdb73a7b0ba91ef8d352721091493ff3bb6`.
- Candidate Worker: `worker-candidate-playground-door-2026-12-30.js`, SHA-256 `12621edd23b78a251c703f24cbd3d881592b40e996c3fb57797708ff346bea95` — re-verified by digest immediately before firing. (On-disk measure 2,673,384 B; deploy.py's own report 2,673,339 B — the known builder size-reporting difference; the hash governs and matched.)
- Build verification before deploy: DOM harness 73/73 (all 26 pre-existing apps unchanged in behavior; Begin lists 27; Bloodhound finds Try Blood). Candidate vs live Worker differed in the desktop payload only; the other 18 embedded payloads byte-identical.
- Deploy: `python3 deploy.py --write` from `~/workspace/bloodgrimoire-site/` — worker upload success; custom domains bloodgrimoire.com and www.bloodgrimoire.com attached.

## Domain verification (real custom domain, never *.workers.dev)

- `GET https://bloodgrimoire.com/` — plain first fetch, a cache-busting fetch, and `https://www.bloodgrimoire.com/` each returned 828,169 B, SHA-256 `cf6244be…` — byte-identical to the v61 export. No stale-cache fetch was observed; the plain first fetch already served v61. Try Blood markers present in the served bytes (`tryblood` registrations; the "Open the Playground" call to action).
- Spot checks, unchanged against the standing record: `/play` 94,537 B, SHA-256 `11793089df4dbfb7bbd3da45618ac2d48c83d02199c43ce4cec8a15a672008a9`; `/agents.json` 14,564 B, SHA-256 `3a07c6dac2342f38fb0148cad870ba6376bf4bd5eb2f9de70bd245a838896a37`.

## Rollbacks

- Pre-deploy: `rollbacks/worker-pre-playground-door-2026-12-30.js` (+ `.sha256` sidecar, read-only) — captured before the build; its embedded desktop payload decodes to the v60 export.
- Post-deploy: `rollbacks/worker-post-playground-door-2026-12-30.js` (2,673,568 B, SHA-256 `9ba468a4e857d507ff4bef8a085aabab7924af91d43123520652b59e14805bae`, + sidecar, read-only) — the script-GET multipart capture in the lane's established form; the candidate bytes (SHA-256 `12621edd…`) are contained verbatim inside it, proving the deployed script is the candidate.

## Notes

- agents.json carries no entry for the door: the file has no external-door shape (its drift is Zora's W3, unadopted); nothing was invented to add one. The site has no no-JS fallback surface (Zora BGW-05, unbuilt).
- No real-browser pass exists on this VM; pixel geometry and tap feel are Mike's tap-through, which is why the status above stands until he confirms.
