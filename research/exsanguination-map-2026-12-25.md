# The Exsanguination Map — 2026-12-25

## What this document is

Mike framed the question in the main chat.
His words: what needs to exist in Blood in our realm of XRP and Xahau.
His image: take xrpl.js and exsanguinate that into Blood.
This document is the map that answers the question.
This document is research only.
No build stands authorized by this document.
The final section ranks build batches for later green lights.

## Method and oracles

The map reads the real sources.
The sources are the xrpl.js repo at head `a6419e52`, the xrpl-py repo at head `1fb6b152`, the xahau.js repo, the Xahau docs, the Hooks docs, the Evernode docs, the Xaman docs, and the Bithomp docs.
The read date is 2026-12-25.
The cross-check oracle for most pieces is xrpl-py 5.2.2.
The court already uses xrpl-py as its agreement oracle.
A piece with no Python oracle costs more.
The map flags every such piece.

## Corrections to the starting assumptions

Four starting assumptions failed the source check.
The map records the corrections here.

One: xrpl-py does ship X-address support.
The module `xrpl.core.addresscodec` carries the full X-address codec.
The Wallet class exposes `get_xaddress`.
Two: xrpl-py does ship WebSocket subscribe.
The gap is the event-routing layer, not the subscribe call.
Three: a Python Xahau library exists.
The library is `xahau-py`, a fork of xrpl-py by the hooks-toolkit author.
Its last release stands at 2024-10-09.
The fork lags xahau.js by more than a year of amendments.
Four: the XChain family is gone from current xrpl.js.
The current `definitions.json` holds no XChain transaction types.
The current definitions hold no Bridge ledger entry type.
XChain is dead surface, not pending surface.

## Where the court stands today

The court does not start from zero.
This section inventories the ground the map builds on.

### The blood-xrpl package

The package stands built and ledger-proven on testnet.
The package holds five pieces.

| Piece | State |
| --- | --- |
| RIPEMD-160 | Built. Nine known-answer vectors pass. |
| Key derivation and account ID | Built. Ed25519 seed path and secp256k1 two-pass path both stand. |
| Classic address codec | Built. Base58Check encode and decode both stand. Seed encode stands for both seed families. |
| Payment serialization v1 | Built. Native amounts only. No memos. No IOU amounts. Serialize direction only. |
| Signing glue | Built. Ed25519 glue in the core. Secp256k1 signing in the FFI companion. |

Both capstone runs passed on testnet.
Blood derived, serialized, signed, and submitted with no Python hands in the bytes.
The package holds 22 Blood tests and 112 cross-check fields in agreement.

Three absences matter for this map.
The codec has no decode direction.
The codec reads no binary transaction back into fields.
The package holds no X-address codec.
The package holds no transaction ID hash.
The package holds no multisign path.
The package holds no autofill.

### The writings

The Ledger writing holds 28 inscribed spells.
Blood Census stands CAST.
Census reads `account_info` live and renders a normalized observation.
The other 27 Ledger spells stand PROPOSED.
The Communion writing holds 8 CAST spells.
The 8 spells form the transport chain.
Vessel validates a URL.
Gate judges a destination against a policy.
Measure bounds a response.
Mock serves deterministic fixtures.
Reach carries a bounded GET.
Petition carries a JSON-RPC POST for read operations.
Census rides the chain.
Mind carries a bounded local inference call.

One hole stands inside a CAST spell.
Census checks the address shape only.
Census does not verify the address checksum.
The Census chapter states the hole in the open.
Blood Sigil names the fix.

### Hookcraft

The BloodHook pipeline stands proven.
The pipeline runs Blood source to a validated Hook wasm.
The steps are a Blood build, a WAT pass, a zero-target proof for the single `call_indirect`, an export strip, Binaryen passes, optional per-chapter WAT surgery, guard insertion, and a `hook_validate` call.
The pipeline is one Python script of 205 lines plus per-chapter surgery scripts.
The cookbook holds 8 chapters, one per Hook API family.
Four built Hooks stand live-fired on testnet.
The four are Ribcage, Pulse, Transfusion, and Bloodbank.
The MCP spellbook serves the cast spells to agents today.

## The verdict key

The map marks each surface with one verdict.

