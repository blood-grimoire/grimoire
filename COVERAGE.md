# Coverage — what the court holds, and the evidence under each claim

This matrix records the coverage of the Blood Grimoire on 2026-12-25.
The adoption record orders this artifact in `strategy/XRPL-BLOOD-ADOPTED-2026-12-25.md`, ruling 4.
The area list comes from the SOL matrix in `strategy/SOL-XRPL-BLOOD-2026-12-25.md`.
Every status below comes from a receipt in this repo, in `agents.json`, or in the blood-xrpl README.
A status names its scope in the same line.
A partial area names the missing piece in one line.
No line in this matrix upgrades a claim past its receipt.

## The book in one count

`agents.json` holds 65 spells.
22 spells stand cast.
43 spells stand proposed.
The Ledger writing holds 28 spells.
1 Ledger spell stands cast, and 27 stand proposed.
The Communion writing holds 8 cast spells.
The COM battery stands at 0 of 12 for every network spell and for the blood-xrpl package.
Finished is not qualified.

## The matrix

| Area | Status | Evidence class | The missing piece |
| --- | --- | --- | --- |
| RPC methods | Partial. Three XRPL methods stand proven live on testnet. One Xahau state read stands proven live. | Live read-backs against independent controls. Node answers recorded in chapter receipts. | The other inscribed read methods stand proposed, and marker pagination is not built. |
| Transaction types | Partial. Payment stands built in full form. Two more types stand readable. SetHook stands exercised live by Hookcraft tooling. | Byte-parity cross-checks. Ledger transaction hashes. Live installs. | Builders for every other type stand absent, and multisign is not built. |
| Ledger objects | Partial. Field-level decode stands proven over one corpus. Hook state objects stand read back live. | Decode parity counts. Ledger state read-backs. | No object-level reader stands cast beyond Census account facts and the Hook state read-backs. |
| Binary codec | Proven at Payment scope. The codec writes one type and reads the corpus types. | Byte-parity cross-check counts. Byte-identical re-encodes. | Encode stands Payment-only, and the Number type and the MPT amount refuse in both directions. |
| Address codec | Proven at package level. The standalone validator spell stands uncast. | Round-trip and rejection counts against xrpl-py. | Blood Sigil stands proposed, and Census checks address shape only and never the checksum. |
| Amount arithmetic | Proven at stated scope. Native drops and the IOU form stand at parity. | Boundary and precision counts against the oracle. | The MPT amount form refuses, and PathSet carries the wire shape only with no path computation. |
| Network extensions, Xahau | Proven at the Hook layer on testnet. The codec holds XRPL definitions only. | Hook validator passes. Live installs and live fires. | The Xahau definitions delta for the codec stands mapped and unbuilt, and the 8 Xahau Ledger spells stand proposed. |
| Capability policies | Proven in pieces. One policy spell stands cast. Two policies stand enforced live on-chain. | Negative verdicts with named rules. Live rollback results. Stub checks. | Blood Covenant stands inscribed and unbuilt, and no negative-authority test suite stands run as a suite. |
| Hook compatibility | Proven on the Xahau testnet. 12 modules pass validation. 7 modules stand live-fired. | Validator worst-case counts. Stub checks. Live transaction hashes and state read-backs. | 6 backlog Hooks stand unbuilt, and mainnet stands untouched by law. |

## Area notes

### RPC methods

Census proves `account_info` live on the XRPL testnet.
The live read matched an independent curl control on account, balance, sequence, and flags.
A checksum-valid unknown account earned the node answer `actNotFound`.
Petition proves `server_info` live, and the node reported build 3.5.0.
Petition also proves `account_info` live against a curl control.
The submit path stands proven live in the crypto spike, in the sign proof, and in both package capstones.
The Pulse reader proves a Hook state read on the Xahau testnet through the node API.
The reader returned PRICE 2600000, UPDN 2, and the stored ledger time.
Blood Beacon, Blood Toll, Blood Height, and the other inscribed read spells stand proposed.
No spell paginates a marked result today.

### Transaction types

The blood-xrpl codec builds a Payment in full form.
The full form covers native amounts, IOU amounts, and memos.
The codec signs a Payment with Ed25519 and with secp256k1.
Section notes on signing stand below.
The decode corpus reads a TrustSet blob and an OfferCreate blob back into fields.
Decode is not a builder.
Hookcraft installs SetHook transactions live on the Xahau testnet.
The pipeline tooling builds those transactions, and the blood-xrpl codec does not.
No other transaction builder stands in the book.

### Ledger objects

