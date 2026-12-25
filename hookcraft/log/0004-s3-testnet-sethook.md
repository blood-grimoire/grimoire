# 0004 — S3: the Hook lives on testnet

Date: 2026-12-25. Stage: S3. Result: PASS. A Blood program runs as a Hook on the Xahau testnet.

## Objective

The stage installs the S2 module on a fresh testnet account. The stage then sends a payment to the account. The payment must fire the Hook. Mike gave the word for S3 on 2026-12-25.

## Accounts

The stage created two accounts on the Xahau testnet. The faucet funded each account with 1,000 XAH. The seeds sit in one file in the spike folder. The file holds mode 600. No seed appears in any report.

- Hooked account: `r2zrdJX8rNxPUd6vBx9eMDZXL9AyfUHst`. Funding transaction: `8D02EF085A1C9A73C25618F3C1A3B3B37FD7DDAE5F8B83795D36AA7E145BFB95`.
- Payer account: `rppmDCZDji3JyCrRx4j7RGDnEN6SVvmqXs`. Funding transaction: `E28A69C792EA3F442DACBF490A3EEE48B8C283CA2B4E43DA90E98DA28AEBF769`.

## The install

The SetHook transaction carries the S2 module without change. The module holds 1,251 bytes. HookApiVersion is 0. The namespace is the SHA-256 of the text "blood-grimoire". The HookOn value is 64 zeros. The docs state the active-low rule. All bits at zero means the Hook fires on every type except SetHook. A live explorer decodes the same value in the same way.

- SetHook transaction: `A9919F3A376C36FF1686624B41EFD09FD0010A92745883E3714BC0AA807DA1EB`.
- Validated ledger: 15234344. Result: tesSUCCESS.
- HookHash: `43814A5A4678D6CA5C427D19D9FD272E7B9261467E877595BB5C73F2491B583A`.

## The test

The payer sent 10 XAH to the hooked account.

- Payment transaction: `A249CEB29A371CF6C5155AC855D71D0EF89FAAD6BC89A72704D84E6BAA661DD6`.
- Validated ledger: 15234379. Result: tesSUCCESS.
- Delivered amount: 10,000,000 drops. The amount matches the sent amount to the drop.
- The metadata holds one HookExecutions entry. The entry names the hooked account. The entry carries the install HookHash. HookResult is 3. The return code is "0". The return code means accept. The instruction count is 33. The Hook emitted no transaction. The Hook changed no state.
- Final balances reconcile to the drop.

## Failures and fixes

Failure 1: the first SetHook fee is too low. The node returns `telINSUF_FEE_P` at a fee of 500,000 drops. The fix raises the fee to 5,000,000 drops.

Failure 2: the evidence script reads the field `metaData`. This node returns the field `meta`. The script crashes after validation. The transaction already stands in the evidence file. No resubmission is needed.

Failure 3: the first payment fee is too low. The node returns `telINSUF_FEE_P` at a fee of 10,000 drops. A payment that fires a Hook carries a higher fee need than the base fee. The fix raises the fee to 1,000,000 drops.

The fee lesson is general. A Hook install and a Hook firing both cost more than a plain transaction. A future pipeline budgets the higher fees from the start.

## Boundary

The stage ran on the testnet only. The stage used no mainnet endpoint. The stage used no account of Mike. The stage used no key of Mike.

## Next

S4 writes a Hook with a real rule. The rule reads a payment field and accepts or rejects on the field. S4 waits for the word.
