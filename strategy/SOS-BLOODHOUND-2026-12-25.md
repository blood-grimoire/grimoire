# Bloodhound — a search window for SanguineOS, built and proven, deploy held

Date: 2026-12-25. Lane: the ❤️Blood Grimoire chat. Authority: Mike's
ruling of 2026-12-25 22:48 PT: "Build Bloodhound now — a standalone
search window on the desktop." The idea is Mike's. The name is the
lane's, adopted in the same exchange. The deploy to bloodgrimoire.com
did NOT run. It stands at Gate 0 of the Deploy Gate List. It waits for
Mike's word for that exact deploy.

## What was built

One new window stands on the SanguineOS desktop. Bloodhound takes the
third icon position, after The Grimoire and The Reading Room. The
desktop now holds 20 icons. Every other icon kept its place.

One query box searches the whole castle. The index is embedded in the
page. Nothing is fetched. Nothing leaves the page. The index holds 99
entries from three sources:

- 22 windows: every registered SanguineOS window, with a one-line
  account of what it does and the words a visitor would use for it.
- 65 spells: every spell in the book, with its writing, its status,
  and its one-line capability.
- 12 help entries: the desktop's own features and commands, each a
  title and a short answer.

Matching is substring and token based. Ranking runs exact name first,
then name tokens, then keywords, then the line text. At most 30
results stand, best first. An app result opens its window. A spell
result opens The Grimoire window. A spell that has a window of its own
offers that window as well. Nine spells hold windows: Mark of Blood,
Scent of Blood, Blood Tap, Blood Presence, Blood Sigil, Blood Scale,
Blood Vessel, Blood Measure, and Blood Height. A help result prints
its answer in full and offers its window where one applies.

The empty query shows the shape of the index. The counts are computed
from the arrays themselves: 22 windows, 65 spells (49 cast, 16
proposed), 12 help entries. Example queries stand as clickable chips.
A query with no hits says so in plain words — "The hound found
nothing" — and offers The Grimoire. Result rendering is text-safe.
A typed query is never injected as markup.

## Index provenance

The spell index is generated, not hand-kept. The generator stands at
`~/workspace/bloodgrimoire-site/gen_bloodhound_index.py`. It joins the
canonical registry (`agents.json`: slug, status, summary) with the
writing groupings the desktop's own Grimoire explorer carries. The
join verifies before it writes: 65 unique spells, every slug matched,
statuses in agreement, census 49 cast and 16 proposed. Its output,
`bloodhound-index.json`, is embedded in the page verbatim. A refresh
reruns the generator and re-embeds its output. Bloodhound is an app,
not a spell. `agents.json` did not change. The census does not move.

## What did not change

The boot → logon → Begin ceremony did not change. The castle clock,
the Reading Room, the Pulse, and the six Wave 1 Hand Tools did not
change. The embedded payloads prove it: the Bloodhook Defense wasm
string and all six Hand Tool wasm strings are byte-identical to the
pre-build export, compared string for string.

## Browser proof

The proof ran in real Chromium (Playwright, system Chromium) against
the exported page bytes. 27 checks ran. 27 passed. Zero page errors.

- The boot → logon → desktop flow completes. The desktop shows 20
  icons. Bloodhound stands third.
- The empty state prints the true counts: 22 windows, 65 spells,
  49 cast, 16 proposed, 12 help entries.
- "sigil" ranks Blood Sigil first. "address", a capability word,
  finds Blood Sigil. "oracle" finds Blood Oracle and the Pulse
  window. "theme" ranks the skin help entry first. "convert" finds
  Blood Scale and Blood Tap.
- A spell result's Open button opens the Sigil window. A windowless
  spell's Registry button opens The Grimoire.
- A nonsense query earns the plain no-hits answer and the Grimoire
  offer.
- Bloodhound's own controls pass: minimize hides, the icon restores,
  search runs after restore, close removes the window.
- The skin flips Sanguine → Mac through the Begin menu Theme button.
  The "scale" query passes under the Mac skin. The skin flips back.

One harness fault stands on the record. The first proof run failed
its icon click: the first-boot flow leaves The Grimoire and the
Manifesto open, and the harness had not closed them. The harness
closed every auto-open window and re-ran clean. The page was never
the fault.

Bloodhound is local-compute. It needs no live service. The proof is
complete in-browser; no network caveat stands on this build.

## Size and the held deploy

The exported page is 609,892 bytes. The live page is 578,690 bytes.
The growth is 31,202 bytes: the window, its code, and the index.

The deploy is HELD at Gate 0. `deploy.py` did not run. Production
still serves the Wave 1 desktop. The finish is one command on Mike's
word for this exact deploy: run the deploy, then confirm apex and www
serve 609,892 bytes identical to the export and `/play` remains
78,625 bytes. Then Mike's tap-through closes the build.

## Errata — the tag pill overlap (2026-12-25, after Mike's tap-through)

Mike's tap-through found a rendering defect. The search was fast and
correct. In the result rows the tag pill stood on top of the result
title. The WINDOW rows showed the fault in full. The title began under
the pill and only its tail showed.

The cause was a class name collision. The app tag carried the classes
`bh-tag win`. The bare class `win` is the desktop window class. The
global window rule sets `position: absolute`. The pill left the flex
row and rendered at the title's own origin. The SPELL and HELP tags
carried no colliding class and stood correct.

The fix is a rename and nothing else. The CSS selector `.bh-tag.win`
is now `.bh-tag.is-win`. The render code now builds the class string
`bh-tag is-win`. The declarations did not change. No index data
changed. No search behavior changed. No other app changed.

The proof ran in Playwright with system Chromium against the new
export. The flow ran boot, logon, desktop, Bloodhound. The queries
convert, sigil, and oracle ran under the Sanguine skin, then under
the Mac skin after a flip through the Begin menu, then under Sanguine
again. Each pass measured 11 result rows. No tag box intersected its
title box in any pass. Every tag computed to `position: static`. One
functional check passed beside the geometry: the first convert
result's Open button opened the Blood Scale window. The run held 35
checks with 0 failures and 0 page errors. Before the fix the same
harness measured the WINDOW rows with the tag and title boxes at
identical origins: 2 intersections on convert, 1 on sigil, 1 on
oracle, in each skin. After the fix the convert title begins 9 pixels
after the pill's right edge. The 9 pixels are the row's flex gap.

The new export is 609,898 bytes. The rename accounts for the 6-byte
growth over 609,892. The fix deploy is HELD at Gate 0. The live page
still serves the pre-fix Bloodhound build at 609,892 bytes.

## Tap-through receipt — 2026-12-25

The overlap fix deployed to bloodgrimoire.com on 2026-12-25. The
deploy saved the rollback artifact first. The apex and the www host
serve 609,898 bytes each. Each copy is byte-identical to the fixed
export. The /play route still serves 78,625 bytes, unchanged.

Mike ran the tap-through after the fix deploy. His verdict at 23:18
PT was one word: "perfect." The tap-through is GREEN. The Bloodhound
build, the overlap fix, and both deploys now stand confirmed by the
owner.
