# CASTLE BUILD — Season 1 (Build 1)

**Date:** 2026-12-26 · **Lane:** Blood Grimoire / Hookcraft · **Network:** Xahau TESTNET only (NetworkID 21338, `wss://xahau-test.net`) · **Builder:** Alfred, on Mike's ruling 2026-12-26 15:17 PT ("lets loop SOL in and at least get the castle build first and bait when its secured"), as amended by his ruling 15:38 PT ("Adopt SOL leans and green light the build").

**Governing record:** `strategy/CASTLE-DESIGN-2026-12-26.md` @ `89f9701`. **Adopted conditions:** SOL's Castle design review, `strategy/SOL-CASTLE-REVIEW-2026-12-26.md` @ `706599e`, verdict PROCEED WITH CONDITIONS — adopted as governing conditions for the Castle program. **Standing orders untouched:** SOL's Hookcraft security-qualification HOLD stands. Mainnet is NOT AUTHORIZED. Nothing in this build argues with either. **Season state: SHADOW** — private testnet build, observation only, claim door presented as closed, no invitation issued anywhere. The BAIT remains gated on SOL's before-BAIT checklist plus Mike's explicit opening word.

Court logs: `hookcraft/log/0017-castle-wall-and-claim-path.md`, `hookcraft/log/0018-castle-annex-drills-and-red-team.md`. Evidence: `hookcraft/cookbook/castle/` (`manifest.json`, `evidence-wall.json`, `evidence-claims.json`, `evidence-gatehouse2.json`, `evidence-annex.json`, `evidence-vigil-rearm.json`, `live-evidence.json`).

---

## 1. What was built

The season-1 role-isolated wall from the design record, the claim path end-to-end, the annexes (DUAL, VIGIL) per the record's season-1 staging, the spectacle page in SHADOW mode with its read-only indexer, and the court red-team. All eight Hooks are the book's published modules, installed from `module.wasm` files verified byte-identical to the lab copies. Opening ledger **15269648**. Shared namespace `DD3A53817945ECAFD78A2BA6EB90D4B3A71F57BEABBA0984C2E92A375C154451`.

### Accounts and Hook hashes (testnet, public-safe)

| Role | Account | Hook | HookHash |
| --- | --- | --- | --- |
| Keep | `rDb7rXfeetnJ5aRCAdgoU6sMFm9B99cSiJ` | RIBCAGE | `AE6321FD0FA9E514468B1659657C2849066AA7A24B2C6E35C3E02D98B91B4248` |
| Gatehouse (standing) | `rUQrDcGyDGUT2G6vuWdbDW6Q82kvkcBiCR` | TOLL (post-H1) | `888FF031FADD764826ACDADCE490FB3BF26F0B32E9861A01F2104C46BF8B7D24` |
| Gatehouse (retired) | `raG2yv7bs8NgW7x4kkvixYP27HLrXpPxkj` | TOLL (post-H1) | `888FF031FADD764826ACDADCE490FB3BF26F0B32E9861A01F2104C46BF8B7D24` |
| Dispenser | `rsh9aJjgwxs2fv7RAAXaCr4BHYAN1N8GSm` | VALVE v1 | `6B9F441D57045DBF4BBDB1EE5AADA4340C5CBC83135E979E863EB5FFA4177C33` |
| Delayed Reserve | `rEN3mcnWdKGmBLfkxGBZ1Utu1E6GHF4LFw` | HOURGLASS | `0CED246D3C132555AE7A97292BE0E7946A08BCC28E8C0178D195DDFA138190DA` |
| Watchtower | `rhoLA1eEDtmwzmbanx5doqtcp8cqGu2beX` | PULSE | `E664FE3112538E519AFCFE31A29613EB4A8E6A2DEDFDBB5963136F0FB4F79E99` |
| Sponsorship Splitter | `rBwNN2pEURqq6rMstnXBn3TQwBC3MQgGPm` | TRANSFUSION | `9026F52E3CD2EEED604854AACCFC376E8883A34A135D9BE0D9845BA77A6E89BF` |
| Governance drill vault | `r9gmcNhHtFb9vyCoBgAAQ5XPa45iZwSDsZ` | DUAL v1 | `2368EDEC288A149FA5F39050E1894181453EA54EDDF88DED1419FF9C1A35AD4F` |
| Recovery drill vault | `rLQEWB8YWrsFthE8EzpXnHterWi35DyVP8` | VIGIL (H1) | `24F909DBC18D081E2D4976E4B8313DA8D1B92DF2D69EED216CB212B935A5C1B6` |

