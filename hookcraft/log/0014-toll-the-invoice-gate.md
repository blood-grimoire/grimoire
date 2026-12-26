# 0014 — The Toll, the Invoice Gate

Date: 2026-12-25. Stage: backlog build 8. Result: PASS. The Invoice Gate stands built and live-fired. The chapter stands at `hookcraft/cookbook/toll/`.

## The run

The backlog names the Invoice Gate as the seventh entry and the eighth build of this pass. The working name is the Toll. The automated pipeline from log entry 0006 builds the module. The chapter joins the Valve tag door, the Bloodbank count pattern, and the Transfusion emission discipline.

## The rule set

The Hook stands one invoice at the gate account. AMT holds the invoice amount in drops. DTAG holds the invoice mark, a DestinationTag value, with a fallback of 4294967295. A payment whose drops equal AMT and whose tag equals DTAG accepts with "paid" and increments the CNT state entry. Any other incoming payment emits a full refund of the received drops to the sender and accepts with "refunded". A missing or short AMT means no invoice stands, and the gate accepts every payment. An incoming payment with a non-native amount rolls back with "not native XAH". A failed emission step rolls the payment back with "refund failed". On a rollback the sender keeps the money, because the payment never lands.

## Module facts

The module is 4,317 bytes. The validator counts a worst case of 54,877. The cap is 65,535. The margin is 10,658. The validator returns `valid: true`. The module holds 1,645 static instructions, 14 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 11 cases of 11. The stub keeps a persistent state store for the CNT entry and verifies all 238 emission template bytes per refund.

## Live fire

The gate account is `rndbsufUHGuqPp1dmw74sTsiSfkXpvgbvM`. The payer account is `r3bWZabC9swmQoT9HppMsebkYRQZxQD3bF`. The Toll installed in transaction `800523F9A40D707113730BE1FDD1197A7DB4FDD4C480F310AC3FEFF2FD25200E`. The parameters set AMT to 2000000 drops and DTAG to 4242.

The exact payment, 2000000 drops with tag 4242, accepted in transaction `DAC5A61B3BB73230A40175C5DD2D6BE85C4B6BD89A1476683205587630ACC72E`. The Hook returned "paid". A state read after the payment returned CNT 1. A wrong amount with the mark, 1500000 drops with tag 4242, accepted in transaction `711D40A3F0CF31B8988C6929A2A6BAA856975B337CDCC488D46F6FF8A70F02FA`. The Hook returned "refunded" with 1 emission. The payer balance moved from 997945113 to 997890226 drops across the payment. The delta is the network fee alone. The full amount came back. The exact amount with a wrong mark, tag 999, accepted in transaction `3748483727FEBF522D7C3C8329F505362F2EF1AC5D886EC3E0C4A19FD8BAD751`. The Hook returned "refunded" with 1 emission. The exact amount with no mark accepted in transaction `09D15108938507990F8DE711124F768B21ED679081C445E54942CE1E9F313B26`. The Hook returned "refunded" with 1 emission. A state read at the end returned CNT 1.

## Failures and fixes

No build failure stands in this chapter. The pipeline ran the surgery and the guards and validated on the first pass. No live-fire failure stands. The four payments each landed on the first attempt.

One build discipline carried over from the Valve chapter. The 238-byte emission template entered the source by program splice from the Bloodbank chapter. The Valve chapter lost 13 template bytes to a hand copy and trapped at runtime. The Toll chapter did not repeat the error.

One observation stands. The metadata HookStateChangeCount reported 0 on the paid transaction. The CNT read-back proves the write landed. The Valve log records the same class of behavior. The change count is not a write count on this node. The lane rests its state claims on read-backs.

## Design compromises, stated plainly

A missing AMT opens the gate. The choice differs from the fail-closed doors in this pass, and the chapter states the reason: a gate with no invoice has no money at risk in an unmatched payment, because the refund path returns money, and an installer who sets no amount built a doorway, not a vault. The DTAG fallback cuts the other way. A gate with an amount and no mark refunds every real payment. The chapter states the trap in the open.

The gate refunds everything that is not the exact invoice payment, including donations. One account holds one rule. A tip jar beside the gate is a second account with the Bloodbank on it.

The gate stands one invoice at a time. A new invoice is a reinstall. A multi-invoice gate needs an invoice table in state, keyed by mark.

A wrong payment costs the payer the network fee. The drops return in full. The fee does not.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 8 stands complete at proof level live-fired. The cookbook now holds an exact-match gate with a full-refund door. The next build in the ruled order is the Two-Key Rule.

*Agents bound by Blood.*
