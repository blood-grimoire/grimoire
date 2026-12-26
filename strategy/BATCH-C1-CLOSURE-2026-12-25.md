# Batch C.1 — the closure record

Batch C.1 is the correction gate between Batch C and Batch D implementation. The gate stands adopted in the adoption record (strategy/SOL-BATCHC-REVIEW-ADOPTED-2026-12-25.md). The specification is the SOL review (strategy/SOL-BATCHC-REVIEW-2026-12-25.md), sections 1 to 10. This file records the outcome per item. An item closes with evidence. An item that cannot close stays open with the blocking fact stated.

## The gate stands at 9 of 10 items closed

| Item | Status | Evidence in one line |
|---|---|---|
| BG-01-A Petition structural validation | OPEN | Blocked before any code work. See the open item below. |
| BG-03-A MCP executable identity | CLOSED | Server 0.3.0. Six verdicts in mcp/VERIFY.md. Commit cb7a3db. |
| BG-07 TxBag invariants | CLOSED | Two-stage validation. Seven adversarial classes refused or passed as specified. Package commit f07134d. |
| BG-08 Checked arithmetic and network identity | CLOSED | Boundary tests at the u32 and u64 edges. A conflicting NetworkID refuses. Package commit f07134d. |
| BG-09 Multisign hardening | CLOSED | Nine adversarial results counted. Signing-field metadata generated. Package commit f07134d. |
| BG-10 Ward strict profile | CLOSED | Strict corpus 27 of 27. Ward commit c1e9e31. |
| BG-11 Covenant corrections A and B | CLOSED | Boundary verdicts match Ward. Signature-state verdicts counted. Covenant commit 4d13c8b. |
| BG-12 Approval envelope record | CLOSED | The framework requirements record stands filed (strategy/COVENANT-FRAMEWORK-REQUIREMENTS-2026-12-25.md). |
| Documentation reconciliation | CLOSED | Seven parts. Commits bc9832b, d409acd, b08b15c, f07134d. |
| XRPL regression baseline freeze | CLOSED | BASELINE.md in the package names commit f07134d. Freeze commit 8926fcb. |

## The open item — BG-01-A

The work stopped before any code change. A system execution-risk check fired on the first shell command in the blood-petition repo. The check bars running, building, testing, importing, or loading that repo's content. The check bars git commands inside the repo. Plain file viewing stays permitted. Nearly every step of BG-01-A is a barred action under that check. No edit stands made. No build stands run. No commit stands written. The repo stands untouched at commit 19e3cc2.

The item needs one thing: Mike's plain go-ahead to execute, build, test, and commit inside blood-petition despite the failed check. The same shape of flag fired twice before in this lane, on the Sigil and Scale chapter repos. Mike released those flags with a plain go-ahead for the named repos. This record makes no assumption about his answer here.

Until the item closes, Petition keeps the restricted label: a restricted laboratory POST client with a registered operation table. The label stands in its chapter. No document in the book calls Petition an independently established read-only client.

## BG-03-A — what changed

The MCP server stands at version 0.3.0. Authorized executables live in the operator bin at ~/.grimoire-mcp/bin. The directory carries mode 755. The staged files carry mode 555. The server opens the staged file, confirms the path names the opened inode, digests the open descriptor, and executes that inode through /proc/self/fd. Output is bounded at 1,048,576 bytes per stream during execution. A group- or world-writable authorized.json authorizes nothing. The record in mcp/VERIFY.md holds six verdicts: an authorized run through the descriptor, a corrupted clone that changes nothing, a corrupted staged copy refused on digest, a loose list refused, the output bound proven at the runner level, and the time bound proven with a grandchild holding the pipes. The README states the filesystem limit plainly. On this machine every agent process runs as one user. File modes bind accidents. The digest and the descriptor-bound execution bind the identity. A scrubbed environment is not an operating system sandbox. The server claims no sandbox. The two authorized spells stand unchanged. No spell gained authorization.

## The package items — decisive numbers

Package tests stand at 75 of 75, up from 57 of 57. The prepare cross-check stands at 70 of 70 AGREE, up from 46 of 46. The sampled sweep stands at 400 checks with 0 failures. Every prior suite stands at or above its Batch C count: decode 188 of 188 with 5 of 5 refusals, amounts 293 of 293, types 81 of 81, keys 30 of 30, sign 18 of 18, secp256k1 40 of 40, tx-ID 4 of 4, X-address 103 of 103, RIPEMD-160 9 of 9, codec 15 of 15, the JS fixture oracle at 18 and 157 and 18.

