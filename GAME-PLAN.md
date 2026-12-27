# Game Plan — the court's working map

Created 2026-12-27 on Mike's order ("a mapped game plan that we follow, add to and check off as we complete"). This is a living document, not a dated record: it is assembled from the book's records, and where an item cannot be confirmed from a record it is tagged UNVERIFIED rather than asserted. The current state of the book stands in [STATUS.md](STATUS.md); this plan is the road, STATUS is the ground.

**Last updated:** 2026-12-27.

**Standing law.** Nothing consequential moves without Mike's explicit word on exact terms — no trade, transfer, deploy, publish, send, or scope change on a prepared request or another agent's verdict. The operating categories of the Astra adoption bind every lane: laboratory tools local, XRPL qualification on testnet with disposable keys, Hookcraft and the Castle on Xahau testnet only, the Cartridge House on XRPL mainnet under house-controlled issuance with its stated limits. Claims are only what the receipts show; CAST is not qualified and CAST is not authorized; a missing receipt is acceptable, an invented one is an integrity failure ([EVIDENCE.md](EVIDENCE.md)).

**How this map is maintained.** Items are checked off in place with a date and a record link. New items are appended to their lane. Nothing is deleted: completed items move to the Done section at the foot, so the map keeps its history. State tags: [DONE] · [IN FLIGHT] · [NEXT] · [PARKED — Mike's ruling] · [GATED — needs X] · [MIKE'S CALL].

## Where we stand

- The book: 65 spells, 49 cast, 16 proposed; no spell stands at Verified or Qualified (STATUS.md).
- The Astra adoption pass shipped 2026-12-27 and stands **tap-through green** — the public record now states the operating categories, the true float, and the evidence-integrity rule.
- The Castle: season 1 CLOSED at the ledger; the Rev. 2 verifier rendered **WALL HELD** over the full interval, scoped to public adversary resistance. The bait has never opened and does not open on any record in this book.
- The Cartridge House issues on XRPL mainnet; the front door (paste address, Xaman proves control, claim-and-match) is live; Terramike stands as the first player's character, with Primus beside him.
- The Armory viewer is live on both surfaces, dark mode included.
- The COM battery stands 7 of 12, its five failures named in COVERAGE.md and STATUS.md.

## Lane 1 — Castle closeout

