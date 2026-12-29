# blood10do — Grindhold Built-In Game: Deploy Record

**Date:** 2026-12-29
**Act recorded:** Grindhold (M3) added to blood10do as a
built-in, loadable game on bloodgrimoire.com, and deployed.
**Status:** shipped — awaiting Mike's tap-through.

## 1. The ask and the deploy word

- **The ask:** Mike Mingucci, Blood Grimoire chat, 2026-12-29
  11:50 PT, uploading the `.sfc` file: add this game to
  blood10do "as a choice to load for users who have no ROMs
  locally but wanna test."
- **Preparation** was carried out first (built-in route, page
  change, copy updates, rollback saved, candidate built and
  verified locally — §5), and the prepared deploy was brought
  back to Mike as a decision.
- **The deploy word:** Mike, Blood Grimoire chat, 2026-12-29
  12:10 PT, by tapping the deploy option and confirming in
  text: **"Deploy Grindhold to blood10do on
  bloodgrimoire.com"** — for exactly the prepared candidate
  (§4). The deploy in §6 was executed under that word, and
  under nothing else.

## 2. The ROM

- **Grindhold M3** — Mike's own original game, built in-house
  in the Game Maker lane (blood-grimoire org, MIT). The file
  Mike uploaded was verified **byte-identical** to the lane's
  own build, `~/workspace/grindhold/build/grindhold-m3.sfc`:
  **524,288 bytes**, sha256
  `dbdfa2397660d9b59d0759606f53872473276f771baa7a9ce874dee7a35b01b2`;
  SNES header title `GRINDHOLD`; checksum/complement pair
  valid.
- **M3 was chosen deliberately:** it is the last
  tap-through-green build. An M4 build exists in the lane;
  it swaps in when it passes, by the same route.
- **Posture:** blood10do remains bring-your-own-ROM for
  everything else. Grindhold is hosted because it is ours —
  the rights holder's own game, served by his own word. No
  other ROM is hosted, and none of the standing limits move:
  no cycle-accuracy claim, LoROM/HiROM/ExHiROM only, saves
  browser-local.

## 3. What changed

- **New route `GET /blood10do/grindhold.sfc`** —
  `application/octet-stream`; the ROM embedded base64 in the
  Worker's established pattern; served bytes hash-match the
  source exactly (§6).
- **New route `GET /blood10do/grindhold.js`** — the loader
  script, **3,157 bytes**, sha256
  `94c8d22ddefcad50d645e2b35c9bfca44100713e7a9bbce2c372474e6ff0c2ed`.
  It fetches `grindhold.sfc`, wraps the bytes in a `File`
  named `grindhold.sfc`, places it on the page's own `#rom`
  input via `DataTransfer`, and dispatches `change` — so the
  bytes travel main.js's exact user-pick path (`change`
  handler → `loadRom` → `loadRomBytes`). No second loader,
  no emulator fork. It re-delivers once if the click lands
  before the wasm core finishes booting (the handler ignores
  events while its `wasm` binding is null), polling the
  page's own status line.
- **The blood10do page** gains a **"Play Grindhold — our
  built-in test game"** button under the Local ROM picker,
  the `grindhold.js` script tag after `main.js`, and a
  rewritten header tag: "Grindhold, our own built-in game,
  is included for testing. Bring your own ROM for anything
  else — it never leaves your machine. …" The previous
  no-game-hosted framing is gone from the page, because it
  stopped being true.
- **The SanguineOS note bar** was updated through the
  artifact flow only (artifact `sanguineos`, v59) and
  re-exported: the export is **819,924 bytes**, sha256
  `e682452dc84fdfd6b499182b7ded1c679d97ac399689d1dba4498948699bec92`,
  and diffs against the pre-edit export on **exactly one
  line** — the blood10do note bar now carries, verbatim:
  "Grindhold, our own built-in game, is included for
  testing. Bring your own ROM for anything else — saves
  live in your browser, on this site only." The old text
  occurs 0 times in the export; the new text once.
- **Checked and clean:** `agents.json` and `llms.txt` make
  no "no ROM hosted" claim, so nothing else went stale. The
  standalone page (`/blood10do/blood10do-standalone.html`)
  was left unchanged — outside the requested scope.

## 4. Builds, rollback, and snapshots

- **Rollback, saved BEFORE the candidate was built:**
  `worker-pre-grindhold-2026-12-29.js` (read-only, with
  digest sidecar), fetched from the live script GET by the
  established fetch tooling. Its extracted payload is
  **1,958,335 bytes**, sha256
  `f8c4de05748f0382e1240758add32309beabdcfc7fc28dbfa1aa52a5cdb10a77`
  — byte-identical to the then-deployed bundle (the
  post-WRAM snapshot), and it passes `node --check`.
- **Candidate:** `worker-candidate-grindhold-2026-12-29.js`,
  sha256
  `bd6dbc43bd677ca741304cc7a5abedf1674b5ef9947e7300fdbe4b2419ce35f2`;
  gzip 759,389 B; `node --check` passes. **Size note,
  recorded honestly:** the preparation and deploy reports
  stated the candidate as 2,662,343 B. The candidate file on
  disk — whose sha256 is exactly the authorized value above,
  and whose bytes the post-deploy snapshot's payload
  reproduces identically (below) — measures **2,662,388 B**.
  The hash governs; the reports' byte count was a reporting
  error, corrected here.
