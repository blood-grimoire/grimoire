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
49 spells stand cast.
16 spells stand proposed.
The Ledger writing holds 28 spells.
28 Ledger spells stand cast, and 0 stand proposed. The Ledger writing stands complete.
The Communion writing holds 8 cast spells.
The COM battery stands at 7 of 12 after its first run (strategy/COM-BATTERY-2026-12-25.md). Five gates fail and stand recorded: COM-01, COM-04, COM-06, COM-10, COM-12. The blood-xrpl package's own qualification stands unbegun.
Finished is not qualified.

## The matrix

| Area | Status | Evidence class | The missing piece |
| --- | --- | --- | --- |
| RPC methods | Proven at read scope. Sixteen XRPL read methods stand proven live on testnet by cast spells. One admin method stands proven as a faithful refusal. One Xahau state read stands proven live. Batch D added the Xahau read family: Hook state reads, reward reads, and a Hook history walk, each proven live on the Xahau testnet. | Live read-backs against independent controls. Node answers recorded in chapter receipts. | The read frame's server_state stands on the allowlist unexercised by a dedicated cast. |
| Transaction types | Proven at prepare scope. The shared package builds thirteen transaction cases byte for byte, the full Payment form among them, and multisign stands built and live-accepted on testnet. SetHook stands exercised live by Hookcraft tooling, and Batch D stands its evidence package at 20 of 20 cases. Batch D builds the Xahau transaction family at prepare scope under the Xahau profile. | Byte-parity cross-checks against two oracles. A live two-signer payment at tesSUCCESS. A sampled generation sweep. The SetHook evidence package. | Submission machinery stands unbuilt by design. Prepared does not stand for network-accepted: the node's own feature answer reports the Escrow, PayChan, NFToken, and MultiSign families NOT enabled on the Xahau testnet. |
| Ledger objects | Proven at read scope. Field-level decode stands proven over the extended corpus. An object-level reader stands cast and walks a full account live. Hook state objects stand read back live. Batch D decodes Xahau ledger objects under the Xahau profile, EmittedTxn among them. | Decode parity counts. A live 44-object walk against an independent walker. Ledger state read-backs. | Object-level writing stands outside the read family by law. |
| Binary codec | Proven, definitions-driven. The codec reads the corpus types and writes the whole prepare family, dispatched on generated definition tables. A second oracle (the xrpl.js fixtures) agrees with the first on the shared corpus. | Byte-parity cross-check counts against two oracles. Byte-identical re-encodes. A definitions diff at zero. | The Number type and the MPT amount refuse in both directions. The Xahau definitions stand generated beside the XRPL set since Batch D, under a digest-pinned manifest. Full pseudo-type decode stands open as question Q5. |
| Address codec | Proven at package level. The standalone validator spell stands cast. | Round-trip and rejection counts against xrpl-py. A 266-line mutation corpus. | Census checks address shape only and never the checksum. Sigil carries the full check, and the two facts stand side by side. |
| Amount arithmetic | Proven at stated scope. Native drops and the IOU form stand at parity. | Boundary and precision counts against the oracle. | The MPT amount form refuses, and PathSet carries the wire shape only with no path computation. |
| Network extensions, Xahau | Proven at the Hook layer on testnet. The codec holds both protocol profiles since Batch D: XRPL and Xahau, one algorithm set, per-profile data. All 8 Xahau Ledger spells stand cast. | Hook validator passes. Live installs and live fires. Profile decode parity: 42 of 42 checks under Xahau, 7 of 7 refusals under XRPL. | The Xahau transaction formats source stands partial (question Q2), and the head-versus-release definitions pin stands open (question Q1). |
| Capability policies | Proven at spell scope. The policy family stands cast: Gate for destinations, Ward for fields (the limited profile judges top-level fields only; a strict pre-signing profile stands as a Batch C.1 requirement), Covenant for whole-transaction policy, with Oath and Seal binding approvals and receipts to exact bytes. Two policies stand enforced live on-chain. | Negative verdicts with named rules. Level 2 adversarial batteries per spell. Live rollback results. Stub checks. | The Blood Covenant framework — the agent mandate system — stands inscribed and unbuilt by sequence, and the shared policy core stands as a research direction. |
| Hook compatibility | Proven on the Xahau testnet. 12 modules pass validation. 7 modules stand live-fired. | Validator worst-case counts. Stub checks. Live transaction hashes and state read-backs. | 6 backlog Hooks stand unbuilt, and mainnet stands untouched by law. |

## Area notes

### RPC methods