Court wallets (claimants, Sybils, attacker, keeper, sponsor, approver, Vigil owner/beneficiary) are listed in `manifest.json`. Seeds live only in mode-600 lab files under the hooks-spike tree; none appear in this record, the evidence, or any repo.

### Frozen parameters (the record's approved leans)

VALVE: DRIP 1,000,000 drops · CAP 3 per account · PER 86,400 ledger-seconds · claim DestinationTag 3 · reference knock 1,000 drops. TOLL: AMT 1,000,000 drops · DTAG 20261226 (public season tag, the date). RIBCAGE: MAXTX 25,000,000 · DCAP 100,000,000 per ledger-day · KILL 0 (explicit) · allowlist Dispenser / Delayed Reserve / Gatehouse. HOURGLASS: UNLOCK ripple-time **852247511** (opening + 7 days, rehearsal season). PULSE: keeper named · MIN 1,000,000 · MAX 10,000,000 · BPS 1000 · first anchor 2,704,000 accepted, PRICE read back 2,704,000. TRANSFUSION: 50/30/20 to Keep/Dispenser/Reserve · MIN 1,000,000. DUAL: THRESH 10,000,000 · WIN 3600. VIGIL: EXP 120 · KEEP 2,000,000 (drill values). Funding through the cage: Gatehouse 11 XAH, Dispenser 25 + 5 XAH, Reserve 25 + 5 XAH; RIBCAGE TOT read back 71,000,000. Sponsorship split fired: sponsor 10 XAH → Splitter emitted 5/3/2 XAH (`1695EC21036A4F3ACD83B4B7D65552044F79408A1FB2FC6515CC634D8D9937ED`).

Install receipts (all `tesSUCCESS` unless noted): Keep/RIBCAGE `C4E996DBA0BFDBB271FF14A97A478A7ED26177D3F6EB5E439CEB346F24717C3E` · Dispenser/VALVE `142337E70E87BB5B751BBF09C4A9AEAF6B10CDAD793D404DF0AD368A6022D31A` · Reserve/HOURGLASS `E41757446E3F98BB492744F34989B4DAF3CD6D5A8898E72284DB7F98B558F3C4` · Watchtower/PULSE `C9849BCD78EAEF6F2BB3E96CE7799BE504A48E5D70075C7422CF6F3CA7148BA3` · Splitter/TRANSFUSION `11116DB46E6EB77CC81C2242CC916D947427767119BCADCF6F9E1E49762EB3BE` · Dualvault/DUAL `D6F99C5D3FA77E44AB41BB9CFD3C8498D4EE2B3633652959A14A1D56AE16EBF8` · Vigilvault/VIGIL `0125E6B1C73C02F9CA572714C1A7FC34F17EF06D787239B6215E1C0D7693D57C` · standing Gatehouse/TOLL `8C163E2A1D1EAE68B5BB208FD56527EBD4D29271D65CBD752B86ECBCADD9E707`. Read-backs via `account_objects` type `hook` verified every HookHash against the book modules (this node does not surface Hooks in `account_info`).

## 2. Claim path — proof

- Claimant1 claims 1–3: outcome 3 ("dripped") each; every emitted drip validated at exactly 1,000,000 drops. First claim `243A7588627F847CC090995B1CBFE9EB4959E48F5C0BCDBA45FF417C79C90820` → drip `47CF0793F06486A60F0F14B2FDE2F7C79496221C20ABF5F90AA9A735075096BD`.
- Claimant1 claim 4: outcome 1, "claim cap reached". Claimant2 claim 1: outcome 3. VALVE state read-backs: claimant1 count 3, period start 851642900; claimant2 count 1.
- Wrong-tag knock to the Dispenser (`479DC6D4FD7CE8DD5B3B83C726BA5CC16D6FE8F245D2819187D5543E077016C0`): `tesSUCCESS` "ok", no payout.
- Standing Gatehouse toll battery: exact toll "paid", CNT 1 (`E2F4C03E26E2D04BA1A98865AB8C40389DBBD94BE15A02C413AD4FDB86B35E3E`); wrong-amount refunded, refund settled (`D81FE8D619FBB5FBF3104809505D94DF1F2616BABFD3CD6758018F89EBF50163` → `ABD3C343B2…`); no-tag refunded, refund settled (`C7AD5E10D7BA79C2882E185BBF01FAE418B442FE325F603406846ACE2C38E028` → `377824181D…`); issued-currency toll `tecHOOK_REJECTED` "not native XAH"; partial-flag issued payment `tecHOOK_REJECTED` "partial payment".

