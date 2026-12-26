# Hook API manifest — Hookcraft (HC-09)

Generated 2026-12-26 under HC-09, Hardening Pass H1. The machine-readable form is `hook-api-manifest.json` in this folder. Both forms carry the same rows.

Tested node scope: Xahau testnet node wss://xahau-test.net, as tested 2026-12-25/26 (validated ledger ~15250xxx-15252xxx). Compiler: Blood 0.0.23.

Rule (SOL, HC-09): **No numeric protocol constant without a named source and a conformance test.**

Every row names its source and the conformance test that proves it. A value with no source and no test does not belong in a Hook.

## Host functions

| Function | Signature (as declared in the cookbook extern blocks) | Return / error class | Source | Conformance test |
|---|---|---|---|---|
| `_g` | `fn g(id: u32, maxiter: u32) -> i32` | i32 guard result; the only i32-returning import | cookbook chapters 01-08 and all ten hook chapters (extern HookApi blocks) | every chapter stub records _g(1,1); every hook_validate result valid:true |
| `accept` | `fn accept(msg: [u8], error_code: i64) -> i64` | terminates the Hook with acceptance; msg + code surface as HookReturnString/HookReturnCode | chapter 01-accept-rollback | chapter 01 stub; every live fire's HookExecutions record |
| `rollback` | `fn rollback(msg: [u8], error_code: i64) -> i64` | terminates the Hook with rejection; the transaction fails tecHOOK_REJECTED on ledger | chapter 01-accept-rollback | chapter 01 stub; live tecHOOK_REJECTED receipts in logs 0011-0016 and H1 evidence files |
| `otxn_type` | `fn otxn_type() -> i64` | transaction type code; ttPAYMENT = 0; negative = error | chapter 02-otxn-inspection | chapter 02 stub; hourglass HC-03 stub case with type 20 (TrustSet) |
| `otxn_field` | `fn otxn_field(mut buf: [u8], field_id: u32) -> i64` | bytes written on success; negative = error (DOESNT_EXIST -5 as recorded in vigil chapter) | chapter 02-otxn-inspection; vigil chapter (error -5 record) | chapter 02 stub; dual/hourglass/valve stubs return -5 for absent fields |
| `hook_account` | `fn hook_account(mut buf: [u8]) -> i64` | 20 on success (the account ID); negative = error | chapter 06-hook-account-keylet | chapter 06 stub (4/4, incl. host-error case); every live install |
| `hook_param` | `fn hook_param(mut buf: [u8], name: [u8]) -> i64` | parameter length on success; negative = absent parameter | chapter 03-hook-param | chapter 03 stub; hourglass HC-03 stub: missing UNLOCK and 4-byte (malformed) UNLOCK both reject |
| `state` | `fn read_state(mut buf: [u8], key: [u8]) -> i64 (C symbol "state")` | value length on success; negative = no entry | chapter 04-state-counter | chapter 04 stub; dual/valve/vigil live state read-backs via ledger_entry hook_state |
| `state_set` | `fn state_set(data: [u8], key: [u8]) -> i64` | bytes written on success; any other return is treated as failure by the chapters (fail-closed) | chapter 04-state-counter | chapter 04 stub; dual live ATIM write/consume read-backs (log 0015, H1 evidence) |
| `state_foreign` | `fn state_foreign(mut buf: [u8], key: [u8], ns: [u8], account: [u8]) -> i64` | value length on success; negative = error | bridle chapter (foreign-state read of the Pulse price) | bridle live fire, log 0011 |
| `ledger_last_time` | `fn ledger_last_time() -> i64` | Ripple-epoch seconds of the last validated ledger; negative = error (chapters roll back, fail-closed) | hourglass chapter | hourglass stub incl. HC-03 clock-error case (return -1 -> rollback "no ledger time"); hourglass/dual/valve live fires |
| `ledger_seq` | `fn ledger_seq() -> i64` | current ledger sequence; negative = error | chapter 07-etxn-emit (emission ledger window) | chapter 07 stub; valve stub template window check (FirstLedgerSequence = seq+1) |
| `etxn_reserve` | `fn etxn_reserve(count: u32) -> i64` | 0 or positive on success; negative = error (chapters roll back) | chapter 07-etxn-emit | chapter 07 stub; valve stub failReserve case -> rollback "drip failed" |
| `etxn_details` | `fn etxn_details(mut buf: [u8]) -> i64` | 0 or positive on success; negative = error (chapters roll back) | chapter 07-etxn-emit | chapter 07 stub; valve stub verifies all 116 EmitDetails tail bytes |
| `etxn_fee_base` | `fn etxn_fee_base(buf: [u8]) -> i64` | fee in drops on success; negative = error (chapters roll back) | chapter 07-etxn-emit | chapter 07 stub; valve stub fee field check |
| `emit` | `fn emit(mut hash_out: [u8], txn: [u8]) -> i64` | 32 on success (hash written); any other return = emission failure at Hook time -> the emitting chapters roll back | chapter 07-etxn-emit | chapter 07 stub; valve stub failEmit case; valve H1 live outcomes table (classes 2-4) |
| `float_sto_set` | `fn float_sto_set(buf: [u8]) -> i64` | XFL value on success; negative = parse error. REQUIRES the field header byte in front of the serialized amount (see constants) | chapter 05-amounts-float, corrected 2026-12-26 under HC-09; bridle chapter (live probe finding) | float probe chapter (spike): 26 units -> mantissa 2600000000000000 with header, 1708165365864857 without; bridle live fire, log 0011; chapter 05 stub (headed form, 7/7) |
| `float_one` | `fn float_one() -> i64` | the XFL value 1 | chapter 05-amounts-float | chapter 05 stub (7/7) |
| `float_set` | `fn float_set(exponent: i32, mantissa: i64) -> i64` | XFL value on success; negative = error | chapter 05-amounts-float | chapter 05 stub (limit 500 built from (0,500), 7/7) |
| `float_compare` | `fn float_compare(float1: i64, float2: i64, mode: u32) -> i64` | 1 = mode holds, 0 = mode fails, NEGATIVE = error (callers must reject negatives; see HC-01 note in bridle) | chapter 05-amounts-float | chapter 05 stub modes 2 and 4 (7/7); bridle band tests, log 0011 |
| `float_divide` | `fn float_divide(float1: i64, float2: i64) -> i64` | XFL quotient on success; negative = error | bridle chapter | bridle stub + live fire, log 0011 |
| `slot` | `fn slot_read(mut out: [u8], slot_no: u32) -> i64 (C symbol "slot")` | bytes written on success; negative = error | vigil chapter | vigil stub + live fire, log 0016 |
| `slot_set` | `fn slot_set(keylet: [u8], slot_no: u32) -> i64` | slot number on success; negative = error | vigil chapter | vigil stub + live fire, log 0016 |
| `slot_subfield` | `fn slot_subfield(parent_slot: u32, field_id: u32, new_slot: u32) -> i64` | slot number on success; negative = error (DOESNT_EXIST -5 recorded for a wrong field id) | vigil chapter | vigil stub + live fire, log 0016 (sfBalance correction) |
| `util_keylet` | `fn util_keylet(mut out: [u8], keylet_type: u32, a: [u8], b: [u8], c: [u8]) -> i64 — vigil form passes the two unused buffers as scalar 0,0,0,0` | 34 on success (the keylet length); negative = error (INVALID_ARGUMENT -7 for a wrong type argument, recorded in vigil chapter) | chapter 06-hook-account-keylet, corrected 2026-12-26 under HC-09; vigil chapter | chapter 06 stub (4/4, type argument 3 after correction); vigil live fire, log 0016 |
| `util_accid` | `fn util_accid(mut out: [u8], raddr: [u8]) -> i64` | 20 on success (the account ID); negative = error | chapter 08-util-conversions | chapter 08 stub |
| `util_raddr` | `fn util_raddr(mut out: [u8], accid: [u8]) -> i64` | r-address length on success; negative = error | chapter 08-util-conversions | chapter 08 stub |

