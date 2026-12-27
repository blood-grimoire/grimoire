# Ribcage — the Cage (backlog build 1)

Family: the guard composition — `otxn_field`, `hook_param`, `state`, `state_set`, `ledger_last_time`. Proof level: live-fired.

## What the Hook does

The Cage guards one account against its own outgoing transactions. The backlog names the shape: an off-chain agent proposes trades, and the cage disposes on-chain. The agent cannot exceed the cage. A compromised agent hits the same walls as an honest one.

The Hook tells direction from the transaction Account field. The field names the hook account on an outgoing transaction. Any other transaction is incoming. Incoming transactions always accept. The cage never governs what arrives.

## The rule set, in the order the Hook runs it

1. Direction. A transaction whose Account field does not name the hook account accepts at once. A failed Account read rolls back with "account read failed" and code 6. A cage that cannot tell direction fails closed.
2. Kill switch. The parameter KILL is 8 bytes of plain big-endian, the court convention for every numeric parameter in this chapter: the value 1 arms the switch, the value 0 disarms it, and no parameter disarms it. An armed switch rolls back every outgoing transaction of every type with "kill switch on" and code 1. A KILL parameter in any other form — any other width, or a value other than 0 or 1 — is malformed and rolls back every outgoing transaction with "kill param malformed" and code 8: the cage fails closed on a switch it cannot read, and never treats an unreadable switch as a disarmed one. The switch runs before every other rule. (Before the 2026-12-27 fix below, this rule read KILL as a single byte.)
3. Scope. An outgoing transaction that is not a Payment accepts. Version 1 guards the payment door only.
4. Native amounts only. An outgoing Payment whose amount is not native XAH rolls back with "not native XAH" and code 3. The size and cap rules count drops. An amount the cage cannot count cannot pass.
5. Per-transaction maximum. An outgoing native Payment above the MAXTX parameter rolls back with "over max tx" and code 2.
6. Destination allowlist. An outgoing native Payment to a destination outside the allowlist rolls back with "destination not allowed" and code 4.
7. Daily cap. A payment that would push the window total above the DCAP parameter rolls back with "over daily cap" and code 5. A payment that lands the total exactly on the cap accepts. An accepted payment writes the new total to state, then accepts with "ok".

## The parameter layout

All parameters ride in the SetHook transaction. The installer and the Hook must agree on every encoding.

- `MAXTX` — 8 bytes. The bytes hold the per-transaction maximum in drops, plain big-endian. A missing or short value falls back to 10 XAH.
- `DCAP` — 8 bytes. The bytes hold the daily cap in drops, plain big-endian. A missing or short value falls back to 50 XAH.
- `KILL` — 8 bytes. The bytes hold a plain big-endian integer: 1 arms the kill switch, 0 disarms it, and no parameter disarms it. Any other width, or a value other than 0 or 1, is malformed and the cage rolls back every outgoing transaction until the installer fixes it.
- `ALW1`, `ALW2`, `ALW3` — 20 bytes each. Each parameter holds one destination account ID. The allowlist rule is active only when at least one ALW parameter holds a full 20-byte value. No ALW parameter means the rule is off and any destination passes the allowlist step.

## The state layout

Two keys stand under the cookbook namespace.

- `DAY` — 8 bytes. The bytes hold the current window number in plain big-endian form. The window number is the ledger last time divided by 86400.
- `TOT` — 8 bytes. The bytes hold the drops sent inside the current window, plain big-endian.

The Hook reads DAY on each outgoing native Payment. A stored window other than the current window resets the total to zero. The Hook writes DAY and TOT only on the accept path, after every rule passes. A rolled-back transaction discards its state writes. The ledger state therefore holds accepted sends only.

## Module facts

- Size: 4,387 bytes. The cap is 65,535 bytes.
- Static instructions: 1,768.
- The validator counts a worst case of 55,000. The cap is 65,535. The margin is 10,535.
- HookHash: `7DC067712B412A1DCBA85A6577C80392B2E8DD13D99A1E30CD61E3D286AF8DD8` (the KILL-fix module, 2026-12-27; the pre-fix module was `AE6321FD0FA9E514468B1659657C2849066AA7A24B2C6E35C3E02D98B91B4248`).
- Imports: 10, all from `env`. The set adds `ledger_last_time` to the Chapter 4 set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The longest string in the module is 23 bytes. The guard maximum is 4096, the cookbook standard for this loop. The guard never binds in practice.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.

## The KILL width fix (2026-12-27)

As first written, this chapter read KILL as a single byte, and its own live fire below armed it with a one-byte install on the chapter's proof account. The Castle builds then installed the cage with the court's uniform numeric convention — 8-byte big-endian values, as MAXTX and DCAP already used — and build 1's Keep install wrote KILL as a one-byte 0 besides. Castle build 2's CASTLE-03 proof (sacrificial account, 2026-12-26) showed the consequence: an install carrying KILL as the 8-byte value 1 left the switch inert — the arming transaction validated and the next payment validated behind it — because the chapter's one-byte check never matched an 8-byte parameter. The switch was not mis-set; it was unreadable at the width the installers wrote.

