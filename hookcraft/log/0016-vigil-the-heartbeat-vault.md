# 0016 — The Vigil, the Heartbeat Vault

Date: 2026-12-25. Stage: backlog build 10. Result: PASS. The Heartbeat Vault stands built and live-fired. The chapter stands at `hookcraft/cookbook/vigil/`.

## The run

The backlog names the Heartbeat Vault as the ninth entry and the tenth build of this pass. The working name is the Vigil. The automated pipeline from log entry 0006 builds the module. The chapter joins the Dual state pattern, the Hourglass clock, and the Bloodbank emission template. The Vigil adds one new family: the slot read of the vault own balance. The slot read carries this chapter's whole diagnosis.

## The rule set

An incoming Payment with DestinationTag 11 is a heartbeat. The sender must be the OWNER account. A heartbeat from any other sender rolls back with "not the owner". A valid heartbeat writes the HTIM state entry with the ledger time and accepts with "heartbeat". An incoming Payment with DestinationTag 12 is a claim. The sender must be the BENF account. A claim from any other sender rolls back with "not the beneficiary". A claim with no heartbeat standing rolls back with "no heartbeat". A claim inside the EXP window rolls back with "heartbeat fresh". EXP holds the window in seconds, with a fallback of 86400. An expired claim reads the vault balance through the slot API. A failed slot step rolls back with "balance read failed". A balance at or below KEEP rolls back with "nothing to claim". KEEP holds the reserve in drops, with a fallback of 2000000. A KEEP of 0 stands as set. The claim emits the balance minus KEEP to the beneficiary. A failed emission rolls back with "claim failed". A landed claim accepts with "claimed". The claim does not clear HTIM. Outgoing transactions accept untouched. The vault guards the claim door only.

## Module facts

The module is 5,423 bytes. The validator counts a worst case of 55,262. The cap is 65,535. The margin is 10,273. The validator returns `valid: true`. The module holds 2,030 static instructions, 19 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 14 cases of 14. The build needed WAT surgery. The pipeline inlines the trap-record helper at 2 call sites and deletes it.

## Live fire, the closing run

The vault account is `rDYApZiPHUwVATuocsDKcTzya8bowRBcz2`. The owner account is `rJ5uBLbnikiE9hHMTsXF8kZ15C7HXxaWrz`. The beneficiary account is `rBLurunn8cGQC8GXYgBPrMEcSXD4UvBvAx`. The stranger account is `rBJdLLwjrasM6CBPULQirTh5vXgp2KRYJs`. The Vigil installed in transaction `52F4C68AF0C3A76A75FB136884BFA409126679D719055EDF5F807FD5079E8D73`. The parameters set EXP to 120 seconds, KEEP to 2000000 drops, OWNER to the owner account ID, and BENF to the beneficiary account ID.

A claim from the beneficiary before any heartbeat rolled back in transaction `FABCDA5B5817D0BE411B982E36E0F36380A93F37C26A7EB4CA6EF2E1A6B7B66C`, ledger 15251001. The Hook returned "no heartbeat". A heartbeat from the owner accepted in transaction `5A45B94975CCA4C3D9A3FE5625185088F4BF21CCC5C6A1018BE6AD6FCE1B06F5`, ledger 15251003. The Hook returned "heartbeat". A state read returned HTIM 851586442. A claim inside the window rolled back in transaction `2C6C013675FE709ACA6FA0ED226535F4D60DCDFD9A50A7CBE7B106ABA0F6B94E`, ledger 15251005. The Hook returned "heartbeat fresh". A heartbeat from the stranger rolled back in transaction `BF9483C8F85B33370678250103325A8F7B2A619399AF059D284D8A3AC9A67BC7`, ledger 15251007. The Hook returned "not the owner". A claim from the stranger rolled back in transaction `06CCB6FB72A43C8D5CDB04B79E61F207D27DB70511EA976972803F3002CECF2E`, ledger 15251009. The Hook returned "not the beneficiary". A claim after the window, at ledger time 851586571, a heartbeat age of 129 seconds, accepted in transaction `B6C40B6BE4E850515AFA972A2791E93A4F9BAB81B5412CAB5E364C013BCE0CE4`, ledger 15251046. The Hook returned "claimed" with one emission. The emitted claim is transaction `82B15F01ADCC74ECD0694DECCCCD4CD52DD5B4B608DF6C171BE127BF97F35A5D`, ledger 15251047. The amount is 993001000 drops. The vault balance before the claim stood at 995001000 drops. The keep is 2000000 drops. The vault balance after the claim stood at 2000990 drops.

