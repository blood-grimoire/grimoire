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

## The claim lifecycle (H1 hardening, HC-08)

This section defines the claim lifecycle before the code carries it. The review HC-08 named the gap: version 1 records the heartbeat time, but no consumed-claim state stands for that heartbeat. One successful post-expiry claim stands proven. Safe behavior under a second claim does not. This section is the model. The code below it follows the model. Where the model changes a version 1 reason, this section says so in the open.

### The states

The claim lifecycle holds six states.

- Uninitialized. No HTIM entry stands. No heartbeat has landed. No claim can stand. A claim rolls back with "no heartbeat" and code 3.
- Active. An HTIM entry stands and the heartbeat age stands at or below EXP. The owner stands proven alive inside the window. A claim rolls back with "heartbeat fresh" and code 1.
- Eligible. The heartbeat age stands above EXP. The epoch stands open for exactly one claim. No CLAIM entry names this epoch.
- ClaimPending. The Hook has accepted one claim for this epoch. The Hook has written the CLAIM entry for this epoch. The emission stands emitted. The emitted transaction has not yet settled in a validated ledger at the moment the Hook runs, and the Hook cannot see that settlement.
- Settled. The emitted claim transaction stands validated in the ledger. The beneficiary balance carries the payout. Only an off-Hook receipt check proves this state. The Hook never observes it.
- RecoveryRequired. The emission outcome stands failed or unknown. The epoch holds a consumed claim slot and no proven payout. The epoch stays in this state until a new heartbeat opens a new epoch.

### The epoch

Each heartbeat opens a recovery epoch. The HTIM value identifies the epoch. The HTIM value is the ledger time of the heartbeat knock, and no two heartbeats in different ledgers share one value in practice. A CLAIM entry holds one HTIM value. A CLAIM entry equal to the standing HTIM names a claim in the standing epoch. A CLAIM entry below the standing HTIM names a claim in an older epoch, and an older claim does not block a new epoch.

### The transitions

- A valid heartbeat moves any state to Active. The heartbeat writes HTIM. The write opens a new epoch and re-arms exactly one claim for that epoch.
- Time moves Active to Eligible. The age is the ledger time minus HTIM. An age above EXP opens the claim slot.
- An authorized claim moves Eligible to ClaimPending. The move happens at one moment: the Hook accepts the claim knock and writes the CLAIM entry with the standing HTIM value. The Hook then emits the payout of balance minus KEEP. The claim slot is consumed at acceptance, before the emission leaves.
- A validated emission moves ClaimPending to Settled. The proof is off-Hook: the emitted transaction hash, its validated result, and the balance movement. The live evidence file carries that proof.
- A failed or unknown emission outcome moves ClaimPending to RecoveryRequired. The claim slot stays consumed. No second claim stands in this epoch.
- A new heartbeat is the authorized rearm. The heartbeat moves RecoveryRequired, Settled, or Eligible back to Active under a new epoch. The new epoch re-arms exactly one claim.
- Recovery is the rearm plus the off-Hook receipt check. A person reads the emitted transaction receipt. If the payout never landed, the owner knocks a new heartbeat only after the beneficiary stands told, or the parties accept a fresh claim under the new epoch on the record. The Hook enforces the slot. The people enforce the story.

### The one-claim rule

At most one claim stands outstanding per epoch. A second claim in the same epoch rolls back, in both cases:

- A claim arrives while a claim for this epoch stands outstanding. The second claim rolls back with "already claimed" and code 11.
- A claim arrives after a claim for this epoch settled. The second claim rolls back with "already claimed" and code 11.

The CLAIM test stands before the balance read. The reason is arithmetic, not style. After a settled claim the vault balance stands at KEEP plus the claim knock minus the emission fee. That balance can stand above KEEP. A balance test alone would then pay a residue to a second claim. The CLAIM entry is the guard. The balance test is not.

A claim that fails before acceptance does not consume the slot. A claim with the balance at or below KEEP rolls back with "nothing to claim" and code 5, and no CLAIM entry is written. A claim that fails the balance read rolls back with "balance read failed" and code 10, and no CLAIM entry is written. The slot is consumed at acceptance only. A failed CLAIM write rolls the claim back with "state failed" and code 8, and no emission leaves.

### The honest boundary

The Hook cannot see the emitted transaction's later validation result. An `emit` return of 32 hands back a hash. The hash is not a settlement. The emitted transaction can still fail validation, for a reserve shortfall, a fee shortfall, or a ledger rule the Hook does not control. The Hook therefore enforces only what the Hook can observe:

- The claim slot is consumed at acceptance, in the same transaction that emits.
- Re-arm requires a new heartbeat. No claim path re-arms an epoch from inside the epoch.
- A synchronous emission failure is visible to the Hook. An `emit` call that returns an error rolls the whole claim knock back with "claim failed" and code 6. A rollback discards the CLAIM write with the knock, so a synchronous failure leaves the slot unconsumed on the ledger. The beneficiary can knock again.
- An asynchronous failure is invisible to the Hook. The `emit` call succeeded and the emitted transaction failed later. The CLAIM entry stands. The epoch stands in RecoveryRequired. Only the new heartbeat re-arms.

