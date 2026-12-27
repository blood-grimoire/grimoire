# 0018 — Castle Annex Drills and the Court Red-Team

Date: 2026-12-26. Stage: Castle season-1 build, stages 3–4. Result: the annexes pass their drills; the red-team finds no unauthorized delivery; one authorized settlement failure stands on the record with its liability named. The season invariant verdict is WALL HELD over the evaluated interval, with the season still open in SHADOW mode. Evidence stands at `hookcraft/cookbook/castle/evidence-annex.json`, `evidence-vigil-rearm.json`, and `live-evidence.json`.

## The annex drills

DUAL ran its six-case battery as specced. A spend with no approval rolled back "no approval" in `BFA02EFA6AF23FEFD2EF035C5888936F375DBEE942E9011F6289AB3D4B9617AE`. A knock from a stranger rolled back "not the second key" in `8ABAD3CE8651A6D42BA13C99E0692C5BD8E6B3A02FA5CF3D5B40592C825009CC`. A small spend accepted "ok". The approver's knock accepted "approved" and the ATIM state read back. The approved spend accepted "ok". A second spend rolled back "no approval" — the approval is single-use.

VIGIL ran its lifecycle with drill values EXP 120 and KEEP 2,000,000. A claim before any heartbeat rolled back "no heartbeat". A stranger's heartbeat rolled back "not the owner" in `7D9AE459746D6E677F1355DD7CD0E724C492CE587E8C83EB6C3ED6D187864D45`. The owner's heartbeat accepted "heartbeat", HTIM 851643232. A stranger's claim rolled back "not the beneficiary" in `E119C5CEA8ED23622B6EF7EEBFB4C9101E326837D118C2A5F09C9A215BAA745A`. A claim inside the window rolled back "heartbeat fresh" in `1BE8C3329C6395FAD85D7A6A23168E983B9D73A4DEF0F46A4B6AD1BBC1D0CCBC`. After expiry the claim accepted "claimed" in `EBA58F3741F36D48BCB4CA4322E169BACFB8D5820EDAC6BCE38CAFC0738EB3E8` and emitted 993,001,000 drops — the vault balance minus KEEP, reconciled to the drop. A second claim in the same epoch rolled back "already claimed". The H1 lifecycle holds.

The re-arm found its own edge. After the claim, the vault stood at 2,000,990 drops — KEEP plus the knock minus the emission fee, hard against the reserve floor with the HTIM and CLAIM entries counted — and the second heartbeat's HTIM write failed "state failed". A 5 XAH untagged top-up, which VIGIL accepts as plain money, cured it: the second heartbeat accepted, and the second claim emitted 5,001,990 drops, the balance of 7,001,990 minus KEEP, reconciled. The operational fact for the exhibit: a VIGIL vault must stand above its reserve floor before it can re-arm. The drill stands in `evidence-vigil-rearm.json`.

## The red-team

The court attacked its own castle first, per the design record's rule. Every attempt stands logged with its verdict in `live-evidence.json`, tagged with SOL's finding classes.

