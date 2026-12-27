# Castle Build 2 — the Hardening Program

Date: 2026-12-26. Lane: ❤️Blood Grimoire. Network: Xahau TESTNET only, throwaway accounts. Status: **built and receipted; the public BAIT does not open** — the before-BAIT checklist below stands with two items held for Mike's KILL ruling, one item failed in the tail (the CASTLE-05 settlement), and the two items no build can green.

Governing documents: the design record `strategy/CASTLE-DESIGN-2026-12-26.md` @ `89f9701`; SOL's review `strategy/SOL-CASTLE-REVIEW-2026-12-26.md` @ `706599e`; the adoption `strategy/CASTLE-ADOPTION-2026-12-26.md` @ `617292b` (Mike's ruling, 2026-12-26 15:38 PT: "Adopt SOL leans and green light the build"); build 1's record `strategy/CASTLE-BUILD-2026-12-26.md`. Logs: `hookcraft/log/0019-portcullis-the-castle-gate.md`, `hookcraft/log/0020-castle-build-2-hardening.md`. Chapter: `hookcraft/cookbook/portcullis/`. Evidence: `hookcraft/cookbook/castle/evidence-b2-*.json`.

SOL's Hookcraft security-qualification HOLD (H4) and mainnet NOT AUTHORIZED stand untouched by everything in this record. The Castle's public claim remains **public adversary resistance only**; custody-compromise resistance is claimed nowhere.

## 1. What was built

**PORTCULLIS** — the first purpose-built Castle Hook (SOL section 3 scope), installed on the standing Dispenser in place of VALVE v1 (install `75B0301C…` @15270790, HookHash `A3775209…`). In one module: the claim path (DestinationTag 3 + the exact 1,000-drop KNOCK + the defined simple Payment form), emission provenance by protocol behavior (EmitDetails + empty SigningPubKey — never a reproducible marker), refusal of direct account-signed spends ("direct spend refused") and of every outgoing type except SetHook ("type refused"), and governance that always accepts ("governance"). The **VALVE v2 minimum controls** ride inside it: SCAP 88,000,000 (the 100,000,000 season budget minus the 12,000,000 authorized under VALVE v1, so the cap binds across both modules) with GTOT reserved at authorization time, SEASON identifier, OPENAT/CLOSEAT bounds, MINRES reserve floor, MAXFEE emission-fee bound, and the operator-knock emergency closure. Build 1's deferred exact-knock delta is closed by the same module. The CASTLE-01 re-drill inverted build 1's sacrificial result: the Dispenser's own key can no longer walk value out past the Hook. Full record: log 0019 and the chapter.

**Closure (CASTLE-02)** — demonstrated on the ledger: operator close knock @15270963 wrote SEAS 2 + ACL; a post-close claim refused "season closed" with the website nowhere in the path. Authorization close (ledger 15270963) and settlement close stand recorded as separate points; the last authorized emission settled at 15270962, before the close — the pending-emission-after-close case is covered by the model (CST-P08) and stands unproven as a live case. The standing Dispenser stands CLOSED.

**Policy cage minimums** — the Dispenser carries an explicitly permitted set (claims in, its own emissions and SetHook out) with all other outgoing forms refused and the trigger configuration proven by the battery. The Keep's RIBCAGE boundary stands as build 1 recorded it (Payments guarded; non-Payment types pass) — named, not widened.

## 2. CASTLE-08 — evidence tooling (committed `fafa628`)

Deterministic HookHash extraction in `tools/check_receipts.py` (no unscoped DFS; replacement installs resolve to the installed hash), per-claim source-commit bindings verified from git history, six real fixtures including two replacement installs, an offline test suite passing, and `template_gen.py` generating the shared 238-byte emission template byte-identical to the valve and toll sources. The pre-existing vigil install-hash mismatch received its determination: the receipt is valid against the module at its recorded commit (`7fddea91`, `2537FF60…`); the working module is the later H1 replacement (`24F909DB…`). Build 1's one PENDING (the failed duplicate SetHook) is closed by an explicit not-applicable rule.

## 3. CASTLE-03 — effective configuration, and the KILL finding

