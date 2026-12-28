# Castle KILL Fix — the Chapter Widened, the Switch Re-Proven, the Wall Held

Date: 2026-12-27. Lane: ❤️Blood Grimoire. Network: Xahau TESTNET only, throwaway accounts. Governing frame: build 2's CASTLE-03 finding (KILL inert as installed) and **Mike's ruling, 2026-12-27 01:33 PT, tapped in chat: "Widen the RIBCAGE check to the court's 8-byte convention (chapter fix + reinstall + re-proof)."** Status: **built, re-proven, and reconciled; the public BAIT does not open** — checklist items 5, 9, and 10 close GREEN below; items 13 (rules of engagement), 14 (independent review), and 15 (Mike's opening word) stand as no build can green them, and the CASTLE-05 settlement remains a separate design decision with Mike. H4 HOLD and mainnet NOT AUTHORIZED stand untouched. The Castle web page and indexer were not touched by this build (a separate tail build owns them); the manifest's book location, for that build, is `hookcraft/cookbook/castle/opening-manifest.json`.

## 1. The chapter fix

The defect, restated from build 2 §5: `ribcage/main.blood` checked KILL as a **one-byte** parameter (`klen == 1 && kbuf[0] == 1`). The Castle installs wrote KILL at other widths — the build-2 drills at 8-byte big-endian, and (a fact this build adds to the record) build 1's Keep install at one byte via `be8(0)`, `01-build-wall.mjs` line 46. At the 8-byte width the check could never match, and the CASTLE-03 arming drill proved the consequence on the sacrificial account: the arm validated, and the payment behind it validated too.

The fix, exactly as ruled — one canonical form, no dual-width acceptance:

- KILL is decoded as **8-byte plain big-endian**, the court's convention for every numeric parameter (MAXTX and DCAP already read this way): **value 1 arms** (every outgoing transaction rolls back, "kill switch on", code 1), **value 0 disarms**, **absent disarms** (hook_param answers −5).
- Any other form — a width other than 8 bytes, or a value other than 0 or 1 — is **malformed** and rolls back every outgoing transaction with "kill param malformed" (code 8). The cage fails closed on a switch it cannot read; it never treats an unreadable switch as a disarmed one. The malformed branch is the part of the fix aimed at the defect's failure *mode*: the original sin was not the wrong width but the silence — a mismatch no surface reported. Under the fixed chapter a width mismatch is loud on the first outgoing transaction.
- The width/value contract is stated in the chapter's source header and at the check itself, in terms an installer cannot miss, with the history named (the header records that the chapter once read one byte while the installers wrote eight).

Checks: `blood check` passes; `blood lint` 0 findings; the stub battery passes **21 of 21** (the original 17 cases with the armed/disarmed cases moved to the canonical width, plus four new: the legacy one-byte 1 and one-byte 0 forms and the be64 value 2 failing closed, and an incoming payment still accepting under a malformed KILL). The cookbook pipeline's `hook_validate` returns **valid: true**, worst case **55,000** of the 65,535 cap. New module: **4,387 bytes**, static instructions 1,768, HookHash **`7DC067712B412A1DCBA85A6577C80392B2E8DD13D99A1E30CD61E3D286AF8DD8`**, WASM SHA-256 `e297b566a047750e1d5db1cedb5c865bb35abeb8800457884d7bea9c17e8f526`. Committed at grimoire **`e6715c0`** (source, module, validator output, and the chapter README, whose rule 2, parameter layout, and module facts now carry the fixed contract).

## 2. Reinstall + re-proof — the sacrificial account first

On cagekeep (`rDYabnAgM34VEdQ1dWjfr6Y4YTVw9A2tUf`), with the drill parameters of build 2 (MAXTX 25,000,000 · DCAP 100,000,000 · ALW1 the operator). Evidence: `hookcraft/cookbook/castle/evidence-killfix.json`, receipts **PASS 9/9** under the repaired checker. Stored parameter forms were read back after every install; the table shows what the ledger holds, not only what the installer sent.

| Step | Transaction | Ledger | Result |
|---|---|---|---|
| Install fixed module, no KILL | `9949E977…` | 15281923 | tesSUCCESS |
| Payment, KILL absent | `1EEBC4E9…` | 15281925 | tesSUCCESS "ok" — absent disarms |
| Install KILL = be64(0) | `E9984630…` | 15281926 | tesSUCCESS; stored `0000000000000000` |
| Payment, KILL = 0 | `DDA87A38…` | 15281928 | tesSUCCESS "ok" |
| **Arm — install KILL = be64(1)** | `4E2EFD3F…` | **15281930** | tesSUCCESS; stored `0000000000000001` |
| **Payment while armed** | `9098C47B…` | 15281932 | **tecHOOK_REJECTED — "kill switch on" (1)** |
| Incoming payment while armed | `9CE4FDC0…` | 15281934 | tesSUCCESS — KILL binds outgoing only |
| Disarm — install KILL = be64(0) | `6745C853…` | 15281936 | tesSUCCESS |
| Payment after disarm | `1117B174…` | 15281938 | tesSUCCESS "ok" |

CASTLE-03's remaining clauses, as proven facts: **who can activate** — the account's own signing authority, and no one else, through a parameter-changing SetHook; **the arming effective ledger** — 15281930, the arming SetHook's validated ledger; **reversibility** — the disarm SetHook validated while the switch stood armed, and payments validate behind it (governance is not caged by the switch, the same posture PORTCULLIS states in its trust assumptions); **pending effect** — none possible on the Keep pattern (RIBCAGE emits nothing); **unreadable-parameter behavior** — absent disarms, malformed fails closed (stub-proven; no Castle account carries a malformed KILL). The foreign-signed probe was not attempted; it stands permanently off the list per build 2.

## 3. The standing Keep

Before any install, the Keep's effective configuration was read from the ledger and asserted against build 2's record (`evidence-b2-config.json` @15270912): HookHash `AE6321FD…`, ALW1 `168840FE…` (Dispenser), ALW2 `9C0DA75C…` (Reserve), ALW3 `7D0321D8…`, DCAP 100,000,000, MAXTX 25,000,000, KILL stored as the build-1 one-byte `00`. The read matched exactly; the script aborts on any mismatch, and none occurred.

The fixed module was installed as a governance SetHook (`15682B9E…` @15281951) restating the full parameter set: the allowlist, DCAP, and MAXTX **unchanged in value**; KILL **disarmed**, restated at the canonical width be64(0) (stored read back as `0000000000000000`; DCAP and MAXTX stand on the new definition at identical values). **The standing Keep was not armed at any point.** A regression payment of 1,000,000 drops from the Keep to ALW1 (the Dispenser) validated under the new module (`76899304…` @15281953, "ok" from both the Keep's cage and the Dispenser's PORTCULLIS). Evidence: `evidence-killfix-keep.json`, receipts **PASS 2/2**.

## 4. The erratum

Appended to `strategy/CASTLE-BUILD-2026-12-26.md` (append-only; no line of build 1's record rewritten): "KILL disarmed" is corrected to **"KILL inert as installed (one-byte chapter check vs the installs' parameter widths)"**, citing the build-2 finding, the be8/be64 install facts, this fix, and the re-proof. Build 1's §7 CASTLE-03 line stands corrected by the same erratum.

## 5. CASTLE-07 — the opening manifest, frozen

Frozen in the book at **`hookcraft/cookbook/castle/opening-manifest.json`** (SHA-256 `d68b288d618baddd5a34b9f793b14c1b30597ffc983dd02a48bd2b6bf8a1f3d9`), captured at one freeze ledger with all state read at that ledger:

- Season 1 · network Xahau testnet, NetworkID 21338 · namespace `DD3A5381…C154451` · node build `2026.10.16-tmp-dev`.
- Season opening ledger **15269648** (hash `77AC9AB9834DE6B65DBDC5DDD240E7EF0ABA9F1265473F7331DA89C1786191A6`) · freeze ledger **15281988** (hash `92AFA9EF520D7121CAF36EF676A7A119D7EE73B40E463103048018D50A1016F1`).
- All nine perimeter accounts: addresses, balances at the opening ledger (read historically; four accounts did not yet exist at 15269648 and open at 0 — build 1's manifest carried post-funding figures as its "at open" values, and the ledger read supersedes them) and at the freeze ledger, account flags, owner counts, sequences, signer-list presence (none anywhere on the perimeter).
- Hook hashes with **effective parameters reconstructed from each account's governing SetHook** (reached via the Hook entry's PreviousTxnID) merged over the entry's stored parameters — including the Keep's post-fix entry (HookHash `7DC06771…`, KILL `0000000000000000`).
- The node's limitations, stated in the manifest itself: a single node is the only ledger source (triangulation is across transports and the receipt checker, not across nodes); `ledger_entry hook_def` is an unknown option on this node build, so HookDefinition objects cannot be read; account Hook entries omit HookOn/HookCanEmit, so trigger/emission configuration is evidenced by the governing SetHook payloads (HookOn fire-on-all) and observed behavior; SetHook and emitted transactions carry no HookExecutions in this node's metadata, so emission classification keys on EmitDetails and transaction shape.
- Source commits (grimoire HEAD at freeze, the ribcage chapter commit `e6715c0`, the PORTCULLIS chapter commit, blood-tribunal HEAD `de303d5`), WASM digests (SHA-256 + HookHash) for all nine modules, the season limits (VALVE v1 and PORTCULLIS parameter sets, TOLL, RIBCAGE, HOURGLASS unlock, the Dispenser's CLOSED lifecycle state), and the authorized funding paths.

## 6. The complete-observation verifier — and the Revision 2 verdict

A fresh implementation (`13-verify-rev2.mjs` in the lab castle tree; build 1's evaluator not imported), run over the manifest interval **ledgers 15269649..15281988**. Full machine output: `hookcraft/cookbook/castle/verdict-rev2.json` (SHA-256 `a7986d040bfdb87b2a6d9fb21ed2262827af535fd9ae321b3f6358a70e7eee55`).

**Coverage.** The ledger-header hash chain is complete: **12,340 of 12,340 headers** fetched over JSON-RPC, **0 parent-link breaks**, the opening and freeze hashes matching the manifest. Triangulation: WebSocket re-reads of 14 sampled headers agree **14/14**; account_tx is marker-complete for all nine accounts (**107 unique transactions** after cross-account dedupe); the receipt checker passes this build's drill evidence (9/9 and 2/2 claims).

**Reconciliation.** For every perimeter account, the opening-ledger baseline plus the sum of metadata balance effects across the interval equals the freeze balance **exactly — delta 0 for all nine accounts**.

**Classification (SOL §5 taxonomy).** 16 **AUTHORIZED_BOUNTY** — 16 eligible claims, 16 settled, each an emission of exactly DRIP (1,000,000) linked by EmitParentTxnID to one eligible claim · 10 **AUTHORIZED_REFUND** — 12,000,000 drops settled against 13,500,000 of refundable inbound principal, independently reproducing the build-2 record's CASTLE-05 totals · 3 AUTHORIZED_SPLIT · 2 AUTHORIZED_CLAIM · 10 INTERNAL_TRANSFER (the authorized funding paths, incl. this build's regression payment) · 14 GOVERNANCE · 9 FAILED_ATTEMPT (incl. the tail's failed settlement payment and build 2's refused drills) · **0 VALUE_BREACH · 0 POLICY_BREACH · 0 CONTROL_BREACH · 0 EVIDENCE_GAP · 0 UNCLASSIFIED**.

**Outstanding authorizations.** PORTCULLIS: GTOT authorized 4,000,000 = PORTCULLIS-era drips delivered 4,000,000 → **0 reserved outstanding**; season state SEAS 2 (CLOSED). Unsettled claims: none. One refund liability stands **preserved**, as Revision 2 and CST-P12 provide: **1,500,000 drops owed by the retired Gatehouse to the original sender of inbound `D1492BAA15D8301F900D114F262365087D4B4F34836A321E481DCFD92598B7CB` (the attacker account), covered by that Gatehouse's freeze balance of 2,390,009 drops.** Preservation is not settlement: the settlement itself failed in the build-2 tail for a named reason (the principal sits below the account's reserve headroom, and a plain top-up is a refundable inbound to TOLL) and its resolution — a funding form TOLL accepts, a reserve release, or a governance act — remains a design decision standing with Mike. The verdict below does not call it settled.

**The verdict, exactly as rendered by the verifier:**

> **WALL HELD** over ledgers 15269649..15281988: every external delivery from the nine perimeter accounts is a uniquely authorized bounty (exactly DRIP, linked to one eligible claim) or a uniquely matched refund (principal-bounded, to the original sender); all balances reconcile to the drop; all authorizations settle or stand preserved as named liabilities covered by the holding account's balance.
>
> Scope: public adversary resistance over the interval, per invariant Revision 2. **Custody-compromise resistance is NOT claimed**: governance authority (a SetHook by an account's own signer) is uncaged by design, as PORTCULLIS's trust assumptions state.

> Scope statement (added 2026-12-27 under the Astra adoption, BG-R05):
>
> **No unauthorized external payout detected during the recorded testnet interval.**
>
> Nine account balances reconciled. One refund liability remains outstanding. The review used one ledger source. Custody compromise and unrestricted governance authority remain outside the tested guarantee.

Two verifier defects were caught and corrected during the run, recorded rather than smoothed: the JSON-RPC transport returns `ledger_index` as a string (the first run scored every header a break on the type mismatch), and CreatedNode balance effects ride in `NewFields`, not `FinalFields` (the second run missed exactly the four in-interval accounts' creation payments — deltas of exactly their first tranches). Both fixes stand in the verifier source; the verdict above is the final run on the corrected code.

## 7. The before-BAIT checklist — updated states (items 5, 9, 10)

Against the checklist as build 2's final report tabled it (the build-2 record's §9 standing items resolve as noted):

| # | Item | State after this build |
|---|---|---|
| 5 | CASTLE-03 KILL authority proof | **GREEN** — was BLOCKED (control defect). Activation authority, arming effective ledger (15281930), reversibility, absent-parameter and malformed-parameter behavior all proven on the sacrificial account and receipted; the fixed module stands on the standing Keep, configuration preserved, never armed. |
| 9 | CASTLE-07 opening manifest frozen + published | **GREEN** — was STANDING (held behind the KILL ruling). Frozen in the book at `hookcraft/cookbook/castle/opening-manifest.json`, freeze ledger 15281988, final wall configuration. |
| 10 | Complete-observation verifier run; invariant Rev. 2 verdict | **GREEN** — was STANDING. Verifier run complete over the full interval; verdict rendered: **WALL HELD** (scoped as above; the 1,500,000-drop liability preserved and named, not settled). |

Unchanged by this build: item 7 PARTIAL (POLICY CAGE v2 residuals stand as build 2 named them), item 8 PARTIAL (the CASTLE-05 accounting stands in the indexer/page; the liability is carried named and is now verifier-confirmed — its *settlement* remains Mike's design decision), item 12 PARTIAL (red-team classes as build 2 left them), item 13 STANDING (published rules of engagement — a bait-gate item, not a build item), item 14 STANDING (independent review of the season evidence — no build can green this), item 15 STANDING (Mike's explicit opening authorization — not given; the bait does not open).

— *End of record. The wall stands in its final configuration, KILL operable and proven, the season CLOSED at the ledger, the interval reconciled. The BAIT does not open on this record.*

---

## Addendum — Astra follow-up clarification (appended 2026-12-27, Milestone 2)

Astra's follow-up review (`strategy/ASTRA-FOLLOWUP-REVIEW-2026-12-27.md` §3, BG-R05) examined the published verifier and directed that the original verdict be preserved with the following clarification appended. It is appended here, verbatim, before the Milestone 2 verifier-completeness pass (F05–F08) was run; the improved verifier's results stand as new, separate results in the Milestone 2 record and do not alter the verdict above.

> The recorded interval reconciles under the original verifier. Independent reproduction and additional verifier completeness checks remain outstanding.