## Failures and fixes

The first validation failed on a signature. The first build declared the `slot_set` slot number as `i64`. The validator named the fault: the function type is inconsistent across the referenced APIs. The slot number is `u32`. The fix validates.

The first live run proved five of the six doors. The vault was `rs5GqQHdxzs86XERcN6Gw9SxCizF3LywRF`. The install landed in transaction `FD2138F48F0C848D03EF893AF0E304E641DB431D31D49699937A758761ECB783`. The claim before any heartbeat rolled back in transaction `A46CDBE6D2041348E6D11C97CC7D33E21398E9739182D16ED4E6C5A5854FD98B` with "no heartbeat". The owner heartbeat accepted in transaction `9B4E120DE52EFCB3C9C79A5402DEBB4BF19E226FD27080BD953E38B83467868B`. A state read returned HTIM 851584891. The claim inside the window rolled back in transaction `AD2701B9AD1CDA92651ED601703BB53F0E530E124FA513629A3CDB7B64326169` with "heartbeat fresh". The stranger heartbeat rolled back in transaction `8E7274C61C070FFD144E0FFD8746999C16B4756729E72E059898A83F2D35007D` with "not the owner". The stranger claim rolled back in transaction `FD27005EC2B168F56F0F162D60999D58AF9D878E5D0CCCC4B4A2ECD9842786DD` with "not the beneficiary". The claim after expiry rolled back in transaction `084099E494EDD746CDD208FAAF0900B3C79B21C3B9306950CB5FBD64D666ECBA`. The Hook returned "balance read failed" with code 10. The claim door stood blocked at the slot read.

A slot probe named the failing step. The probe is a diagnostic Hook in the spike folder, outside this repository. The probe runs the balance slot sequence on any firing. The probe writes each step return value to state under keys K1 to K5. The probe account is `rB5jkZS8EHa9A4fSaXrN7LNqASTUNoYt3L`. The first probe install landed in transaction `EB82D5365D812FEB6CBC02297BC00F061B6FB97D65286BA7DBDBDF1ED4992CB2`. The first probe fire landed in transaction `AA66CDB92684B5F4D25408DE0DE8DAA4FF04D8D01823590EDA00ED6213D991D7`. The read-back wrote K1 as -7. The read-back wrote K2, K3, and K4 as -5. The read-back held no K5. The official error table names -7 as INVALID_ARGUMENT and -5 as DOESNT_EXIST. The failure stood at step one: `util_keylet` itself. The later -5 values are cascade failures from the missing keylet.

Two probe variants returned the same -7. One variant passed zero-length slices for the unused keylet buffers. The install landed in transaction `A897B6FD7166D53682D768750F57F8B6B0A54C063E51698DBD45A872E73AE845`. The fire landed in transaction `973084D81FEBC93BC744E8569D5CC48C7DE7E7B858DCCBAAD3B659D6B1345162`. One variant passed raw zero pairs, pointer 0 and length 0, as the C examples pass them. The install landed in transaction `129BC3E62051F364447F890FED0D08C50777E412F659210F1FAF78BB688C8822`. The fire landed in transaction `9A0EEDAE163924E0AE5592ED4658E710C2EBF1D9E2BBE19B8B8BB5F14298419F`. The unused parameters were not the fault. One probe patch in this stretch failed to apply, and one fire repeated the prior variant. The read-backs named the repeat, and the record counts the fire as a repeat, not as a new test.

The first root cause is the keylet type. The `util_keylet` type parameter is a small enum. The rshooks keylet table gives KEYLET_HOOK as 1, KEYLET_HOOK_STATE as 2, and KEYLET_ACCOUNT as 3. Chapter 6 passes 97. The number 97 is the first byte of the serialized account keylet. The API enum is 3. The probe with type 3 installed in transaction `11F0BE8CC55D8A2DC9EA43B585B9FA884333B7ADCE04596E516E3F08B6D6BFBF`. The fire landed in transaction `524A196EBB81BEFCCBA4831A9958F21749A9874B4B31384D14D5D8FF8D6F4153`. The read-back wrote K1 as 34 and K2 as 1. The keylet built and the AccountRoot slotted. The read-back wrote K3 as -5. The subfield walk still failed.

