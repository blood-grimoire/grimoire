# 0011 — The Bridle, the Offer Guard

Date: 2026-12-25. Stage: backlog build 5. Result: PASS. The Offer Guard stands built and live-fired. The chapter stands at `hookcraft/cookbook/bridle/`.

## The run

The backlog names the Offer Guard as the fourth entry and the fifth build of this pass. Mike green-lit entries 4 to 9 in the order typed: Offer Guard, Time Vault, Faucet Guard, Invoice Gate, Two-Key Rule, Heartbeat Vault. The working name is the Bridle. The automated pipeline from log entry 0006 builds the module. The chapter reuses the Pulse state layout, the Chapter 5 float family, and the per-chapter WAT surgery in a generalized form.

## The rule set

The Hook prices outgoing OfferCreate transactions from the hook account. The Hook reads the PRICE entry from a foreign account. The ORAC parameter names the oracle account. The read is `state_foreign`, and the call names the namespace as a buffer. The Pulse writes PRICE under the cookbook namespace. The Bridle installs under the same namespace and names it in the call. The governed shape is one offer form: TakerGets native and TakerPays issued. The implied price is the TakerPays value over the TakerGets value in whole XAH. The BAND parameter holds the band width in basis points of the oracle price. A price below the band rolls back with "offer below band". A price above the band rolls back with "offer above band". The band edges are inclusive. A missing ORAC rolls back with "no oracle set". A missing PRICE rolls back with "no oracle price". The guard fails closed at both doors. Any other transaction shape accepts.

## Module facts

The module is 3,228 bytes. The validator counts a worst case of 54,438. The cap is 65,535. The margin is 11,097. The validator returns `valid: true`. The module holds 1,206 static instructions, 12 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 14 cases of 14. The stub models foreign state in a map. The stub models the float family in exact decimal.

## Live fire

The run installed a fresh Pulse oracle and the Bridle on a fresh trader account. The oracle account is `r3AKNhLRKgfpW3n7k4bQFZUcNFZTqU6sRg`. The updater account is `rsnouetP3b9GhRCpbxxyH8zhvhJDwgALZ2`. The trader account is `rJUKZhG7Rm6KZGfaED5a8aPYJYLevf3Lxy`. The issuer account is `r3DqFYDqpxbpWQbzvJfHmXefGNAKv97GJY`. The Pulse installed in transaction `229C4645F33ED54EF47CB4AB334690331B6D620685CF1AE7943656642D2DCBE3`. The updater posted a price of 2600000 micro-units in transaction `201F9D509E3178FA195524A8E08D4F70E4DA31127FD72006C043500C0B622FBD`. A read-back returned PRICE 2600000. The trader took a trustline for the asset BRD in transaction `557F61F01C91EEB6999773854D42CD7C18B3EB231491164FC52152F4348FC592`. The Bridle installed in transaction `AD00B74D129E612384F6E6094BCC3E9F455D4A148AA68C8812EBD017D6A3AB28`. The parameters set ORAC to the oracle account ID and BAND to 1000 basis points. The band stands at 2.34 to 2.86.

An offer of 26 BRD for 10 XAH, an implied price of 2.6, accepted in transaction `55297FC9B22CCCE2BA72B136A519764417B64471E670D2A6DE3BEECA935DFA83`. The Hook returned "ok". The offer stood in the account objects read. An offer of 40 BRD for 10 XAH, an implied price of 4.0, rolled back in transaction `04D498BF69A57710D956322A1CEC3A20B9785DC37993EC1608C560AE8B102830`. The Hook returned "offer above band". An offer of 20 BRD for 10 XAH, an implied price of 2.0, rolled back in transaction `219D5630110295F1D2CE256E2AC0B1FF7314EA21029B95C9096A6F530BCE6878`. The Hook returned "offer below band". A plain payment out of the trader accepted in transaction `C68F226E481D3792B08AB383B8F701105B7642C97355CDA6CC9246ED217A39A7`. The closing run cancelled its in-band offer in transaction `B0ACB1A80480572EC11A342184BDF936E5B90B73C8ED7F0FF1A5E589E1E9A7AB`.

## Failures and fixes

