# The Vigil — the Heartbeat Vault (backlog build 10)

Family: the dead-man claim — `hook_param`, `state`, `state_set`, `ledger_last_time`, `util_keylet`, `slot_set`, `slot_subfield`, `slot`, `etxn_reserve`, `etxn_details`, `etxn_fee_base`, `emit`. Proof level: live-fired.

## What the Hook does

The Heartbeat Vault is a dead-man switch on a claim door. The owner proves life with a heartbeat transaction. The Hook writes the heartbeat ledger time to state. A claim transaction from the beneficiary rolls back while the heartbeat is fresh. After the expiry window, the claim emits the vault balance, minus a kept reserve, to the beneficiary. The Hook cannot act alone. A person or an agent must send the claim. The vault is reactive, never autonomous. The backlog states the limit, and the chapter keeps it.

## The rule set, in the order the Hook runs it

1. Scope. A transaction that is not a Payment accepts at once. Version 1 guards the payment door only.
2. Direction. The Hook guards incoming Payments to the vault. A Payment whose destination is not the hook account accepts. A Payment from the vault itself accepts. Outgoing transactions accept untouched. The vault guards the claim door only, not the owner. The chapter states the shape in the open: a dead-man switch on the claim door, not a cage.
3. The sender read. The Hook reads the sender account ID. A failed read rolls back with "account read failed" and code 7.
4. The heartbeat door. An incoming Payment with DestinationTag 11 is a heartbeat. The mark is a constant of this chapter. The Pulse, Valve, Toll, and Dual chapters set the precedent for tag doors.
5. The owner test. The sender of a heartbeat must be the OWNER account. OWNER holds the owner account ID, 20 bytes. A heartbeat from any other sender rolls back with "not the owner" and code 4. A missing or short OWNER means no heartbeat can ever land.
6. The heartbeat write. A valid heartbeat writes the HTIM state entry. The value is the ledger time of the heartbeat, 8 bytes, plain big-endian. The heartbeat accepts with "heartbeat". A failed clock read rolls back with "no ledger time" and code 9. A failed state write rolls back with "state failed" and code 8.
7. The claim door. An incoming Payment with DestinationTag 12 is a claim. An incoming Payment with no mark, or another mark, accepts as ordinary money. The vault takes funding from anyone.
8. The beneficiary test. The sender of a claim must be the BENF account. BENF holds the beneficiary account ID, 20 bytes. A claim from any other sender rolls back with "not the beneficiary" and code 2. A missing or short BENF means no claim can ever land.
9. The heartbeat test. A claim reads HTIM. A missing entry rolls back with "no heartbeat" and code 3. No heartbeat, no claim, ever.
10. The expiry test. EXP holds the window in seconds, plain big-endian. A missing or short EXP falls back to 86400, one day. An EXP of 0 reads as the fallback. The heartbeat age is the ledger time minus HTIM, by subtraction, so no sum can overflow. An age at or below EXP rolls back with "heartbeat fresh" and code 1.
11. The balance read. An expired claim reads the vault own balance through the slot API. The Hook builds the account keylet with `util_keylet`. The Hook slots the AccountRoot with `slot_set`. The Hook walks to the balance field with `slot_subfield`. The Hook reads the 8-byte native amount with `slot`. Any failed step rolls back with "balance read failed" and code 10. The claim door fails closed. The balance stands as it stands before the claim knock lands. The knock amount does not join the claim.
12. The keep test. KEEP holds the reserve in drops, plain big-endian. A missing or short KEEP falls back to 2000000 drops, 2 XAH. A KEEP of 0 stands as set. The network reserve then guards the floor. A balance at or below KEEP rolls back with "nothing to claim" and code 5.
13. The claim emission. The Hook emits one Payment of the balance minus KEEP to the beneficiary. The emission fee comes out of the kept reserve. A failed emission rolls the claim back with "claim failed" and code 6. The claim is the purpose of the door, so a failed claim leaves the knock unlanded. The Transfusion and Toll chapters set the precedent. A landed claim accepts with "claimed".
14. The standing heartbeat. The claim does not clear HTIM. A second claim after the first finds the kept reserve and rolls back with "nothing to claim". The chapter states the shape in the open.

## The parameter layout