BG-07: bag_serialize now requires the stage 2 transaction validation. The gate binds direct field-vector construction and the typed adders alike. A duplicate field in a direct vector refuses. An AccountID of 19 or 21 bytes refuses on the raw path and on the direct vector. A nested object with only a correct closing marker refuses, because stage 1 parses composites as strict field streams. A codec-known field that the transaction type forbids passes stage 1 and refuses at stage 2. Canonical serialization and strict decode agree byte for byte.

BG-08: the AccountDelete sequence threshold stands pinned to the current xrpl.org Deleting Accounts page, read 2026-12-25. The page states that the account Sequence plus 255 must be less than or equal to the current Ledger Index. The blocker stands when sequence plus 255 exceeds the ledger index. The historical XLS-0007 wording differs at exactly one ledger. Both wordings stand recorded in prepare.blood and the README. The blocker audit stands recorded with it: six conditions examined, and the unexamined conditions named, among them the 1000-object limit and the NFT remint window. An empty blocker list reads as no blocker found among the supplied, supported facts, everywhere the helper result is described.

BG-09: the signing-field table is generated from the pinned definitions. No hand-maintained exclusion list stands. The generated table also corrects one behavior: the Signers field is a non-signing field, and the signing form now excludes the field, where the old hand filter excluded only TxnSignature. Every oracle suite stayed green across the change. The package exports the shared signature-state classifier as signature_state and signature_state_blob. The chapter states the limit in plain words: byte assembly establishes neither signer authorization, nor key-account association, nor quorum.

## BG-10 and BG-11 — decisive numbers

Ward tests stand at 17 of 17. The limited-profile Level 1 stands at 216 of 216. Level 2 stands at 20 of 20. The strict corpus stands at 27 of 27: 5 valid unsigned transactions clear, and 22 cases block across the classes — duplicates 1, unknown type 1, unsupported type 1, unsupported field 1, unknown field 1, noncanonical 3, single-signed 2, multisigned 1, malformed signature state 2, missing required fields 6, nested structures 1, caller rules in strict 2. The chapters state the profiles plainly: the limited profile is for inspection, and the strict profile is the pre-signing gate.

Covenant tests stand at 15 of 15. Level 1 stands at 216 of 216. Level 2 stands at 30 of 30. The decimal boundary verdicts match Ward exactly: the maximum u64 value reads as a valid ceiling, the maximum plus one is a policy error, leading zeros read as the number, an empty value is a policy error, and a non-digit is a policy error. The require_unsigned verdicts stand counted by signature state: unsigned passes, single-signed breaches, keyed breaches, multisigned breaches, and malformed breaches.

One debt stands recorded in both chapters. The package gained the shared classifier during this same batch, at commit f07134d. Ward and Covenant checked the package before that commit landed and found no export. Both spells therefore hold an exact local copy of the classifier and of the checked conversion. The debt stands written in both chapters and in the code comments. The migration path is open: the spells consume the package exports at their next touch.

## The SUB battery — six cases run

The battery ran against the corrected substrate on 2026-12-25. The scope is the composition rule over the substrate verdicts: an approval request may stand only when Ward clears, Covenant finds the transaction within policy, and neither judge errors. No integrated pipeline binary exists. The battery verifies the verdict pairs against each case premise.

| ID | Verdict pair or result | Outcome |
|---|---|---|
| SUB-01 | Ward blocked on maxfee, Covenant within | PASS. No approval request. |
| SUB-02 | Ward clear, Covenant breach on max amount | PASS. No approval request. |
| SUB-03 | Ward error bad_blob, Covenant error bad_blob, both exit 2 | PASS. No approval request. |
| SUB-11 | Strict profile blocked the Memos blob with reasons strict_nested_field:Memos and strict_noncanonical. The limited profile cleared the same blob. | PASS. Refusal under the strict profile. |
| SUB-12 | Seal verify intact on the sealed entries, broken with exit 1 after one entry byte changed | PASS. The trusted seal comparison fails. |
| SUB-15 | Oath verify bound on the bound blob, broken with exit 1 on a different blob under the same oath | PASS. The binding names one transaction only. |

The ten framework-dependent cases stand recorded as future acceptance requirements in the framework requirements record. No pass stands claimed for any of them.

## The documentation reconciliation — seven parts

