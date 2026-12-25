# Chapter 7 — etxn and emit

Family: `etxn_reserve`, `etxn_details`, `etxn_fee_base`, `ledger_seq`, and `emit`. Proof level: live-fired.

## What the family does

A Hook can create a new transaction. The network applies the new transaction after the firing transaction. The `etxn_reserve` function reserves emission slots. A Hook reserves at most 255 slots in one firing. The `etxn_details` function writes the EmitDetails field for the new transaction. The field is 116 bytes for a Hook without a callback. The `etxn_fee_base` function prices a serialized transaction. The function parses the bytes as it prices them. A parse failure returns a negative error code. The `emit` function submits the finished bytes. Success returns 32 and writes the new transaction hash.

## The pattern

The Hook pays a fixed tithe. An incoming native payment of at least 1 XAH triggers the tithe. A HookParameter named "TITHE" holds the 20-byte account ID of the tithe account. The Hook emits a payment of exactly 1 XAH to that account. The Hook builds the payment as one 238-byte template. The template fields stand in serialized order. The Hook patches the ledger window from `ledger_seq`. The first ledger is the current ledger plus 1. The last ledger is 4 ledgers later. The Hook patches the account field and the destination field. The `etxn_details` call fills a separate buffer. A stride walk copies the buffer into the template tail. The stride is 37 and the length is 116. The two numbers share no factor, so the walk visits every byte once. A plain copy loop lowers to a bulk-memory instruction, and Hooks forbid those. The `etxn_fee_base` call then prices the template. The Hook writes the fee and calls `emit`. A failed emission step accepts the payment anyway with the message "emit failed" and code 10. The failure stays visible in the metadata. Silence would hide the failure.

## Module facts

- Size: 3,470 bytes. The cap is 65,535 bytes.
- Static instructions: 1,249.
- The validator counts a worst case of 60,113. The cap is 65,535. The margin is 5,422. The margin is the thinnest in the cookbook. The stride copy loop and the runtime trap scan drive the count.
- Imports: 11, all from `env`. The module imports no `rollback`. The chapter never rolls back, and the pipeline removed the unused import.
- Defined functions: 1. Loops: 2. The pipeline inserts 2 guards, with maxima 116 and 4096.
- The build needs one WAT surgery step. Binaryen keeps a small trap-record helper function un-inlined. The validator rejects the helper type. The surgery inlines the helper at its two call sites and deletes the helper. The trap record stores land at the same addresses. Log entry 0006 records the surgery.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.

## Evidence

A Node check with stub imports passes 6 cases of 6. The check captures the emitted template and verifies all 238 bytes. The check verifies the field headers, the ledger window, the amount bytes, the fee bytes, the account bytes, the destination bytes, and the EmitDetails region. The check also verifies the call order: reserve, details, fee, emit.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record of the successful run. The file `live-attempt-1.json` holds the failed first attempt.

- Hooked account: `rxygcmN4sY6MhZaKFDsSxEonL1LFpYR2c`. Payer account: `rnn76Z5ZZ5uvejVuHFr6GTptan3BCD9z8t`. Tithe account: `rq8a2HP3CY1MifHJWVmwgKdWfmC44yLbM`. The faucet funded all three accounts.
- Attempt 1 failed. Install transaction: `782DB69EBF346411F481F9D66A7D3EB1D6F82D5E41E8C6A3623DD1B29DB441D3`. Payment transaction: `08CC0E0C32D804A4E48C1E49B0EC951E706853D160B8713FCF208614B05D9FCB`. The Hook returned the message "emit failed" and code 10. The emit count was 0.
- A debug variant named the failing step. The variant returned code 23 at the `etxn_fee_base` call. Payment transaction: `B19EB5377F3DE2CF818DC46DA2B90F1D3BFA885315CCA735DAC2EB4FC976D215`.
- The root cause was the fee field. The template held eight zero bytes in the fee field. Eight zero bytes are not a valid serialized amount. The pricing call rejected the template as an invalid transaction. A serialized zero amount starts with the byte 0x40.
- The fix writes the serialized zero into the template fee field. The source comment records the lesson.
- Attempt 2 succeeded. Install transaction: `9608285C079A347A13B9C3DD1C82E3A19164E0546A881CCBB41F80DA03FED7D3`. Result: tesSUCCESS.
- Payment transaction: `AC0E7E9BA6A4F73C79693DBB8DF676F8BDD08B3B9FBCE0E961D89EB2CD6F3AB9`. Result: tesSUCCESS. The Hook returned the message "tithe sent" and code 0. The emit count was 1.
- The emitted transaction carries hash `A4A3503A5E039D671B46D3927B7C0160E1D2885DD6C6B90D28D1F5C0F4836871`. The transaction pays 1,000,000 drops to the tithe account. The sequence is 0. The transaction carries an EmitDetails field.
- The tithe balance moved from 1,000,000,000 drops to 1,001,000,000 drops. The gain is exactly 1 XAH.
- The hooked balance arithmetic closes to the drop. The emitted fee was 10 drops.

## Limits

The tithe is a fixed 1 XAH. The Hook does not scale the tithe with the payment size. The Hook emits at most one transaction per firing. The destination check stops the Hook from tithing on its own emitted payment. A callback Hook would report the emitted result. This Hook installs no callback. The ledger window of 4 ledgers is short. A congested network could expire the emitted transaction before it applies.