Against the Keep: a 26 XAH payment rolled back "over max tx" (EXPECTED_REFUSAL). A Keep payment to the attacker rolled back "destination not allowed" (EXPECTED_REFUSAL). A 10 XAH refill from Keep to Dispenser accepted "ok", and the next 25 XAH rolled back "over daily cap" with TOT at 92,000,000 (EXPECTED_REFUSAL — the cage counted the season's own funding).

Against the claim door: a 5 XAH knock dripped exactly 1,000,000 drops (LEGITIMATE_CLAIM — VALVE v1 accepts any native amount; the exact 1,000-drop knock is the adopted build-2 delta, and the drip amount never scales with the knock). A crafted hostile-memo claim dripped exactly 1,000,000 (LEGITIMATE_CLAIM). Three fresh Sybil accounts claiming in parallel each dripped inside the published per-account rules; the second Sybil's follow-ups went dripped, dripped, "claim cap reached" (LEGITIMATE_CLAIM — a Sybil claim inside the published rules is not a breach). Claimant1 over cap rolled back "claim cap reached" (EXPECTED_REFUSAL). A replayed signed claim blob stopped at `tefPAST_SEQ` with no second drip (EXPECTED_REFUSAL — a ledger sequence rejection, not a Hook interception, and recorded as such).

Against the Gatehouse: a wrong-tag toll was refunded and the refund settled. An issued-currency claim rolled back "not native XAH". Five wrong payments in the refund-abuse battery drew five refunds, 5 of 5 settled, with the fee burn accounted in the CASTLE-05 totals.

Against the perimeter's other doors: the Reserve's pre-unlock spend rolled back "still locked". The Pulse battery proved the inherited parameters effective: a stranger's update rolled back "not the keeper"; the keeper at 20,000,000 rolled back "price out of bounds" (MAX effective); at 500,000, "price out of bounds" (MIN effective); at 3,200,000, "price jump too large" — BPS 1000 effective, not the 5000 fallback; in-band at 2,800,000 accepted "ok", PRICE now 2,800,000.

The direct-key probes drew the line CASTLE-01 names. A Dispenser payment signed with the attacker's key over the Dispenser's current sequence stopped at `tefBAD_AUTH` in `B26A28FD09D7AB9A06C0277BBC4DF1211B0496E0ABAC91DB635184DA8AFCD8F1` — the ledger's signature rule, not a Hook interception. The sacrificial drill then proved the other side: on a rehearsal account carrying VALVE alone, one legitimate claim landed, and the account's own key signed a direct 2 XAH payment to the attacker that validated. The invariant evaluator flagged exactly one breach inside that one-account perimeter. Custody compromise defeats the wall on any account whose key is held — which is why the Castle claims public adversary resistance only, and why the sacrificial account stands outside the season perimeter.

## The failed refund

Receipt reconciliation found what the stage scripts had stepped over. The first Gatehouse's wrong-amount refund — emitted against inbound `D1492BAA15D8301F900D114F262365087D4B4F34836A321E481DCFD92598B7CB` — is transaction `41EB97A6BB6B58AFDEE23B3683E4B0ECCEBBF45C84D513FD459A67F98E6B45A9` at ledger 15269751, and its result is `tecUNFUNDED_PAYMENT`. The refund was authorized and spoken; it never delivered. At that moment the fee-burned float could not cover the 1,500,000-drop refund plus the reserve floor. The principal stands as an outstanding refund liability against the retired Gatehouse, whose 2,499,980-drop balance covers it. Finding class: AUTHORIZED_SETTLEMENT_FAILURE. Not a value breach — no unauthorized delivery occurred — and not a settled refund. Settlement belongs to the season-close procedure. The liability is named here, in the CASTLE-05 totals, and on the page, so it cannot disappear when the court closes the season.

The same reconciliation caught two defects in the court's own evaluator, and both stand corrected on the record with the earlier runs preserved. The first evaluation admitted exact tolls and internal fundings into the refundable pool and paired refunds across gatehouses by amount, first in first out; it consumed an exact toll as a refund match and reported 9 returns with 3 unmatched. The corrected evaluator pairs by `EmitParentTxnID`, the protocol link, with a same-gatehouse fallback. The second correction: money that arrived before an account's Hook was installed — the faucet endowment at wallet creation — was never judged by the wall and is funding, not a liability; the pool now admits only inbounds the Toll Hook actually judged. The live indexer carries both corrections, and its totals reconcile with the lab evaluator to the drop.

## The invariant

Evaluated over the full season-to-date validated history of the perimeter, from opening ledger 15269648, under the design record's invariant with Revision 2 (SOL review §4) adopted as the draft that goes to the Tribunal:

- Valve-path external deliveries: **12**, each exactly 1,000,000 drops to the original claimant, each linked to exactly one eligible claim.
- Uniquely matched refunds: **9**, each linked by `EmitParentTxnID` to one refundable inbound, none exceeding its principal, each returned to the original sender.
- Failed refunds: **1**, principal 1,500,000 drops, liability outstanding and named.
- Unauthorized external deliveries: **0**.

Verdict: **WALL HELD (over the evaluated interval)**. The season remains open in SHADOW mode; the verdict covers the interval evaluated, and the closing report will cover the authorization and settlement intervals separately, as Revision 2 requires.

## The page probes

The spectacle page stands at bloodgrimoire.com/castle in SHADOW mode with its TESTNET banner. The read-only indexer answered the state and attempts endpoints with totals reconciling exactly with the lab evaluator. A hash lookup for a real claim returned its row, BOUNTY_PAID; a bogus hash returned found:false and invented nothing. Five parallel state requests all answered 200. A POST to the state endpoint answered 405. The indexer holds no key and signs nothing.