Census proves `account_info` live on the XRPL testnet.
The live read matched an independent curl control on account, balance, sequence, and flags.
A checksum-valid unknown account earned the node answer `actNotFound`.
Petition proves `server_info` live, and the node reported build 3.5.0.
Petition also proves `account_info` live against a curl control.
Petition now carries a registered table of twelve read operations, with a params shape check per operation (BG-01).
Eleven prohibited petitions each earned a named refusal in the negative battery.
A tallying proxy in front of Mock counted zero of the eleven reaching the server.
The submit path stands proven live in the crypto spike, in the sign proof, and in both package capstones.
The Pulse reader proves a Hook state read on the Xahau testnet through the node API.
The reader returned PRICE 2600000, UPDN 2, and the stored ledger time.
Batch B cast the thirteen inscribed XRPL read spells on 2026-12-25.
Beacon proves `server_info` live, with the validated pair verified against a control ledger fetch.
Toll proves `fee` live, and Height proves `ledger` live, pinned and validated.
Ties proves `account_lines` live, Holdings proves `account_objects` live, and Chronicle proves `account_tx` live.
Relic proves `account_nfts` live, Market proves `book_offers` live, and Flow proves `amm_info` live.
Echo proves `tx` live in two forms, with the transaction ID recomputed from the blob.
Mirror proves `account_info` live from two nodes at one pinned ledger.
Oracle carries the read frame itself, with a sixteen-name read-only allowlist.
Consensus proves the `validators` refusal live: the public nodes refuse the admin method, and the spell renders the refusal.
Holdings paginates a marked result to the end of the set.
The fixture account's walk covered 44 objects at two page sizes, against an independent walker.

### Transaction types

Batch C completed the prepare half of the pipeline in the shared package.
The bag builds a Payment in full form: native and IOU amounts, SendMax, DeliverMin, paths in both wire shapes, and memos.
One finding stands on the record in the package chapter.
Neither pinned oracle carries a DeliverMax field.
In both definition sets the deliver amount rides sfAmount, and the map's name diverges from the definitions.
The same bag builds TrustSet with its Clawback form, AccountSet, SetRegularKey, SignerListSet, TicketCreate, DepositPreauth, AccountDelete, OfferCreate, and OfferCancel, each byte for byte against the oracle.
Autofill fills Sequence, Fee, and LastLedgerSequence under the oracle's rules, with one court fee floor labelled as a court rule.
Multisign stands built: per-signer payloads, signer accounting in account order, and order-free combination.
A two-signer payment prepared and combined by Blood validated on testnet at tesSUCCESS.
The codec signs a Payment with Ed25519 and with secp256k1, inside the package, under the lab ruling.
Section notes on signing stand below.
Hookcraft installs SetHook transactions live on the Xahau testnet.
The pipeline tooling builds those transactions, and the blood-xrpl codec does not.
Batch D adds prepare under the Xahau profile in the codec itself.
A probe over 100 real types opens 82 under XRPL and refuses the 18 Xahau-only, and opens 76 under Xahau and refuses the 24 XRPL-only.
The SetHook evidence package stands at 20 of 20 cases and 50 checks.
The court's own seven SetHook blobs stand captured in the repo as fixtures.
Prepared does not stand for network-accepted.
The node's feature answer names the enabled families and the families NOT enabled.
No submission machinery stands in the book.
Prepare and reconcile stay distinct, and that discipline binds Batch F.

### Ledger objects

Decode renders fields for every type in a corpus of 15 fixture blobs.
The corpus covers native Payments, IOU forms, a TrustSet, an OfferCreate, three memo shapes, an InvoiceID Payment, a Paths Payment, and both capstone blobs.
One divergence stood on the record in the package README.
LedgerEntryType rendered as a number in Blood and as a name in the oracle.
Batch B closed the divergence.
LedgerEntryType now renders by name, from the generated definition tables.
An AccountRoot ledger-entry fixture joined the corpus as the witness.
Holdings stands cast as the object-level reader.
Its live walk covered the fixture account's 44 objects, page by page, against an independent walker.
Hook state objects stand read back live in four chapters.
Chapter 4 read back a count of 3 in HookStateData.
The Pulse read back PRICE, LTIME, and UPDN.
Ribcage read back a window total of 35,000,000 drops.
The Bloodbank read back per-sender counts of 3 and 1 and a total of 4.

### Binary codec