The second root cause is the balance field code. The packed field code for `sfBalance` is 393218: type 6, field 2. The build used 393219: type 6, field 3. The code 393219 names `sfLimitAmount`. No AccountRoot carries a limit amount. The generated definitions table in the blood-xrpl package settles the codes. Key 1538, type 6 times 256 plus field 2, returns "Balance". Key 1539 returns "LimitAmount". The probe with both constants fixed installed in transaction `9A77A110E2FBD2A9D4F307A966E4897D57D4EBB1A619E2FEBDCD801E6B832157`. The fire landed in transaction `17C533CC82196446FD169942325CC84BFDB1CC1A06A659708552FE9E992B12B9`. The read-back wrote K1 as 34, K2 as 1, K3 as 2, K4 as 8, and K5 as 950009000. The value 950009000 is the probe account balance in drops. The slot sequence stands proven end to end.

Two probe dead ends stand on the record. A dump variant held its buffer as a zero array of 1024 bytes. The Blood compiler lowers a long zero run to a memory fill. Hooks forbid bulk memory, and the pipeline rejected the module. A dynamic-index variant outgrew the generalized WAT surgery, and the surgery asserted on a call site shape. Both dead ends are probe-only. The shipped Vigil takes the slot path, not the dump path.

The stub carried one of the two faults. The Node stub models the slot walk from its own balance constant. The stub constant read 393219. After the source fix, the stub failed the three claim cases. The stub constant moved to 393218, and the stub passes 14 cases of 14. The stub models the keylet call by shape, not by type value. The type fault never showed in the stub. Both faults passed the stub in their first form. The live fire caught both. The chapter states the stub limit in the open.

The second live run reused the first run wallets. The first run state still stood. The opening claim found the stale heartbeat, read the heartbeat as expired, and claimed out of order in transaction `B4963F5E9D6962F49609C72C4666D5D6A38F3831562E0F4432F4E535BAC04D9D`, ledger 15250846. The run emitted a claim of 988001000 drops in transaction `4D6FFFE3B127DFD0BDD5F280C206C64E829FF517C7ED080EBB7477ED3B043325`, ledger 15250847. The run install landed in transaction `B2E2257E148F5B8C10F99D667C2579A184E018064FC7A91CC8F853FF3287C56F`. The artifact is a runner fault, not a Hook fault. The run proved the claim pays. The run proved nothing about the no-heartbeat door.

The third live run took fresh wallets. The vault was `rQrd7jnqY6oTCSAz2fEdgdZQUZgRBMFg3j`. The install landed in transaction `659D3A0F0EE1F76819106A341D11C20A6E2854ECF5B62E922367266297AD4664`. The full sequence ran in order, and every door landed as the rule states. The claim emitted 993001000 drops in transaction `6ECACCC173D33F0BC9957689A306CFD4C771CE18D313A5189AE85678595DDC01`, ledger 15250961. A lint cleanup then removed one unused local binding from the source. The module bytes changed. The fourth run fired the shipped module on fresh wallets. The fourth run is the closing run above, and the chapter evidence file holds the fourth run.

## The Chapter 6 correction

Chapter 6 teaches the keylet and slot path. Two constants in Chapter 6 are wrong. The keylet type for an account is 3, not 97. The balance field code is 393218, not 393219. Chapter 6's keylet prefix check stands correct: the serialized account keylet opens with byte 0 and byte 97. The prefix is an output fact. The enum is an input fact. The chapter confused the two, and the first Vigil build inherited both errors from the chapter. The corrections stand in the Vigil chapter and in this log.

## Design compromises, stated plainly

The vault guards the claim door only. The owner key still moves the money at any time. A dead-man switch that cages the owner is a different rule.

The claim needs a sender. If the beneficiary never knocks, the money never moves. The Hook has no timer.

The claim does not clear HTIM. A second claim finds the kept reserve and rolls back with "nothing to claim". The state tells the story once. The metadata tells the rest.

The balance read stands before the claim knock lands. The knock amount does not join the claim. The emission fee comes out of the kept reserve.

A KEEP of 0 stands as set. The parameter differs from EXP on purpose. A zero window is a broken rule, so the fallback guards it. A zero keep is a whole-balance claim, and the network reserve guards the floor.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in JSON files in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 10 stands complete at proof level live-fired. The Heartbeat Vault completes the backlog list. All ten entries in the backlog now stand built at proof level live-fired: the Cage, the Oracle Keeper, the Splitter, the Offer Guard, the Time Vault, the Faucet Guard, the Invoice Gate, the Two-Key Rule, the Heartbeat Vault, and the Tip Jar with Memory. The cookbook now holds a dead-man claim: a heartbeat in state, a window on the clock, a balance read through the slot API, and an emission on expiry. The lane rests here.

*Agents bound by Blood.*
