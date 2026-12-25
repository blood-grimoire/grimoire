# The Bloodbank — the Tip Jar with Memory (backlog build 4)

Family: the memory composition — `otxn_field`, `hook_param`, `state`, `state_set`, `etxn_reserve`, `etxn_details`, `etxn_fee_base`, `emit`. Proof level: live-fired.

## What the Hook does

The Tip Jar counts tips per sender in Hook state. At a milestone count, the Hook emits a small thank-you payment back to the sender. The jar remembers who gave. Chapter 4 is the state seed pattern. The state there counted payments under one fixed key. The Bloodbank counts under one key per sender. Transfusion is the emission seed pattern. The emission there split a payment. The emission here returns a courtesy.

## The rule set, in the order the Hook runs it

1. Scope. A transaction that is not a Payment accepts at once.
2. Arrival. A Payment that names another account as destination accepts. The Hook counts payments that arrive at the hooked account. An outgoing payment accepts untouched. The Hook own emitted thank-you names the tipper as destination, so an emission accepts too.
3. The amount form. A Payment whose amount is not native XAH accepts uncounted. The Hook counts native drops only. An issued amount passes whole to the hooked account. The chapter states the choice in the open.
4. The floor. A Payment below the MIN parameter accepts uncounted. The floor keeps dust out of the state. A state entry costs the jar a reserve. A jar that writes state for dust pays to remember nothing.
5. The sender. The Account field names the tipper. A read that returns other than 20 bytes rolls the payment back with "account read failed" and code 5. The payment arrived at the jar. The Hook cannot count what the Hook cannot name. The Pulse fails closed the same way.
6. The self rule. A Payment from the hooked account itself accepts uncounted. The jar does not tip itself.
7. The count. The sender entry stands under the sender account ID as its key. The value is the count, 8 bytes, plain big-endian. A missing key means the count is zero. The Hook increments the count and writes the entry back. The TOT entry holds the count of all counted tips under the key TOT. A state write that returns other than 8 rolls the payment back with "state failed" and code 6. A rolled-back transaction discards its state writes, so the state only ever holds accepted tips.
8. The milestone test. A new count that MILE divides exactly is a milestone. A THX of 0 disables the thank-you. The milestone then passes as an ordinary counted tip with an "ok" accept.
9. The thank-you. The Hook reserves exactly one emission. The Hook builds the Chapter 7 Payment template, patches the amount to THX and the destination to the sender, writes the EmitDetails in place through a slice view, prices the fee, and emits. A successful thank-you accepts with "thanks sent" and code 0.
10. Emission failure. A failed emission step accepts the tip with "thanks failed" and code 12. The count stands. The rule stands under its own heading below.

## The parameter layout

All parameters ride in the SetHook transaction. The installer and the Hook must agree on every encoding.

- `MIN` — 8 bytes. The bytes hold the tip floor in drops, plain big-endian. A missing or short value falls back to 1000000 drops, 1 XAH. The fallback is a policy choice of this chapter.
- `MILE` — 8 bytes. The bytes hold the milestone count, plain big-endian. A missing or short value falls back to 3. A MILE of 0 reads as the fallback. A milestone of zero would fire on every tip and divide by zero in the milestone test. A MILE of 1 makes every counted tip a milestone.
- `THX` — 8 bytes. The bytes hold the thank-you in drops, plain big-endian. A missing or short value falls back to 1000000 drops, 1 XAH. A THX of 0 disables the thank-you.

## The state layout

- The sender entry. The key is the sender account ID, 20 bytes. The value is the sender tip count, 8 bytes, plain big-endian.
- The TOT entry. The key is the three ASCII bytes T, O, T. The value is the count of all counted tips, 8 bytes, plain big-endian.
- A read-back from the ledger names the key right-aligned in a 32-byte field. A sender key stands behind 12 zero bytes. The TOT key stands behind 29 zero bytes. The Ribcage run proved the form. A raw short key in a read-back request returns malformedRequest.

## The emission pattern

The Hook builds the Chapter 7 Payment template once, on the milestone path only. The template is 238 bytes. The build generator copies the template literal byte-exact from the Transfusion source and asserts the length and the header bytes. The Hook patches the ledger window, the account field, the amount, and the destination. The Hook writes the EmitDetails field in place through a slice view of the template tail, `txn[122..238]`. Transfusion records why the view replaced the copy: a plain copy lowers to a bulk-memory instruction, and three stride walks passed the validator worst-case cap. One emission stands here, so one walk would fit. The view is still the cheaper and proven form, and the chapter keeps the pattern uniform.

## The emission failure policy, with its reason

A failed emission step accepts the tip. The Hook returns "thanks failed" and code 12. The count stands. The milestone passes. No retry stands.

The tip is the purpose of the payment. The thank-you is a courtesy on top of a sound tip. Transfusion rolls the whole payment back on an emission failure, because the split there is the purpose of the payment, and a partial split is a broken promise. A missing thank-you is a missed courtesy, not a broken promise. Chapter 7 made the same choice as this chapter for a tithe, with its reason: a side effect does not sink a sound payment.

The policy has a second reason, and the chapter states it in the open. A rollback discards the count write with the payment. A jar that cannot pay a thank-you — an empty jar, a network fee spike — would then refuse the milestone tip and every later recount of the same milestone, and the sender tips would fail for a courtesy the sender never asked to gate the gift. The accept keeps the failure visible in the transaction metadata, where an operator reads it, and the money and the memory both stand.

The live fire did not force an emission failure. The stub check forces two: a failing reserve and a failing emit. Both accept with "thanks failed" and code 12, and the count stands in both. The chapter states the exposure in the open.

