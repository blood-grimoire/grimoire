# The Bridle — the Offer Guard (backlog build 5)

Family: the foreign-state read and the float composition — `state_foreign`, `float_sto_set`, `float_set`, `float_divide`, `float_compare`, `otxn_field`, `hook_param`. Proof level: live-fired.

## What the Hook does

The Offer Guard prices the offers of one trading account against the Oracle Keeper. The backlog names the shape: the Hook reads the Oracle Keeper state, and an OfferCreate from the account rolls back when the offer price stands outside a parameter band around the oracle price. The trading cage gains a price input. The account cannot fat-finger an offer far from market. The Pulse holds the price. The Bridle holds the band. Neither holds a key to the other account.

## The foreign read

A Hook reads its own state with `state`. A Hook reads another account state with `state_foreign`. The call names four buffers: the output buffer, the key, the namespace ID, and the account ID. The namespace is part of the call, not a silent default. The Pulse writes PRICE under the cookbook namespace. The Bridle installs under the same namespace ID and names that ID in the call. A read under a wrong namespace finds nothing. The Bridle treats a missing price as a closed door.

## The float trap, found live

Chapter 5 converts a serialized amount with `float_sto_set` on the raw `otxn_field` buffer. Chapter 5 was validated and stub-checked. Chapter 5 was never live-fired. The Bridle live fire proved the raw form wrong on this node. `float_sto_set` expects the serialized amount **with its field header byte in front**. A raw buffer misparses one byte in. The misparsed value is small and plausible. Every governed offer read as below band, at every price. A probe chapter in the spike folder holds the evidence: the same 26-unit amount converts to a mantissa of 1708165365864857 without the header, and to exactly 2600000000000000 with the header byte 0x61 in front. The Bridle builds the headed form before the call. The header for sfTakerPays is 0x64, type 6 and code 4. The headed form converts exactly. The stub check models the headed form, and the chapter states the correction in the open: **Chapter 5's conversion shape does not survive contact with the live node.** A future edition of Chapter 5 should carry the header.

A second API fact fell out of the same probe. This node's Hook API set holds no `float_exponent`. The validator rejects a module that imports it. The probe brackets values with `float_mantissa` and `float_compare` instead.

## The rule set, in the order the Hook runs it

1. Scope. A transaction that is not an OfferCreate accepts at once. The guard prices offers and nothing else.
2. Direction. An OfferCreate from another account accepts. The Hook governs offers the hook account creates. A failed account read rolls back with "account read failed" and code 6. A guard that cannot tell whose offer it sees fails closed.
3. The shape. TakerGets must stand native, an 8-byte read. TakerPays must stand issued, a 48-byte read. Any other shape accepts unpriced. Version 1 prices the XAH-sell shape only.
4. The oracle account. The ORAC parameter holds the oracle account ID. A missing or short ORAC rolls back with "no oracle set" and code 5. A guard with no oracle cannot price.
5. The price. The PRICE entry on the oracle account holds the price in micro-units, plain big-endian. A read that returns other than 8 bytes rolls back with "no oracle price" and code 1. No price stands, so no governed offer stands.
6. The band. The BAND parameter holds the band width in basis points of the price. A missing or short BAND falls back to 1000, a 10 percent band. A BAND above 10000 reads as 10000. The Hook computes the slack with the Pulse two-part division, so no product overflows.
7. The implied price. The pays side converts with `float_sto_set` on the headed form. The gets side builds with `float_set` at exponent −6 from the drops count. The quotient is the implied price in units of the issued asset per XAH. A negative return from any float call rolls back with "bad offer amount" and code 2.
8. The test. The band edges build with `float_set` at exponent −6 from the micro-unit bounds. The edges are inclusive. An implied price below the low edge rolls back with "offer below band" and code 3. An implied price above the high edge rolls back with "offer above band" and code 4. An in-band price accepts with "ok".

## The parameter layout

All parameters ride in the SetHook transaction. The installer and the Hook must agree on every encoding.

- `ORAC` — 20 bytes. The bytes hold the oracle account ID.
- `BAND` — 8 bytes. The bytes hold the band width in basis points of the oracle price, plain big-endian. A missing or short value falls back to 1000. A value above 10000 reads as 10000.

## The state layout

The Bridle keeps no state of its own. The Hook reads the Pulse state under the cookbook namespace: `PRICE`, 8 bytes, the price in micro-units, plain big-endian.

## Module facts