Mike ruled the fix on 2026-12-27: widen the chapter to the court's 8-byte convention — one canonical form, no dual-width acceptance. The chapter now decodes KILL as plain big-endian (1 arms, 0 disarms, absent disarms), and any other form fails closed with "kill param malformed" (code 8) instead of passing silently. The stub battery grew to 21 cases (the armed and disarmed cases at the canonical width, plus the legacy one-byte forms and the value 2 failing closed) and passes 21 of 21; `blood check` passes and `blood lint` reports 0 findings. The fixed module was re-proven live on the Castle's sacrificial account and reinstalled on the standing Keep; the full record is `strategy/CASTLE-KILL-FIX-2026-12-27.md` and the drill evidence is `hookcraft/cookbook/castle/evidence-killfix.json`.

## Evidence

A Node check with stub imports passes 17 cases of 17. The stub store persists across Hook calls inside one process. The cases cover incoming accepts, an in-rules send, an exact-maximum send, an over-size rollback, an off-allowlist rollback, an IOU rollback, the v1 non-Payment pass, the exact-cap accept, the past-cap rollback, the next-day window reset, the armed kill switch on a Payment and on a non-Payment, an incoming accept under an armed switch, the parameter defaults with no parameters installed, and a KILL byte of 0. The stub check asserts the state contents after the cases that write state.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record.

- Caged account: `rLDg9iqtNWSMhZJEr89TWLKsesKP5bTNqj`. Friend account: `rUvgQPr6aPA8SVXCg3YBan2LdpzfmV3BdQ`. Stranger account: `rMgny47oUHs9s8YA5LkwyJDHyPrt1Chi7T`. The faucet funded all three accounts.
- Parameters: MAXTX 20 XAH, DCAP 35 XAH, ALW1 the friend account ID. No KILL parameter.
- Install transaction: `CC4C4947589CEC6AE8C61C3690F3FAE8D43EAE44DE1E2D677EB9B9C78F1DC632`. Result: tesSUCCESS.
- Payment (a), in-rules 10 XAH to the friend: `750F9915F426CFAB3A879A9357061AB5C8F50956C8D68194FEC87E9A2831C5E0`. Result: tesSUCCESS. The Hook returned "ok".
- Payment (b), over-size 25 XAH to the friend: `434A941C05235FBD65D2707A0BB4808431E55749B0636E95CA45BCBD85C67722`. Result: tecHOOK_REJECTED. The Hook returned "over max tx" with code 2.
- Payment (c), 10 XAH to the stranger: `D236F90948EA640EFE12B119F821AF2DBCA2042006B01707AE7006C811FD797A`. Result: tecHOOK_REJECTED. The Hook returned "destination not allowed" with code 4.
- Payment (d1), 15 XAH to the friend: `739ADAF0FAABF691B2F3C44A51B4C2281CF964FB3FD45B37EE202C1F70247D7A`. Result: tesSUCCESS. The window total reached 25 XAH.
- Payment (d2), 10 XAH to the friend: `D3BD3E6ECC46058CB933FEA238CFDBBD8A882A8CC2C68ABC2AFC580F2DBD8959`. Result: tesSUCCESS. The window total reached exactly 35 XAH, the cap.
- Payment (d3), 5 XAH to the friend: `123ECE1EFD9A0D4561BC1CA1A1B4FAA47A876E16CF50B0D61AA70CF6FD8AA332`. Result: tecHOOK_REJECTED. The Hook returned "over daily cap" with code 5.
- A `ledger_entry` request then read the state back from the ledger. The TOT object is `84A007FBF33ED7D5FEEAAFBF7C3D610B9AC09286D945EF8D1FB8364AF50326B6`. The field HookStateData holds `0000000002160EC0`. The total on the ledger is 35,000,000 drops. The field PreviousTxnID holds the hash of payment (d2). The rolled-back payment (d3) wrote nothing.
- The DAY object is `D9590FE1BB62ED089359B33F5D839DA36F216E5EF16C525E47635F5B7278F6D7`. The field HookStateData holds `000000000000267F`. The window on the ledger is 9855. The field PreviousTxnID holds the hash of payment (a), the send that created the entry.
- A second install then armed the kill switch. Install transaction: `C0F77E7D71CFACE6DB7381E43BEA4AF483EFAB132C2524D9CBA06B82A0796F3F`. Result: tesSUCCESS. The outgoing SetHook passed the old cage as a non-Payment.
- Payment (e), in-rules 5 XAH to the friend under the armed switch: `471B99717AFDB65C513019B168D7052AB7DDDE53745D80754BDDE95C5F57D079`. Result: tecHOOK_REJECTED. The Hook returned "kill switch on" with code 1.

## Limits

- Version 1 guards outgoing Payments only. An outgoing OfferCreate, TrustSet, or AccountDelete passes unless the kill switch is armed. The cage holds no rule vocabulary for those types yet. A future version can veto them or price them.
- The daily window is a ledger-day window, not a rolling window. The window turns over at the ledger-time day boundary. An account can send the full cap in the last minute of one window and the full cap again in the first minute of the next. The backlog proof asks for a daily cap. A rolling window needs a ring of state entries and stands as future work.
- The allowlist holds at most 3 destinations. The parameter names fix the count.
- The cap counts native drops only. Issued amounts roll back rather than convert. The cage takes no price input. The Offer Guard and the Oracle Keeper in the backlog address prices.
- The fallbacks are a policy choice, not a law of Hooks. An installer who sets no parameters gets a 10 XAH maximum, a 50 XAH cap, and no allowlist.
- The metadata field HookStateChangeCount does not map one-to-one onto the two state writes. This run observed 1 on the first accepted send, 3 on later accepted sends, and 1 on the cap rollback. The chapter offers no theory for the counts. The ledger read-back carries the state proof.
