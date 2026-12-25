# 0008 — The Pulse, the Oracle Keeper

Date: 2026-12-25. Stage: backlog build 2. Result: PASS. The Oracle Keeper stands built and live-fired. The chapter stands at `hookcraft/cookbook/pulse/`.

## The run

The backlog names the Oracle Keeper as the second Hook to develop. Mike ruled the build order: Cage, Oracle Keeper, Splitter, Tip Jar. The working name is the Pulse. The automated pipeline from log entry 0006 builds the module. The chapter reuses the Chapter 3 parameter pattern, the Chapter 4 state pattern, and the Ribcage ledger-time read.

## The rule set

The Hook validates a price intake on the oracle account. The price rides in a payment Amount. The drops value is the price in micro-units. The encoding is the identity. A Payment to the oracle account with DestinationTag 1 is an update attempt. A Payment without the tag accepts as ordinary money and does not touch the price state. A marked payment from a sender other than the UPD parameter rolls back with "not the keeper". A marked payment with an issued amount rolls back. A price outside the MIN and MAX parameters rolls back. A price that jumps more than the BPS parameter allows from the last price rolls back. The first update after install accepts any in-bounds price. An accepted update writes PRICE, LTIME, and UPDN to state, each 8 bytes in plain big-endian form. A reader script in the chapter reads the three entries back through the public API. The reader is the website read path at CLI level.

## Module facts

The module is 3,955 bytes. The validator counts a worst case of 54,835. The cap is 65,535. The margin is 10,700. The validator returns `valid: true`. The module holds 1,603 static instructions, 10 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 15 cases of 15, with state assertions after the writing cases and after the cases that must not write.

## Live fire

The run installed the Hook on a fresh throwaway account, `rJDxdW4oex8KsgPbb3bBSd9XwYWGrCCAJR`. The updater account is `rBzGmJLwp6igacbANsyXEG7V9c82fsPNmR`. The stranger account is `rE7pqnwvaFMMDtzNrTA83JXzSXNGvtFgWF`. The parameters set UPD to the updater account ID, MIN to 1000000 micro-units, MAX to 10000000 micro-units, and BPS to 1000. The install transaction is `28B18257009F7C6287A3CF7C134EC9E07EC99FAB1CDB39630820A39711A01E1D`.

A first update of 2500000 micro-units from the updater accepted in transaction `37C105D0F0FD90C1B695FC64802C93BD68ADF5B86FC1B7F6CC6EBABAF3CC2AE5`. The Hook returned "ok". A read-back returned PRICE 2500000, LTIME 851547803, and UPDN 1. An in-band update of 2600000 micro-units accepted in transaction `6EC3E5826A94B0734BD7A4FFC7C08E6B329B6D23116D5F69F6FCF29B3B6FB541`. A read-back returned PRICE 2600000, LTIME 851547811, and UPDN 2. An update attempt from the stranger rolled back in transaction `7E9B3671AFB6D4C3F79A174DD5A82276F151A7964941AE21911135B7FC0C75FD`. The Hook returned "not the keeper". A read-back returned the state unchanged, with every entry still naming the second update as the previous transaction. An update of 20000000 micro-units from the updater rolled back in transaction `B730F655F87C8FFBCB447FCEF0F50D6E97A9D59D37EF4313D09F77F35BFB2DB9`. The Hook returned "price out of bounds". An update of 3000000 micro-units from the updater rolled back in transaction `F9DD667426FB39B7031ABDC3B67A82FE0A8765D5538BC6EE6842BC1C7A870521`. The Hook returned "price jump too large". A plain payment of 1000000 drops from the stranger, with no tag, accepted in transaction `E3FC86A5F372FE9AB53AB931C0BF374F1E7BF1313CAEE32307CDA37EE1AEDCDE`. The state did not move. The reader script then read the final state through the public API and printed price 2600000 micro-units, ledger time 851547811, and 2 updates accepted.

## Failures and fixes

Failure 1: the first pipeline run produced a module the validator rejects. The validator log names an invalid function type that no import and no entry point uses. The module kept a second defined function, the Blood trap-record helper, with the type (i32, i32) -> (). Chapter 7 met the same failure first. The fix is a per-chapter WAT surgery. The surgery inlines the helper at its two call sites, with the same trap-record stores to the addresses 1048992 to 1049004, and deletes the helper. A later Binaryen pass prunes the orphaned type. The pipeline runs the surgery as a standing step for this chapter. The rebuilt module holds 1 defined function and validates.

Design reconciliation, not a failure: the build text asks for two behaviors at once. A stranger update attempt rolls back with "not the keeper". A stranger plain payment accepts and does not touch the state. An amount alone cannot mark intent, because every payment carries an amount. The chapter adds a mark. DestinationTag 1 marks an update attempt. The tag separates the two doors. The chapter write-up states the choice in the open, with the reason.

Observation, not a failure: the metadata field HookStateChangeCount reads 2 on the first accepted update, 4 on the second accepted update, and 1 on the over-jump rollback. The rollback wrote nothing. The counts do not map one-to-one onto the three state writes. The log offers no theory. The ledger read-back carries the state proof. Log entry 0007 records the same family of observation for the Cage.

## Design compromises, stated plainly

The Hook validates updates. The Hook cannot fetch a price. The updater is the price source and the Hook is the gate on the source. Staleness is the reader check against LTIME. The Hook has no timer and cannot act on age. The first update accepts any in-bounds price and anchors the jump rule. A wrong first price inside the bounds stands until later updates walk the price back, at most BPS per update. A BPS parameter above 10000 reads as 10000. The jump rule never allows a move larger than the last price itself. The update dust stays on the oracle account. The balance grows by the price on every accepted update. The fallbacks (MIN 1, MAX 1000000000000000, BPS 5000) are policy choices of this chapter. Each compromise stands in the chapter write-up with its reason.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 2 stands complete at proof level live-fired. The next build in the ruled order is the Splitter. The Oracle Keeper gives the Offer Guard its price input: a later chapter reads PRICE and LTIME from an oracle account and prices an offer against them. A later Cage version can take the same input.

*Agents bound by Blood.*