Decode renders fields for every type in a corpus of 14 fixture blobs.
The corpus covers native Payments, IOU forms, a TrustSet, an OfferCreate, three memo shapes, an InvoiceID Payment, a Paths Payment, and both capstone blobs.
One divergence stands on the record in the package README.
LedgerEntryType renders as a number in Blood and as a name in the oracle.
Ledger entry blobs stand outside the corpus.
Hook state objects stand read back live in four chapters.
Chapter 4 read back a count of 3 in HookStateData.
The Pulse read back PRICE, LTIME, and UPDN.
Ribcage read back a window total of 35,000,000 drops.
The Bloodbank read back per-sender counts of 3 and 1 and a total of 4.

### Binary codec

Blood tests at the package root pass 37 of 37.
Lint reports 0 findings.
Decode agrees on 161 of 161 rendered lines across the 14 blobs.
Every decoded blob re-encodes byte-identical to its input.
The transaction ID hash agrees 4 of 4 against the oracle.
Two of the four are the capstone blobs against their ledger-recorded hashes.
The remaining core types agree 81 of 81 fields, PathSet round trips included.
The definitions-driven generalization stands adopted in the map addendum.
The generalization stands unbuilt, and Batch B design inherits the ruling.

### Address codec

Key derivation agrees on 30 of 30 fields across 5 fixed entropies.
The chain covers seed derivation, the 0xED signing key, the account ID, the classic address, and both seed encodings.
The X-address codec agrees on 103 of 103 fields.
The count covers 20 encode cases, 3 edge accepts, and 7 refusals.
Tag 0 and no tag stay distinct in both implementations on both networks.
Chapter 8 of the cookbook validates the Hook-side conversions `util_accid` and `util_raddr`.
The chapter stands validated and stub-checked at 3 of 3, with one codec cross-check.
Blood Sigil would close the validator gap as a cast spell.
Blood Sigil stands proposed today.

### Amount arithmetic

The IOU amount form agrees on 293 of 293 fields.
The count covers 43 encode cases and 33 decode words.
Zero, negative, and precision edge cases follow the oracle rules, refusals included.
Native drops move as integers everywhere in the book.
Census renders drops to XRP with integer arithmetic only.
Blood Scale would stand as the cast conversion spell.
Blood Scale stands proposed today.
Chapter 5 of the cookbook covers the Hook XFL float family.
The chapter stands validated and stub-checked at 7 of 7.
The MPT amount form refuses in both directions by design.
Partial-payment delivered-amount handling stands as an adopted Reliable Transaction Submission requirement.
No machinery enforces that requirement yet.

### Network extensions, Xahau

Hookcraft stands on the Xahau testnet only.
Every install, fire, and read-back in the cookbook ran on that testnet.
The exsanguination map places the Xahau definitions delta in Batch D.
The delta stands unbuilt.
NetworkConfig stands filed as a design note for Batches B and C.
The struct stands unbuilt.
Blood Hookscan, Blood Imprint, Blood Memory, Blood Emission, Blood Reward, Blood Sentinel, Blood Forge, and Blood Lineage stand proposed.

### Capability policies

Blood Gate stands cast as the destination policy spell.
Gate tests pass 6 of 6.
The Python cross-check agrees under both fixture policies over a 20-URL corpus.
Every DENY names the rule that decided it.
The defaults fail closed.
Ribcage enforces a policy live on-chain.
The policy holds a per-transaction maximum, a destination allowlist, a daily cap in state, and a kill switch.
The stub check passes 17 of 17.
The live fire rolled back an over-max payment, an off-allowlist payment, and a past-cap payment, each with `tecHOOK_REJECTED`.
The Pulse enforces an intake policy live.
The stub check passes 15 of 15, and a stranger update rolled back with the message "not the keeper".
The Communion chapters record declared capability and enforced restriction as separate facts.
Blood Covenant stands inscribed as the flagship in the adoption record.
The Covenant build stands sequenced after Batch C and stands unbuilt.
Blood Ward, Blood Oath, and Blood Seal stand proposed.

### Hook compatibility