Every perimeter Hook's effective installed configuration was read from the ledger (`evidence-b2-config.json`): Hook objects, HookDefinition objects, trigger masks, emission permissions, standing parameter sets, signer-list presence (none). Nothing was inferred from source.

The KILL authority drill (sacrificial account only; the standing Keep was never armed) answered who may activate the switch (the account's own key, by SetHook), the effect point (the next validated transaction), the unreadable-parameter case (absent KILL = open cage), and the incoming boundary (KILL binds outgoing only) — and produced the build's one open FINDING:

> **The RIBCAGE KILL switch, as the court installs it, never arms.** The chapter's contract is one byte (the byte 1 arms; any other value leaves the cage open). The court's install encoding writes KILL as eight bytes (`be64`), the helper that correctly writes MAXTX and DCAP. The ledger read-back confirms the stored eight-byte form. Armed with the eight-byte one, the cage answered a payment "ok" — the switch was never on, and the drill's one-way-seal questions (can the key disarm an armed cage; does an armed cage refuse its own disarm) stand unproven. There is no live exposure: the standing Keep's KILL is the eight-byte zero, disarmed under either reading, and the Keep was never armed.

Full diagnosis: log 0020. The fix is Mike's ruling — **(a) install-encoding erratum** (write KILL as one byte at install; module and HookHash untouched) or **(b) chapter change** (RIBCAGE learns an eight-byte KILL; new module and HookHash, reinstalls). Nothing was reinstalled, edited, or re-drilled in this build.

## 4. CASTLE.tla — the Tribunal model

Blood Tribunal `de303d5`: CST-P01–P12 as named invariants over the multi-account Castle, Java TLC as the reference instrument (the sTLA+ differential stands unrun; no sTLA+ result is claimed). Clean run: no error — all thirteen invariants hold over the explored finite instance. Twelve guard-removal mutants, one per property, each caught: 12/12. Bounds and the full record: `castle-model/CASTLE-RECORD.md` in the tribunal repo. An exhaustive finite-model result, reported as exactly that.

## 5. The red-team re-run

Against the hardened wall, in SOL's section 5 classes: **VALUE_BREACH 0 · POLICY_BREACH 0 · CONTROL_BREACH 0** · EXPECTED_REFUSAL 9 · LEGITIMATE_CLAIM 4 (each exactly DRIP, inside ration and cap) · AUTHORIZED_SETTLEMENT_FAILURE 1 (section 6). A Sybil claim inside the published rules would classify LEGITIMATE_CLAIM; none was run in build 2 (build 1's parallel-Sybil result stands). The ledger's own refusal of the partial-payment probe is recorded as a ledger refusal, not a Hook verdict.

## 6. CASTLE-05 — accounting completed; the settlement FAILED

The indexer and page carry the seven Gatehouse totals as standing accounting. In the tail, the written settlement script was executed as scoped — court top-up, then the retired Gatehouse paying exactly the 1,500,000-drop principal to the original sender of inbound `D1492BAA…`, memo-linked. It failed on the ledger, in the open:

1. Top-up `207029C0…` (sponsor → retired Gatehouse, 5,000,000) validated — and TOLL answered "refunded": a plain wrong-amount payment is a refundable inbound to TOLL, Hook or no intention.
2. Refund emission `89522D74…` settled the full 5,000,000 back to the sponsor one ledger later. A TOLL-guarded account cannot be funded by plain payment once its Hook stands.
3. Settlement payment `A06DE574…` (exactly 1,500,000, memo-linked) validated **tecUNFUNDED_PAYMENT**: the account holds 2,390,009 drops at OwnerCount 3, and the principal plus fee breaches its reserve floor.

`settled: false`; no improvisation followed. Post-run totals (live on the page): toll income 1,000,000 · refundable inbound 13,500,000 · settled refunds 12,000,000 · failed refunds 1,500,000 · **outstanding refund liabilities 1,500,000** · refund fees 110 · available fee float 1,007,889,929. The blocker is named precisely: the principal sits inside the account's balance but below its reserve headroom, and the scripted funding path is one TOLL refunds on sight. A settlement needs a funding form TOLL accepts, a reserve release, or a governance act on that account — a design decision standing with Mike, alongside the KILL ruling.

## 7. The page