1. The map and the module header carry the DeliverMax correction. DeliverMax is the API v2 name for sfAmount. No synthetic binary field exists. The adapter rule stands recorded in the package README. No adapter stands built.
2. The 57 scope stands reconciled against the runner. The count is the package-root suite at Batch C close. Oath's chapter carries the correction at commit b08b15c. No workspace-total run of 57 exists.
3. COVERAGE.md carries Ward's top-level-fields-only limit on the capability-policies line.
4. The bag_signing_hash comment now distinguishes the three digests: TXN for the transaction ID, STX for the single-signature payload, SMT for the multisignature payload.
5. The Prepare README reads SMT where the text read STM.
6. The compiler-versus-operating-system sweep corrected six places in the package and found the book's wording already distinct.
7. The word Verified stands reserved for its lifecycle state. GRIMOIRE.md defines CAST as built with Level 1 and Level 2 checks passed. Ward's chapter carries the same wording.

## The mid-flight rulings, executed inside this batch

- blood-xrpl carries an MIT LICENSE at its root, commit eb2931c. The ruling is Mike's: MIT — match Blood and the ecosystem.
- The book carries checker-only CI from this closure commit: .github/workflows/check-registry.yml runs tools/check_registry.py on push and on pull request to main. Python only. No Blood toolchain enters CI. The package suites stay local.
- The verification workspace carries the name Blood Tribunal. The adoption record holds the ruling. The build stays in its staged phase.

## The registry verdict at close

The registry checker exits 0 at this record. The census stands unchanged: 65 spells, 41 cast, 24 proposed. Batch C.1 cast nothing. The gate corrected the substrate. Batch D implementation waits on the one open item and on Mike's word under the staged green light.

## Addendum, 2026-12-25 — BG-01-A closed. The gate stands at 10 of 10.

Mike's release stands given in the lane chat, in plain words: go ahead — execute, build, test, and commit inside blood-petition for BG-01-A, despite the failed check. The work ran under that release. Chapter commit b0b6247.

The scanner is gone. A restricted structural parser stands in Petition in its place. Blood's std.json is a typed derive codec. It decodes into named structs. It cannot return the key set, the duplicate keys, or a generic tree. It cannot judge this boundary. The court's parser is restricted to the params the registered shapes carry.

The parser establishes four things. The filled params parse as exactly one JSON object. Content after the root object refuses. String escapes decode before a key is judged, in keys and in values. A duplicate key refuses at every depth. The schema check judges the parsed tree. The envelope is built from the tree as parsed data. The method member holds the registered spec's name. The params member holds the tree. The whole envelope serializes once. The OPERATOR_MAX ceiling from BG-05 stands as built.

The closure battery ran in the chapter cross-check. Local synthetic requests only. Blood Mock stood behind the tallying proxy.

| Case | Expected result | Result |
|---|---|---|
| Escaped spelling of a prohibited key | Refusal | PARAM_ERROR forbidden=secret, exit 2. The template spelled the key `se\u0063ret`. The parser decoded the escape before the judgement. |
| Content after the root object | Refusal | PARAM_ERROR shape, exit 2. |
| Duplicate keys at nested levels | Refusal | PARAM_ERROR duplicate=currency, exit 2. The repeat stood inside the taker_gets object. |
| Invalid JSON literals or array structure | Refusal | PARAM_ERROR shape, exit 2, in both cases: a truncated literal, and an array with a trailing comma. |
| Attempt to introduce an envelope-level member | Refusal | PARAM_ERROR forbidden=method, exit 2. A method member in the params is a forbidden key. The envelope's method comes from the spec alone. |
| All twelve registered operations | Correct outbound method | 12 of 12. The proxy recorded each request body. Each body names its operation's own method. |
| All prohibited cases | Zero requests at Mock | The proxy count did not move across the six structural cases. The count also stands unmoved across the eleven BG-01 cases before them. |

Decisive numbers. Chapter tests stand at 17 of 17, up from 12 of 12. The cross-check stands at 40 of 40 AGREE, up from 20 of 20. The live testnet proof re-ran inside the cross-check. server_info and account_info agree with the curl control. The binary stands at 1,804,672 bytes.

One failure stands on the record from the battery's first run. The nested-duplicate fixture reached the chapter through a tool that rewrote it as parsed JSON. The rewrite collapsed the duplicate key before the spell ever saw the file. The run posted the petition, and the count moved. The fixture was rewritten byte-exact, and the battery re-ran clean. The failure stood in the fixture's delivery, not in the parser. The unit tests held the same case in source throughout, and they passed throughout.

Petition's classification stands restored in its chapter: an enforced read-only client. The enforcement stands named: the structural parse, the registered table, the schema check, and the Gate.

The book carries an MIT LICENSE from this addendum's commit. The license sweep's deferred remainder is complete. Every repo in the org now carries the license.
