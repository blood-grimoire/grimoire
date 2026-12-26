# Major Blood session claim — build record (2026-12-26)

Mike's asks (2026-12-26 13:12 PT): a way to end the game on
purpose and still get credit; an in-game button the house grants
the run's XP through, in addition to the loader's paste-a-claim
flow; and reuse of the cartridge "prove it's you" session inside
Major Blood while both windows stand open on the desktop.
Sequencing ruled 13:16 PT: session hand-off + claim button
first; the upgrade-balance pass is a separate later build and
was not touched here. The build was released for processing by
Mike's gate sentence at 13:17 PT.

## Design as built

Three bolt-ons. No redesign; no upgrade table, cost, or level
was changed anywhere.

### 1. The session hand-off (loader → game, page memory only)

The Cartridge Loader and Major Blood are windows of one desktop
page, so the hand-off is a page-memory global, the same channel
the session sheet already travels (`window.__sosSession`):

- On a front-door sign-in success, the loader publishes
  `window.__sosHouseSession = {token, address, network}` —
  the house session token it already holds as `doorSession`,
  the proven address, and the active cartridge network name.
- It is cleared at every point the proof is forgotten: the
  door Lock button, the legacy lock button, and the loader
  window's close cleanup (MutationObserver).
- The token is never written to localStorage, sessionStorage,
  cookies, or any URL. It dies with the page, exactly as
  `doorSession` does. The game reads it; it never copies or
  stores it.
- A standalone game (its own tab at /play, or the standalone
  page anywhere) has no loader and no hand-off: nothing is
  offered and nothing changes there. The standalone host file
  is untouched, and the shipped standalone page is
  byte-identical to the previous build apart from the wasm
  payload.

### 2. The Claim XP button (game → house)

At run end the claim panel — the same panel that has always
offered the claim for copy-paste — gains a "Claim XP from the
house" button when, and only when, a live house session stands
for the claim's own address:

- The click re-reads the hand-off at click time (a session
  locked or expired since the panel opened is not used), then
  posts the claim object to `POST /claim` at
  house.bloodgrimoire.com with `{session, network}` added —
  the exact contract the loader's own claim flow uses.
- The house still re-simulates the run before anything is
  written; the button is a courier, not a trust.
- The verdict is shown in the panel: `issued` (with XP before
  → after and the level), `verified-no-rewards`, `pending`
  (the submit-and-wait semantics of the terQUEUED fix: a queued
  reward is not a refusal and must not be submitted again —
  the button stays down and the sheet is polled until the
  validated entries land), or refused with the house's reason.
  The button re-enables only on a refusal or a network failure
  — outcomes under which nothing was written.
- After an issued claim the shared session sheet is refreshed
  from `GET /sheet`, so the next run starts from the sheet as
  it now stands (a level gained changes the config the next
  claim is checked against).

### 3. The retire verb

- Core: `Game.retire()` — from play or the shop, the run moves
  to its over phase; the tallies stand exactly as they are; no
  randomness is consumed and no tally moves; a call at the
  title or after the run is over does nothing. New wasm export
  `bh_retire`.
- Host: a visible bar — "Retire run — end here and claim this
  run" — stands during a character run in play and in the
  shop. Characterless runs never see it (no character, no claim
  to bank; the vanilla game stays the vanilla game).
- The retire is a core input event in the claim log — the step
  `"r"` — never a host-side truncation the replay cannot see.
  The run reaches the same game-over screen and the same claim
  panel a fallen base produces.
- FORMAT: an appended A5 amendment in the cartridge repo
  (`FORMAT.md`) adds `"r"` to the step vocabulary, in the
  format's own amendment form. Both replay implementations —
  the house worker's `replay()` and the lab's
  `tools/claimcheck.mjs` — learned the step (one line each).

## Proofs

- **Core battery**: `blood check core` / `blood check web` ok;
  `blood lint core web` 0 findings; `blood test core`
  **20/20** (the 18 standing tests plus two retire tests:
  retire in play banks the tallies standing; retire at the
  title does nothing and retire in the shop banks the cleared
  wave). `node smoke.mjs` PASS with the standing numbers to
  the digit (wave 1 in 1,335 steps, 329 earned, 5 docked,
  3 reds down). `node hostcheck.mjs` OK; `node embedcheck.mjs`
  EMBED HARNESS PASS.