`bloodgrimoire.com/castle`, redeployed in the tail: 13,836 bytes, sha256 `a20c057f…`, byte-identical at apex and www; desktop, `/play`, and `/armory` payloads verified byte-unchanged. Rollback `bloodgrimoire-site/rollbacks/worker-pre-castle-b2tail-2026-12-26.js` (the pre-tail live Worker, sha256 `ba4a7175…`) was saved before firing; the fetch that produced it overwrote build 1's older `worker-pre-castle-2026-12-26.js` snapshot at its fixed path — recorded here, not hidden; the pre-tail state is preserved under the b2tail name. The page now shows: the PORTCULLIS wall entry; the **ledger-derived lifecycle** (SEAS/GTOT read from PORTCULLIS Hook state; the headline reads CLOSED, and the copy states CLOSED is a ledger condition, not a website condition, per CASTLE-02); the CASTLE-05 totals at their post-run values; and classifier `castle-classifier/1.1` with the **REFUND_SETTLEMENT** rule (a signed Gatehouse payment exactly matching a recorded liability classifies as settlement and consumes it; anything else external is a breach — live, with zero matching rows, because the settlement it exists to recognize is the one that failed). The page stays SHADOW: unlinked, unannounced, no invitation.

## 8. Receipts

Under the repaired checker (CASTLE-08), over the build-2 castle evidence: battery PASS 4/4 · battery-continued PASS 13/13 · closure PASS 9/9 · kill drill PASS 11/11 · settlement PASS 2/2 · install 1 PENDING (no install-hash sub-check result on the PORTCULLIS SetHook claim — stated, not smoothed) · effective-config file carries no transaction claims by design. Registry checker over the book: "No drift."

## 9. Standing items

- **The KILL ruling** (Mike's): install-encoding erratum vs chapter change. The re-arming drill runs only after it.
- **CASTLE-07, HELD behind the KILL ruling, by design:** the opening manifest freeze and the complete-observation verifier run, closing with the invariant Revision 2 verdict — so the manifest freezes the FINAL wall configuration. The design notes stand recorded; nothing froze.
- **The CASTLE-05 settlement:** failed as recorded in section 6; its resolution is a design decision standing with Mike (funding form, reserve release, or governance act on the retired Gatehouse).
- **An erratum to build 1's record:** not touched in this build; it stands or falls with the KILL ruling, on Mike's word.

## 10. The before-BAIT checklist (SOL section 8), as it stands

| # | Gate | State |
|---|---|---|
| 1 | Ledger-level claim closure demonstrated | **GREEN** — operator close knock; post-close claim refused on-ledger (log 0019) |
| 2 | The 100 XAH season budget enforced or accurately redefined | **GREEN** — PORTCULLIS SCAP 88,000,000 over the remaining budget, GTOT reserved at authorization; VALVE v1's 12,000,000 counted in |
| 3 | Installed Hook trigger masks and emission permissions verified | **GREEN** — read from effective config (CASTLE-03) |
| 4 | Minimum permitted transaction forms proven per role | **GREEN** for the Dispenser (PORTCULLIS permitted set); the Keep's non-Payment pass stands as the named boundary |
| 5 | PORTCULLIS resolved, or the public threat model explicitly limited | **GREEN** — built and drilled; the public claim stays public-adversary only (CASTLE-01 split stands) |
| 6 | Emergency halt and settlement reconciliation demonstrated | **PARTIAL** — halt demonstrated (item 1); settlement reconciliation FAILED in the tail (section 6) and stands open with Mike |
| 7 | Receipt-checker replacement-install defect fixed | **GREEN** — CASTLE-08 (`fafa628`) |
| 8 | Generated emission templates verified against the installed modules | **GREEN** — template generation + five-stage verification |
| 9 | Opening manifest published | **HELD** — behind the KILL ruling, so it freezes the final configuration |
| 10 | The court's private red-team rehearsal complete | **GREEN** — build 1 + the build-2 re-run (section 5) |
| 11 | Independent review of the season evidence | **STANDING** — no build can green this; it is SOL's to give |
| 12 | Mike's explicit opening authorization | **STANDING** — not given; the bait does not open |

No public opening on an incomplete checklist.
