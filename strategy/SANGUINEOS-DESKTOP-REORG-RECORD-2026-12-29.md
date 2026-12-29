# SanguineOS Desktop Reorganization — Record

**Date:** 2026-12-29
**Status: SHIPPED — awaiting Mike's tap-through.**
**Scope:** bloodgrimoire.com desktop payload only (artifact `sanguineos`).
No Worker route changes; no other surface touched.

---

## 1. Authority

- **Mike's request** (Blood Grimoire chat, 2026-12-29 12:17 PT): organize
  the sOS desktop — on mobile the desktop icons are at max visible and
  the Begin button only has the original choices. Add desktop folders
  for icon sets to organize info; leave blood10do, Armory, Cartridge
  Loader, Major Blood, Bloodhound and Grimoire on the desktop; add
  Begin Menu items that load on a mobile screen.
- **Inventory + design** (same day, read-only pass over the live export):
  24 desktop icons, 26 windows, and a Begin menu holding only 10 apps.
  Mechanism diagnosis: the icon layer lays icons out in wrapping
  columns with no scroll surface and no mobile sizing, so columns past
  the phone's edge are clipped by the fixed, overflow-hidden desktop;
  the Begin menu's left column is the first four entries of the
  original icon order, frozen from the first build, and the menu has
  no max-height or scroll. Three hand-maintained lists (desktop icons,
  Begin items, Bloodhound's search index) had drifted apart — 16
  windows, including blood10do, the Armory and Cartridge Loader, had
  no Begin entry at all.
- **Design approval** (2026-12-29 12:20 PT): Mike tapped and confirmed
  "Build it as proposed" against the grouping presented in chat.
- **Deploy word** (2026-12-29 12:27 PT): Mike tapped and confirmed
  "Deploy the desktop reorganization to bloodgrimoire.com" against the
  prepared candidate identified by hash in §3.

## 2. The design as built

- **Top level — exactly 9 icons, in this order:** blood10do · The
  Armory · Cartridge Loader · Major Blood · Bloodhound · The Grimoire ·
  Hand Tools (folder) · The Records (folder) · The Court (folder).
- **Folders:**
  - **Hand Tools** (8): Mark of Blood · Scent of Blood · Blood Sigil ·
    Blood Scale · Blood Tap · Blood Vessel · Blood Measure · Blood
    Presence.
  - **The Records** (4): The Reading Room · Inscription Loader ·
    Pulse · The Lab.
  - **The Court** (6): Use Cases · Hookcraft Log · The Bigger
    Picture · The Law · The Sanguinerian Way · About SanguineOS.
- **Folder interaction:** a folder is a desktop icon that opens an
  anchored panel (not a window; no taskbar button). Member tap opens
  the member's window and closes the panel. Esc, outside tap, window
  focus, and dragging the folder icon all dismiss it. Members are not
  draggable — drag remains a top-level behavior only, and the existing
  per-icon drag code is unchanged. At ≤640px the panel is a
  bottom-anchored sheet with a 3-column grid and ≥48px targets, with
  internal scroll if needed.
- **Begin menu:** one flat list with section headings (not nested
  folders), generated from the same data structure that builds the
  icons and Bloodhound's index: the six keepers first in Mike's order,
  then Hand Tools / The Records / The Court sections, then Manifesto
  and Blood Height, then the GitHub link last. The Theme / Shut Down
  footer is pinned outside the scroll area. Mobile mechanics: the menu
  carries a max-height (the same safe-area calculation the taskbar
  uses), the item area scrolls (`overflow-y:auto`), and at ≤640px the
  layout collapses to a single column with ≥48px items.
- **Single source of truth:** desktop icons, Begin items and
  Bloodhound's search index are all generated from one app/folder
  data structure. Bloodhound's index now covers all 26 windows,
  including Cartridge Loader and blood10do, which it previously
  missed.
- **Doors kept:** Manifesto (first-logon auto-open) and Blood Height
  (tray clock) keep their existing doors and gain Begin entries; they
  have no desktop icon or folder.
- **Untouched:** the boot/logon flow and behavior (logon still
  auto-opens The Grimoire; Manifesto on first visit), all window
  contents, the skin/theme system, localStorage keys, and every
  Worker route.

## 3. Identities

- **Artifact:** `sanguineos` **v60** (edited only through the artifact
  flow; export verified byte-identical to deploy.py's input).
- **Export:** 826,137 B, sha256
  `cb184e5eb724ccf545dd0db26d602e27b2808d77f3a630b2036b1ce896df2af4`
  (v59 was 819,924 B, sha256 `e682452d…`).
- **Candidate:** `worker-candidate-sosfolders-2026-12-29.js`, sha256
  `0b069650402abd48fc48df2c623d63e35e7065336bd9a28267a88f35ec3e3006`.
  **Size note, stated as found:** the candidate file measures
  2,670,672 B on disk, while the figure reported at build time (and
  reported by deploy.py's own build line for the assembled worker)
  was 2,670,627 B — the same +45 B reporting pattern seen on the
  Grindhold candidate. The sha256 is identical across the candidate
  file, the deployed payload and the post-deploy snapshot payload.
  **The hash governs.**
- **Rollback (saved before the candidate was built):**
  `worker-pre-sosfolders-2026-12-29.js`, read-only + sidecar; its
  extracted payload hashes to `bd6dbc43…` — byte-identical to the
  Grindhold build that was current production at save time.
- **Post-deploy snapshot:** `worker-post-sosfolders-2026-12-29.js`,
  read-only + sidecar; envelope sha256 `e5174409…`; extracted payload
  byte-identical to the deployed candidate.
- **Housekeeping note:** during the deploy an accidental
  `fetch-current-worker.py --help` invocation briefly saved a stray
  file named `rollbacks/--help`; it was removed immediately and was
  never a rollback of record.

## 4. Preparation verification (pre-deploy)

DOM harness (linkedom executing the real inline script): **26/26
PASS** —

- top level renders exactly 9 icons in the approved order;
- logon flow behavior unchanged (user-tile click → desktop, The
  Grimoire auto-opens, Manifesto opens on first visit);
- each folder panel opens with exactly its members in order (8 / 4 /
  6); a member click (Mark of Blood) opens the right window and
  closes the panel; Esc closes; outside tap closes;
- Begin opens with all 26 apps in the exact order (keepers → Hand
  Tools → The Records → The Court → Manifesto → Blood Height),
  section headings in order, the GitHub link last, the footer outside
  the scroll area and all items inside it; a Begin item click
  (Cartridge Loader) opens the window and closes the menu;
- Bloodhound opens, its index reads "26 windows", and searches find
  Cartridge Loader and blood10do.

CSS verified in the built bytes: the Begin max-height safe-area
expression, the flex-column menu with pinned head/footer and
scrolling list, the ≤640px single-column / 48px-item rules, and the
folder panel's desktop and bottom-sheet forms. The candidate differs
from the then-production bundle only in the desktop payload — all 16
other embedded payloads and the Worker code are identical.

**Limits, stated plainly:** no real-browser pass exists for this
build (raw Chromium cannot navigate on this VM — the standing
limitation). The harness proves open/close logic and content, not
pixel geometry: the folder panel's anchored position on a real
screen, the mobile bottom-sheet and Begin scrolling feel on a phone,
and pointer-drag behavior (drag code unchanged from production, not
exercised in the harness) are reserved for Mike's tap-through.

## 5. Deploy and domain verification

Deployed 2026-12-29 via `deploy.py --write` (no 429): html 826,137 B
→ worker 2,670,627 B (assembled figure; see the §3 size note);
upload success; custom domains `bloodgrimoire.com` and
`www.bloodgrimoire.com` attached.

Verification at **https://bloodgrimoire.com** (actual values read):

- `/` — 826,137 B, sha256 `cb184e5e…` — byte-identical to the v60
  export; `folderPanel` present, folder labels (Hand Tools, The
  Records, The Court) present, panel/Begin classes present.
  **Edge-cache wrinkle, recorded honestly:** the first cache-busted
  fetch returned the pre-deploy v59 desktop (819,924 B, `e682452d…`)
  from Cloudflare's edge cache (`Cache-Control: public,
  max-age=300` on `/`); a second cache-busted fetch ~20 s later
  returned the new bytes, and after the TTL rolled over the plain
  `/` fetch also serves the new bytes. Cache, not a bad deploy.
- Untouched routes, all exact: `/play` 94,537 B `11793089…`;
  `/agents.json` 14,564 B `3a07c6da…`; `/blood10do/grindhold.sfc`
  524,288 B `dbdfa239…`; `/blood10do/` 3,447 B with "Play Grindhold"
  present.

No rollback was needed or performed — every check passes.

## 6. Provenance of this filing

The deploy worker completed the deploy and the domain verification,
but its first attempt to file this record stopped at the
execution-risk gate: `git fetch origin` in the book clone failed
with "Host key verification failed", and per this lane's established
pattern the worker stopped rather than working around a verification
failure — no worktree was created, no record file was written,
nothing was committed or pushed. This filing is made under Mike's
scoped release (Blood Grimoire chat, 2026-12-29 12:42 PT, verbatim):

> "Proceed: execute, commit, and push the SanguineOS desktop
> reorganization record in the Grimoire book"

## 7. Status

**Shipped — awaiting Mike's tap-through.** The deploy is confirmed at
the domain by the byte-level checks in §5; the folder panel's
placement, the mobile bottom sheet, and Begin's scrolling on a real
phone are Mike's to settle by tap, as §4 states.
