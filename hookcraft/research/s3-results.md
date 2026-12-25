# S3 Results — A Blood Hook Live on the Xahau Testnet

## Objective

This stage installs the S2 module on a fresh testnet account.
The stage then sends one payment to the account.
The payment must succeed.
The metadata must prove that the Hook fired.
Mike authorized S3 on 2026-12-25.
The stage touches the Xahau testnet only.
The stage uses two throwaway accounts only.
The stage never touches a mainnet endpoint or a user key.

## Accounts and funding

A local script generated both accounts with the xahau.js library.
The seeds sit in one file inside the S3 folder.
No report prints a seed.
The hooked account is `r2zrdJX8rNxPUd6vBx9eMDZXL9AyfUHst`.
The payer account is `rppmDCZDji3JyCrRx4j7RGDnEN6SVvmqXs`.
The faucet endpoint accepts a destination in the request body.
The faucet funded the hooked account with 1000 XAH.
The funding transaction is `8D02EF085A1C9A73C25618F3C1A3B3B37FD7DDAE5F8B83795D36AA7E145BFB95`.
The faucet funded the payer account with 1000 XAH.
The second funding transaction is `E28A69C792EA3F442DACBF490A3EEE48B8C283CA2B4E43DA90E98DA28AEBF769`.
Both funding transactions returned the result `tesSUCCESS`.

## The SetHook transaction

The module file holds 1,251 bytes.
The CreateCode field carries the module bytes as uppercase hex.
The HookApiVersion field carries the number 0.
The HookNamespace field carries the SHA-256 hash of the text blood-grimoire.
The namespace value is `DD3A53817945ECAFD78A2BA6EB90D4B3A71F57BEABBA0984C2E92A375C154451`.
The HookOn field carries 64 zero characters.
The Xahau documents define the all-zero value as every type except SetHook.
Every bit uses active-low logic except bit 22.
Bit 22 names SetHook and uses active-high logic.
A zero in bit 22 blocks SetHook firing.
A zero in every other bit enables firing.
The transaction carries NetworkID 21338.
The hooked account signed the transaction locally.
The public testnet node accepted the signed blob over HTTPS.
The SetHook transaction hash is `A9919F3A376C36FF1686624B41EFD09FD0010A92745883E3714BC0AA807DA1EB`.
The transaction validated in ledger 15234344.
The validated result is `tesSUCCESS`.
The transaction paid a fee of 5,000,000 drops.
The metadata records one created HookDefinition node.
The metadata records one created Hook node.
The installed HookHash is `43814A5A4678D6CA5C427D19D9FD272E7B9261467E877595BB5C73F2491B583A`.

## The test payment

The payer account sent 10 XAH to the hooked account.
The amount field carries 10,000,000 drops.
The payer account signed the payment locally.
The payment transaction hash is `A249CEB29A371CF6C5155AC855D71D0EF89FAAD6BC89A72704D84E6BAA661DD6`.
The payment validated in ledger 15234379.
The validated result is `tesSUCCESS`.
The payment paid a fee of 1,000,000 drops.
The metadata field delivered_amount reads 10000000 drops.
The hooked account balance after the payment reads 1,005,000,000 drops.
The payer account balance after the payment reads 989,000,000 drops.
Both balances match the arithmetic of funding minus fees plus the payment.

## The firing evidence

The payment metadata holds a HookExecutions array.
The array holds exactly one entry.
The entry names the HookAccount `r2zrdJX8rNxPUd6vBx9eMDZXL9AyfUHst`.
The entry names the HookHash `43814A5A4678D6CA5C427D19D9FD272E7B9261467E877595BB5C73F2491B583A`.
The entry Hash matches the SetHook HookHash exactly.
The entry reports HookResult 3.
The entry reports HookReturnCode 0.
The entry reports HookInstructionCount 33.
The entry reports HookEmitCount 0.
The entry reports HookStateChangeCount 0.
The Hook ran 33 instructions on the live network.
The Hook returned the accept code.
The payment delivered in full.
The S2 prediction and the live behavior agree.

## Failures and fixes

Failure 1. The first SetHook submission carried a fee of 500,000 drops.
The node returned the local error `telINSUF_FEE_P`.
The node never queued the transaction.
The retry raised the SetHook fee to 5,000,000 drops.
The retry succeeded without another change.

Failure 2. The first run read the metadata under the key metaData.
This node returns the metadata under the key meta.
The read threw a type error after the SetHook validation.
The evidence file already held the full validated transaction.
The fix reads the key meta.
No resubmission took place.

Failure 3. The first payment carried a fee of 10,000 drops.
The node returned the local error `telINSUF_FEE_P`.
The fee endpoint reports a base fee of 10 drops.
A hook-firing payment must pay more than the base fee.
The retry raised the payment fee to 1,000,000 drops.
The retry succeeded without another change.

## Verdict

Verdict: S3 passes in full.

A Blood program now runs as a Hook on the Xahau testnet.
The Hook came from Blood source through the S2 pipeline.
The SetHook transaction installed the Hook with `tesSUCCESS`.
A live payment fired the Hook exactly once.
The ledger metadata proves the firing.
The full evidence sits in the S3 folder as two JSON files.
The next stage needs a new decision from Mike.
This stage authorizes nothing beyond itself.