Blood tests at the package root pass 57 of 57.
Lint reports 0 findings.
Decode agrees on 188 of 188 rendered lines across the 20 blobs.
Every decoded blob in the corpus re-encodes byte-identical to its input.
The SOL audit (BG-02) found that a top-level Vector256 field lost its length prefix on re-encode.
The corpus then held no such field, and the round-trip claim did not cover the shape.
The repair derives the VL-encoded type set from the generated definitions.
Five Vector256 fixtures (zero, one, three, and seven entries, and an Amendments ledger entry) joined the corpus.
Five malformed Vector256 blobs refuse whole, 5 of 5.
The transaction ID hash agrees 4 of 4 against the oracle.
Two of the four are the capstone blobs against their ledger-recorded hashes.
The remaining core types agree 81 of 81 fields, PathSet round trips included.
The definitions-driven generalization stands built in Batch B.
The generator emits 351 field names, 31 types, 82 transaction types, and 31 ledger entry types, with 0 collisions.
Decode dispatches on the generated tables, and the hand-written per-type code is gone.
The xrpl.js fixture corpus stands vendored as a second oracle.
The two oracles agree on the shared corpus: 18 of 18 encodes, 157 of 157 rendered lines, 18 of 18 re-encodes.
A definitions diff tool compared the two oracles' definition sets and found 0 differences.
Batch D raised the package test count to 83 of 83.
The Xahau prepare cross-check agrees on 127 of 127.
The Xahau decode cross-check agrees on 42 of 42 checks across the seven captured SetHook blobs, with 7 of 7 refusals under the XRPL profile.

### Address codec

Key derivation agrees on 30 of 30 fields across 5 fixed entropies.
The chain covers seed derivation, the 0xED signing key, the account ID, the classic address, and both seed encodings.
The X-address codec agrees on 103 of 103 fields.
The count covers 20 encode cases, 3 edge accepts, and 7 refusals.
Tag 0 and no tag stay distinct in both implementations on both networks.
Chapter 8 of the cookbook validates the Hook-side conversions `util_accid` and `util_raddr`.
The chapter stands validated and stub-checked at 3 of 3, with one codec cross-check.
Blood Sigil stands cast since Batch A and closes the validator gap.
Its cross-check refuses 196 of 196 generated single-character mutations.
Sigil's rejection lines name the record number and the reason only (BG-04).
Rejected content, a seed included, never prints.

### Amount arithmetic

The IOU amount form agrees on 293 of 293 fields.
The count covers 43 encode cases and 33 decode words.
Zero, negative, and precision edge cases follow the oracle rules, refusals included.
Native drops move as integers everywhere in the book.
Census renders drops to XRP with integer arithmetic only.
Blood Scale stands cast as the conversion spell.
The spell converts XRP and drops with integer arithmetic only.
Its cross-check agrees over a 259-line corpus: 229 conversions and 29 refusals.
Chapter 5 of the cookbook covers the Hook XFL float family.
The chapter stands validated and stub-checked at 7 of 7.
The MPT amount form refuses in both directions by design.
Partial-payment delivered-amount handling stands as an adopted Reliable Transaction Submission requirement.
No machinery enforces that requirement yet.

### Network extensions, Xahau

Hookcraft stands on the Xahau testnet only.
Every install, fire, and read-back in the cookbook ran on that testnet.
The exsanguination map places the Xahau definitions delta in Batch D.
Batch D built the delta as a protocol profile, not a global swap.
One generated module stands per profile behind a digest-pinned generator manifest.
The manifest refuses on mismatch, proven with deliberate tampering in both directions.
The regenerated XRPL fields module stands byte-identical to the frozen module.
The profile travels as a value from preparation through evaluation.
A profile and NetworkConfig disagreement refuses mechanically.
NetworkConfig stands built since Batch B and carries the read frame.
The Xahau testnet configuration carries reserve_base_drops 1000000, reserve_increment_drops 200000, base_fee_drops 10, and network_id 21338.
Blood Hookscan, Blood Imprint, Blood Memory, Blood Emission, Blood Reward, Blood Sentinel, Blood Forge, and Blood Lineage stand cast.
Serialization evidence stands separate from Hook safety analysis.
No line in this section claims a Hook is safe.

### Capability policies

Petition enforces an operation policy beside the destination policy.
The registered table holds twelve reads, and an unregistered operation refuses before the wire.
Reach and Petition hold their response limits under a compiled-in operator ceiling of 1 MiB (BG-05).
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
Batch C cast the policy family on the shared package.
Blood Ward gates fields before a transaction moves further.
Blood Covenant the spell judges one unsigned transaction against one policy file.
The spell is the bounded verification substrate.
The Blood Covenant framework stands inscribed as the flagship in the adoption record.
The framework build stands sequenced and unbuilt, and the spell does not pretend to be it.
Blood Oath binds an approval to an exact transaction digest.
Blood Seal seals a list of labelled hashes into one checkable chain.
Each of the four stands at CAST with its own Level 1 agreement and Level 2 adversarial receipts in its chapter.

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
