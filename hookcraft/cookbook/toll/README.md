# The Toll — the Invoice Gate (backlog build 8)

Family: the exact-match gate — `otxn_field`, `hook_param`, `state`, `state_set`, and the emission set. Proof level: live-fired.

## What the Hook does

The Invoice Gate stands one invoice at the gate account. The backlog names the shape: a payment gate that takes the exact invoice amount under the exact invoice mark, and sends everything else back. A payment that matches on both axes passes and counts. Every other payment to the gate returns to its sender in full, by emission. The gate keeps nothing it did not invoice. A seller can publish one address for one invoice and let the gate sort the money.

## The rule set, in the order the Hook runs it

1. Scope. A transaction that is not a Payment accepts at once.
2. Arrival. A Payment that names another account as destination accepts. The Hook guards payments that arrive at the gate account. An outgoing payment accepts untouched. The Hook own emitted refund names the payer as destination, so an emission accepts too.
3. The self door. A Payment from the gate account itself accepts.
4. The invoice amount. AMT holds the invoice amount in drops, plain big-endian. A missing or short AMT means no invoice stands, and the gate accepts every payment as ordinary money. The chapter states the choice in the open: an installer who sets no amount builds an open gate, not a sealed one. A zero AMT stands as an invoice of zero drops. No payment can match it, so every payment refunds.
5. The invoice mark. DTAG holds the invoice mark, a DestinationTag value, plain big-endian. A missing or short DTAG falls back to 4294967295, the largest tag value. No sane invoice carries that mark, so a gate with an amount and no mark refunds every real payment until the installer sets the mark. The chapter states the trap in the open.
6. The sender. A failed Account read rolls back with "account read failed" and code 5. A refund needs a named payer.
7. The amount form. An incoming Payment with a non-native amount rolls back with "not native XAH" and code 2. The refund template is a native payment. The Hook cannot refund an issued amount in kind, and the chapter does not pretend otherwise.
8. The match test. The drops equal AMT and the DestinationTag equals DTAG. A payment with no DestinationTag field carries no mark and cannot match. A match accepts with "paid" and increments the CNT state entry. The CNT value is the count of paid invoices, 8 bytes, plain big-endian. A failed state write rolls back with "state failed" and code 6.
9. The refund. A non-match emits a full refund of the received drops to the sender and accepts with "refunded". The gate keeps nothing. The payer pays the network fee on the wrong payment. The chapter states the cost in the open.
10. Emission failure policy: a failed emission step rolls the payment back with "refund failed" and code 3. On a rollback the sender keeps the money, because the payment never lands. The protection is equivalent. The rollback is the honest signal that the refund machinery itself failed.

## The parameter layout

- `AMT` — 8 bytes. The invoice amount in drops, plain big-endian. A missing or short value means no invoice stands and the gate accepts all payments.
- `DTAG` — 8 bytes. The invoice mark, a DestinationTag value, plain big-endian. A missing or short value falls back to 4294967295.

## The state layout

- `CNT`, 3 bytes — the value is the count of paid invoices, 8 bytes, plain big-endian.

A missing key means no invoice has been paid at this gate yet.

## Module facts

- Size: 4,317 bytes. The cap is 65,535 bytes.
- Static instructions: 1,645. The validator counts a worst case of 54,877. The cap is 65,535. The margin is 10,658.
- Imports: 14, all from `env`. The set joins the state pair and the emission set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- A per-chapter WAT surgery inlines the Blood trap-record helper at its three call sites and deletes the helper. The record base in this build is 1048928. The surgery file sits in the spike folder beside the build. The 238-byte emission template entered the source by program splice from the Bloodbank chapter, not by hand. The Valve chapter records why: a hand copy lost 13 bytes and trapped at runtime.

## Evidence

A Node check with stub imports passes 11 cases of 11. The stub keeps a persistent state store for the CNT entry and captures every emission, verifying all 238 template bytes. The cases cover the exact payment, a wrong amount with the mark, a wrong mark at the exact amount, an untagged payment at the exact amount, an IOU rollback, a non-payment, a payment elsewhere, a self payment, the open gate with no AMT, a refund emission failure, and a second exact payment counting to 2.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record.

- Gate account: `rndbsufUHGuqPp1dmw74sTsiSfkXpvgbvM`. Payer account: `r3bWZabC9swmQoT9HppMsebkYRQZxQD3bF`. The faucet funded both accounts.
- The Toll installed on the gate in transaction `800523F9A40D707113730BE1FDD1197A7DB4FDD4C480F310AC3FEFF2FD25200E`. Parameters: AMT 2000000 drops, DTAG 4242.
- Payment (a), the exact invoice, 2000000 drops with tag 4242: `DAC5A61B3BB73230A40175C5DD2D6BE85C4B6BD89A1476683205587630ACC72E`. Result: tesSUCCESS. The Hook returned "paid". A state read after the payment returned CNT 1.
- Payment (b), a wrong amount with the mark, 1500000 drops with tag 4242: `711D40A3F0CF31B8988C6929A2A6BAA856975B337CDCC488D46F6FF8A70F02FA`. Result: tesSUCCESS. The Hook returned "refunded" with 1 emission. The payer balance moved from 997945113 to 997890226 drops across the payment. The delta is the network fee alone. The full 1500000 drops came back.
- Payment (c), the exact amount with a wrong mark, 2000000 drops with tag 999: `3748483727FEBF522D7C3C8329F505362F2EF1AC5D886EC3E0C4A19FD8BAD751`. Result: tesSUCCESS. The Hook returned "refunded" with 1 emission.
- Payment (d), the exact amount with no mark, 2000000 drops untagged: `09D15108938507990F8DE711124F768B21ED679081C445E54942CE1E9F313B26`. Result: tesSUCCESS. The Hook returned "refunded" with 1 emission.
- A state read at the end returned CNT 1. The three wrong payments did not count.

## Limits

- The gate stands one invoice at a time. AMT and DTAG ride in the SetHook transaction. A new invoice is a reinstall, or a second gate account. A multi-invoice gate needs an invoice table in state, keyed by mark, and the chapter names the shape as future work.
- A refund costs the payer the network fee on the wrong payment. The gate returns the drops in full. The fee is gone. A payer who fat-fingers an amount pays the fee for the lesson. The chapter states the cost in the open.
- The gate refunds everything that is not the exact invoice payment, including donations and gifts. An untagged thank-you payment to the gate address goes back. An operator who wants a tip jar beside the gate runs the Bloodbank on a second account. One account, one rule.
- The refund template is native only. An issued-amount payment to the gate rolls back instead of refunding. The sender keeps the money on a rollback, so the protection holds, but the signal differs: a rollback is a refusal, not a return. The chapter states the difference.
- The count is a count, not a receipt. CNT proves how many invoices were paid. CNT does not name the payers. A payer who needs proof holds the transaction hash, as always on this ledger.
- The metadata HookStateChangeCount reported 0 on the paid transaction, while the CNT read-back proves the write landed. The Valve chapter records the same behavior. The change count is not a write count on this node. The chapter rests its state claims on read-backs.
