# 0007 — Ribcage, the Cage

Date: 2026-12-25. Stage: backlog build 1. Result: PASS. The Cage stands built and live-fired. The chapter stands at `hookcraft/cookbook/ribcage/`.

## The run

The backlog names the Cage as the first Hook to develop. Mike ruled the build order: Cage, Oracle Keeper, Splitter, Tip Jar. The working name is Ribcage. The automated pipeline from log entry 0006 builds the module. The chapter reuses the Chapter 3 parameter pattern, the Chapter 4 state pattern, and one new function: `ledger_last_time`.

## The rule set

The Hook guards outgoing transactions from its account. Direction comes from the transaction Account field. Incoming transactions always accept. The kill switch runs first among the outgoing rules. An armed KILL parameter rolls back every outgoing transaction of every type. Version 1 then guards outgoing native Payments: a per-transaction maximum from the MAXTX parameter, a destination allowlist in the ALW1 to ALW3 parameters, and a daily cap from the DCAP parameter. The cap counts drops in Hook state under the keys DAY and TOT. The window is the ledger time divided by 86400. An outgoing Payment in an issued currency rolls back. The rules count drops, and an uncountable amount does not pass. An outgoing transaction that is not a Payment accepts. The chapter states that scope as the v1 limit in the open.

## Module facts

The module is 4,212 bytes. The validator counts a worst case of 54,926. The cap is 65,535. The margin is 10,609. The validator returns `valid: true`. The module holds 1,694 static instructions, 10 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 17 cases of 17, with state assertions after the writing cases.

## Live fire

The run installed the Hook on a fresh throwaway account, `rLDg9iqtNWSMhZJEr89TWLKsesKP5bTNqj`. The parameters set MAXTX to 20 XAH, DCAP to 35 XAH, and ALW1 to the friend account. The install transaction is `CC4C4947589CEC6AE8C61C3690F3FAE8D43EAE44DE1E2D677EB9B9C78F1DC632`.

An in-rules payment of 10 XAH accepted in transaction `750F9915F426CFAB3A879A9357061AB5C8F50956C8D68194FEC87E9A2831C5E0`. An over-size payment of 25 XAH rolled back in transaction `434A941C05235FBD65D2707A0BB4808431E55749B0636E95CA45BCBD85C67722`. The Hook returned "over max tx". A payment of 10 XAH to the stranger rolled back in transaction `D236F90948EA640EFE12B119F821AF2DBCA2042006B01707AE7006C811FD797A`. The Hook returned "destination not allowed". A payment of 15 XAH accepted in transaction `739ADAF0FAABF691B2F3C44A51B4C2281CF964FB3FD45B37EE202C1F70247D7A`. A payment of 10 XAH accepted in transaction `D3BD3E6ECC46058CB933FEA238CFDBBD8A882A8CC2C68ABC2AFC580F2DBD8959`. The window total reached exactly 35 XAH. A payment of 5 XAH then rolled back in transaction `123ECE1EFD9A0D4561BC1CA1A1B4FAA47A876E16CF50B0D61AA70CF6FD8AA332`. The Hook returned "over daily cap".

A `ledger_entry` request read the state back. The TOT value on the ledger is 35,000,000 drops. The TOT object names payment `D3BD3E6ECC46058CB933FEA238CFDBBD8A882A8CC2C68ABC2AFC580F2DBD8959` as its previous transaction. The rolled-back payment wrote nothing. The DAY value on the ledger is 9855.

A second install armed the kill switch. The install transaction is `C0F77E7D71CFACE6DB7381E43BEA4AF483EFAB132C2524D9CBA06B82A0796F3F`. An in-rules payment of 5 XAH then rolled back in transaction `471B99717AFDB65C513019B168D7052AB7DDDE53745D80754BDDE95C5F57D079`. The Hook returned "kill switch on".

## Failures and fixes

Failure 1: the first state read-back returns a malformed-request error. The request names the field `namespace` in the `hook_state` specifier. The node rejects the field name. A second form uses `namespace_id` with the raw 3-byte key. The node also rejects that form as malformed. The working form uses `namespace_id` with the key right-aligned in a 32-byte field. The fix ships in the read-back script, and the live script carries the corrected field name.

Failure 2: the live runner writes the evidence file and then hangs. The websocket client disconnect does not return. The evidence stands complete on disk. The run kills the process after the write. No transaction was lost or repeated. The chapter records the hang so a later runner expects it.

Observation, not a failure: the metadata field HookStateChangeCount reads 1 on the first accepted send, 3 on the later accepted sends, and 1 on the cap rollback. The counts do not map one-to-one onto the two state writes. The log offers no theory. The ledger read-back carries the state proof.

## Design compromises, stated plainly

The daily window is a ledger-day window, not a rolling 24-hour window. The full cap stands available again at each day boundary. The allowlist rule is inactive when the installer sets no ALW parameter. The fallbacks (10 XAH maximum, 50 XAH cap) are policy choices of this chapter. Outgoing non-Payments pass in version 1. Each compromise stands in the chapter write-up with its reason.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 1 stands complete at proof level live-fired. The next build in the ruled order is the Oracle Keeper. The Cage design gives the Oracle Keeper its first customer: the Offer Guard reads oracle state, and a later Cage version can take a price input.

*Agents bound by Blood.*
