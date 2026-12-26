# Chapter 6 — hook_account and keylets

Family: `hook_account` and `util_keylet`. Proof level: validated and stub-checked.

## What the family does

The `hook_account` function writes the 20-byte account ID of the account that carries the Hook. A keylet is the ledger index of an object. A keylet is 34 bytes. The first 2 bytes hold the entry type. The last 32 bytes hold the index hash. The `util_keylet` function builds a keylet from a type code and the object fields. The type argument for an account root is 3. The function returns 34 on success. The serialized keylet opens with the entry-type bytes 0x00 and 0x61; that prefix stands as this chapter always stated it. Corrected 2026-12-26 under HC-09: the original text named 97 as the type code; 97 (0x61) is the second prefix byte, not the API enum.

## The pattern

The Hook runs on every firing. The Hook reads its own account ID. A failed read rolls back with the message "no account" and code 8. The Hook builds the account keylet for that ID. A failed build rolls back with the message "keylet failed" and code 9. The Hook checks the first two keylet bytes against the type code. A wrong type code also rolls back with code 9. A correct keylet accepts with the message "keylet ok" and code 0. The account keylet needs no second or third field. The source passes two one-byte dummy buffers for the unused fields. Blood rejects a zero-length array literal. The host ignores both buffers for this keylet type.

## Module facts

- Size: 1,551 bytes. The cap is 65,535 bytes.
- Static instructions: 598.
- The validator counts a worst case of 53,830. The cap is 65,535. The margin is 11,705.
- Imports: 5, all from `env`. The imports are `_g`, `accept`, `rollback`, `hook_account`, and `util_keylet`.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.

## Evidence

A Node check with stub imports passes 4 cases of 4. The cases cover a correct keylet, a keylet with a wrong entry type, a host error return, and an unreadable Hook account. The check runs the module on a workstation. The check does not prove live behavior. The stub writes a synthetic index hash. Only a ledger read proves a keylet against a real object.

## Limits

The chapter builds one keylet type only. Other types take other field sets. A payment keylet takes two account IDs. A Hook state keylet takes an account, a namespace, and a key. Chapter 4 reads state through the node API instead. The chapter checks 2 of the 34 keylet bytes. The check proves the type stamp, not the hash.

## Correction — 2026-12-26 (HC-09)

Corrected 2026-12-26 under HC-09: `main.blood` passed keylet type 97 to `util_keylet`. The account type argument is 3; the node answers a type-97 call with INVALID_ARGUMENT, error -7 (Vigil chapter, live). The constant `KEYLET_ACCOUNT` now holds 3. The prefix check in the example still tests the serialized bytes 0x00 and 0x61, which were and remain correct. The module was rebuilt through the pipeline: 1,550 bytes, validator `valid: true`. The stub check records `util_keylet(type=3)` and passes 4 cases of 4. The original module facts above describe the pre-correction build. A related field-id pairing is recorded here so this chapter cannot be misread: sfBalance is 393218, (6 << 16) | 2; the value 393219 is sfLimitAmount, (6 << 16) | 3 (Vigil chapter, blood-xrpl definitions table keys 1538/1539). A search on 2026-12-26 found no occurrence of 393219 in this chapter's examples; the wrong value lived in the first Vigil build, and the Vigil chapter already carries its correction.