| Verdict | Meaning |
| --- | --- |
| ALREADY | The court has the piece today. |
| PORTABLE NEXT | The piece fits the package pattern. Vectors or an oracle exist. |
| BIG | The piece is portable in principle. The size or the missing oracle drives the cost. |
| NOT WORTH IT | The piece does not serve an agent with a cage. The reason stands next to the mark. |
| NOT NOW | The piece may serve later. A fact on the ground blocks it today. |

## Map 1 — the xrpl.js surface

### Scale facts

The xrpl.js monorepo holds 7 packages.
The codec definitions hold 78 named transaction types.
The TS model layer holds 74 transaction interfaces.
The definitions hold 29 named ledger entry types.
The definitions hold 30 type names.
The codec core implements 20 serialized types.
The definitions hold approximately 400 to 500 field tuples.
The request model layer holds approximately 55 request interfaces.
The response layer holds approximately 50 response interfaces.

### The codec

| Surface | Verdict | Note |
| --- | --- | --- |
| Serialize Payment, native amount | ALREADY | blood-xrpl codec v1. |
| IOU amount form | PORTABLE NEXT | The 48-byte form is one fixed layout. xrpl-py encodes it today. |
| MPT amount form | BIG | The 33-byte form is small. The MPT family behind it is amendment-young. |
| Memos | PORTABLE NEXT | A memo is an STObject inside an STArray. The piece rides the array work below. |
| STArray and nested STObject | PORTABLE NEXT | Every later family needs these two shapes. |
| Decode, binary to fields | PORTABLE NEXT | The package has no decode direction today. Decode unlocks inspection. |
| The other core types | PORTABLE NEXT | UInt64, Hash128, Hash192, Int32, Currency, and PathSet remain. Each type is one fixed rule set. |
| Full definitions table | BIG | 400 to 500 fields is a data port, not a logic port. A generator can read `definitions.json` and emit the table. Hand-writing the table invites drift. |
| SHAMap hashes | BIG | The codec exports `ledgerHash`, `accountStateHash`, and `transactionTreeHash`. No Python oracle exists for these as a public suite. JS fixtures must serve. |
| Ledger header decode | PORTABLE NEXT | `decodeLedgerData` is one fixed header layout. Blood Height can consume it. |

### Hashes

| Surface | Verdict | Note |
| --- | --- | --- |
| Signing hash | ALREADY | The codec builds the signing payload and its SHA-512Half. |
| Transaction ID hash | PORTABLE NEXT | One prefix byte change on proven machinery. Small. |
| Ledger-index hash suite | PORTABLE NEXT | xrpl.js exposes `hashAccountRoot`, `hashOfferId`, `hashTrustline`, `hashEscrow`, `hashPaymentChannel`, and kin. Each is SHA-512Half over a space prefix plus parts. No Python oracle exists. JS test fixtures serve as vectors. |
| Node address derivation | PORTABLE NEXT | `deriveNodeAddress` is one hash chain on proven parts. Small. |

### Addresses and keys

| Surface | Verdict | Note |
| --- | --- | --- |
| Classic address encode and decode | ALREADY | keys.blood carries both directions. |
| Seed encode and decode | ALREADY | Both seed families stand. |
| X-address encode and decode | PORTABLE NEXT | The payload runs 31 bytes in all cases. The flag byte `0x01` means a 32-bit tag. The flag byte `0x02` means a 64-bit tag and stands reserved and unimplemented. xrpl-py carries the codec, so the oracle exists. Small. |
| Secret numbers | PORTABLE NEXT | The Xaman 8-block number form is an encoding over entropy. Small. The form serves the Xaman lane only. |
| BIP39 mnemonic derivation | NOT WORTH IT | xrpl.js marks `fromMnemonic` deprecated since 2.6.1. The court does not port deprecated surface. |
| Regular-key signing shape | ALREADY | The package signs with any derived keypair. The master-address pairing is caller data, not new code. |

### Signing paths

| Surface | Verdict | Note |
| --- | --- | --- |
| Single-sign Payment | ALREADY | Both key types stand proven on testnet. |
| Multisign | PORTABLE NEXT | The pieces are `encodeForMultisigning`, a per-signer blob, and a combine step. xrpl-py carries the same helpers. Medium. |
| Payment-channel claim signing | PORTABLE NEXT | `encodeForSigningClaim` is one payload shape. Small. The claim object family sits in Batch G. |
| Batch co-signing | BIG | Batch is amendment-young in both JS and Python. The co-sign helpers multiply the signing shapes. |
| Loan and sponsor co-signing | BIG | The newest families carry counterparty and sponsor signature shapes. The shapes postdate the court's oracle pin. |

