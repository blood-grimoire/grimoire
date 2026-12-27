# THE ARMORY — Ledger RPG character viewer · 2026-12-26

**Status: SHIPPED — awaiting Mike's tap-through.**
Mike's order (2026-12-26 16:52 PT): build the WoW-Armory-style viewer —
public, no "prove it's you", a character's derived sheet rendered as an
avatar that grows with level. His gear ruling, in substance: *every
character wears the starting default gear for their class until gear is
added to the game; same-class characters in default gear look alike, and
that is accepted.* His future direction, recorded here and NOT built:
color options at character creation — "Ledger Player One" style
customization, a creation expansion for later.

Read-only build. No house changes, no format changes, no ledger writes,
no creation-flow changes. The game core was not touched.

## What shipped

One viewer core, two surfaces. The core is a single source file,
`armory-core.js` (23,850 B, sha256 `764bb9b9…52ae15`), carried **verbatim**
by both surfaces — the standalone page embeds it inline, and the desktop
embeds it as a script section (verified byte-for-byte as a substring of
the deployed export, and re-extracted byte-identical after deploy).

1. **Standalone page — https://bloodgrimoire.com/armory**
   (37,314 B, sha256 `6d345ceb…`, byte-identical at apex + www).
   Shareable character links: `/armory?a=<address>`, testnet via the
   loader's own convention `&cartnet=testnet`. Worker route added to
   `deploy.py` on the Castle pattern; rollback
   `rollbacks/worker-pre-armory-2026-12-26.js` saved before firing.
2. **SanguineOS window — "The Armory"** (desktop 812,012 B, sha256
   `0863161d…`, byte-identical at apex + www; rollback
   `rollbacks/desktop-pre-armory-2026-12-26.html`). Desktop icon,
   taskbar label, and a Bloodhound index entry. Its network follows the
   cartridge layer's existing `?cartnet=testnet` page switch, like the
   Cartridge Loader. Desktop diff vs rollback confined to the Armory
   insertions (483 added lines; the only replaced lines are the ORDER,
   LABELS, and BH_APPS registry lines themselves).
   `/play` (`11793089…`) and `/castle` (`1ca2ba20…`) verified
   byte-unchanged across both deploys.

## Data — derived, never asserted

- **Sheet:** the house `/sheet` endpoint (the same derivation the loader
  and the game consume).
- **Flavor:** the viewer's own public trail read — one WebSocket
  `account_tx` over the player's account, BLOODCART/1 memos only (the
  loader's pattern): trail entries, **lifetime boss kills** (per-kill
  entries count 1; settlement entries contribute their carried
  `boss_kills`), genesis ledger + date, last activity.
- The page says what it is: *anyone can recompute this sheet from the
  public ledger.* Looking was never gated; the SignIn door guards
  playing a character, never viewing one.
- Verdict states, all honest: `ok` renders; `none` shows the empty state
  ("No character stands on this trail"); `refused` shows the house's
  reason; `legacy-encrypted` shows the ceremony-era notice (with the one
  recorded exception below); unreachable house shows an offline state.
  Nothing is rendered from invented data, ever.

## The roster

- **Terramike** (Mage, `rfYZ17wwhA4Be23fw8zthVmQQnrcdDRi52`) — read live.
- **Primus** (Knight, `rnUH12gyKQR9UUrKLVY9h8bTdpAaB3iG2n`) — a
  ceremony-era (v1.2) character; his trail is sealed under its own
  version's path and does not open to a public read. His card carries
  the sheet **as issued at genesis** (release record,
  CARTRIDGE-RELEASE-2026-12-26) with the provenance printed on the
  card. Verified for this build by public read: his trail still holds
  exactly **1 entry** — the genesis, tx `E316F8B3…` @109256177 — so the
  sheet cannot have moved: XP 0, level 1, STR 12 / DEX 8 / VIT 14 /
  INT 3 / WIS 6 / LUK 8, Bulwark.
- Testnet profile's roster: **Doorprobe** (Mage, Mike's testnet wallet).

## Starting default gear (identical for every character of a class)