## Module facts

- Size: 4,766 bytes. The cap is 65,535 bytes.
- Static instructions: 1,871.
- The validator counts a worst case of 55,103. The cap is 65,535. The margin is 10,432.
- Imports: 14, all from `env`. The set is `_g`, `accept`, `rollback`, `otxn_type`, `otxn_field`, `hook_account`, `hook_param`, `state`, `state_set`, `ledger_seq`, `etxn_reserve`, `etxn_details`, `etxn_fee_base`, and `emit`.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- The build needs one WAT surgery step. Binaryen keeps the Blood trap-record helper un-inlined at 5 call sites. The helper type stands used by no import and no entry point. The validator rejects such a type. The surgery inlines the helper at its call sites and deletes the helper. The trap record lands at the same addresses, 1048912 to 1048924. The surgery is the Transfusion surgery unchanged. The trap base matches across both chapters in this run. Log entry 0010 records the run.

## Evidence

A Node check with stub imports passes 23 cases of 23. The stub keeps a persistent state store across firings, the way Hook state lives on the ledger across transactions. The stub captures every emission and verifies all 238 template bytes per emission: the field headers, the ledger window, the amount bytes, the fee bytes, the account bytes, the destination bytes, and the EmitDetails region. The cases cover counting per sender, two senders independent, a below-MIN tip, an IOU payment, a non-Payment, a payment to another account, a self payment, the milestone at count 3 and again at count 6, a per-sender milestone for the second sender, a state write failure rolling back, a failing reserve and a failing emit at a milestone accepting with "thanks failed", a THX of 0, a MILE of 1, and the fallback install with no parameters at all.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record, with balances before and after each case and the state read-backs.

- Jar account: `rPieNRwRwQafVf6ctcrh4ByxskXU2NT17o`. Alice: `rfWfav3DP4ATKMP2WdcyWuT6iSszb1m8EP`. Bob: `r3WsjMsBnfxNtKuydHdABaibLSLS8vNtWe`. The faucet funded all three accounts.
- Parameters: MIN 1000000 drops, MILE 3, THX 1000000 drops.
- Install transaction: `A31F16A606AE7FDA3C1E8AEF7239C19D6A3898E6F3313667E7A23E6EF91E24FD`. Result: tesSUCCESS.
- Case (a), three tips of 2 XAH from Alice. Tip 1, `805B6E042C65E83B532DBA43089F60E932FB195FBBEA89CDF7719E784A87DEEB`: tesSUCCESS, "ok", emit count 0. Tip 2, `FFC651C6E0B761152E175C9E590A54B34AF605EA16E03703B3B5FCFE01E80B43`: tesSUCCESS, "ok", emit count 0. Tip 3, `D0185B4DCDD0946DD4BB1B7A47E864BCF49EC75F7C7D9411904F851C58AE4AC7`: tesSUCCESS, "thanks sent", emit count 1. The emitted payment `B8BEF7E69F180E026686A04E0C72506AD631D944660F7D632553569C859A325F` paid exactly 1000000 drops to Alice in ledger 15238510, at a fee of 10 drops paid by the jar.
- Case (b), one tip of 2 XAH from Bob, `E0A9120D01C3AD03E3B474F7107A06EE353256262040B461EC6E4F194DD94B9D`: tesSUCCESS, "ok", emit count 0.
- Case (c), a payment of 500000 drops from Alice, below MIN, `1766CE00D5801F26B8CABBA52AE909D115BB738B1E99B26DB400447603744428`: tesSUCCESS, "ok", emit count 0, state change count 0.
- The state read-backs from the ledger close the proof. The Alice entry reads 3, with PreviousTxnID naming the milestone tip. The Bob entry reads 1, with PreviousTxnID naming the Bob tip. The TOT entry reads 4, with PreviousTxnID naming the Bob tip. The below-MIN payment wrote nothing.
- The reconciliation closes to the drop. Alice paid 6500000 drops in tips and 4000000 drops in her own transaction fees across four transactions, and received 1000000 drops back. Her balance moved by exactly −9500000 drops. The jar took in 8500000 drops, paid out 1000000 drops and the 10-drop emission fee, and its balance across the milestone case moved by exactly +999990 drops. Bob paid 2000000 drops and a 1000000-drop fee, and received nothing.

## Limits

- The state grows by one entry per distinct tipper. Each entry costs the jar account reserve. A popular jar accumulates entries without bound, and this Hook never deletes an entry. A long-lived jar needs an operator who watches the reserve, or a future chapter that ages entries out. The chapter states the growth in the open.
- The thank-you comes out of the jar balance, plus a 10-drop emission fee in this run. The fee is a network price, not a constant of the pattern. A THX set above the jar balance fails at emission time. The failure policy then accepts the tip with "thanks failed", and the milestone passes unpaid. An operator funds the jar ahead of the milestones.
- The milestone counts tips, not value. A tip at exactly MIN counts the same as a tip of a thousand XAH. A value-weighted memory needs a second entry shape, and this chapter does not build one.
- The count is a plain counter. The Hook does not record amounts, times, or memos per tip. The ledger itself holds that history. The state holds the count only.
- The ledger window of 4 ledgers is short. A congested network could expire the emitted thank-you before it applies. Chapter 7 records the same limit.
- The fallback values are policy choices of this chapter. An installer who sets no parameters gets a 1 XAH floor, a milestone of 3, and a 1 XAH thank-you.
- The metadata state change count does not map one to one onto the state writes. This run read counts of 1, 3, 3, 2, and 0 across the five cases, against two writes per counted tip. The chapter offers no theory. The ledger read-backs carry the proof.