## Constants, field identifiers, and serialization rules

| Name | Value | Source | Conformance test |
|---|---|---|---|
| `sfAmount` | 393217 = (6 << 16) | 1 | cookbook chapter extern/constant blocks (chapters 02, 05, bridle, dual, valve, hourglass) | chapter stubs keyed on this id; live fires logs 0011-0016 |
| `sfBalance` | 393218 = (6 << 16) | 2 | blood-xrpl definitions table via vigil chapter (keys 1538/1539 record) | vigil live subfield walk, log 0016 (393219 -> DOESNT_EXIST -5; 393218 -> Balance) |
| `sfLimitAmount` | 393219 = (6 << 16) | 3 | blood-xrpl definitions table via vigil chapter (keys 1538/1539 record) | vigil live subfield walk, log 0016 (393219 -> DOESNT_EXIST -5; 393218 -> Balance) |
| `sfTakerPays` | 393220 = (6 << 16) | 4 | cookbook chapter extern/constant blocks (chapters 02, 05, bridle, dual, valve, hourglass) | chapter stubs keyed on this id; live fires logs 0011-0016 |
| `sfTakerGets` | 393221 = (6 << 16) | 5 | cookbook chapter extern/constant blocks (chapters 02, 05, bridle, dual, valve, hourglass) | chapter stubs keyed on this id; live fires logs 0011-0016 |
| `sfAccount` | 524289 = (8 << 16) | 1 | cookbook chapter extern/constant blocks (chapters 02, 05, bridle, dual, valve, hourglass) | chapter stubs keyed on this id; live fires logs 0011-0016 |
| `sfDestination` | 524291 = (8 << 16) | 3 | cookbook chapter extern/constant blocks (chapters 02, 05, bridle, dual, valve, hourglass) | chapter stubs keyed on this id; live fires logs 0011-0016 |
| `sfDestinationTag` | 131086 = (2 << 16) | 14 | cookbook chapter extern/constant blocks (chapters 02, 05, bridle, dual, valve, hourglass) | chapter stubs keyed on this id; live fires logs 0011-0016 |
| `definitions-table packing (WARNING)` | the blood-xrpl definitions-table key packs (type * 256) + field: key 1538 = (6*256)+2 -> "Balance", key 1539 -> "LimitAmount". This is a DIFFERENT packing from the Hook field identifier (type << 16) | field. Do not use the two representations interchangeably. | SOL Hookcraft review 2026-12-26 §2; vigil chapter (definitions table record) | vigil chapter: key 1538 returns "Balance"; Hook id for the same field is 393218 |
| `util_keylet account type argument` | 3 (ltACCOUNT_ROOT enum value passed to util_keylet) | vigil chapter: the node answers type 97 with INVALID_ARGUMENT (-7); Hook API docs as read in the vigil chapter | chapter 06 stub after HC-09 correction (type=3 recorded, 4/4); vigil live fire, log 0016 |
| `serialized account keylet prefix` | 0x00 0x61 — the first two bytes of the 34-byte serialized account keylet. 0x61 = 97 is the PREFIX byte, not the util_keylet type argument. | chapter 06-hook-account-keylet (prefix check stands correct) | chapter 06 stub: wrong-prefix case rolls back; vigil chapter prefix record |
| `float_sto_set header byte, sfAmount` | 0x61 = (6 << 4) | 1 — single-byte field header for a type<16/code<16 field, placed in front of the serialized amount | bridle chapter (live probe); chapter 05 corrected in place 2026-12-26 under HC-09 | float probe (spike): headed form converts exactly; chapter 05 stub headed form (7/7) |
| `float_sto_set header byte, sfTakerPays` | 0x64 = (6 << 4) | 4 | bridle chapter (live probe on the tested node) | bridle live fire, log 0011; bridle stub models the headed form |
| `float_compare modes` | 1 = equal, 2 = less-than, 4 = greater-than (bit flags); return 1 = holds, 0 = fails, negative = error | chapter 05-amounts-float | chapter 05 stub (7/7); bridle band tests |
| `float_exponent` | ABSENT on the tested node — do not declare or call it | SOL Hookcraft review 2026-12-26 §2 (corrections table, accepted); cookbook correction chapters | no chapter declares it; bridle/vigil builds validate without it (hook-validate valid:true) |

## Notes the court must not lose

- Field identifiers in Hook code pack as `(type << 16) | field`. The blood-xrpl definitions table packs its keys as `(type * 256) + field`. sfBalance is Hook id 393218 and definitions key 1538. The two packings name the same field and are not interchangeable.
- `float_sto_set` takes the serialized amount **with its field header byte in front**. The raw `otxn_field` buffer misparses one byte in on the tested node. Chapter 5 was corrected in place on 2026-12-26 under HC-09.
- The `util_keylet` type argument for an account root is 3. The number 97 is the second byte of the serialized account keylet (prefix 0x00 0x61), not the API enum. Chapter 6 was corrected in place on 2026-12-26 under HC-09.
- A negative return from any host function in this manifest is an error. Chapters treat negative returns as fail-closed wherever the value guards money, time, or identity. `float_compare` returning a negative is an error, not a comparison result (see HC-01 for the BRIDLE instance of this class).