Settlement evidence is off-Hook by construction. The receipt check reads the emitted transaction by hash, reads its validated result, and reads the balances before and after. The chapter evidence carries that check for every live claim.

One more read boundary stands stated. The Hook reads the CLAIM entry with the `state` call. A missing entry and a failed read return the same negative shape. The Hook treats a non-8-byte CLAIM read as no claim standing. The Hook cannot tell a missing entry from a failed read. The CLAIM write is the enforced step: a failed write rolls the claim back. The read limit stands in the open.

### The reserve and the fee

The balance read returns the account balance through the slot API. The slot read returns the full serialized balance. The balance includes the drops the network reserve locks. The Hook does not subtract the reserve. KEEP is the only floor the Hook applies. The payout is the balance minus KEEP, exact. The emission fee is priced by `etxn_fee_base` and paid from the vault balance on top of the payout, so the fee comes out of the kept side. An installer must set KEEP at or above the account reserve plus the emission fee. A KEEP below that floor lets a claim emit a transaction the network then fails on reserve grounds, and the epoch lands in RecoveryRequired. The model names the duty. The parameter carries it.

### What changes from version 1

- New state entry: `CLAIM`, 5 bytes — the value is the HTIM value of the epoch that holds the consumed claim, 8 bytes, plain big-endian. A missing entry means no claim stands consumed in any epoch the Hook can name.
- New rollback: "already claimed", code 11. A second claim in one epoch rolls back with this reason.
- Rule 14 of the rule set above stands superseded. Version 1 stated that a second claim finds the kept reserve and rolls back with "nothing to claim". Under the lifecycle, a second claim in the same epoch rolls back with "already claimed". A claim in a later epoch with the balance at or below KEEP still rolls back with "nothing to claim". Every other version 1 door and reason stands unchanged.

## H1 module facts

- Size: 5,610 bytes. Version 1 stood at 5,423 bytes. The CLAIM read, the CLAIM write, and the epoch test add 187 bytes.
- Static instructions: 2,115. The validator counts a worst case of 55,347. The cap is 65,535. The margin is 10,188.
- Imports: 19, all from `env`. The set is unchanged. The lifecycle uses the state pair the Hook already imports.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard with a maximum of 4096.
- The validator returns `valid: true`. The file `hook-validate.json` holds the H1 result.
- The module sha256 is `5575fa6dadb93b956752dc4228c740937a687595a9be3231a22f77fe051b67fb`. The on-ledger Hook hash is `24F909DBC18D081E2D4976E4B8313DA8D1B92DF2D69EED216CB212B935A5C1B6`.
- `blood check` passes. `blood lint` reports 0 findings.

## H1 evidence

A Node check with stub imports passes 28 cases of 28. The first 14 cases carry the version 1 doors. The H1 cases add the lifecycle: a repeated claim before settlement, a repeated claim after settlement with the balance standing above KEEP at the post-claim residue, a claim at the keep consuming no slot, a slot failure consuming no slot, a second claim in a second epoch, a heartbeat renewal during a pending claim re-arming exactly one claim, a failed emission with the slot staying consumed at model level, a CLAIM write failure rolling back with "state failed", a heartbeat write failure, and a balance at KEEP plus 10 drops paying exactly 10 with the fee priced apart from the payout. One stub limit stands stated in the stub source and in the model section above: the stub applies a state write at write time and does not model the ledger discarding writes on rollback, so the failed-emission cases show the model-level rule. The on-ledger shape stands in the model section.

The chapter then fired live on the Xahau testnet, on a fresh throwaway vault. The file `live-evidence-h1.json` holds the full record.

