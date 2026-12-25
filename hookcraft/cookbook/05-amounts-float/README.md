# Chapter 5 — amounts and the float family

Family: `float_sto_set`, `float_one`, `float_set`, and `float_compare`. Proof level: validated and stub-checked.

## What the family does

An issued amount on this ledger is a 48-byte field. The first 8 bytes hold the value. The next 20 bytes hold the currency code. The last 20 bytes hold the issuer account. Hooks compare issued values in the XFL float format. An XFL value packs a sign, an exponent, and a 16-digit mantissa into 64 bits. The `float_sto_set` function converts a serialized amount into an XFL value. The `float_one` function returns the XFL value 1. The `float_set` function builds an XFL value from an exponent and a mantissa. The `float_compare` function compares two XFL values under a mode. Mode 2 tests less-than. Mode 4 tests greater-than. The function returns 1 when the mode holds and 0 when the mode fails.

## The pattern

The Hook sorts payments by the amount length. A native amount is 8 bytes and accepts with the message "native ok". An issued amount is 48 bytes and faces the float rule. The Hook converts the amount with `float_sto_set`. A value under 1 unit rolls back with the message "under one unit" and code 6. A value above 500 units rolls back with the message "over the iou limit" and code 7. The limit comes from `float_set` with exponent 0 and mantissa 500. The function normalizes the pair to the value 500. Any other amount length rolls back with the message "bad amount" and code 5.

## Module facts

- Size: 1,705 bytes. The cap is 65,535 bytes.
- Static instructions: 628.
- The validator counts a worst case of 53,860. The cap is 65,535. The margin is 11,675.
- Imports: 9, all from `env`. The float family adds 4 imports to the Chapter 1 set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.

## Evidence

A Node check with stub imports passes 7 cases of 7. The stub implements the documented XFL layout in the check itself. The cases cover a native payment, 0.5 units, exactly 1 unit, 250.5 units, exactly 500 units, and 750 units. Both boundary values accept. The check runs the module on a workstation. The check does not prove live behavior. A stub bug hid in this check during the run. Log entry 0006 records the bug and the fix.

## Limits

The rule reads the value only. The rule ignores the currency code and the issuer. A real rule must check both fields before it trusts a value. The chapter skips that check to isolate the float family. The source does not say otherwise, so this page says it plainly. Negative amounts never occur in a payment amount field. The chapter does not handle a negative XFL value.