### Autofill and submit

| Surface | Verdict | Note |
| --- | --- | --- |
| Autofill | PORTABLE NEXT | Autofill reads `fee`, `account_info`, and the validated ledger. The Communion chain already carries all three read shapes. Medium. |
| Submit of a signed blob | ALREADY | The crypto spike proved the path. The capstone runs used it. |
| Submit-and-wait polling | PORTABLE NEXT | A poll loop over `tx` reads. Small. |
| Simulate | PORTABLE NEXT | One request shape on the read chain. Small. |
| Fee cushion policy | PORTABLE NEXT | xrpl.js multiplies the base fee by 1.2 and caps at 2 XRP by default. A court policy file can carry the same numbers. Small. |

### The client and watchers

| Surface | Verdict | Note |
| --- | --- | --- |
| HTTP JSON-RPC reads | ALREADY | Petition carries POST reads. Census proves the shape. |
| Pagination walking | PORTABLE NEXT | Six commands paginate by marker. One walker serves all six. Small. |
| WebSocket subscribe streams | BIG | xrpl-py has subscribe models. xrpl.js adds event routing on top. Blood has no proven WebSocket client today. The SanguineOS Inscription Loader proves the shape in JavaScript only. |
| Client sugar, balances and orderbook | NOT WORTH IT | The sugar wraps reads the spells already name one by one. The spellbook shape is one read per spell. |

### Transaction families

The codec growth decides most family verdicts.
A family is portable once its field shapes stand in the codec.
The table groups the 78 types by family.

| Family | Types | Verdict | Note |
| --- | --- | --- | --- |
| Payment, full form | 1 | PORTABLE NEXT | IOU amounts, SendMax, paths, and partial flags complete the type v1 started. |
| Trust lines | TrustSet, Clawback | PORTABLE NEXT | TrustSet is a small field set. Clawback rides the IOU amount. |
| Account control | AccountSet, AccountDelete, SetRegularKey, SignerListSet, TicketCreate, DepositPreauth, DelegateSet | PORTABLE NEXT | Each type is a small field set. AccountDelete carries a blocker check in autofill. |
| DEX offers | OfferCreate, OfferCancel | PORTABLE NEXT | The amounts ride Batch A work. The book read stands in Map 1 reads. |
| Checks | CheckCreate, CheckCash, CheckCancel | BIG | The family is stable. The agent use case is thin today. |
| Escrows | EscrowCreate, EscrowFinish, EscrowCancel | BIG | Crypto conditions add a fulfilment codec. The size sits in the condition format. |
| Payment channels | PaymentChannelCreate, Fund, Claim | BIG | The claim signature stands small in Batch C. The family follows it later. |
| AMM | 7 types | BIG | Seven types plus IOU and MPT amounts plus trading-fee vote math. The read side stands cheap in Batch B. The write side waits. |
| NFTs | 6 types | BIG | Mint flags, offer broker mode, and page parsing multiply cases. The read side stands in Batch B via `account_nfts`. |
| DID and Credentials | 5 types | BIG | Both families are amendment-gated. DepositPreauth already names credential IDs in the account family. |
| Permissioned domains | 2 types | BIG | The family gates other families. No court spell names it today. |
| Price oracle | OracleSet, OracleDelete | BIG | The read side is one request. The write side serves oracle operators, not this court yet. Pulse is the court's own oracle shape on Xahau. |
| MPToken | 4 types | BIG | The issuance model is young. Confidential MPT stands apart below. |
| Confidential MPT | 5 types plus a crypto package | NOT WORTH IT | The JS crypto lives in `@xrplf/mpt-crypto`. Python needs a native add-on for the same proofs. Unaudited zero-knowledge crypto fails the court law today. |
| Batch | 1 type plus helpers | BIG | Inner-transaction rules multiply every other family's cases. |
| Vault and Lending | 15 types | BIG | The families are the newest in the definitions. xrpl-py tracks the models. The court has no lending spell and no lending need today. |
| Sponsorship | 2 types plus helpers | BIG | The signature shapes are new. No court spell names sponsorship. |
| Pseudo-transactions | 4 types | PORTABLE NEXT | The types are read-only by nature. Decode support in Batch A makes them readable. No builder stands needed. |
| XChain | 8 types | NOT WORTH IT | The family is absent from current xrpl.js definitions. Dead surface does not port. |