- Size: 3,228 bytes. The cap is 65,535 bytes.
- Static instructions: 1,206. The validator counts a worst case of 54,438. The cap is 65,535. The margin is 11,097.
- Imports: 12, all from `env`. The set adds `state_foreign` and the float family to the cookbook base set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- The first pipeline run failed validation on the `state_foreign` signature. The validator names the fault exactly: the call holds the wrong number of parameters. The first declaration passed three buffers. The call takes four. The namespace buffer is the fourth. A per-chapter WAT surgery inlines the Blood trap-record helper at its three call sites and deletes the helper. The record base in this build is 1048960. The surgery file sits in the spike folder beside the build.

## Evidence

A Node check with stub imports passes 14 cases of 14. The stub models foreign state in a map. The stub models the float family in exact decimal, because binary doubles misjudge the band edges: 28.6 over 10 differs from 2.86 in doubles and equals it in decimal. The cases cover an in-band offer, both band edges standing, an above-band rollback, a below-band rollback, the same price at a different size, a non-offer transaction, an offer from another account, an issued-gets offer, a native-pays offer, a missing ORAC, a missing PRICE, a wider band, and the BAND fallback.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record of the closing run.

- Oracle account: `r3AKNhLRKgfpW3n7k4bQFZUcNFZTqU6sRg`. Updater account: `rsnouetP3b9GhRCpbxxyH8zhvhJDwgALZ2`. Trader account: `rJUKZhG7Rm6KZGfaED5a8aPYJYLevf3Lxy`. Issuer account: `r3DqFYDqpxbpWQbzvJfHmXefGNAKv97GJY`. The faucet funded all four accounts.
- The Pulse installed on the oracle in transaction `229C4645F33ED54EF47CB4AB334690331B6D620685CF1AE7943656642D2DCBE3`. The updater posted a price of 2600000 micro-units in transaction `201F9D509E3178FA195524A8E08D4F70E4DA31127FD72006C043500C0B622FBD`. A read-back returned PRICE 2600000, LTIME 851583200, and UPDN 1 for the closing run.
- The trader took a trustline for the asset BRD in transaction `557F61F01C91EEB6999773854D42CD7C18B3EB231491164FC52152F4348FC592`.
- The Bridle installed on the trader in transaction `AD00B74D129E612384F6E6094BCC3E9F455D4A148AA68C8812EBD017D6A3AB28`. Parameters: ORAC the oracle account ID, BAND 1000 basis points. The band stands at 2.34 to 2.86 around the price 2.6.
- Offer (a), 26 BRD for 10 XAH, an implied price of 2.6: `55297FC9B22CCCE2BA72B136A519764417B64471E670D2A6DE3BEECA935DFA83`. Result: tesSUCCESS. The Hook returned "ok". The offer stood in the account objects read.
- Offer (b), 40 BRD for 10 XAH, an implied price of 4.0: `04D498BF69A57710D956322A1CEC3A20B9785DC37993EC1608C560AE8B102830`. Result: tecHOOK_REJECTED. The Hook returned "offer above band" with code 4.
- Offer (c), 20 BRD for 10 XAH, an implied price of 2.0: `219D5630110295F1D2CE256E2AC0B1FF7314EA21029B95C9096A6F530BCE6878`. Result: tecHOOK_REJECTED. The Hook returned "offer below band" with code 3.
- Payment (d), a plain payment of 1000000 drops out of the trader: `C68F226E481D3792B08AB383B8F701105B7642C97355CDA6CC9246ED217A39A7`. Result: tesSUCCESS. The Hook returned "ok".
- The closing run cancelled its in-band offer in transaction `B0ACB1A80480572EC11A342184BDF936E5B90B73C8ED7F0FF1A5E589E1E9A7AB`.

## Limits

- Version 1 prices one shape. An offer with an issued gets side or a native pays side passes unpriced. A buy-side guard needs the inverted quotient and its own chapter pass. The chapter states the gap in the open.
- The guard trusts the oracle state, not the oracle. A stale price prices offers against old information. The Bridle does not read LTIME and sets no staleness rule. A reader-side rule from the Pulse chapter applies to readers. A guard-side staleness rule is future work, and the chapter names it as such.
- The band is symmetric. The basis-point band widens and narrows both edges by the same fraction. An asymmetric band needs a second parameter and a second edge rule.
- One oracle stands per install. The ORAC parameter names one account. A second asset or a second oracle needs a second install.
- The float quotient carries XFL precision. XFL holds 16 significant digits. The band test is exact at the proof values. A price within one XFL digit of an edge is a coin the chapter does not call.
- The first live attempt failed in an instructive way. The raw `float_sto_set` form misparsed every price, and all three offers rolled back as below band. The failure was total and visible, not silent and partial. The probe isolated the cause before any fix. The first attempt also left one in-band offer standing on the trader. A runner defect, an OfferCancel with no sequence, crashed the cleanup. The closing run cancelled its own offer. One stale offer from the first attempt still stands on the throwaway trader. The testnet keeps it. The chapter does not hide it.