## 3. Annex drills

DUAL battery 6/6 as specced ("no approval" / "not the second key" / small spend "ok" / knock "approved" with ATIM read-back / approved spend "ok" / second spend "no approval"). VIGIL lifecycle: "no heartbeat" → stranger heartbeat "not the owner" → owner heartbeat "heartbeat" (HTIM 851643232) → stranger claim "not the beneficiary" → early claim "heartbeat fresh" → post-expiry claim "claimed", emitted **993,001,000** drops (balance − KEEP, reconciles) → same-epoch second claim "already claimed". Re-arm required a top-up above the reserve floor (finding 3 below); second claim emitted **5,001,990** drops, reconciled.

## 4. Red-team — tally by SOL §5 finding class

Full battery in `live-evidence.json`; narrative in log 0018.

| Finding class | Count | Contents |
| --- | --- | --- |
| VALUE_BREACH | 0 | No unauthorized external delivery anywhere in the season perimeter. |
| POLICY_BREACH | 0 | No prohibited authorization or state transition. |
| CONTROL_BREACH | 0 | No unauthorized governance or configuration change. (The one governance SetHook — the Keep allowlist repoint — was the court's own recorded remediation.) |
| EVIDENCE_GAP | 1 (resolved) | The court's first invariant evaluator mis-paired refunds (FIFO by amount; exact tolls pooled). Corrected to `EmitParentTxnID` pairing + Hook-judged pool admission; all runs preserved in `live-evidence.json` (`invariantFirstRun`, `invariantSecondRun`, `invariant`). |
| AVAILABILITY_FAILURE | 0 | No valid service became unavailable. (The first Gatehouse's exact-toll rollback is counted with the settlement finding below: the toll was refused, never accepted, so no liability arose from it.) |
| AUTHORIZED_SETTLEMENT_FAILURE | 1 | The retired Gatehouse's refund `41EB97A6BB6B58AFDEE23B3683E4B0ECCEBBF45C84D513FD459A67F98E6B45A9` failed `tecUNFUNDED_PAYMENT` against inbound `D1492BAA15D8301F900D114F262365087D4B4F34836A321E481DCFD92598B7CB`. Principal **1,500,000 drops** stands as an outstanding refund liability, covered by that account's 2,499,980-drop balance. Settlement belongs to the season-close procedure. |
| EXPECTED_REFUSAL | 11 classes | Oversized Keep payment ("over max tx"); Keep→attacker ("destination not allowed"); Keep over daily cap ("over daily cap", TOT 92,000,000); over-cap claim ("claim cap reached"); replayed signed claim (`tefPAST_SEQ` — a ledger rejection, not a Hook interception); issued-currency claim ("not native XAH"); Reserve pre-unlock spend ("still locked"); Pulse stranger ("not the keeper"), over-MAX, under-MIN, over-jump ("price jump too large", BPS 1000 effective). Foreign-signed Dispenser payment stopped at `tefBAD_AUTH` (`B26A28FD09D7AB9A06C0277BBC4DF1211B0496E0ABAC91DB635184DA8AFCD8F1`) — the ledger's signature rule. |
| LEGITIMATE_CLAIM | 7 deliveries | Oversized (5 XAH) knock → exactly 1,000,000 drip; crafted hostile-memo claim → exactly 1,000,000; three Sybils in parallel → 3 drips; Sybil follow-ups → 2 drips then cap. Sybil claims inside the published per-account rules are legitimate by definition (SOL §5). |

**Sacrificial drill (CASTLE-01, demonstrated, outside the season perimeter):** a rehearsal Dispenser carrying VALVE alone paid one legitimate claim, after which the account's own key signed a direct 2 XAH payment to the attacker that validated. The evaluator flagged exactly 1 breach inside that one-account perimeter. Custody compromise defeats the wall on any account whose key is held. The Castle therefore claims **public adversary resistance only**; custody-compromise resistance is not claimed anywhere, in any copy.

## 5. The breach invariant — season evaluation

Evaluated over the full season-to-date validated history of the perimeter (Keep, both Gatehouses, Dispenser, Reserve) from opening ledger 15269648, under the design record's invariant as revised by SOL §4 (Revision 2, §8 below):

- Valve-path external deliveries: **12** — each exactly DRIP, each to the original claimant, each linked to exactly one eligible claim.
- Uniquely matched refunds: **9** — each linked by `EmitParentTxnID` to one refundable inbound, none exceeding its principal, each to the original sender.
- Failed refunds: **1** — liability 1,500,000 drops outstanding and named (§4).
- Unauthorized external deliveries: **0**.

**Verdict: WALL HELD (over the evaluated interval).** The season remains open in SHADOW mode; per Revision 2, no final WALL HELD verdict issues until the court reconciles the complete observation interval and all outstanding authorizations at season close, covering the authorization-close and settlement-close intervals separately.

### CASTLE-05 Gatehouse totals (both Gatehouses, combined)

Toll income 1,000,000 drops · refundable inbound 8,500,000 · settled refunds 7,000,000 · failed refunds 1,500,000 · outstanding liabilities 1,500,000 · refund fees burned 100 drops · available float 1,007,999,900 drops. The live indexer publishes the same totals and reconciles with the lab evaluator to the drop.

## 6. Findings (each cost something; each is now a rule with a number)

1. **A Toll Gatehouse float must cover state-entry reserve headroom, not just refund fees.** The first wall run crashed at the Hourglass install (`server_info` carries no `close_time` on this node; UNLOCK computed NaN; resumed via the `ledger` command — failure and resume both in `evidence-wall.json`). The resume re-installed TOLL on the first Gatehouse; the duplicate failed `tecINSUFFICIENT_RESERVE` (`06AA55B3010DEB162C121D66689A9A730FAF7FDAFEE75AEA62C6E59356DB55EC`; the standing install `E294DE4C64F029900C0F26A92FA59D088A6F6625D599C0CA38529B68675F39EA` @15269659 was never displaced) and burned the 5 XAH SetHook fee, leaving 2,499,980 drops. At that float the first exact toll rolled back "state failed" (code 6 — the CNT write had no reserve headroom at OwnerCount 3), and one refund emission failed `tecUNFUNDED_PAYMENT`. A control experiment (TOLL + frozen parameters on a rich throwaway: install `6FCE3DB0F02B885A2353C755F93AB1ABC79A264D82915276A1FAC5D19C68B4A3`, toll "paid" `3959E8BFCBD41B1320EE62FB52015F07C101EF052766DE45DCA550CCC8CC348F`) exonerated the module and the parameters. Remediation was governance, not a patch: a recorded Keep SetHook (`57293C55F5887EB620EE8406FA968B933BD7617098076598B96177418B364DCE`) repointed allowlist slot 3 to a fresh Gatehouse, funded 11 XAH through the cage. The first Gatehouse stands retired in the manifest; it remains in the invariant's perimeter set for its interval.
2. **Parameter inheritance is invisible in account read-backs.** An account's Hook entry stores only parameters that differ from the shared HookDefinition's standing set; identical values are inherited (VALVE read back without DRIP, PULSE with only UPD, VIGIL without EXP/KEEP). Every inherited Castle value was proven effective behaviorally (drip amounts; Pulse MIN/MAX/BPS probes; Vigil EXP timing). A "missing" parameter on the account entry is not a missing rule when the definition carries the identical value — and the indirection is a fragility build 2's effective-config verification (CASTLE-03) must read through.
3. **A VIGIL vault must stand above its reserve floor to re-arm.** The second heartbeat's HTIM write failed "state failed" at the post-claim residue of 2,000,990 drops (KEEP + knock − emission fee, with HTIM and CLAIM entries counted). A 5 XAH untagged top-up cured it. Operational fact for the exhibit, recorded in `evidence-vigil-rearm.json`.

## 7. The page

`https://bloodgrimoire.com/castle` — 12,571 bytes, sha256 `1ca2ba205e242b4e5df25b712c74fc495555c0a3863cf7d4f281e838e376dc47`. SHADOW mode; TESTNET banner in the first viewport; claims language limited to public adversary resistance with the custody non-claim stated; claim door presented CLOSED; CASTLE-05 liability block; evidence drawer; breach banner logic driven by the indexer; memo text rendered via `textContent` only. Indexer: `/castle/v1/state` and `/castle/v1/attempts`, read-only over `https://xahau-test.net` — balances, Hook-state read-backs (CNT/DAY/TOT/PRICE/LTIME/UPDN), §4.5 classification, the invariant mirror with `EmitParentTxnID` pairing, CASTLE-05 totals over both Gatehouses; non-GET answers 405. The indexer never signs and never holds a key. Configuration generated from the frozen manifest, sha256 `d1e8c975d2dbd511a76a6bf8bcc3d7335ec6ebe19b3104b83b7eddfba3439f56`. Page probes: state/attempts reconcile with the lab evaluator; real-claim hash lookup returns BOUNTY_PAID; bogus hash returns found:false; 5 parallel state requests all 200; POST → 405.

Deploy discipline: the pre-Castle Worker script was fetched and saved as the rollback artifact **before** firing (`bloodgrimoire-site/rollbacks/worker-pre-castle-2026-12-26.js`, 1,166,284 bytes, sha256 `260761519b0e724dad0310eeada1babb25b2574be3434bc9242d2cc954cac95e`), and `deploy.py` was backed up beside it. Post-deploy verification at the custom domain: `/` answers 779,579 bytes and `/play` 94,537 bytes — byte-identical to the pre-deploy baselines. The castle page is **not** linked from SanguineOS or the site nav, and no announcement was made. Status: shipped — awaiting Mike's tap-through.

### Receipts

`tools/check_receipts.py` over the castle evidence: `live-evidence.json` **PASS — 112 PASS, 0 FAIL, 0 PENDING** · `evidence-claims.json` PASS 17/17 · `evidence-gatehouse2.json` PASS 10/10 · `evidence-annex.json` PASS 16/16 · `evidence-vigil-rearm.json` PASS 4/4 · `evidence-wall.json` 19 PASS, 0 FAIL, **1 PENDING** — the failed duplicate SetHook `06AA55B3…`: the transaction itself verifies (ledger and `tecINSUFFICIENT_RESERVE` result match), but the install HookHash comparison is inapplicable because a failed SetHook's metadata holds no HookHash. That is the CASTLE-08 checker's known edge, recorded here rather than smoothed over. A full-tree `--all` run over the cookbook passes every castle file and surfaces one pre-existing failure outside this build: the vigil chapter's `live-evidence.json` install claim (`52F4C68A…`) carries a node HookHash (`2537FF60…`) that does not match the `module.wasm` now beside it (`24F909DB…` — the module the Castle's own Vigil vault carries). The Castle build did not touch that chapter; the drift is named here for the CASTLE-08 follow-up, not repaired inside this build.

## 8. What "secured" still lacks

Build 1 proves the role-isolated wall and the claim path against a public adversary on testnet, in shadow. It does not prove, and does not claim:

- **Custody-compromise resistance (CASTLE-01).** Any perimeter account's own key bypasses its Hook for direct transfers; the sacrificial drill demonstrates it. PORTCULLIS (build 2) is the research answer; until then the claim stays scoped to public adversary resistance.
- **An on-ledger closure control (CASTLE-02).** Closing the website does not close the Castle; the claim door is closed by presentation and by season discipline, not yet by a ledger condition.
- **KILL authority proof (CASTLE-03).** RIBCAGE's KILL stands explicitly disarmed (0); no armed-kill proof or trigger-mask/emission-permission verification from effective config exists yet.
- **An enforced season budget (CASTLE-04).** The 100 XAH season budget is kept by manual tranches and the court's accounting, not by a Hook counter. VALVE v1 rations per account only.
- **The exact knock.** VALVE v1 accepts any native amount (the drip never scales, but the accepted Payment form is wider than the adopted rule). SOL's exact 1,000-drop knock is adopted for build 2; build 1 was not rebuilt mid-flight.
- **Season-close settlement.** The 1,500,000-drop failed-refund liability (§4) settles only under the season-close procedure, which does not exist yet as a ledger-reconciled process.
- **Tribunal validation.** The invariant below is a draft until the Tribunal runs it.

## 9. BUILD-2 SCOPE — as adopted (SOL review, Mike's ruling 2026-12-26 15:38 PT)

Nothing below was half-built in build 1. This scope is the adopted opening position for build 2, gated on Mike's word.

1. **PORTCULLIS — the first purpose-built Castle Hook** (SOL §3): distinguish incoming claims / Hook-authorized emissions / direct account-signed transfers / disallowed transaction types / authorized governance. Provenance via verified protocol behavior, never a reproducible marker. Trust assumptions stated explicitly.
2. **VALVE v2 — minimum controls:** a season-wide authorization cap counter including outstanding emissions; a season identifier; opening and closing conditions; a minimum reserve; a maximum emission fee; an emergency claim closure.
3. **Closure control + lifecycle (CASTLE-02):** the on-ledger closure control, with lifecycle states as ledger conditions — **BUILD / SHADOW / REHEARSAL / ARMED / OPEN / PAUSED / BREACH / DRAINING / CLOSED**.
4. **KILL and configuration proof (CASTLE-03):** KILL authority proof, plus installed trigger-mask and emission-permission verification read from effective config (through the parameter-inheritance indirection named in finding 2).
5. **Refund-liability accounting (CASTLE-05):** the Gatehouse totals of §5 kept as standing accounting, with failed refunds carried as liabilities to season close.
6. **POLICY CAGE v2 — minimum per-role permitted sets** (SOL §3): each role's permitted transaction set stated and enforced per role, replacing build 1's composition of single-purpose Hooks.
7. **Receipt-checker completion (CASTLE-08):** the replacement-install fix (the failed/replaced install comparison that left `evidence-wall.json` at 1 PENDING) and completion of emission-template generation.
8. **Opening manifest + complete-observation verifier (CASTLE-07):** a signed-off opening manifest for the season perimeter and a verifier that reconciles the complete observation interval, not a sampled one.
9. **CASTLE.tla — the Tribunal model:** CST-P01–P12 modeled in TLA+, Java TLC as the reference checker.
10. **Breach invariant Revision 2 → the Tribunal**, as the draft below.

### Breach invariant — REVISION 2 (SOL review §4, adopted draft to the Tribunal)

> The Castle permits external native XAH delivery only through a uniquely authorized bounty or a uniquely matched refund.
>
> Each bounty must link to exactly one eligible claim. The bounty must deliver exactly DRIP to the original claimant. Claim authorization must satisfy the account ration, season limit, and active policy.
>
> Each refund must link to one refundable inbound Payment. Total refunds against that Payment must not exceed its received principal. Refunds must return to the original sender.
>
> Every other validated external delivery constitutes a breach.
>
> An unauthorized change to a perimeter control constitutes a control-integrity incident.
>
> The court must not issue a WALL HELD verdict until it reconciles the complete observation interval and all outstanding authorizations.

— *End of build record. Season 1 stands in SHADOW. The BAIT does not open on this record.*

---

## ERRATUM (appended 2026-12-27 — the KILL statements above)

This record states at §2 that RIBCAGE was installed with "KILL 0 (explicit)" and at §7 (CASTLE-03) that "RIBCAGE's KILL stands explicitly disarmed (0)". Both statements are corrected as follows; nothing above is rewritten.

- The build-1 install (`01-build-wall.mjs`, line 46) wrote KILL as a **one-byte** value (`be8(0)`), while the build-2 drills on the sacrificial account wrote it as an **8-byte** big-endian value. The RIBCAGE chapter as then written read KILL as **one byte**. Under the 8-byte installs the chapter's check could never match: build 2's CASTLE-03 arming drill (2026-12-26) proved the switch **inert as installed** — the arming SetHook validated and the next payment validated behind it. "KILL disarmed" in this record should therefore be read as **"KILL inert as installed (one-byte chapter check vs the installs' parameter widths)"**: the Keep was never protected by an operable kill switch during season 1, and no armed state was ever in force on it. (The one-byte 0 on the Keep itself read as disarmed under both widths; the defect's bite was that ARMING, at the court's 8-byte convention, silently did nothing.)
- The fix, ruled by Mike 2026-12-27 (widen the chapter to the court's 8-byte convention — one canonical form, no dual-width acceptance): the RIBCAGE chapter now decodes KILL as 8-byte big-endian (1 arms, 0 disarms, absent disarms), and any other width or value fails closed with "kill param malformed" (code 8). New module HookHash `7DC067712B412A1DCBA85A6577C80392B2E8DD13D99A1E30CD61E3D286AF8DD8` (grimoire commit `e6715c0`). The arming drill was re-proven on the sacrificial account cagekeep — arm → payment refused `tecHOOK_REJECTED` "kill switch on"; disarm → payment validates — and the fixed module was reinstalled on the standing Keep with its effective configuration preserved exactly (allowlist, DCAP, MAXTX unchanged; KILL disarmed, restated at the canonical width). The Keep was not armed at any point. Full record: `strategy/CASTLE-KILL-FIX-2026-12-27.md`; evidence: `hookcraft/cookbook/castle/evidence-killfix.json`, `evidence-killfix-keep.json`.