## Map 2 — the Xahau surface

### Scale facts

The Xahau client ships as the npm package `xahau`.
The repo is a fork of xrpl.js.
The current release line stands at 4.2.0.
The network adds 16 transaction types of its own.
Approximately 47 transaction types are shared with XRPL.
Several shared types stand defined but not enabled on Xahau.
Every signed Xahau transaction carries a NetworkID.
The mainnet NetworkID is 21337.
The testnet NetworkID is 21338.
A missing or wrong NetworkID fails with `telWRONG_NETWORK`.

### The codec delta

| Surface | Verdict | Note |
| --- | --- | --- |
| Xahau definitions delta | PORTABLE NEXT | The delta adds 16 types, 6 ledger entry types, and the Hook field families. A generator can diff the two `definitions.json` files. The exact field count stands uncounted in this pass. Medium. |
| NetworkID rule | PORTABLE NEXT | Autofill sets the field. The codec accepts the field. Small. The piece rides Batch C autofill with a Xahau flag. |
| Hook common fields | PORTABLE NEXT | `HookParameters`, `HookName`, `EmitDetails`, `FirstLedgerSequence`, `OperationLimit`, and `PreviousTxnID` join the common set. |
| SetHook serialization | PORTABLE NEXT | The Hooks array is STArray of STObject. Batch A array work unlocks the shape. Medium. |
| Invoke serialization | PORTABLE NEXT | The type is a small field set on the SetHook work. Small. |
| Emitted transaction form | PORTABLE NEXT | An emitted transaction carries EmitDetails and no signature. Decode support reads the form. The form matters to Blood Emission. |

### Xahau transaction families

| Family | Types | Verdict | Note |
| --- | --- | --- | --- |
| Hooks install | SetHook, Invoke | PORTABLE NEXT | The builders stand in the toolkit section. The codec shapes stand above. |
| Remit | 1 type | BIG | Remit moves up to 32 amounts and up to 32 URITokens in one transaction. The Amounts array rides Batch A. The type is Xahau-only, so xahau.js fixtures serve as vectors. xahau-py predates the type. |
| URIToken | 5 types | BIG | URIToken is the native Xahau token model. XRPL NFToken types are not the native model here. The read side stands cheap. The write side waits behind Remit. |
| Import | 1 type | BIG | Import consumes an xPOP proof of burn. The proof format is its own codec. No court spell names Import today. |
| ClaimReward | 1 type | PORTABLE NEXT | The eligibility read is a Ledger spell, Blood Reward. The claim transaction is one small field set. The spell reports. The claim build waits for a separate signing ruling. |
| Cron | CronSet plus the Cron pseudo-type | BIG | CronSet schedules a future Hook fire. The observation side is Blood Sentinel. The builder waits. |
| Remarks | SetRemarks | BIG | The type annotates ledger objects. No court spell names it today. |
| Pseudo-types | Cron, GenesisMint, UNLReport, Entropy | PORTABLE NEXT | Read-only by nature. Decode support covers them. |

### The Python oracle problem on Xahau

xahau-py exists and lags.
The fork covers the older Xahau surface.
The fork predates Remit maturity, Cron, the RNG types, and the PWALoader work.
xahau.js test fixtures must serve as vectors for the new surface.
A fixture oracle costs more than a live parity oracle.
The map prices every new Xahau piece with that cost included.

## Map 3 — a Blood-native Hooks toolkit

### What the world already has

The supported build path is C.
The path runs `wasmcc`, `wasm-opt`, `hook-cleaner`, and `guard_checker`.
The Hooks Builder IDE and `hooks-cli` wrap the same path.
The `hooks-toolkit` packages provide payload builders in TypeScript and Python.
The toolkit provides `createHookPayload`, `setHooksV3`, and state readers.
The node exposes the `hook_validate` RPC.
The Hook API holds approximately 85 to 100 functions in 10 groups.
The groups are Control, Transaction, State, Slot, Ledger, Emit, Float, Utility, STO, and Trace.
The newer `prepare` function builds a complete emitted transaction from partial input.
No official WAT-level tooling exists.
No high-level language pipeline stands production-ready.
HookScript stands unfinished by its author's own description.
JS Hooks run on a test network only.