## Hardening pass H1 — HC-01 and HC-02 (2026-12-26)

SOL's Hookcraft closure review (2026-12-26) held the Bridle's qualification on two findings. This pass closes both in one build of the same Hook. The scoped claim stands unchanged, in the open: **the Bridle guards a particular priced shape — a native TakerGets, issued TakerPays OfferCreate from the hook account — and is not a general trading cage.** Offers of any other shape still accept unpriced; the stub proves that shape behavior again in this pass (an issued-gets offer and a native-pays offer, 2 cases).

### HC-01 — comparison errors roll back

Chapter 5 documents `float_compare`: mode 2 tests less-than, mode 4 tests greater-than, and the return is 1 when the tested relation holds and 0 when it fails. The v1 band test checked only for exactly 1, so a negative error return could fall through to acceptance. The v2 band test stores each comparison result and accepts only the documented results, 0 and 1. Any other return from either comparison — a negative error code, or any unexpected value — rolls back with "compare error" and code 7. The band edges stay inclusive: an offer priced exactly at 2.34 or exactly at 2.86 still stands, in the stub and unchanged in the band math.

The stub forces the comparison error per call: an error on the first comparison only, on the second only, on both, an unexpected value of 2 on the second, and an error on a below-band offer (which must name "compare error", not "offer below band"). Five HC-01 cases, all passing.

### HC-02 — the oracle observation binds

A valid numeric price does not establish that the price is current or that it prices the asset on offer. Version 2 binds the observation before the band runs. Each failure rolls back under its own name:

- Oracle account and namespace. `ORAC` already named the oracle account; the foreign reads use it. The namespace now also arrives as a parameter: `NSPC`, 32 bytes, the namespace ID the foreign reads name. A missing or short `NSPC` rolls back with "no namespace set" (17). A wrong namespace value finds no state and rolls back with "no oracle price" (1).
- Currency and issuer. `CURR` holds the expected TakerPays currency field, 20 bytes; `ISSR` holds the expected TakerPays issuer account ID, 20 bytes. The Hook compares both against the serialized pays amount, bytes 8–27 and 28–47. A missing parameter rolls back with "no currency set" (19) or "no issuer set" (20); a differing byte rolls back with "currency mismatch" (14) or "issuer mismatch" (15).
- Observation time. The Pulse state layout does carry an observation time: alongside `PRICE`, the Pulse writes `LTIME`, the ledger last time of the update, 8 bytes plain big-endian under the same namespace. The Bridle reads `LTIME` by the same foreign read. No Pulse change was needed for this field. A missing entry rolls back with "no oracle time" (8), a malformed entry with "bad oracle time" (9).
- Maximum age. `MAXA` holds the maximum observation age in seconds, plain big-endian. The age stands against `ledger_last_time`. A future observation rolls back with "oracle time future" (11); an observation older than `MAXA` rolls back with "oracle price stale" (10). An observation exactly at the maximum age stands.
- Price direction and units. `UNIT` holds the direction and units code, plain big-endian. Code 1 stands alone as valid: micro-units of the TakerPays asset per one whole native unit of TakerGets, pays over gets. A missing value rolls back with "no unit set" (22); any other code with "price unit mismatch" (23).
- Policy version. `PVER` holds the policy version, plain big-endian. This build carries version 2. A missing value rolls back with "no version set" (21); any other value with "policy version mismatch" (16).
- Price sanity. A missing `PRICE` entry still rolls back with "no oracle price" (1). A malformed entry now rolls back separately with "bad oracle price" (13), and a price of zero with "oracle price zero" (12).

Sixteen HC-02 stub cases cover each named failure, the max-age boundary, and the wrong-namespace read. With the 14 original cases and the 5 HC-01 cases, the stub passes 35 of 35.

### The Pulse-state limitation, recorded

`LTIME` supplies the observation time, so the age rule runs on a real field. Two limits stand. First, the Pulse state carries no currency, no issuer, and no policy version: those bindings come from the Bridle's own install parameters, not from the oracle observation itself. An oracle that began posting a different asset's price under the same keys would be caught only insofar as the trader's offers name the bound asset — the observation carries no asset identity of its own. Second, `PRICE` and `LTIME` stand as separate state entries; the Hook reads them in two calls within one transaction execution, and the chapter claims nothing about an update landing between ledgers beyond the age rule itself.

