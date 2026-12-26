# 0012 — The Hourglass, the Time Vault

Date: 2026-12-25. Stage: backlog build 6. Result: PASS. The Time Vault stands built and live-fired. The chapter stands at `hookcraft/cookbook/hourglass/`.

## The run

The backlog names the Time Vault as the fifth entry and the sixth build of this pass. The working name is the Hourglass. The automated pipeline from log entry 0006 builds the module. The chapter adds one new API function to the cookbook set: `ledger_last_time`.

## The rule set

The Hook locks outgoing payments until a ledger time. An incoming transaction accepts at once, always. An outgoing transaction that is not a Payment accepts. Version 1 guards the payment door only. An outgoing Payment reads the UNLOCK parameter. The parameter holds the unlock time in Ripple-epoch seconds, plain big-endian. A missing or short UNLOCK means no unlock time stands. The payment rolls back with "no unlock time". The vault fails closed. A failed ledger time read rolls back with "no ledger time". A ledger time below the unlock time rolls back with "still locked". A ledger time at or after the unlock time accepts. The Hook keeps no state. The parameter is the whole lock. A Hook has no timer, so the vault enforces the time at the moment of the spend. No transaction fires at the unlock time.

## Module facts

The module is 2,071 bytes. The validator counts a worst case of 54,023. The cap is 65,535. The margin is 11,512. The validator returns `valid: true`. The module holds 791 static instructions, 8 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 9 cases of 9. The build needed no WAT surgery. The step3 build folded to one defined function on its own.

## Live fire

The vault account is `rLNa64CKbTSZ3CXwKA6s9a5yafv8sPNr3F`. The funder account is `rntiiBSembKZWTmu6xQFTQXeUYQmeMrZQx`. The destination account is `rh17TLKnDqp8rUHNEHjYqP5xxcpiTBnnhB`. The runner read the ledger time at install: 851583830. The runner set UNLOCK to 851583980, 150 seconds later. The Hourglass installed in transaction `4FF8E69B135F3F8CFA15ABB4A08DDEA4901A489CEB36AED83E5DFC426123E33A`.

A deposit of 5000000 drops from the funder accepted in transaction `AD4A76B02CA74C5BED4D9F37664DCCEEEB1D1E624EC6174D98AA2550E36EB980`, ledger 15250139. The Hook returned "ok". A withdrawal of 1000000 drops at ledger time 851583840, 140 seconds before the unlock time, rolled back in transaction `CBC1531663BB9E530488C1B265C3C87217749DAEAACAF1DF461FBBC003C0A6C3`, ledger 15250141. The Hook returned "still locked". The runner waited on the node's own clock for nine polls of 15 seconds. The same withdrawal at ledger time 851583992, 12 seconds after the unlock time, accepted in transaction `F916CE1B254BEB39A6F1C558DF61FAC7794922A3154FACF72547C4C22E974D86`, ledger 15250193. The Hook returned "ok".

## Failures and fixes

No build failure stands in this chapter. The pipeline ran clean on the first pass: check, build, guards, validation. No live-fire failure stands. The deposit, the early refusal, and the late acceptance each landed on the first attempt. The chapter records the clean run as a clean run, not as a pattern. The Bridle chapter before this one needed five recorded fixes. The difference is scope: the Hourglass holds one new API call and no float math, no foreign state, and no emission.

One process note stands. The live runner waits on the node's clock, not the wall clock. Ledger close times trail real time and move in ledger steps. A runner that waits on wall time alone can fire the late case before the node's clock crosses the line. The wait loop polls the validated ledger close time and fires only after the node's own time passes the unlock time plus 5 seconds.

## Design compromises, stated plainly

Version 1 guards outgoing Payments only. An outgoing transaction of any other type passes at any time. A vault that must hold every door needs the wider scope and its own chapter pass.

The unlock time is fixed at install. A change of time is a reinstall. The Hook offers no extension door and no early-release door. The installer holds the only key.

A missing UNLOCK parameter locks the vault forever. The choice is deliberate. A lock with no time is a lock that never opens, and a lock that guesses a default time is a lock with a hole.

The vault holds no beneficiary rule. Anyone who holds the vault key can spend after the time. Time alone is the guard in this chapter. The backlog pass guards later doors with people.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 6 stands complete at proof level live-fired. The cookbook now holds a clock: a Hook can read the last ledger time and rule on it. The next build in the ruled order is the Faucet Guard.

*Agents bound by Blood.*
