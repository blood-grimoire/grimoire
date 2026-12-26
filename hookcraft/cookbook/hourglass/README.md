# The Hourglass — the Time Vault (backlog build 6)

Scope, stated precisely (HC-03, 2026-12-26): **a timed Payment restriction** — outgoing Payments only, until a ledger time. Not a general custody vault.

Family: the clock read — `ledger_last_time`, `hook_param`, `otxn_type`, `otxn_field`, `hook_account`. Proof level: live-fired.

## What the Hook does

The Time Vault locks outgoing payments until a ledger time. The backlog names the shape: a vault that releases funds only after a stated time. A Hook has no timer. A Hook runs only when a transaction touches the account. The vault therefore enforces the time at the moment of the spend, not at the moment of the unlock. No transaction fires at the unlock time. The first outgoing payment after the time simply passes. The chapter states the shape in the open: this is a lock checked at the door, not an alarm that rings.

## The rule set, in the order the Hook runs it

1. Direction. The transaction is outgoing when its Account field names the hook account. Any other transaction is incoming. An incoming transaction accepts at once, always. The vault takes deposits from anyone at any time. A failed account read rolls back with "account read failed" and code 6. A lock that cannot tell direction fails closed.
2. Scope. Version 1 guards outgoing Payments only. An outgoing transaction of any other type accepts here. The chapter states the limit in the open.
3. The unlock time. The UNLOCK parameter holds the unlock time in Ripple-epoch seconds, plain big-endian. A missing or short UNLOCK means no unlock time stands. The payment rolls back with "no unlock time" and code 2. The vault fails closed. An installer who sets no time builds a vault that never opens, and must reinstall to change it.
4. The clock. `ledger_last_time` returns the close time of the last validated ledger, in Ripple-epoch seconds. A negative return rolls back with "no ledger time" and code 3. A lock that cannot read the clock fails closed.
5. The test. A ledger time below the unlock time rolls back with "still locked" and code 1. A ledger time at or after the unlock time accepts with "ok". The edge is inclusive at the unlock second. The stub check proves the edge. The live fire stands clear of the edge on both sides.

## The parameter layout

- `UNLOCK` — 8 bytes. The bytes hold the unlock time in Ripple-epoch seconds, plain big-endian. A missing or short value means no unlock time stands.

## The state layout

The Hourglass keeps no state. The parameter is the whole lock. A time lock has nothing to count and nothing to remember.

## Module facts

- Size: 2,071 bytes. The cap is 65,535 bytes.
- Static instructions: 791. The validator counts a worst case of 54,023. The cap is 65,535. The margin is 11,512.
- Imports: 8, all from `env`. The set is the cookbook base set plus `ledger_last_time`.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- The build needed no WAT surgery. The step3 build folded to one defined function on its own. The pipeline skips the surgery step when no surgery file stands in the chapter.

## Evidence

A Node check with stub imports passes 9 cases of 9. The cases cover an incoming payment before and after the time, an outgoing payment before the time, one second before the time, at the time, and after the time, an outgoing non-payment before the time, and the missing-UNLOCK door in both directions.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record.

- Vault account: `rLNa64CKbTSZ3CXwKA6s9a5yafv8sPNr3F`. Funder account: `rntiiBSembKZWTmu6xQFTQXeUYQmeMrZQx`. Destination account: `rh17TLKnDqp8rUHNEHjYqP5xxcpiTBnnhB`. The faucet funded all three accounts.
- The runner read the ledger time at install: 851583830. The runner set UNLOCK to 851583980, 150 seconds later, 2026-12-26T07:06:20Z.
- The Hourglass installed on the vault in transaction `4FF8E69B135F3F8CFA15ABB4A08DDEA4901A489CEB36AED83E5DFC426123E33A`. Result: tesSUCCESS.
- Deposit (a), 5000000 drops from the funder to the vault: `AD4A76B02CA74C5BED4D9F37664DCCEEEB1D1E624EC6174D98AA2550E36EB980`. Result: tesSUCCESS, ledger 15250139. The Hook returned "ok".
- Early withdrawal (b), 1000000 drops from the vault to the destination, at ledger time 851583840, 140 seconds before the unlock time: `CBC1531663BB9E530488C1B265C3C87217749DAEAACAF1DF461FBBC003C0A6C3`. Result: tecHOOK_REJECTED, ledger 15250141. The Hook returned "still locked" with code 1.
- Late withdrawal (c), the same 1000000 drops, at ledger time 851583992, 12 seconds after the unlock time: `F916CE1B254BEB39A6F1C558DF61FAC7794922A3154FACF72547C4C22E974D86`. Result: tesSUCCESS, ledger 15250193. The Hook returned "ok".
- The runner waited on the node's own clock between steps (b) and (c). The runner polls the validated ledger close time. The wait took nine polls of 15 seconds.