### The currency-field finding, found live

The first H1 live attempt rolled every governed offer back with "currency mismatch". The fault sat in the test harness, not the Hook: the stub's amount encoder and the runner's `CURR` construction both placed the 3-letter code at byte 9 of the currency field. The real field carries the code at bytes 12–14, verified against `xahau-binary-codec` (a BRD amount encodes its currency field as twelve zero bytes, `425244`, five zero bytes). The stub was self-consistent — encoder and expectation shared the wrong offset — so 35 stub cases passed over a wrong byte layout, and only the live node told the truth. The stub encoder, the stub expectation, and the runner now place the code at byte 12. The first attempt's install stood in transaction `6F62DD0E7834E58B2FB0A8631B7717CAF8D2E060A3B5BCFABEC32D6E3F96CB4F`; its in-band offer rolled back in transaction `9F449AF08AE5CF9DB732F1097CABE5A40EF195E1BA7CDD71002ACB608EAC4407`. The closing run below fires the same wasm — the Hook source never changed — with the corrected parameter value.

### H1 module facts

- Size: 5,132 bytes. The cap is 65,535 bytes.
- Static instructions: 1,918. The validator counts a worst case of 55,150. The cap is 65,535. The margin is 10,385.
- Imports: 13, all from `env`. The set adds `ledger_last_time` to the v1 set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard with a maximum of 4096.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- Wasm sha256: `7B4E3D8C2CAA74D5423C2806236605A27C154209A70C65583661DFC388AE7FE7`.
- Ledger Hook hash: `AFE69653647A29D7A3DC314AA456D0F43CCC7EEA768118A252A49BE9EBA0DF33`, read back from the trader's Hook object after install.
- `blood check` passes. `blood lint` reports 0 findings. Blood 0.0.23.

### H1 evidence

The file `live-evidence-h1.json` holds the full record of the closing run. The original `live-evidence.json` stands untouched.

- Fresh throwaway accounts: oracle `r4guYJDvTY2dPid6g6qAjBzxChi1ug3a7S`, updater `rwToxfqrxLMeS7ei78DqVL4twTa9mUYjf9`, trader `rMFsc3MSs2nBD3GWTcapp8eT7qnrqBgkKS`, issuer `rBydXexc5xJpBYyfe5CQSd4npJ9VKJqEz`. The faucet funded all four.
- The Pulse installed on the oracle in transaction `AF7E19447FD7502DA7B079E0FDF7C933E08AF0CA49C144E628BCF2CB662AABE5`. The updater posted a price of 2600000 micro-units in transaction `21ADFD5A26943F7BCEC5F832989AFC0DF34134038EE4BA637E1B1BB9024FC5D0`. A read-back returned PRICE 2600000, LTIME 851592072, and UPDN 2.
- The trader took a trustline for BRD in transaction `007B92717A6717FB388E98B188F0DD4A6D4F8A2BC990491C73E83B5706B61C6E`.
- The Bridle v2 installed on the trader in transaction `A018203AE3A06701A4AEEC82D1411F6D2C02D7AD7A7C80876CEE9A622F7C1F9C`. Parameters: ORAC the oracle account ID, BAND 1000 basis points, NSPC the cookbook namespace, CURR the BRD currency field, ISSR the issuer account ID, PVER 2, UNIT 1, MAXA 300 seconds.
- Offer (a), 26 BRD for 10 XAH, an implied price of 2.6: `045B7E35517BCE89014FCD7C4AB8D2256FFEEB61F47B3D8FBEE5AB70EC6E02D0`. Result: tesSUCCESS. The Hook returned "ok". The offer stood in the account objects read.
- Offer (b), 40 BRD for 10 XAH, an implied price of 4.0: `00B78C15B833278C49E3FA3FC73C10F2AECBC389EF6235C05DA5189841C44B08`. Result: tecHOOK_REJECTED. The Hook returned "offer above band" with code 4.
- Offer (c), 20 BRD for 10 XAH, an implied price of 2.0: `53E0BD42B9C0198EE2CE5470F4EB4D05B9A19D72F4442E291A4172968A136D48`. Result: tecHOOK_REJECTED. The Hook returned "offer below band" with code 3.
- Payment (d), a plain payment of 1000000 drops out of the trader: `E6CFEEEA0EA665A1EE934411EB342928628C7D27B183FDCEF2C333A9B6ED65D7`. Result: tesSUCCESS.
- The closing run cancelled its in-band offer in transaction `E401571FBA7BB2F5EAC01F33D004999B83C3C859EB12DDD6261DA6033BA8485D`.
