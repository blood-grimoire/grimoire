# Chapter 8 — util conversions

Family: `util_accid` and `util_raddr`. Proof level: validated and stub-checked.

## What the family does

An account has two forms. The account ID is 20 raw bytes. The r-address is a text form of the same account. The text form uses the XRPL base58 alphabet and a checksum. The `util_accid` function converts an r-address into an account ID. The function returns 20 on success. The `util_raddr` function converts an account ID into an r-address. The function returns the text length on success. Both functions return a negative error code on bad input.

## The pattern

The Hook enforces a sender allowlist of one account. The source names the account as r-address text. The address is `rEqGQnc41DGxMvKiNF6Quh9oWKjfBKQtps`, the public S4 testnet account. The Hook converts the text to an account ID at run time. A failed conversion rolls back with the message "bad address" and code 11. The Hook reads the sender field of the firing payment. A sender other than the named account rolls back with the message "wrong sender" and code 12. The Hook then converts the ID back to text with `util_raddr`. The Hook compares the round trip against the source text byte by byte. A mismatch rolls back with the message "roundtrip failed" and code 13. A full match accepts with the message "ok" and code 0.

## Module facts

- Size: 2,537 bytes. The cap is 65,535 bytes.
- Static instructions: 974.
- The validator counts a worst case of 54,206. The cap is 65,535. The margin is 11,329.
- Imports: 7, all from `env`. The imports add `util_accid` and `util_raddr` to the Chapter 1 set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.

## Evidence

A Node check with stub imports passes 3 cases of 3, plus one codec cross-check. The stub implements base58check itself with the XRPL alphabet. The check feeds the sender bytes from the published `xahau-address-codec` package. The two implementations agree on the named address. The cases cover a non-Payment, the allowed sender, and another sender. The check runs the module on a workstation. The check does not prove live behavior. The first stub draft used the Bitcoin alphabet. The cross-check caught the error. Log entry 0006 records the bug.

## Limits

The allowlist holds one account. A longer list belongs in Hook state, and Chapter 4 shows the state pattern. The conversion runs on every firing. An installer could store the ID as a parameter instead, and Chapter 3 shows the parameter pattern. The chapter keeps the text form to exercise both conversions.