Failure 1: the first pipeline run produced a module the validator rejects. The validator names the fault exactly. The `state_foreign` call holds the wrong number of parameters. The first declaration passed three buffers. The call takes four. The namespace ID is a buffer in the call. The fix adds the namespace buffer and passes the cookbook namespace ID as a byte literal. The rebuilt module validates. The lesson is plain: a foreign read names its namespace. No silent default stands in the call.

Failure 2: the first live fire rolled every governed offer back as below band. An offer at 4.0 read as below a band of 2.34 to 2.86. The fault sat in the float conversion, not the band math. A probe chapter in the spike folder isolated the cause. `float_set` and `float_divide` match the decimal model exactly. `float_sto_set` does not take the raw `otxn_field` buffer. The function expects the serialized amount with its field header byte in front. A raw buffer misparses one byte in. A 26-unit amount converts to a mantissa of 1708165365864857 without the header. The same amount converts to exactly 2600000000000000 with the header. The fix builds the headed form in the Hook: the byte 0x64 for sfTakerPays, then the 48 amount bytes. The closing run fires the corrected module. Chapter 5 passes the raw buffer to `float_sto_set`. Chapter 5 was validated and stub-checked and never live-fired. The Bridle chapter records the correction in the open.

Failure 3: the probe build first imported `float_exponent`. The validator rejects the import. This node's Hook API set holds no `float_exponent`. The probe brackets values with `float_mantissa` and `float_compare` instead. The API set on a node is a fact to read, not a document to trust.

Failure 4: the first live attempt crashed its cleanup. The runner built an OfferCancel with no sequence. The account objects read names the field `Sequence` on this library, not `OfferSequence`. The validation error stopped the runner after the proofs landed. The in-band offer of the first attempt still stands on the throwaway trader. The closing run reads the field under both names and cancels its own offer. The log records the stale offer in the open.

Failure 5: the first stub run failed one case of fourteen. The stub modeled the float family in binary doubles. The quotient 28.6 over 10 differs from 2.86 in doubles. The case is the upper band edge. XFL arithmetic is decimal. The fix rebuilds the stub float model in exact decimal. All fourteen cases then pass, and the edge case carries its proof in the stub. The live fire carries the edge in neither direction. The live prices stand clear of the edges.

## Design compromises, stated plainly

Version 1 prices one offer shape. An offer with an issued gets side or a native pays side passes unpriced. The chapter states the gap. A buy-side guard needs the inverted quotient and its own pass.

The guard trusts the oracle state and sets no staleness rule. The Bridle does not read LTIME. A stale price prices offers against old information. The Pulse chapter puts the staleness check on the reader. A guard-side rule is future work.

The band is symmetric and inclusive. Both edges move by the same fraction. A price exactly on an edge stands. The stub proves the edges. The live fire does not test an edge price.

The fallback values are policy choices of this chapter. An installer who sets no BAND gets a 10 percent band. An installer who sets no ORAC gets a guard that rolls back every governed offer.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 5 stands complete at proof level live-fired. The Offer Guard reads its price from the Pulse across accounts, through `state_foreign`, under a named namespace. The float header finding now stands in two chapters: the Bridle chapter states the correction, and the probe evidence stands in the spike folder. The next build in the ruled order is the Time Vault.

*Agents bound by Blood.*

## Hardening pass H1 — HC-01 and HC-02 (2026-12-26)

SOL's closure review held the Bridle's qualification on two findings: HC-01, the unchecked `float_compare` result at the band test, and HC-02, the unbound oracle observation. One pass over the same Hook closes both. The scoped claim stands verbatim in spirit: the Bridle guards a particular priced shape, not a general trading cage. Unsupported shapes — an issued TakerGets, a native TakerPays — still accept unpriced, and the stub tests them at stub level in this pass as before (2 cases).

HC-01: Chapter 5 documents `float_compare` as returning 1 when the tested relation holds and 0 when it fails. The band test now stores each result and rolls back with "compare error" (code 7) on any other return from either comparison. The stub forces an error on the first comparison only, the second only, and both, plus an unexpected value of 2 on the second and an error on a below-band offer: 5 cases, all passing. The inclusive band edges stand unchanged: 2.34 and 2.86 accept in the stub.