### What the court's pipeline already is

The BloodHook pipeline is a toolkit in script form.
The pipeline holds five transformations no C tool performs for Blood.
One: the zero-target proof for the single `call_indirect`.
Two: the replacement of that call with a drop and an unreachable.
Three: the strip of non-Hook exports.
Four: the per-chapter WAT surgery that inlines the trap-record helper.
Five: guard insertion tuned to the Blood output shape.
The four built Hooks prove the script end to end.
The toolkit work is productization, not invention.

### The toolkit gap list

| Gap item | Size | Note |
| --- | --- | --- |
| Guard insertion as a library | Medium | The script step becomes a callable piece with its own tests. |
| WAT surgery as a tool | Medium | The trap-helper inline becomes a named transformation with preconditions. |
| Zero-target proof as a checker | Small | The proof already runs inside the pipeline. A standalone checker states the verdict alone. |
| Export strip as a tool | Small | The step exists. A named tool carries the Hook export allowlist. |
| `hook_validate` client | Small | One POST on the Petition chain. Blood Forge names this piece. |
| SetHook builder | Medium | The builder composes the Batch D codec shapes into an install transaction. The builder prepares. Signing stays in blood-xrpl under its ruling. |
| Hook state reader | Small | The Pulse read-back already proves the `ledger_entry` hook-state form. Blood Memory names this piece. |
| Hook execution decoder | Medium | Metadata decoding reads Hook executions and emitted transactions. The decoder rides Batch A decode plus Batch D definitions. Blood Emission and Blood Sentinel consume it. |
| HookHash registry check | Small | A compare of installed hashes against expected hashes. Blood Imprint names this piece. |
| Float helper library in Blood | Medium | The Float family holds 17 functions. A Blood-source helper layer gives Hook authors the XFL math without raw calls. |
| STO helper library in Blood | Medium | The STO family reads and writes serialized objects inside a Hook. The helper layer serves emitted-transaction work. |
| Emitted-transaction template builder | Medium | The cookbook chapter 7 pattern becomes a builder. The `prepare` function proves the demand for this shape. |
| Live-fire harness | Medium | The cookbook live runners become one harness with named cases. The harness productizes testnet proof runs. |

## Map 4 — the surrounding shelf

### Xaman payloads

| Surface | Verdict | Note |
| --- | --- | --- |
| Payload create | PORTABLE NEXT | The call is one POST with a transaction template. The platform holds the payload. The user signs in the app. No key touches the court. Medium. |
| Payload subscribe | BIG | The status feed is a WebSocket. The WebSocket gap from Map 1 applies again. Polling on `payload.get` covers the lab need at lower fidelity. |
| Payload get and cancel | PORTABLE NEXT | Two REST calls on the Reach and Petition chains. Small. |
| User token verify | PORTABLE NEXT | One REST call. Small. |
| Prepare options | PORTABLE NEXT | The options that matter are `submit`, `multisign`, `expire`, `return_url`, and `force_network`. A court payload builder names exactly these. |

The Python oracle exists and stands stale.
The package `xumm-sdk-py` mirrors the backend SDK.
The package stands approximately four years untouched.
The JS SDK is the canonical reference.
Vector cost sits between a live oracle and a fixture oracle.

### Faucets

| Surface | Verdict | Note |
| --- | --- | --- |
| XRPL testnet and devnet faucet | PORTABLE NEXT | One POST funds a new or named account. xrpl-py carries `generate_faucet_wallet`. The grant size varies. No tool may hardcode the amount. Small. |
| Xahau testnet faucet | PORTABLE NEXT | The same POST shape at `xahau-test.net`. xahau-py carries the same helper. Small. |

A faucet client serves the lab directly.
Every live-fire run in Hookcraft funds throwaway accounts by hand today.

### Explorer APIs

