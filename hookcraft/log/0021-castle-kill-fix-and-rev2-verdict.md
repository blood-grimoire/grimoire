# 0021 — Castle: the KILL Fix and the Revision 2 Verdict

Date: 2026-12-27. Stage: the RIBCAGE KILL fix (Mike's ruling 2026-12-27 01:33 PT: widen the chapter check to the court's 8-byte convention — chapter fix + reinstall + re-proof), the build-1 erratum, and the held CASTLE-07 items the fix unblocked (opening manifest freeze + complete-observation verifier + invariant Revision 2 verdict). Network: Xahau TESTNET only. The bait does not open. The full record stands at `strategy/CASTLE-KILL-FIX-2026-12-27.md`.

## The chapter fix

`ribcage/main.blood` read KILL as one byte; the Castle installs wrote it at the court's uniform numeric width (build 2's finding, entry 0020). The chapter now decodes KILL as 8-byte plain big-endian, the same form as MAXTX and DCAP, with the contract stated in the source header where an installer cannot miss it:

- value 1 arms the switch (every outgoing transaction rolls back, "kill switch on", code 1);
- value 0 disarms it; no parameter disarms it (hook_param answers −5);
- any other form — a width other than 8 bytes, or a value other than 0 or 1 — is malformed and rolls back every outgoing transaction with "kill param malformed" (code 8). The cage fails closed on a switch it cannot read; it never treats an unreadable switch as a disarmed one. This closes the defect's failure mode, silence, not just its instance.

One canonical form, per the ruling — no dual-width acceptance. `blood check` passes, `blood lint` reports 0 findings, the stub battery passes 21 of 21 (the original 17, with the armed/disarmed cases moved to the canonical width, plus the legacy one-byte forms and the value 2 failing closed). The pipeline's hook_validate returns valid, worst case 55,000 of 65,535. New module: 4,387 bytes, HookHash `7DC067712B412A1DCBA85A6577C80392B2E8DD13D99A1E30CD61E3D286AF8DD8` (grimoire commit `e6715c0`; the pre-fix module was `AE6321FD…`).

## The re-proof (sacrificial account cagekeep, `rDYabnAgM34VEdQ1dWjfr6Y4YTVw9A2tUf`)

Evidence: `hookcraft/cookbook/castle/evidence-killfix.json` — receipts PASS 9/9 under the repaired checker.

| Step | Transaction | Result |
|---|---|---|
| Install fixed module, no KILL parameter | `9949E977…` @15281923 | tesSUCCESS |
| Payment, KILL absent | `1EEBC4E9…` @15281925 | tesSUCCESS, "ok" — absent disarms |
| Install KILL = be64(0) (stored read back as `0000000000000000`) | `E9984630…` @15281926 | tesSUCCESS |
| Payment, KILL = 0 | `DDA87A38…` @15281928 | tesSUCCESS, "ok" |
| **Arm: install KILL = be64(1)** (stored `0000000000000001`) | `4E2EFD3F…` @15281930 | tesSUCCESS — the arming effective ledger |
| **Payment while armed** | `9098C47B…` @15281932 | **tecHOOK_REJECTED, "kill switch on" (1)** |
| Incoming payment while armed | `9CE4FDC0…` @15281934 | tesSUCCESS — KILL binds outgoing only |
| Disarm: install KILL = be64(0) | `6745C853…` @15281936 | tesSUCCESS |
| Payment after disarm | `1117B174…` @15281938 | tesSUCCESS, "ok" |

CASTLE-03's open clauses now stand as proven facts: the switch is activated only by the account's own signing authority, through a parameter-changing SetHook; the arming SetHook's validated ledger (15281930) is the arming effective ledger; the switch is reversible by the same authority (the disarm validated while armed, and payments validate behind it); an absent parameter leaves the cage disarmed; a malformed parameter fails the cage closed (stub-proven; no Castle account carries one).

## The standing Keep

The Keep's before-state was read from the ledger and matched the build-2 effective-config record exactly — including a fact build 2's report missed: build 1's install wrote the Keep's KILL as a **one-byte** 0 (`01-build-wall.mjs` line 46, `be8(0)`), not the 8-byte form build 2 described as universal. The fixed module was installed as a governance SetHook (`15682B9E…` @15281951) restating the full parameter set — allowlist (Dispenser / Reserve / `7D0321D8…`), DCAP 100,000,000, MAXTX 25,000,000 unchanged; KILL disarmed, its encoding migrated to the canonical be64(0). The Keep was never armed. A regression payment of 1 XAH to ALW1 (the Dispenser) validated under the new module (`76899304…` @15281953, "ok" from both cages). Evidence: `evidence-killfix-keep.json` — receipts PASS 2/2.