- **Post-deploy snapshot:**
  `worker-post-grindhold-2026-12-29.js` (read-only, with
  sidecar; envelope sha256
  `3a4eeeea0aa58a0ecf529519fd7277c6f57cd189bffb143144c398a6ad08c9a3`).
  Its extracted payload hashes to `bd6dbc43…` —
  byte-identical to the deployed candidate — and passes
  `node --check`.

## 5. Preparation verification — and its limits

- **Route harness** (Node, the candidate's real fetch
  handler run against the live payload): every pre-existing
  route byte-identical to production except the two intended
  diffs — `/` (the one-line note change, byte-identical to
  the verified artifact export) and `/blood10do/` +
  `/blood10do/index.html` (the page change). Wasm, main.js,
  CSS, standalone, and LICENSE all byte-identical. Both new
  routes returned the exact expected bytes; production
  returned 404 for both at that time, confirming no deploy
  had occurred during preparation.
- **DOM harness** (linkedom + the real wasm core + the real
  main.js and grindhold.js): the emulator booted to
  "Running.", and a plain button click drove the whole
  chain — fetch → File → `input.files` → `change` →
  main.js's handler → the core reporting "Title: GRINDHOLD
  · Mapper: LoROM · supported mapper · Load code 0", status
  bar title GRINDHOLD. The original file-picker flow was
  re-exercised with a differently named ROM file and loads
  unchanged.
- **Not verified:** no real-browser pass exists. Raw
  Chromium on this VM cannot navigate (loopback blocked,
  egress blocked — the standing limitation), so rendering,
  audio, gamepad, and actual play in a browser are unproven;
  the linkedom run executes the real core and handlers but
  is not a browser. One specific watch-item for the
  tap-through: `grindhold.js` uses the `DataTransfer`
  constructor to set `input.files` — native in
  Chrome/Firefox, but iOS Safari's support has historically
  been spotty. If it fails there, the button ends with a
  "did not load" status note and a fallback hook would be
  needed.

## 6. Deploy and verification at the real domain

`python3 deploy.py --write` ran clean (no 429): worker
upload success; custom domains `bloodgrimoire.com` and
`www.bloodgrimoire.com` attached/true. Deploy build line:
html 819,924 B (the verified sanguineos v59 export) +
grindhold rom 524,288 B → the candidate of §4.

Verified at **https://bloodgrimoire.com** (values read at
the domain):

- **`/blood10do/grindhold.sfc`** — HTTP 200, 524,288 B,
  sha256
  `dbdfa2397660d9b59d0759606f53872473276f771baa7a9ce874dee7a35b01b2`
  — exact match to the M3 build.
- **`/blood10do/grindhold.js`** — HTTP 200, 3,157 B, sha256
  `94c8d22ddefcad50d645e2b35c9bfca44100713e7a9bbce2c372474e6ff0c2ed`
  — identical to the dist source.
- **`/blood10do/`** — HTTP 200, 3,447 B; "Play Grindhold"
  present ×1; the new header copy present.
- **`/`** — HTTP 200, 819,924 B, sha256
  `e682452dc84fdfd6b499182b7ded1c679d97ac399689d1dba4498948699bec92`
  — byte-identical to the verified artifact export; the new
  note-bar line present ×1; the old "no game is hosted
  here" text absent (0). One wrinkle, resolved: the very
  first fetch returned the pre-deploy desktop (819,871 B,
  old text) from Cloudflare's edge cache (`Cache-Control:
  public, max-age=300` on `/`). A cache-busted fetch
  immediately returned the new desktop, and after the TTL
  rolled over the plain `/` fetch also served the new
  bytes. No action was needed; it was cache, not a bad
  deploy.
- **Untouched routes** — `/play`: 94,537 B, sha256
  `11793089df4dbfb7bbd3da45618ac2d48c83d02199c43ce4cec8a15a672008a9`;
  `/agents.json`: 14,564 B, sha256
  `3a07c6dac2342f38fb0148cad870ba6376bf4bd5eb2f9de70bd245a838896a37`
  — both the known bytes, unchanged.

No rollback was needed or performed — every check passes.

## 7. Filing provenance — the gate stop and the release

This record was filed after the deploy, on a second attempt
at the filing only (the deploy itself was never gated):

- The deploy worker completed the deploy and the §6
  verification, then **stopped at an execution-risk gate**
  while setting up the temporary worktree from the book's
  `origin/main` to file this record. It wrote nothing: no
  record file, no commit, no push; the book clone was left
  exactly as found (branch `main` @ `ac16546`, clean tree;
  the fetch had advanced only the remote-tracking ref).
- Mike's scoped release (Blood Grimoire chat, 2026-12-29
  12:14 PT, verbatim): **"Proceed: execute, commit, and push
  the blood10do Grindhold deploy record in the Grimoire
  book"** — scoped to git operations in the Grimoire book
  clone for this one filing.
- This filing was executed under that release, and under
  nothing else. The stopped attempt's leftover detached
  worktree was removed and replaced under the established
  temporary-worktree mechanics.

## 8. State at this filing

- Grindhold M3 is **live** as blood10do's built-in test
  game at bloodgrimoire.com, deployed and verified at the
  domain (§6). Status: **shipped — awaiting Mike's
  tap-through** (his click on Play Grindhold, on desktop
  and on iPhone, settles the §5 watch-items).
- The M4 swap, when M4 passes in the Game Maker lane, is a
  future deploy on Mike's word by the same route; nothing
  about it is authorized by this record.