- **Characterless / no-retire determinism**: blind identical
  input scripts (steps, buys, dashes, nexts; retire never
  called) driven through the pre-change core and the new core,
  every state frame compared byte-for-byte — **54,184
  operations across five scenarios** (two characterless;
  Ember Mage lvl 5; Bulwark Knight lvl 3; Shadowstep Rogue
  lvl 4): all frames byte-identical, all results identical.
- **Retired-run replay agreement, two implementations**: the
  rehearsal claim below replayed through the lab's
  `tools/claimcheck.mjs` printed exactly the claim's stated
  result, and the deployed house's own re-simulation accepted
  and paid it.
- **Live rehearsal, testnet only** (full receipts in the
  cartridge repo, `house-worker/TEST-RECEIPTS.md`): Doorprobe
  (testnet, `rH7ss8scJdkD5h27ghpjNyKV1pNCzsPpRV`), sheet and
  lab-minted session published exactly as the loader publishes
  them, the real embed host and real new core in a DOM harness.
  Passive play to 2 docked greens → Retire at wave 1 (claim log
  912 steps, ending in `"r"`; result score 10, waves_cleared 0,
  greens_docked 2, reds_killed 0, whales_killed 0) → the
  in-game Claim XP button → house verdict `issued`, XP 0 → 4.
  The xp_gain stands on the testnet trail: tx
  `935F7EB801F31B232E0F232372896577A64282E4C4D3ECD3A9FCA343F68EE7E6`,
  ledger 819148. Doorprobe's sheet after: XP 4, EVENTS 2.
- **Mainnet untouched**: no mainnet claim, creation, or write
  of any kind ran in this build. After the house deploy,
  Terramike's mainnet sheet was read back unchanged
  (925 XP, LEVEL 5, EVENTS 27).

## Deploys and live bytes

- **House worker** (`bloodcart-house`): pre-change source saved
  at `house-worker/rollbacks/2026-12-26-pre-sessionclaim/`;
  deployed `deploy.py --write --network mainnet --route`
  (upload success, domain attached). The only worker.js change
  is the one-line `"r"` replay step; the new game core binds
  at deploy time from `bloodhook-defense/dist/game.wasm`.
- **Game core**: `dist/game.wasm` 48,027 bytes, SHA-256
  `a9a436339387f80584d8661c7f231ffa1e3f62c87e083c4968e1b539194af251`
  (was 46,269 bytes).
- **Desktop** (artifact `sanguineos`, edited only through the
  artifact tools, then exported): 774,920 bytes, SHA-256
  `615961d53d3000c6f5e1e69264e1630c8c5e3a4df6d62e232913155a2f8d4313`.
  Independent verification of the export: the embedded wasm
  decodes to the new core byte-for-byte (`bh_retire` among its
  exports); the inlined host body is byte-identical to the
  transformed `web/host-embed.js` source (the exact code the
  rehearsal exercised); the loader carries one
  `__sosHouseSession` publish and three clears; both inline
  script blocks pass `node --check`. Rollback:
  `bloodgrimoire-site/rollbacks/desktop-pre-sessionclaim-2026-12-26.html`
  (764,940 bytes, `511a6346…`, the terQUEUED-fix desktop).
- **Site deploy** (`bloodgrimoire-site/deploy.py --write`):
  apex and www serve the desktop byte-identical to the export;
  `/play` serves the new game page byte-identical on both
  hostnames — 94,537 bytes, SHA-256
  `11793089df4dbfb7bbd3da45618ac2d48c83d02199c43ce4cec8a15a672008a9`.
  Game rollback:
  `bloodgrimoire-site/rollbacks/game-pre-sessionclaim-2026-12-26.html`
  (92,193 bytes, `9a1fd9fe…`).

## Status

Shipped — awaiting Mike's tap-through. The tap-through path:
prove the wallet in the Cartridge Loader, open Major Blood,
play, retire mid-run, and claim from the game's own panel.
The upgrade-balance pass remains a separate build, not
started.