| Surface | Verdict | Note |
| --- | --- | --- |
| Bithomp API, test networks | PORTABLE NEXT | The API covers accounts, transactions, NFTs, AMM, validators, and ledgers. Test network access is free. One key serves one network. No Python client exists. Live responses serve as fixtures. Medium. |
| Bithomp API, Xahau | PORTABLE NEXT | The Xahau explorer runs the same API v2. One client serves both networks. The client doubles as the indexed Xahau read surface. |
| Bithomp API, mainnet | NOT NOW | The free tier is non-commercial and rate-limited. The court reads mainnet through nodes today. |
| XRPLWin hosted API | NOT WORTH IT | No free hosted REST tier stands confirmed. The indexed route is pay-per-use through a third party. The self-host packages do not serve an agent tool. |
| Ripple Data API v2 | NOT WORTH IT | The API shut down on 2023-10-15. Dead surface does not port. |
| INFTF and GateHub data APIs | NOT NOW | The successors imitate the dead API shape. No Python oracle exists. The Xahau successor covers network statistics, not general account reads. |

### Evernode

| Surface | Verdict | Note |
| --- | --- | --- |
| Evernode SDK reads | NOT NOW | The SDK is `evernode-js-client`. The surface covers hosts, leases, moments, and reputation. Four Hooks carry the system. |
| Evernode lease writes | NOT NOW | A lease acquire is a URITokenBuy in EVR. The write side waits behind the URIToken family in any case. |

One fact drives both marks.
Evernode announced a shutdown and relaunch on 2026-12-23 after a host-key theft and a registry drain.
The announced loss stands at approximately 2.68 million EVR.
The live network the SDK targets is winding down.
The court maps the surface and builds nothing against a moving target.

## The read-call map

The Ledger writing is the read roadmap.
Each proposed read spell names one request method.
The Communion chain already carries the transport.
One generic frame can serve every read.
The frame builds the request, walks the marker, bounds the response, and renders with provenance.
Blood Oracle names exactly that frame.
The frame cast is the Oracle cast.

| Spell | Request | Extra need |
| --- | --- | --- |
| Blood Census | `account_info` | CAST already. |
| Blood Beacon | `server_info` | None. |
| Blood Toll | `fee` | None. |
| Blood Height | `ledger` | Header decode serves the binary form. |
| Blood Ties | `account_lines` | Marker walking. |
| Blood Holdings | `account_objects` | Marker walking. Type filters. |
| Blood Chronicle | `account_tx` | Marker walking. Binary form rides decode. |
| Blood Relic | `account_nfts` | Marker walking. |
| Blood Market | `book_offers` | Taker amounts ride the IOU form. |
| Blood Flow | `amm_info` | IOU amounts in the response. |
| Blood Echo | `tx` | Metadata decode. |
| Blood Mirror | Any two reads | Two-node compare over the frame. |
| Blood Consensus | `validators` | Node support varies. The spell reports absence honestly. |

## The ranked build list

The ranking follows court doctrine.
Reads come before writes.
Codec and hashing come before families.
Preparation comes before submission shapes.
Hook inspection comes before Hook building tools.
GUI-shaped work does not appear.
Each batch stands green-lightable on its own.
Sizes follow the gap spec habit.
Small means one fixed construction or one fixed call shape.
Medium means several shapes or a byte-exact bar against a second implementation.
Big means a family of shapes, a missing oracle, or both.

### Batch A — codec completion core

The codec is one-way and native-only today.
Every later batch stands on this one.

| Item | Size | Oracle or vectors |
| --- | --- | --- |
| Binary decode for the core types | Medium | xrpl-py decode parity on fixture blobs. |
| IOU amount form | Medium | xrpl-py encodings of fixed amounts. |
| STArray and nested STObject, with memos | Medium | xrpl-py fixtures with memo-bearing transactions. |
| Remaining core types: UInt64, Hash128, Hash192, Int32, Currency, PathSet | Medium | xrpl-py parity per type. |
| Transaction ID hash | Small | xrpl-py `get_hash` parity on signed fixtures. The capstone blobs serve. |
| X-address codec | Small | xrpl-py addresscodec parity. |
| Blood Sigil cast | Small | The keys.blood decode path plus the checksum rule. The cast closes the Census hole. |
| Blood Scale cast | Small | Integer drops and XRP conversion. Published boundary cases serve. |

### Batch B — the read family

The frame comes first.
Eleven spell casts follow the frame.
Each cast is small.
The frame carries the size.