The cookbook holds 12 modules.
All 12 pass `hook_validate` on the public Xahau testnet.
Validator worst cases run from 53,824 instructions for Chapter 1 to 60,113 for Chapter 7.
The cap is 65,535 instructions.
7 modules stand live-fired.
The live-fired set is Chapter 3 at stub 7 of 7, Chapter 4 at stub 8 of 8, Chapter 7 at stub 6 of 6, Ribcage at stub 17 of 17, the Pulse at stub 15 of 15, Transfusion at stub 17 of 17, and the Bloodbank at stub 23 of 23.
5 modules stand validated and stub-checked only.
That set is Chapter 1 at 5 of 5, Chapter 2 at 4 of 4, Chapter 5 at 7 of 7, Chapter 6 at 4 of 4, and Chapter 8 at 3 of 3.
Transfusion reconciles its live splits to the drop, emission fees named.
The Bloodbank emitted its milestone thank-you live and read the counts back from state.
The shared policy core stands as a research direction in the adoption record.
Equivalence tests between an off-chain check and a Hook stand unbuilt.
The Offer Guard, the Time Vault, the Faucet Guard, the Invoice Gate, the Two-Key Rule, and the Heartbeat Vault stand unbuilt in the backlog.

## Signing and submission, stated once

Ed25519 signing glue agrees on 18 of 18 fields against xrpl-py.
Signatures and signed blobs match byte for byte.
The sign proof submitted a Blood signature over a real signing payload.
Transaction `B20E7001A6335AEEEC08857DE2B1CE9BF8ECD1E4E69BFBDF22B2921E9F1DE5BF` validated in ledger 792303 with result `tesSUCCESS`.
secp256k1 signing agrees on 40 of 40 fields against the Python stack.
The Ed25519 capstone validated as transaction `EBEB9BD78C3AD57A2B6A114AC1508637F3476A7F1FD027AC21FCD329E7594763` in ledger 793004.
The secp256k1 capstone validated as transaction `718C5F1309E210CFDE5A7D606657A9E8CCA8E34568E577039650DC2A1641D291` in ledger 793010.
Both capstones read `tesSUCCESS`, and both balances reconcile to the drop.
RIPEMD-160 agrees 9 of 9 against the published known-answer set and Python hashlib.
Payment serialization agrees 15 of 15 fields across 5 Payments before Batch A extended the form.
Every signing proof ran on testnet with fresh throwaway keys.
No mainnet proof exists.
The package stands lab-grade and unaudited, with no constant-time claim.
Reliable Transaction Submission discipline stands adopted as a named requirement.
An unknown outcome never triggers an automatic replacement payment.

## Where the book and the receipts disagree

This section states each disagreement in the open.
The matrix above follows the receipts in every case.

The blood-xrpl README names two oracle versions.
Pieces 1 to 5 cite xrpl-py 5.2.2 as the oracle.
The Batch A section cites xrpl-py 5.2.0 as the oracle throughout.
The matrix cites each count beside the version its own section names.
One README should hold one oracle version, and the fix stands owed.

The GRIMOIRE entry for Blood Presence says all nine cast spells stand in one presence.
The same entry reports a court scan of 9 of 9.
The first writing alone holds 14 cast spells, and the book holds 22.
The scan receipt predates the later casts.
The matrix does not carry the 9 of 9 scan as current coverage.

LEARNING-HUB.md says GRIMOIRE.md lists 30 spells.
`agents.json` holds 65 spells.
The hub line stands stale.

The README spell table lists 14 spells and marks each one verified.
`agents.json` holds 22 cast spells across three writings.
The table covers the first writing only.

GRIMOIRE.md closes the first writing with the words "The book is complete."
Later writings in the same file add 8 Communion casts and 28 Ledger spells.
The line stands as a historical closure of the first writing, not as a state of the book.

## The flags, closed

The oracle flag stands closed. The blood-xrpl README names both oracle eras at the head of its receipts. Pieces 1 to 5 keep xrpl-py 5.2.2, and Batch A keeps xrpl-py 5.2.0. The fix stands in blood-xrpl commit `f517ca60eb6bcdf5217dba7be8ec29386cf9a729`.

The Presence flag stands closed. The GRIMOIRE entry dates the court scan to 2026-12-25 and names the scan a historical reading. The entry no longer presents the scan as current. The fix stands in grimoire commit `35d0be9c4bb67aa961ba25e87c905dd73850311f`.

The hub flag stands closed. LEARNING-HUB.md holds the true count of 65 spells, and the line carries its date. The fix stands in grimoire commit `35d0be9c4bb67aa961ba25e87c905dd73850311f`.

The README flag stands closed. The spell table stands scoped to the first writing. A pointer line names `GRIMOIRE.md` and `agents.json` as the full census. The fix stands in grimoire commit `35d0be9c4bb67aa961ba25e87c905dd73850311f`.

The closure flag stands closed. The closing section and the Will of the Necropolis entry name the first writing only. The historical sentence keeps its sense, and its scope stands named. The fix stands in grimoire commit `35d0be9c4bb67aa961ba25e87c905dd73850311f`.

*Agents bound by Blood.*
