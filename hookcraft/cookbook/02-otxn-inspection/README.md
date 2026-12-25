# Chapter 2 — otxn inspection

Family: `otxn_type` and `otxn_field`. Proof level: validated and stub-checked.

## What the family does

The `otxn_type` function returns the type of the transaction that fired the Hook. The value 0 means a Payment. The `otxn_field` function reads one field of that transaction into a buffer. The function returns the byte count on success. The function returns a negative error code on failure. A field code names the field. The code for the destination field `sfDestination` is 524291.

## The pattern

The Hook accepts a non-Payment transaction at once. The Hook reads the destination field of a Payment. The Hook reads its own account with the `hook_account` function from Chapter 6. The Hook compares the two 20-byte account IDs. A match accepts with the message "ok" and code 0. A mismatch rolls back with the message "not for me" and code 3. A failed destination read rolls back with the message "no destination" and code 4. The comparison runs byte by byte in a guarded loop.

## Module facts

- Size: 1,805 bytes. The cap is 65,535 bytes.
- Static instructions: 702.
- The validator counts a worst case of 53,934. The cap is 65,535. The margin is 11,601.
- Imports: 6, all from `env`. The imports add `hook_account` to the Chapter 1 set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.

## Evidence

A Node check with stub imports passes 4 cases of 4. The cases cover a non-Payment, a payment to the Hook account, a payment to another account, and a payment with no readable destination. The check runs the module on a workstation. The check does not prove live behavior.

## Limits

The chapter reads one field only. The family reads any field of the firing transaction. The chapter does not read fields of other transactions. The Hook API gives no such read. The byte comparison stops at the first mismatch. The early stop is safe here because the result is a public account ID.