HC-02: the observation binds before the band runs. `NSPC` carries the namespace ID as a parameter and the foreign reads name it. `CURR` and `ISSR` carry the expected TakerPays currency field and issuer, compared byte for byte against the serialized amount. The Pulse state layout does carry an observation time — `LTIME`, the ledger last time of the update, written beside `PRICE` — so no Pulse change was needed; the Bridle reads it by the same foreign read and checks its age against `ledger_last_time` under the `MAXA` parameter, with future observations rejected as well. `UNIT` carries the price direction and units code (1 stands alone as valid) and `PVER` the policy version (this build carries 2). Missing, stale, zero, malformed, and mismatched oracle data each roll back under their own names: 16 HC-02 stub cases, all passing. The recorded limitation: the Pulse state carries no currency, issuer, or policy version, so those bindings come from the Bridle's install parameters, not from the observation itself; and `PRICE` and `LTIME` stand as separate entries read in two calls.

The stub passes 35 of 35 (14 original, 5 HC-01, 16 HC-02). `blood check` passes, `blood lint` reports 0 findings, Blood 0.0.23. The module is 5,132 bytes with 1,918 static instructions; the validator counts a worst case of 55,150 against the 65,535 cap and returns `valid: true`. Wasm sha256 `7B4E3D8C2CAA74D5423C2806236605A27C154209A70C65583661DFC388AE7FE7`. Ledger Hook hash `AFE69653647A29D7A3DC314AA456D0F43CCC7EEA768118A252A49BE9EBA0DF33`.

Failure, recorded honestly: the first H1 live attempt rolled every governed offer back with "currency mismatch". The Hook was right and the harness was wrong — the stub's amount encoder and the runner's `CURR` value both placed the currency code at byte 9 of the currency field; the real field carries it at bytes 12–14, verified against `xahau-binary-codec`. The stub was self-consistent over the wrong layout, so the stub passed and only the live node told the truth — the same failure shape as the v1 float-header finding, one layer over. The first attempt installed in transaction `6F62DD0E7834E58B2FB0A8631B7717CAF8D2E060A3B5BCFABEC32D6E3F96CB4F`, and its in-band offer rolled back in transaction `9F449AF08AE5CF9DB732F1097CABE5A40EF195E1BA7CDD71002ACB608EAC4407`. The closing run fires the same wasm with the corrected parameter value.

Live fire, closing run, Xahau testnet, fresh throwaway accounts (oracle `r4guYJDvTY2dPid6g6qAjBzxChi1ug3a7S`, updater `rwToxfqrxLMeS7ei78DqVL4twTa9mUYjf9`, trader `rMFsc3MSs2nBD3GWTcapp8eT7qnrqBgkKS`, issuer `rBydXexc5xJpBYyfe5CQSd4npJ9VKJqEz`): the Pulse installed in transaction `AF7E19447FD7502DA7B079E0FDF7C933E08AF0CA49C144E628BCF2CB662AABE5`; the price of 2600000 micro-units posted in transaction `21ADFD5A26943F7BCEC5F832989AFC0DF34134038EE4BA637E1B1BB9024FC5D0`, read back with LTIME 851592072; the trustline landed in transaction `007B92717A6717FB388E98B188F0DD4A6D4F8A2BC990491C73E83B5706B61C6E`; the Bridle v2 installed in transaction `A018203AE3A06701A4AEEC82D1411F6D2C02D7AD7A7C80876CEE9A622F7C1F9C` with parameters ORAC, BAND 1000, NSPC, CURR, ISSR, PVER 2, UNIT 1, MAXA 300. An in-band offer of 26 BRD for 10 XAH accepted and stood in transaction `045B7E35517BCE89014FCD7C4AB8D2256FFEEB61F47B3D8FBEE5AB70EC6E02D0`. An offer at 4.0 rolled back with "offer above band" in transaction `00B78C15B833278C49E3FA3FC73C10F2AECBC389EF6235C05DA5189841C44B08`. An offer at 2.0 rolled back with "offer below band" in transaction `53E0BD42B9C0198EE2CE5470F4EB4D05B9A19D72F4442E291A4172968A136D48`. A plain payment out accepted in transaction `E6CFEEEA0EA665A1EE934411EB342928628C7D27B183FDCEF2C333A9B6ED65D7`, and the in-band offer was cancelled in transaction `E401571FBA7BB2F5EAC01F33D004999B83C3C859EB12DDD6261DA6033BA8485D`. The full record stands in `live-evidence-h1.json` beside the chapter; the original `live-evidence.json` stands untouched. Testnet only, throwaway accounts only, no seed in this repository.

*Agents bound by Blood.*