- `OWNER` — 20 bytes. The bytes hold the owner account ID. A missing or short value means no heartbeat can ever land.
- `BENF` — 20 bytes. The bytes hold the beneficiary account ID. A missing or short value means no claim can ever land.
- `EXP` — 8 bytes. The expiry window in seconds, plain big-endian. A missing, short, or zero value falls back to 86400.
- `KEEP` — 8 bytes. The reserve in drops, plain big-endian. A missing or short value falls back to 2000000. A value of 0 stands as set.

## The state layout

- `HTIM`, 4 bytes — the value is the ledger time of the last heartbeat, 8 bytes, plain big-endian. A missing entry means no heartbeat stands.

## Two corrections this chapter makes to Chapter 6

The claim door reads the balance through the slot API. Chapter 6 teaches that path. Two constants in Chapter 6 are wrong, and the live fire proved both wrong. The corrections stand here and in log entry 0016.

First correction: the keylet type. `util_keylet` takes a keylet type from a small enum. The account type is 3. Chapter 6 passes 97. The number 97 is the first byte of the serialized account keylet, not the API enum. The node answers the type 97 call with INVALID_ARGUMENT, error -7. Chapter 6's check of the keylet prefix bytes stands correct. Its type constant does not.

Second correction: the balance field code. The balance field is `sfBalance`, type 6, field 2. The packed code is 393218. Chapter 6 and the first Vigil build used 393219. The code 393219 names `sfLimitAmount`, type 6, field 3. No AccountRoot carries a limit amount. The node answers the subfield walk with DOESNT_EXIST, error -5. The generated definitions table in the blood-xrpl package settles the codes: key 1538, type 6 times 256 plus field 2, returns "Balance". Key 1539 returns "LimitAmount".

One more shape stands proven. The unused keylet parameters go in as raw zero pairs, pointer 0 and length 0, as the C examples pass them. The Vigil declares `util_keylet` with scalar zero parameters in place of the two unused buffers and passes 0, 0, 0, 0.

## Module facts

- Size: 5,423 bytes. The cap is 65,535 bytes.
- Static instructions: 2,030. The validator counts a worst case of 55,262. The cap is 65,535. The margin is 10,273.
- Imports: 19, all from `env`. The set is the cookbook base set plus the state pair, `ledger_last_time`, the slot family, `util_keylet`, and the emission family.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- The build needed WAT surgery. The step3 build kept the Blood trap-record helper as a second defined function. The pipeline inlines the helper at 2 call sites and deletes it. The first validation of the chapter also failed on a signature: the first build declared the `slot_set` slot number as `i64`, and the validator named the fault. The slot number is `u32`.

## Evidence

A Node check with stub imports passes 14 cases of 14. The stub runs the real module against stub host functions and models the slot API with a scenario balance. The cases cover a claim before any heartbeat, a stranger heartbeat, an owner heartbeat, a claim inside the window, a stranger claim, an owner claim refused as not the beneficiary, a claim at the expiry edge reading fresh, a claim after expiry paying the balance minus the keep, a claim with the balance at the keep, a slot failure, an emission failure, an untagged funding payment, an outgoing payment from the owner, and a non-payment. The stub models the keylet call by shape, not by type value, and models the balance field code from its own constant. Both faults in this chapter passed the stub and failed live. The chapter states the stub limit in the open.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record of the closing run.

