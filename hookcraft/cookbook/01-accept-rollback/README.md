# Chapter 1 — accept and rollback

Family: the decision pair. Proof level: validated and stub-checked.

## What the family does

The `accept` function ends the Hook run and lets the transaction apply. The `rollback` function ends the Hook run and rejects the transaction. Each function takes a message and a numeric code. The ledger records both values in the transaction metadata. A Hook that returns without a decision also rejects the transaction.

## The pattern

This chapter distills the S4 rule Hook into the minimal decision pattern. A non-Payment transaction accepts with the message "ok" and code 0. A native payment of at most 100 XAH accepts. A native payment above 100 XAH rolls back with the message "over the blood limit" and code 1. A payment with a non-native amount rolls back with the message "not native XAH" and code 2. The chapter reads the amount with the `otxn_field` function from Chapter 2. The chapter sets no direction check. The S4 Hook checks the direction. This chapter omits the check to stay minimal, and the source says so.

## Module facts

- Size: 1,510 bytes. The cap is 65,535 bytes.
- Static instructions: 592.
- The validator counts a worst case of 53,824. The cap is 65,535. The margin is 11,711.
- Imports: 5, all from `env`. The imports are `_g`, `accept`, `rollback`, `otxn_type`, and `otxn_field`.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.

## Evidence

A Node check with stub imports passes 5 cases of 5. The cases cover a non-Payment, 10 XAH, exactly 100 XAH, 200 XAH, and an IOU amount. The check runs the module on a workstation. The check does not prove live behavior. Log entry 0005 proves the same rule live on the testnet in the S4 form.

## Limits

The limit of 100 XAH stands hard-coded in the source. Chapter 3 removes the hard-coded limit. The amount read treats a short buffer as a non-native amount. The chapter fails closed on that path by design.