| Class | Weapon | Armor | Signature piece |
|---|---|---|---|
| Knight | Recruit's Arming Sword | Recruit's Plate | Oathbound Kite Shield |
| Rogue | Initiate's Fangs (twin daggers) | Roadworn Leathers | Shadowstep Hood |
| Mage | Apprentice's Emberstaff | Emberweave Robes | Emberweave Pointed Hat |
| Cleric | Acolyte's Mace | Vestments of the Vigil | Mend Halo Circlet |

Gear slots in the renderer are these three pieces. When gear enters the
game as trail entries, the renderer takes gear from the trail; until
then, the default set is the whole wardrobe — by Mike's ruling, not by
omission.

## The avatar — stat → visual mapping

The avatar is a deterministic pure function of (sheet, address,
genesis). Same inputs → byte-identical SVG string, on any machine, from
either surface. All emitted coordinates are rounded to 2 decimals.

| Input | Visual effect |
|---|---|
| Level | Overall scale `0.78 + 0.42·min(1, ln L / ln 50) + 0.06·max(0, ln L / ln 50 − 1)` (L1 .78 · L3 .90 · L10 1.03 · L50 1.20), feet grounded |
| STR + VIT | Bulk: torso half-width `24 + 18·clamp01((STR+VIT−16)/240)` |
| DEX | Lean: torso skew `−1.2 + 4·clamp01((DEX−5)/25)` degrees |
| INT | Aura: radius `56 + 48·clamp01(INT/40)`, opacity `0.10 + 0.30·clamp01(INT/40)`, in the ability's glow color |
| WIS | Secondary dashed ring: opacity `0.10 + 0.50·clamp01(WIS/40)` (a Cleric's halo also brightens with WIS) |
| LUK | Sparkles: `round(6·clamp01(LUK/16))` four-point stars, positions seeded by the address |
| Ability | Motif: Ember — flame + embers at the staff orb; Bulwark — kite shield + plume helm; Shadowstep — offset ghost silhouettes + twin daggers; Mend — light orb, rising motes, halo |
| Address | Seed (FNV-1a): trim shade jitter (≤12% toward white), weapon-hand mirror. Subtle only — default-gear classmates look alike, per Mike's ruling |
| Genesis `color` | **Forward hook, unpopulated:** if a genesis ever carries `color: {main, trim}` hex, the palette follows it. No genesis carries one; no creation or format change was made. This is where the "Ledger Player One" color options will land |
| Demerit | **Forward hook, at neutral:** the renderer accepts a demerit value (veil + horns at high values). No demerit entries exist on any trail; the value is 0 everywhere and nothing is faked |

Class palettes (defaults): Knight steel/cardinal · Rogue
charcoal/violet · Mage crimson/ember · Cleric ivory/gold.

## Proofs

- **Data layer (independent):** a Python harness re-derived sheets from
  the public ledger alone (FORMAT §6 + A1/A2 + settlement E4, chain
  verified) — Terramike: **MATCHES** house /sheet exactly (57 entries,
  3,168 XP, level 10, STR 179 / DEX 18 / VIT 102 / INT 36 / WIS 32 /
  LUK 8, **86 lifetime boss kills**; genesis @109258537, last activity
  @109261309). Doorprobe (testnet): **MATCHES** (6 entries, 340 XP,
  level 3, 21/11/16/18/15/5, 8 kills). No-character address: verdict
  `none`, 0 entries.
- **Shipped code, live:** the core's own `armoryFetchTrail` run against
  the real endpoints returned the identical flavor for Terramike
  (57 / 86 / 109258537 / 109261309) and Doorprobe (6 / 8 / 817940 /
  821348).
- **Renderer:** all four classes render deterministic (two renders
  byte-identical), well-formed XML, balanced groups, no NaN/undefined.
  Terramike's avatar SVG sha256 `c6a703db…e3668` — and the copy of the
  core extracted from the deployed desktop produces the **same hash**:
  the two surfaces draw the same figure, proven numerically.
- **Page flow (DOM harness, linkedom):** 9/9 — Terramike loads through
  the page's own buttons with his real sheet, avatar identical to the
  core render; the empty state and the Primus recorded path (with
  provenance) both render as designed.
- **Deploys:** every payload above verified byte-identical at the
  custom domain after deploy; baselines for `/`, `/play`, `/castle`
  captured before and matched after.

## Honest gaps

- No rasterized visual check was possible from this VM (raw-Chromium
  egress limits, per AGENTS.md): avatar geometry is validated
  structurally — well-formed, balanced, deterministic — and the court's
  tap-through is the visual verdict.
- The standalone page's trail read and the window's both depend on the
  public XRPL WebSocket endpoints from the visitor's browser — the same
  dependency the Cartridge Loader already carries in production. If the
  trail read fails, the sheet still renders from the house derivation
  and the page says the trail read is unavailable.

---

## Addendum — tap-through + dark mode · 2026-12-26

**Tap-through: PASSED.** Mike opened Primus's card in the SanguineOS
window and ruled it on sight — *"hahaa thats great!"* — and in the same
breath ordered the follow-up: *"we need a dark mode LOL."*

**Dark mode: SHIPPED the same evening — awaiting Mike's tap-through.**
Both surfaces, one shared core, as before:

- **Core:** `armory-core.js` is now 25,487 B, sha256
  `749ea81a…86a6b`. It adds per-class dark palettes
  (`ARMORY_DARK_PALETTES`), a dark skin tone, and theme helpers keyed on
  `localStorage["armory-theme"]`. `armoryAvatarSVG` /
  `armoryFigureParams` take an optional theme argument; with no theme
  or `"light"` the output is the shipped rendering, byte for byte.
- **Standalone page** (42,137 B, sha256 `4b7e7e60…87160`, apex + www
  byte-identical): the whole stylesheet runs on variables — page
  background, panels, stat text, banners (including the ceremony-era
  notice), roster cards, inputs, state box, and the avatar backdrop all
  follow the theme. A toggle button sits in the page toolbar. A
  pre-paint script applies the stored choice (or the media preference)
  before first paint, so there is no flash of the wrong theme.
- **SanguineOS window:** the same core embedded verbatim (extracted
  from the edited desktop and verified byte-identical to the shared
  file), eleven dark rules scoped to `.armory-window` only — no other
  window is touched — and a "Dark mode / Light mode" toggle beside the
  Terramike and Primus roster buttons. Desktop now 816,100 B, sha256
  `b9c488ef…df20`, apex + www byte-identical. `/play` (`11793089…`) and
  `/castle` (`1ca2ba20…`) verified byte-unchanged across the deploy.
  Rollbacks saved before firing:
  `rollbacks/desktop-pre-armory-dark-2026-12-26.html`,
  `rollbacks/worker-pre-armory-dark-2026-12-26.js`.

**Defaults and persistence.** One stored choice (`armory-theme`) is
shared by both surfaces and survives reloads; choosing a theme writes
it, merely opening a surface does not. Before any stored choice: the
standalone page follows `prefers-color-scheme`; the SanguineOS window
defaults to dark under the Sanguine skin and light under the Mac skin.
Toggling redraws the shown character in the new theme.

**Theme is presentation, not identity.** The same sheet produces the
same avatar geometry in both themes — only palette values change.
Verified: with fill/stroke colors stripped, the light and dark SVGs
are identical for Terramike and Primus on the standalone surface.
Avatar hashes (full): Terramike light
`c6a703db4d75780cd4b389c405ee9d4187b54b45992342a6f8be17eabb2e3668`
— **byte-identical to the pre-change hash in the record above** —
dark `7df1420d91d38b19a7d4d35b490d801eef078064241790f29a23edfd4c2facb5`;
Primus light
`dba87fdaa590852c3014e8b367ee651e878cf43e10394b043beeaca920ea38b1`,
dark `1a3797342ceb03d3fb26b368c25e3d965c008bf64e96e1f31bfc882220aeb190`.

**Proofs.** Standalone DOM harness (linkedom): 20/20 — default follows
the media preference both ways, a stored choice wins over the media
preference, defaults never persist, toggling persists and redraws,
Terramike and Primus render in both themes with geometry identical
across themes, Primus's provenance banner intact, empty state intact.
The desktop's embedded core was verified byte-identical to the shared
core in source before deploy, and the deployed desktop and standalone
page were verified byte-identical at apex + www after deploy. The
no-raster limit from the first build stands: the dark look's visual
verdict is Mike's tap-through.