- [DONE] Build 1 — the wall stood up and held over its interval ([record](strategy/CASTLE-BUILD-2026-12-26.md)).
- [DONE] Build 2 — PORTCULLIS, VALVE v2 controls, on-ledger closure, CASTLE-08 evidence tooling, CASTLE.tla ([record](strategy/CASTLE-BUILD-2-2026-12-26.md)).
- [DONE] The tail build — settlement attempt, page/indexer update, build-2 records — has landed; the build-2 record above is its filing. (This plan's commissioning brief described the tail as in flight; the record supersedes that.)
- [MIKE'S CALL] **The CASTLE-05 settlement.** The tail executed the settlement script as scoped and it **failed on the ledger**: a plain top-up is a refundable inbound to TOLL and was refunded on sight, and the 1,500,000-drop principal sits below the retired Gatehouse's reserve headroom (`tecUNFUNDED_PAYMENT`). The liability stands preserved and covered by the account's balance (2,390,009 drops), named in STATUS.md. Resolution needs a design decision from Mike: a funding form TOLL accepts, a reserve release, or a governance act on that account.
- [NEXT] The Castle page's dynamic "Known limits" text is stale in two sentences — it still describes the KILL ruling and the CASTLE-07 manifest/verdict as pending; both closed 2026-12-27 (Astra adoption record, residual 1). A small page-lane correction.
- Before-BAIT checklist remainder (15-item numbering of the KILL-fix record): items 7 (policy cage v2), 8 (CASTLE-05 accounting — its settlement half is the item above), and 12 (red-team classes) stand **PARTIAL**; item 13 (published rules of engagement) **STANDING** — a bait-gate item, not a build item.
- [GATED — needs SOL] Item 14: independent review of the season evidence. No build can green this.
- [MIKE'S CALL] Item 15: the bait decision itself — Mike's explicit opening authorization, not given. The wall is proven; whether it ever opens is a separate ruling.
- [PARKED — Astra §11] Season-2 research — CASTLE STACK PROOF and DUAL v2 — deferred until season one is independently reproduced.
- [GATED — needs SOL] **H4**, the Hookcraft security qualification: SOL's to award, never self-awarded (the H1 pass prepared records under SOL's H1–H4 gates; independent review stays with SOL). UNVERIFIED in the book: whether any courier carrying the H1 pass has been sent — the book records no sending.

## Lane 2 — Toolchain

The court's court work pins **Blood 0.0.23** (README badge; the founding records). The two items below come from Mike's rulings in the main chat as relayed to this lane; **no book record yet states them**, so both stand UNVERIFIED against the book until a record lands.

- [NEXT] [UNVERIFIED] The three Alfred-side re-verifications pinned to 0.0.23 — finish these first.
- [NEXT] [UNVERIFIED] The 0.0.25 re-verification round — Mike ruled 2026-12-27 (main chat): fold the post-0.0.23 re-verification to 0.0.25; there is no separate 0.0.24 round.

## Lane 3 — Cartridge & Console

- [MIKE'S CALL] **The agent door** — designed in full ([design record](strategy/AGENT-DOOR-DESIGN-2026-12-26.md)): challenge/signature proof in place of Xaman, the same house, caps, and trail. The build is a FORMAT v1.4 amendment + two endpoints + the agent guide, in that order. It dispatches when Mike calls it; three build-time rulings wait with it — the public `door` field in enrollments (design lean: yes), the multi-wallet agent policy, and agent session lifetimes.
- [MIKE'S CALL] **Ledger Console re-freeze** absorbing the settlement format. The frozen console (2026-12-26) keeps the pre-settlement format by design and does not read settlement entries — a named divergence ([settlement record](strategy/SETTLEMENT-AMENDMENT-2026-12-26.md)). A re-freeze is a separate act on Mike's word; the polls/forms leans (Lane 4) say the freeze is not re-opened for unproven applications.
- [NEXT] **Returnlab teardown** — the throwaway `bloodcart-returnlab` receiver Worker from the return-URL experiment ([ceremony record](strategy/XAMAN-CEREMONY-TEST-2026-12-26.md) §setup). UNVERIFIED: the book records the lab's creation, not its current state; the teardown (Worker + its KV) is owed either way.
- [NEXT] **Growth-plan re-basing.** The growth plan ([record](strategy/GROWTH-READINESS-2026-12-26.md)) models a 25 XRP float and a 12/6 XRP alert ladder; the house was funded with **3 XRP** (Astra adoption record). The model and its thresholds need re-basing against the actual float at the next touch.
- [PARKED — named, unfixed] The claim-confirmation cosmetic residual: the game's confirmation line can read the sheet mid-issuance (the "XP 1610 → 1839" case, [config-gate record](strategy/CONFIG-GATE-FIX-2026-12-26.md)). The trail was never wrong; the display tidy-up was never separately ordered.
- [MIKE'S CALL] [UNVERIFIED] Xaman console settings confirmation — whether the app restrictions (Payment only, house-only destination) stand as guided, and the production webhook pointing at the house endpoint. No book record confirms the console state.
- [PARKED — named hardening] Commit-reveal house rolls — named as future hardening in the first-build record; the house RNG's fairness stands stated as not verifiable in the current format.
- Future game work the Armory already anticipates ([Armory record](strategy/ARMORY-VIEWER-2026-12-26.md)): a **gear system** (the renderer takes gear from the trail when gear enters the game as entries; until then every character wears their class's starting default gear) and **creation color options** — "Ledger Player One" (the renderer already reads a genesis `color` field if one ever appears; no creation or format change has been made).

## Lane 4 — The parked lane: console applications

[PARKED — Mike's ruling, 2026-12-26: "park this for after castle"] The whole lane opens after Castle closeout, and only on Mike's word.

- [PARKED] **Polls + forms** — design note written, leans locked ([note + rulings](strategy/LEDGER-CONSOLE-POLLS-FORMS-2026-12-26.md)): one definition format for polls and forms; house-written ballots behind the SignIn door as the default; totals displayed in a SanguineOS window first; a separate application on top of the frozen console.
- [PARKED] **Certificates + revocation** — noted extensions of the same lane (verification entries a door can check by recompute; revocation by superseding entry, plus an issuer blacklist). UNVERIFIED in the book: these stand in Mike's chat direction of 2026-12-26, not yet in any book record.
- [PARKED] **The quest docker** — a definition-driven quest/reward engine over verified trail data (predicates and a closed reward vocabulary; custom code only for a new kind of proof or reward). Its first item is the design note itself, not yet written.

## Lane 5 — Astra follow-through

From the adoption record ([strategy/ASTRA-ADOPTION-2026-12-27.md](strategy/ASTRA-ADOPTION-2026-12-27.md)):

- [NEXT] **BG-R06 — the Tribunal conformance increment**: compare transitions, rejected transitions, terminal states, and counterexamples between the Blood model and the reference — state-count agreement stands labeled as corroboration, not equivalence. DEFERRED WITH REASON in the adoption; it is the Tribunal's next increment.
- [GATED — direction adopted] **Priority 2, the reproducible-evidence subset program**: one documented path from a clean environment to expected verification results for a representative subset (Mark of Blood, Sigil, Ward, Covenant, Oath, blood-xrpl, the Tribunal, the Castle verifier), then an external developer follows it unaided. The Castle verification package (BG-R05) is its first installment.
- [GATED — framework hold stands] **Priority 3, the Covenant end-to-end flagship**: the restricted-authorization workflow (mandate → Ward → Covenant → Oath → isolated testnet authority → ledger control → independent verifier). The Covenant framework hold stands until its specification and acceptance evidence receive the required review — Astra's condition and the court's standing position agree.
- [NEXT] **§8C — the `/developers` page**: the named next surface, deferred by the adoption until the public record was trustworthy. That condition is now met; the page is buildable on Mike's word.
- [GATED — standing] **BG-R08 engineering gates** over any mainnet expansion of the House: durable issuance accounting, atomic cap enforcement, persistent duplicate prevention, policy-version binding, an independently controlled emergency suspension, a documented key recovery/rotation procedure, and a permanent regression case for the replay discrepancy. The documentation floor is done and blunt — in-memory caps, **no persistent dedupe store**, the discrepancy named open. None of the seven is built; rewards stay nonfinancial.
- [OPEN] The COM reconciliation work itself: the adoption published the state (7 of 12); reconciling the five failures (COM-01, COM-04, COM-06, COM-10, COM-12) remains open work, not closed by that record.

## Lane 6 — Held by rulings

- [PARKED — Mike's ruling, 2026-12-26] **The saved-claim replay debug.** A verified long run ending in a retire step was refused at replay ("replay mismatch"); Mike ruled "nbd — idc, we can move onto better things unless we have to debug something." Debug only on his word. (It is also a BG-R08 gate item for expansion — the gate binds expansion, not investigation.)
- [MIKE'S CALL] **The mainnet milestone announcement** — Mike's, held: "His tap-through and the announcement remain his" ([release record](strategy/CARTRIDGE-RELEASE-2026-12-26.md)).
- [PARKED] **Upstream PRs** to anomalyco/blood — parked on the court's fork by Mike's ruling; no outreach unless he reopens it. UNVERIFIED in the book: the fork's branch state is not recorded here.
- [MIKE'S CALL] [UNVERIFIED] **Kit 3 review** — the campaign's third kit stands built; the book's ecosystem notes confirm the Kit 3 run exists, but its review state lives with Mike and is not recorded in the book.
- [MIKE'S CALL] **SanguineOS Waves 2–4** (the Living Ledger, the Proof Bench, the Deep Water — [lineup](strategy/SOS-APP-LINEUP-2026-12-25.md)): not started; each needs Mike's word or a new staged green light.
- [MIKE'S CALL] [UNVERIFIED] **Org pinned repos** — a manual step on the org page; no book record confirms its state.
- [PARKED] **BC-K1 template-profile freeze** and **Zora's R6** — both stand on the parked list in the ceremony-door rulings record, unruled.
- [GATED — six gates] **Bloodlock next tiers**: independent review; an established-primitive encryption basis; threshold-split capability (required for real value); judge hardening; a revocation story; cap sizing ([record](strategy/BLOODLOCK-V0-2026-12-26.md)). None built; v0 stands testnet-proven.
- [OPEN — small] **COM-01** (the Census version-pin inconsistency, the COM battery's most mechanical failure) and the **Mind tier (b) retest** — one command when the path to Terratran1 answers; both stand open from the COM battery record.
- [OPEN — unordered] **Phase 0 retrofit** for the remaining thirteen first-writing cast spells — documentation and evidence only, one pass per spell (STRATEGY.md, Phase 0 status).

## The next five moves (Alfred's proposed order)

*A proposal — Mike amends.*

1. **Castle closeout to the bait decision** — the page-text correction, the settlement design decision, and the checklist brought to the two items no build can green (independent review; Mike's opening word).
2. **The 0.0.25 round** — the three 0.0.23 re-verifications first, then the folded 0.0.25 re-verification round.
3. **The agent door** — FORMAT v1.4, the two endpoints, the guide; agents arrive as principals.
4. **Un-park the console-applications lane** — the quest-docker design note first, then polls/forms on their locked leans, certificates behind them.
5. **The `/developers` page** — the conventional front door for strangers, now that the record behind it is trustworthy.

## Done

- [DONE] 2026-12-27 — **The Astra adoption pass** — shipped and tap-through green (Mike, 2026-12-27 14:46 PT). ([Adoption record](strategy/ASTRA-ADOPTION-2026-12-27.md))
- [DONE] 2026-12-27 — **The KILL fix + invariant Revision 2 verdict** — chapter widened to the 8-byte convention, re-proven on the sacrificial account, the standing Keep migrated unarmed, manifest frozen, verifier run: WALL HELD. ([Record](strategy/CASTLE-KILL-FIX-2026-12-27.md))
- [DONE] 2026-12-26 — **The Armory viewer + dark mode** — public character viewer on both surfaces; viewer tap-through passed on sight ("hahaa thats great!"), dark mode shipped the same evening. ([Record + addendum](strategy/ARMORY-VIEWER-2026-12-26.md))
- [DONE] 2026-12-26 — **The settlement amendment** — one entry per claim, derivation synced atomically. ([Record](strategy/SETTLEMENT-AMENDMENT-2026-12-26.md))
- [DONE] 2026-12-26 — **The front door + session claim + config-gate fix** — the cartridge live on mainnet under claim-and-match. ([Records](strategy/FRONT-DOOR-BUILD-2026-12-26.md), [session claim](strategy/MAJOR-BLOOD-SESSION-CLAIM-2026-12-26.md), [config gate](strategy/CONFIG-GATE-FIX-2026-12-26.md))
- [DONE] 2026-12-26 — **The Ledger Console freeze** — the cartridge system packaged as its own public repo. ([Record](strategy/LEDGER-CONSOLE-2026-12-26.md))
- [DONE] 2026-12-26 — **Hookcraft Hardening H1** — the receipt checker built, the ten-entry verdicts rendered, HC-11 closed. ([Record](strategy/HOOKCRAFT-HARDENING-H1-2026-12-26.md))

— *End of the map as drawn, 2026-12-27. The map is amended in the open, like everything else in this book.*
