# Chapter 4 — state counter

Family: `state` and `state_set`. Proof level: live-fired.

## What the family does

Hook state is a small key-value store that belongs to one Hook on one account. The `state` function reads a value by key. The `state_set` function writes a value by key. A missing key reads back as a negative error code. A value holds at most 256 bytes. The ledger stores each entry as a HookState object under the account and a namespace. A new entry costs the account owner reserve.

## The pattern

The Hook counts the incoming payments that it accepts. The key is the 3 bytes "CNT". The value is 8 bytes. The bytes hold the count in plain big-endian form. A missing key means a count of zero. The Hook adds one and writes the value back. A failed write rolls the payment back with the message "state failed" and code 6. The accept message carries the text "count=" and one digit. The digit is the units digit of the count. The state read-back carries the full count. The message is a signal, not a record.

## Module facts

- Size: 2,172 bytes. The cap is 65,535 bytes.
- Static instructions: 854.
- The validator counts a worst case of 54,086. The cap is 65,535. The margin is 11,449.
- Imports: 8, all from `env`. The imports add `state` and `state_set` to the Chapter 2 set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.

## Evidence

A Node check with stub imports passes 8 cases of 8. The stub store persists across Hook calls inside one process. The cases prove that non-Payments and outgoing payments do not move the count.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record.

- Hooked account: `rU682THwWikjBnEEqZkt6JFQAeJXMki2ed`. Payer account: `rfn7uJCaTVJSu5SCBAN8cd51UdvNwo1z2A`. The faucet funded both accounts.
- Install transaction: `E1397F61FF526E7803BF441120C4985D8F972E8304E75E6147A0E9E977C779A4`. Result: tesSUCCESS.
- Payment 1: `F99255407AD33C8C5D22165879511D30FE143784B0C0717DEF617244E22B2AD4`. The Hook returned the message "count=1".
- Payment 2: `1CED4B17F551B586552EF878AFE18C709242AC62D8FCDDE41C4C1DA386029DDA`. The Hook returned the message "count=2".
- Payment 3: `8508BDF8EA07BF6E99D06C375BAE3089F1C770B2DF9AF3ECB0DE4BD37453CD4D`. The Hook returned the message "count=3".
- The metadata field HookStateChangeCount reads 0 on payment 1. The field reads 1 on payments 2 and 3. The first write creates the entry. The field appears to count changes to an existing entry.
- A `ledger_entry` request then read the state back from the ledger. The request names the account, the namespace, and the key. The node returned a HookState object. The field HookStateData holds `0000000000000003`. The count on the ledger is 3.
- The object index is `83E6366357CFF1CEDCFF689F8E143CD52E73921C7741F5BD16A4195D093BA586`. The field PreviousTxnID holds the hash of payment 3.
- The read-back works only with the key in a 32-byte field. The 3-byte key stands right-aligned with 29 leading zero bytes. A request with the raw 3-byte key fails as malformed. Log entry 0006 records the failed read routes.

## Limits

The count grows without a bound. The value format caps the count at 2^64 minus 1. The accept message shows one digit only. A reader who needs the true count reads the state from the ledger. The Hook counts accepted payments only. A rolled-back payment writes no state.