- Vault account: `rDYApZiPHUwVATuocsDKcTzya8bowRBcz2`. Owner account: `rJ5uBLbnikiE9hHMTsXF8kZ15C7HXxaWrz`. Beneficiary account: `rBLurunn8cGQC8GXYgBPrMEcSXD4UvBvAx`. Stranger account: `rBJdLLwjrasM6CBPULQirTh5vXgp2KRYJs`. The faucet funded all four accounts.
- The Vigil installed on the vault in transaction `52F4C68AF0C3A76A75FB136884BFA409126679D719055EDF5F807FD5079E8D73`. Parameters: EXP 120 seconds, KEEP 2000000 drops, OWNER the owner account ID, BENF the beneficiary account ID.
- Claim (a), a tag-12 payment from the beneficiary before any heartbeat: `FABCDA5B5817D0BE411B982E36E0F36380A93F37C26A7EB4CA6EF2E1A6B7B66C`, ledger 15251001. Result: tecHOOK_REJECTED. The Hook returned "no heartbeat" with code 3.
- Heartbeat (b), a tag-11 payment from the owner: `5A45B94975CCA4C3D9A3FE5625185088F4BF21CCC5C6A1018BE6AD6FCE1B06F5`, ledger 15251003. Result: tesSUCCESS. The Hook returned "heartbeat". A state read after the heartbeat returned HTIM 851586442.
- Claim (c), a tag-12 payment from the beneficiary inside the window: `2C6C013675FE709ACA6FA0ED226535F4D60DCDFD9A50A7CBE7B106ABA0F6B94E`, ledger 15251005. Result: tecHOOK_REJECTED. The Hook returned "heartbeat fresh" with code 1.
- Heartbeat (d), a tag-11 payment from the stranger: `BF9483C8F85B33370678250103325A8F7B2A619399AF059D284D8A3AC9A67BC7`, ledger 15251007. Result: tecHOOK_REJECTED. The Hook returned "not the owner" with code 4.
- Claim (e), a tag-12 payment from the stranger: `06CCB6FB72A43C8D5CDB04B79E61F207D27DB70511EA976972803F3002CECF2E`, ledger 15251009. Result: tecHOOK_REJECTED. The Hook returned "not the beneficiary" with code 2.
- Claim (f), a tag-12 payment from the beneficiary after the window, at ledger time 851586571, a heartbeat age of 129 seconds against a window of 120: `B6C40B6BE4E850515AFA972A2791E93A4F9BAB81B5412CAB5E364C013BCE0CE4`, ledger 15251046. Result: tesSUCCESS. The Hook returned "claimed" with one emission. The emitted claim is transaction `82B15F01ADCC74ECD0694DECCCCD4CD52DD5B4B608DF6C171BE127BF97F35A5D`, ledger 15251047. The amount is 993001000 drops. The vault balance before the claim stood at 995001000 drops. The keep is 2000000 drops. The numbers reconcile: 995001000 minus 2000000 is 993001000. The vault balance after the claim stood at 2000990 drops: the keep, plus the 1000-drop claim knock, minus the 10-drop emission fee. The beneficiary balance moved from 999889456 drops to 1992834184 drops.

## The road to the closing run

The closing run is the fourth live run. The first three runs stand in log entry 0016 with their hashes.

The first run proved five of the six doors. The claim after expiry rolled back with "balance read failed". The slot probe then named the failing steps. The probe is a diagnostic Hook in the spike folder. The probe runs the balance slot sequence on any firing and writes each step return value to state. The probe isolated two wrong constants, one at a time: the keylet type, then the balance field code. With both constants fixed, the probe read its own account balance exactly: the steps returned 34, 1, 2, 8, and 950009000 drops.

The second run reused the first run wallets. The state from the first run still stood. The opening claim found the stale heartbeat, read the heartbeat as expired, and claimed out of order. The run proved the claim pays, and the run proved nothing about the no-heartbeat door. The record names the artifact as a runner fault, not a Hook fault.

The third run took fresh wallets and ran the full sequence in order. Every door landed as the rule states. The third run module then shed one unused local binding for a clean lint, and the module bytes changed. The fourth run fired the shipped module on fresh wallets. The fourth run is the evidence of record.

## Limits

- The vault guards the claim door only. The owner key still moves the money at any time, heartbeat or no heartbeat. A dead-man switch that cages the owner is a different rule, and the backlog does not state it.
- The claim needs a sender. If the beneficiary never knocks, the money never moves. The Hook has no timer and no network. The backlog states the limit, and the chapter keeps it.
- The claim pays the whole balance minus the keep, once, to one named beneficiary. The rule has no shares, no schedule, and no second beneficiary. The Splitter pattern covers shares. The composition is a different chapter pass.
- The balance read sees native XAH only. Issued balances on the vault do not move under this rule. A claim on a vault that holds issued value leaves the issued value in place.
- The heartbeat is a knock, not a proof of life. Whoever holds the owner seed can knock. Whoever holds the beneficiary seed can claim after the window. Key custody is a human problem above this layer.
- The window runs on ledger time. Ledger close times trail real time by seconds. The live fire kept a margin of 9 seconds past the window on the claim side.