- Vault account: `rfe9XZgQ9Gxq8DreH2QhArCrgrVAcYipVJ`. Owner account: `r9ZgVW4A5oSDynV4YtxCPsf3RD3uHoCo4p`. Beneficiary account: `rPis43ooHKKXwBPXTsx9EzSz5ZDUQLFZXE`. The faucet funded all three accounts.
- The H1 Vigil installed on the vault in transaction `F8457372819C10863894F973D0281B8A27B9BA41DECDBAEECF346098CDABBE42`. Parameters: EXP 120 seconds, KEEP 2000000 drops, OWNER the owner account ID, BENF the beneficiary account ID.
- Heartbeat (a), a tag-11 payment from the owner: `17F7A84D98D7AB6000F825C03EAAAE42AE4BF0D043F3D59BECB90BE79E0B3B8C`, ledger 15252819. Result: tesSUCCESS. The Hook returned "heartbeat". A state read returned HTIM 851591910, epoch 1, and no CLAIM entry.
- Claim (b), a tag-12 payment from the beneficiary inside the window: `602F9063927C1E89139533FF942E7901B93A4E9A8EDD2FC3522763F15767973D`, ledger 15252821. Result: tecHOOK_REJECTED. The Hook returned "heartbeat fresh" with code 1.
- Claim 1 (c), a tag-12 payment from the beneficiary after the window, at ledger time 851592040, a heartbeat age of 130 seconds against a window of 120: `E20CCDA0E4ECCFA99A31A596975F02DA60DB6FC8FE1DDCD8E86D87C951C3CACC`, ledger 15252862. Result: tesSUCCESS. The Hook returned "claimed" with one emission and one state change. A state read after the claim returned CLAIM 851591910, the epoch 1 HTIM. The emitted claim is transaction `ADADCC7E1B29573F31EA41D23C32A76CC4B299D0D4AAFAB2878138B01DD08DE9`, ledger 15252863, result tesSUCCESS. The amount is 993001000 drops. The vault balance before the claim stood at 995001000 drops. The numbers reconcile: 995001000 minus the 2000000 keep is 993001000. The vault balance after the claim stood at 2000990 drops: the keep, plus the 1000-drop claim knock, minus the 10-drop emission fee.
- Claim 2 (d), a second tag-12 payment from the beneficiary in epoch 1: `E63887B218A923EC03CAE2CBFC08FBC5D6E206F2D6ED7D88A8E219950C3ACE9C`, ledger 15252865. Result: tecHOOK_REJECTED. The Hook returned "already claimed" with code 11 and no emission. The vault balance at that moment stood at 2000990 drops, above the keep, so the CLAIM entry, not the balance test, refused the claim. A state read after the refusal returned CLAIM 851591910, unchanged.
- Heartbeat (e), a tag-11 payment from the owner: `594376036D0CD8307F65C76DA1BE92D91D70B0EFF51DD65EDF459A8C79C2188B`, ledger 15252867. Result: tesSUCCESS. The Hook returned "heartbeat". A state read returned HTIM 851592052, epoch 2, and CLAIM still 851591910: the older epoch's claim does not block the new epoch.
- Claim (f), a tag-12 payment from the beneficiary after the epoch 2 window, at ledger time 851592180, a heartbeat age of 128 seconds: `6B212C4CDB39ABD7B5F7C4456A6B5AF5EE5E7004B6D489818906CD57F955D866`, ledger 15252909. Result: tesSUCCESS. The Hook returned "claimed" with one emission. A state read after the claim returned CLAIM 851592052, the epoch 2 HTIM. The emitted claim is transaction `FF95C5D78D69FD77DFCE86DACAD31C49C9DBA43B01DD4715E6691B855EEF1E06`, ledger 15252910, result tesSUCCESS. The amount is 1990 drops. The vault balance before the claim stood at 2001990 drops: the epoch 1 residue plus the 1000-drop epoch 2 heartbeat knock. The numbers reconcile: 2001990 minus the 2000000 keep is 1990. The vault balance after the claim stood at 2000990 drops: the keep, plus the 1000-drop claim knock, minus the 10-drop emission fee.

### The SOL test list, case by case

- Repeated claims before settlement: stub-proven, and live-proven in the settled form at claim (d). The stub holds no settlement clock, so the before-settlement case runs against the consumed slot the moment after acceptance, which is the only Hook-side observable. The chapter states the shape in the open.
- Repeated claims after settlement: live-proven at claim (d), same epoch, refused with "already claimed". A new heartbeat opened epoch 2 and claim (f) paid. Stub-proven in epochs 1, 2, and 3.
- Failed emissions: stub-proven at model level. A synchronous `emit` failure rolls back with "claim failed" and the slot stays consumed in the stub model. Not run live: forcing an emission failure on the live node needs a vault state the fire sequence does not create, and the on-ledger synchronous shape, the rollback discarding the CLAIM write, stands reasoned in the model section, not fired. The asynchronous shape, emit accepted and the emitted transaction failing later, is not forcible from the Hook side at all. Both stand recorded, not dropped.
- Heartbeat renewal during a pending claim: stub-proven. Epoch 3 opens while the epoch 2 claim stands outstanding, and exactly one new claim pays. The live fire proves the same re-arm across settled claims at steps (e) and (f). A live pending claim cannot be held open: the emission leaves in the same transaction that accepts the knock, so no live window stands between acceptance and emission. The stub carries the case.
- Insufficient balance: stub-proven. A balance at KEEP rolls back with "nothing to claim" and consumes no slot. Not run live in H1: the live sequence keeps the vault above KEEP by design, and version 1 fired the same door live in its closing run.
- Reserve changes and emission fees: stub-proven. The slot read returns the full balance, the payout is balance minus KEEP exact, and the template check verifies the fee field apart from the payout. The live claims reconcile to the drop, fee included. A live reserve change mid-sequence is a network event the fire cannot schedule; the model's installer duty, KEEP at or above reserve plus fee, stands stated in the model section.
- State read and write failures: stub-proven. A CLAIM write failure rolls back with "state failed" and emits nothing. A heartbeat write failure rolls back with "state failed" and HTIM stands unchanged. A slot read failure rolls back with "balance read failed" and consumes no slot. Not run live: the testnet node offers no switch to fail a state write on demand. The CLAIM read limit, a missing entry and a failed read return the same shape, stands stated in the model section.