## The erratum

Appended to `strategy/CASTLE-BUILD-2026-12-26.md` (append-only; nothing rewritten): build 1's "KILL disarmed" is corrected to "KILL inert as installed (one-byte chapter check vs the installs' parameter widths)", with the build-2 finding and this fix cited.

## CASTLE-07 — the manifest and the Revision 2 verdict

The opening manifest stands frozen in the book at `hookcraft/cookbook/castle/opening-manifest.json`: season 1, network 21338, season opening ledger 15269648 (hash `77AC9AB9…`), freeze ledger **15281988** (hash `92AFA9EF…`), all nine perimeter accounts with balances at open and at freeze, signing configuration, Hook hashes with effective parameters reconstructed from each account's governing SetHook, the node's stated limitations (single node; HookDefinition objects unreadable on this build; trigger/emission fields as the governing SetHooks carry them), source commits, WASM digests for all nine modules (PORTCULLIS `A3775209…` and the fixed RIBCAGE `7DC06771…` among them), season limits, and the authorized funding paths.

The complete-observation verifier (a fresh implementation; build 1's evaluator not imported) ran over ledgers 15269649..15281988:

- **Coverage:** the ledger-header hash chain is complete — 12,340 of 12,340 headers fetched over JSON-RPC, 0 parent-link breaks, opening and freeze hashes matching the manifest; WebSocket re-reads of 14 sampled headers agree 14/14; account_tx is marker-complete for all nine accounts (107 unique transactions).
- **Reconciliation:** every perimeter account's balance reconciles to the drop (baseline at the opening ledger + metadata balance effects = freeze balance; delta 0 for all nine).
- **Classification (SOL §5):** 16 AUTHORIZED_BOUNTY (16 eligible claims, 16 settled, each exactly DRIP linked to one claim) · 10 AUTHORIZED_REFUND (12,000,000 drops settled — matching the build-2 record's independently kept CASTLE-05 totals, against 13,500,000 refundable inbound) · 3 AUTHORIZED_SPLIT · 2 AUTHORIZED_CLAIM · 10 INTERNAL_TRANSFER · 14 GOVERNANCE · 9 FAILED_ATTEMPT · **0 VALUE_BREACH, 0 POLICY_BREACH, 0 CONTROL_BREACH, 0 EVIDENCE_GAP, 0 UNCLASSIFIED**.
- **Outstanding:** PORTCULLIS GTOT authorized 4,000,000 = 4,000,000 delivered, 0 reserved outstanding, season state CLOSED (SEAS 2). One refund liability stands preserved, exactly as Revision 2 and CST-P12 provide: **1,500,000 drops owed by the retired Gatehouse to the sender of inbound `D1492BAA…`**, covered by that account's freeze balance of 2,390,009. Its settlement remains a separate design decision with Mike (build-2 record §6); preservation is not settlement, and the verdict does not call it settled.

**The verdict, as rendered: WALL HELD** over the interval — scoped, as CASTLE-01 requires, to *public adversary resistance*. Custody-compromise resistance is **not** claimed: governance authority (a SetHook by an account's own signer) is uncaged by design. The full machine output stands at `hookcraft/cookbook/castle/verdict-rev2.json`.

> Scope statement (added 2026-12-27 under the Astra adoption, BG-R05):
>
> **No unauthorized external payout detected during the recorded testnet interval.**
>
> Nine account balances reconciled. One refund liability remains outstanding. The review used one ledger source. Custody compromise and unrestricted governance authority remain outside the tested guarantee.

Two verifier defects were caught and corrected during the run, recorded here rather than smoothed: the JSON-RPC transport returns `ledger_index` as a string (the first run scored every header a break on a type mismatch), and CreatedNode balance effects ride in `NewFields`, not `FinalFields` (the second run's reconciliation missed exactly the four accounts' creation payments). Both fixes are in the verifier source (`13-verify-rev2.mjs`, lab castle tree); the final run is clean on the corrected code.