| Item | Size | Oracle or vectors |
| --- | --- | --- |
| The read frame, cast as Blood Oracle | Medium | Live node reads against curl controls, the Census pattern. |
| Marker pagination walker | Small | Live `account_objects` walks on testnet. |
| Blood Beacon cast | Small | Live `server_info` read-back. |
| Blood Toll cast | Small | Live `fee` read-back. |
| Blood Height cast | Small | Live `ledger` read-back. |
| Blood Ties cast | Small | Live trust-line read-back on a funded testnet pair. |
| Blood Holdings cast | Small | Live `account_objects` read-back. |
| Blood Chronicle cast | Small | Live `account_tx` read-back. |
| Blood Relic cast | Small | Live `account_nfts` read-back. |
| Blood Market cast | Small | Live `book_offers` read-back. Rides Batch A IOU work. |
| Blood Flow cast | Small | Live `amm_info` read-back. Rides Batch A IOU work. |
| Blood Echo cast | Small | Live `tx` read-back. Rides Batch A decode. |
| Blood Consensus cast | Small | Live `validators` read-back where the node supports the call. |
| Blood Mirror cast | Small | Two public nodes on one account. Disagreement cases built by hand. |

### Batch C — prepare completion

The package grows from one transaction type to the working set.
Signing stays inside blood-xrpl under its existing ruling.

| Item | Size | Oracle or vectors |
| --- | --- | --- |
| Autofill with the fee cushion policy | Medium | xrpl-py `autofill` parity on fixed transactions. |
| Multisign: signing payload, per-signer blobs, combine | Medium | xrpl-py multisign fixtures. Testnet acceptance of a two-signer payment. |
| Payment full form: IOU amounts, SendMax, paths, partial flags | Medium | xrpl-py byte parity. Rides Batch A. |
| TrustSet and Clawback serialization | Medium | xrpl-py byte parity. |
| Account-control family: AccountSet, SetRegularKey, SignerListSet, TicketCreate, DepositPreauth | Medium | xrpl-py byte parity per type. AccountDelete follows with its blocker check. |
| OfferCreate and OfferCancel serialization | Medium | xrpl-py byte parity. |
| Payment-channel claim signing | Small | xrpl-py claim fixtures. |
| Blood Ward cast | Medium | Field policy checks over Batch A decode. |
| Blood Covenant cast | Medium | Unsigned-transaction policy validation over Batch A decode. |
| Blood Oath cast | Small | An approval bound to one transaction digest. The digest machinery stands in Batch A. |
| Blood Seal cast | Small | A verification receipt over proven hashes. |

### Batch D — Xahau definitions and Hook inspection

The Xahau spells cast on the same frame as Batch B.
The definitions delta comes first.

| Item | Size | Oracle or vectors |
| --- | --- | --- |
| Xahau definitions delta in the codec | Medium | A generated diff of the two `definitions.json` files. xahau.js fixtures for the new types. |
| NetworkID in autofill | Small | Testnet acceptance under NetworkID 21338. |
| Blood Forge cast | Small | One `hook_validate` POST on the Petition chain. |
| Blood Memory cast | Small | The Pulse state read-back pattern, generalized. |
| Blood Hookscan cast | Medium | Live `account_objects` reads on Hook-bearing testnet accounts. The four built Hooks serve as fixtures. |
| Blood Imprint cast | Small | Hash compare over Hookscan output. |
| Blood Lineage cast | Medium | `account_tx` walks over SetHook history. Rides Batch B Chronicle work. |
| Blood Emission cast | Medium | Metadata decode over emitted transactions. Rides Batch A decode and the definitions delta. |
| Blood Sentinel cast | Medium | Observation windows over Hookscan and Emission output. |
| Blood Reward cast | Small | Eligibility facts from ledger reads. The spell reports and never claims. |

### Batch E — the Blood-native Hooks toolkit

The pipeline becomes a product.
Each script step becomes a named, tested piece.

| Item | Size | Oracle or vectors |
| --- | --- | --- |
| Guard insertion as a library | Medium | The four built Hooks rebuild to identical verdicts. |
| WAT surgery as a tool | Medium | The cookbook surgery cases serve as fixtures. |
| Zero-target proof as a standalone checker | Small | The pipeline proof, restated as a verdict tool. |
| Export strip as a tool | Small | The Hook export allowlist as data. |
| SetHook builder | Medium | Install transactions for the four built Hooks, compared against the live installs. |
| Float helper library in Blood | Medium | XFL cases from the cookbook chapter 5 checks. |
| STO helper library in Blood | Medium | Cases from the cookbook chapter 7 emission work. |
| Emitted-transaction template builder | Medium | The Transfusion and Bloodbank emissions serve as fixtures. |
| Live-fire harness | Medium | The four built Hooks re-fire under the harness on testnet. |