## Limits

- The lock guards the payment door only. An outgoing OfferCreate, TrustSet, or SetHook from the vault passes at any time. A vault that must hold every door needs the wider scope, and the wider scope is a different chapter pass.
- The unlock time is fixed at install. The parameter rides in the SetHook transaction. A change of time is a reinstall. The Hook offers no extension door and no early-release door.
- Ledger time is the node's clock, not a wall clock. Ledger close times trail real time by seconds and move in ledger steps. A release planned to the second is a release planned on the wrong instrument. The live fire kept a 140-second margin on one side and a 12-second margin on the other, and both sides behaved.
- A missing UNLOCK parameter locks the vault forever. The choice is deliberate and stated: a lock with no time is a lock that never opens. The installer holds the only key, and the key is a reinstall.
- The vault holds no beneficiary rule. Anyone who holds the vault key can spend after the time. The Two-Key Rule and the Heartbeat Vault in this backlog pass guard the spend with people, not only with time.

## Hardening — 2026-12-26 (HC-03, Pass H1)

### Scope correction

This Hook is a **timed Payment restriction**. The name Time Vault must not imply more than the Hook enforces: outgoing non-Payment transactions pass at any time, and assets can leave through any other enabled ledger mechanism the account's keys can sign. The chapter's claim line now carries the scoped subtitle above.

### The boundary battery

The boundary is defined by the code: the test is `ledger_last_time < UNLOCK -> rollback`. At ledger time exactly equal to UNLOCK the payment ACCEPTS. The edge is inclusive at the unlock second.

| Condition | Required result | Proof |
| --- | --- | --- |
| Time = UNLOCK − 1 | Reject, "still locked" | stub |
| Time = UNLOCK | Accept (boundary, as the code defines it) | stub |
| Time = UNLOCK + 1 | Accept | stub |
| Missing UNLOCK | Reject, "no unlock time" | stub (and v1 design) |
| Malformed UNLOCK (4-byte parameter) | Reject, "no unlock time" | stub |
| Clock API error (`ledger_last_time` returns −1) | Reject, "no ledger time" | stub (forced) |
| Other transaction types | Accept, per documented scope | stub (TrustSet, type 20) and live (TrustSet below) |

The Node stub check passes 13 cases of 13, including every row. Exact-second cases are stub-proven because a live submission cannot be aimed at one named ledger second; the chapter says so in the open.

Live, on a fresh install (UNLOCK = install ledger time + 100; `live-evidence-h1.json` holds the record): install `594F4F227D965061112AE5943FA728FF7FD3A5DD8D7CC62AC015C6E8CD352B99`, tesSUCCESS, UNLOCK 851592110. Deposit `985B6659996D503240C3F258256047E811824A885B7526F0530605EB456D19E5` accepted. Early withdrawal `E6095758C30D07F0210B53869BC8AEC798825787B187C354BA7A33DD66313AC3` rolled back "still locked", tecHOOK_REJECTED. An outgoing TrustSet from the vault before the unlock time, `12696CFAE0AF94FB464127156A2AE4C5C227D553191E91DA87A2AE26FF39DB4D`, accepted tesSUCCESS — the documented scope, proven live: the restriction binds Payments, not the account. Late withdrawal `6108FD0404664D5B2DC399030338B44592592D36EBCFA1CC174570E8BA61D056`, ledger 15252892, at ledger time 851592130 (UNLOCK + 20), accepted tesSUCCESS.

### Deployment rule (out-of-Hook scope)

Removing this Hook, replacing it, or changing its UNLOCK parameter is a SetHook transaction signed by the account key. The Hook itself cannot govern its own removal. Any deployment of this pattern therefore needs its own governance rule — outside the Hook — for who may remove, replace, or re-parameterize the Hook, and under what approval. That rule is a deployment requirement, not a Hook feature, and this chapter records it as out-of-Hook scope.
