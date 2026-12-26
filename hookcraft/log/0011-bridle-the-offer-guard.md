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