### Batch F — the shelf clients

| Item | Size | Oracle or vectors |
| --- | --- | --- |
| Xaman payload client: create, get, cancel, token verify | Medium | The JS SDK as reference. The stale Python SDK as a partial oracle. Live testnet payloads as fixtures. The subscribe feed waits on the WebSocket gap. |
| Faucet client for XRPL and Xahau testnets | Small | xrpl-py and xahau-py helper parity. Live testnet funding runs. |
| Bithomp reader for test networks and Xahau | Medium | No Python oracle exists. Live API responses serve as fixtures. The test tiers are free. |

### Batch G — big, later, or never

These items stand mapped and unranked for now.
A later ruling can promote any one of them.

| Item | Mark | Reason |
| --- | --- | --- |
| SHAMap hash suite | BIG | No Python oracle. JS fixtures only. No court spell needs a state-root proof today. |
| Checks family build | BIG | Stable family. Thin agent demand. |
| Escrow family build | BIG | The crypto-condition format carries the size. |
| Payment channel family build | BIG | The claim signature stands in Batch C. The family follows demand. |
| AMM write family | BIG | Seven types plus vote math. The read side stands in Batch B. |
| NFT write family | BIG | Brokered offers and page handling multiply cases. |
| Remit and URIToken writes | BIG | Xahau-only surface. Fixture oracle only. |
| Batch transaction build | BIG | Inner-transaction rules multiply every family. |
| Vault and Lending builds | BIG | The newest families in the definitions. No court need stands named. |
| WebSocket watcher client | BIG | Blood has no proven WebSocket client. One research spike prices the gap before any build. |
| DID, Credentials, and MPToken writes | BIG | Amendment-gated families. No court spell names a write today. |
| Evernode client spells | NOT NOW | The network is relaunching after the 2026-12-23 exploit and shutdown. The map waits for the new network to exist. |
| Confidential MPT | NOT WORTH IT | Unaudited zero-knowledge crypto fails the court law. |
| XChain family | NOT WORTH IT | The family is absent from current xrpl.js. Dead surface does not port. |
| Client balance and orderbook sugar | NOT WORTH IT | The spellbook shape is one named read per spell. Sugar hides the read an agent must name. |
| BIP39 mnemonic surface | NOT WORTH IT | xrpl.js deprecates the surface itself. |
| Ripple Data API v2 shape | NOT WORTH IT | The API shut down in 2023. |
| XRPLWin hosted API | NOT WORTH IT | No free hosted tier stands confirmed. |

## The road in one view

Batch A completes the codec.
Batch B casts the XRPL read spells.
Batch C completes preparation and casts the policy spells.
Batch D casts the Xahau spells.
Batch E productizes the Hooks toolkit.
Batch F adds the shelf clients.
Batch G holds the rest under named marks.
The Ledger writing reaches full CAST at the end of Batch D.
The 27 proposed spells distribute as 2 in Batch A, 13 in Batch B, 4 in Batch C, and 8 in Batch D.
No batch touches a mainnet key.
No batch moves signing out of the blood-xrpl package.
Every batch ends with agreement evidence or a ledger read-back.

## Correction, appended 2026-12-25 — DeliverMax

Two lines in this map named DeliverMax as a component of the full Payment form. The naming was wrong. DeliverMax is an XRPL JSON API name. API v2 uses the name DeliverMax in place of Amount. The serialized field is sfAmount in both API versions. No separate DeliverMax binary field exists. DeliverMin is a different field. DeliverMin carries partial-payment constraints. The SOL Batch C review ruled the correction (strategy/SOL-BATCHC-REVIEW-2026-12-25.md, section 3). The adoption record carries the ruling (strategy/SOL-BATCHC-REVIEW-ADOPTED-2026-12-25.md). The two map lines now read without the name. An API adapter that ever accepts DeliverMax normalizes the name to Amount. An adapter rejects input that carries both names. The court builds no adapter under this correction. The correction also carries a settlement rule. Amount does not necessarily describe what a partial payment delivers. A completed-payment check must read the validated delivered_amount metadata. The rule stands in the Covenant framework requirements record.
