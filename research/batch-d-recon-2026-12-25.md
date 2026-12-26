# Batch D Reconnaissance — 2026-12-25

## Standing of this document

This document is research and design only.
No implementation stands authorized by this document.
No definitions code stands written by this document.
No spell changes by this document.
The authority for the reconnaissance is the SOL Batch C review at section 8.
That review rules Batch D reconnaissance GO.
That review holds Batch D implementation behind the C.1 gate.
Mike adopted the leans and set staged green lights on 2026-12-25.
The scope source is the Batch D section of the exsanguination map.
This document corrects the map where the sources disagree with it.
Section 8 lists every correction in one place.

## 1. The Xahau definitions source

The authoritative Xahau definitions live in the Xahau monorepo.
The repo is `Xahau/xahau.js` on GitHub.
The package is `xahau-binary-codec`.
The file is `packages/xahau-binary-codec/src/enums/definitions.json`.
The default branch is `main-xahau`.
The examined head commit is `5b8e3904aaa69e0b115fc7a4f1207f67bc94f5b7`.
The head commit date is 2026-12-09.
The retrieval date is 2026-12-25 Pacific, 2026-12-26 UTC.
The examined file holds 78,237 bytes.
The SHA-256 of the examined file is `7134778d8fc8022cd3d67a284f820f0a420d4129cb44a4e6aee61015b545243d`.
The file carries an embedded definitions hash.
The embedded hash is `AA69AADBA31B840D428278BD98D5EE663F05659AE7E62B713A53471E424476C9`.
The file names the native currency code `XAH`.

The current release line is `xahau@4.3.0`.
The release date is 2026-11-09.
The release codec tag is `xahau-binary-codec@2.3.1`.
The release definitions file holds 77,688 bytes.
The SHA-256 of the release definitions file is `418c0702efdaec8ee2636c3918a48cb9086c2c01debdae16ccf7034959f02d5c`.
The head definitions and the release definitions differ.
The head file is 549 bytes larger.
A pin must name one of the two.
Section 4 records the choice as open question Q1.

One process note stands on the record.
The shallow clone of the repo tripped an execution-risk flag on this machine.
This pass processed the definitions file as data only.
The pass computed a hash and parsed JSON.
The pass ran no code from the clone.
The pass ran no git command inside the clone after the flag.
Repo identity facts in this section come from the GitHub API, not from the clone.

## 2. The delta against the XRPL definitions

The XRPL comparison source is the xrpl-py 5.2.0 definitions.
The generator consumes that source today.
The XRPL file holds 138,515 bytes.
The SHA-256 of the XRPL file is `dbd5c60a3b0fffa6c88a71414c5a0e8225192c90161886fe552d70f17e8cf2ff`.
The embedded XRPL definitions hash is `0F89957938A9185335A2ACD799EDDF3965F349E2E482A0CDD97094A1E4DB9FE7`.

### Counts

| Table | XRPL | Xahau |
| --- | --- | --- |
| Serialized types | 31 | 29 |
| Field definitions | 361 | 350 |
| Transaction types | 83 | 77 |
| Ledger entry types | 32 | 38 |
| Transaction results | 195 | 201 |

### Transaction types only in Xahau

The Xahau definitions add 18 transaction types.
The map said 16.
The count from the definitions is 18.

| Type | Code | Family |
| --- | --- | --- |
| SetHook | 22 | Hooks install |
| Invoke | 99 | Hooks call |
| Import | 97 | Burn proof import |
| ClaimReward | 98 | Reward claim |
| CronSet | 93 | Scheduling |
| SetRemarks | 94 | Annotation |
| Remit | 95 | Native transfer |
| SetManifest | Xahau only | Manifest |
| URITokenMint | 45 | URIToken |
| URITokenBurn | Xahau only | URIToken |
| URITokenBuy | Xahau only | URIToken |
| URITokenCreateSellOffer | Xahau only | URIToken |
| URITokenCancelSellOffer | Xahau only | URIToken |
| Cron | pseudo | Scheduling |
| EmitFailure | pseudo | Emission |
| Entropy | pseudo | Randomness |
| GenesisMint | pseudo | Genesis |
| UNLReport | pseudo | Validator reporting |

### Transaction types only in XRPL

The XRPL definitions hold 24 types the Xahau definitions lack.
The Vault family contributes 5 types.
The Loan family contributes 6 types.
The LoanBroker family contributes 4 types.
The ConfidentialMPT family contributes 5 types.
The Batch type contributes 1 type.
The Sponsorship family contributes 2 types.
DelegateSet contributes 1 type.
A Xahau profile must refuse these types by absence, not by a blocklist.

### Shared types with different codes

This is the largest serialization fact in the delta.
59 transaction types stand in both definitions by name.
23 of the 59 carry a different type code in Xahau.
The shift is a uniform plus 9 across one block.
The block holds the XChain family, Credential, DID, Oracle, MPToken, and PermissionedDomain types.
Examples stand below.

| Type | XRPL code | Xahau code |
| --- | --- | --- |
| XChainCreateClaimID | 41 | 50 |
| DIDSet | 49 | 58 |
| OracleSet | 51 | 60 |
| MPTokenIssuanceCreate | 54 | 63 |
| CredentialCreate | 58 | 67 |
| NFTokenModify | 61 | 70 |
| PermissionedDomainSet | 62 | 71 |

A shared algorithm must read every type code from the active profile.
A type name alone does not identify a wire code across profiles.
XRPL assigns no transaction type to codes 22, 93, or 99.
A SetHook, CronSet, or Invoke blob under the XRPL profile hits an unassigned code.
The XRPL profile refuses by construction.

### Fields

91 field names stand only in Xahau.
The Hook and Emit families dominate the list.
The Xahau definitions name 46 fields in the Hook and Emit families.
Examples are Hooks, Hook, HookHash, HookOn, HookNamespace, HookParameters, HookParameter, HookParameterName, HookParameterValue, HookGrants, HookStateKey, HookStateData, EmitDetails, EmittedTxn, and EmittedTxnID.
102 field names stand only in XRPL.
The Vault, Loan, and ConfidentialMPT families dominate that list.
14 shared fields differ in field code or in a flag.
ObjectID carries field code 41 in XRPL and 14 in Xahau.
AMMID carries field code 14 in XRPL and 15 in Xahau.
CredentialIDs, DIDDocument, MPTokenMetadata, DomainID, Provider, AssetClass, Data, and LedgerFixType each shift by one or more.
ObjectEndMarker, ArrayEndMarker, and Generic carry `isSerialized` true in XRPL and false in Xahau.
A field code is profile data.
No field code may live in shared code as a literal.

### Types

The Xahau definitions lack the Int32 type.
The Xahau definitions lack the Int64 type.
No Xahau field references Int32 or Int64 as its type.
The absence is clean, not a dangling reference.
The court codec implements Int32 today from Batch A.
A Xahau profile must not emit an Int32 or Int64 wire table.
The variable-length type set is identical in both definitions.
The set is AccountID, Blob, and Vector256.
The BG-02 fixtures carry into Batch D unchanged, as SOL section 8 requires by way of section 1.

### Ledger entry types

11 ledger entry types stand only in Xahau.
The list is AppLoader, Cron, EmittedTxn, Hook, HookDefinition, HookState, ImportVLSequence, Manifest, Random, UNLReport, and URIToken.
5 ledger entry types stand only in XRPL.
The list is Delegate, Loan, LoanBroker, Sponsorship, and Vault.
The DID ledger entry type changes code.
DID carries code 73 in XRPL and code 141 in Xahau.
Ledger entry decode is profile-keyed, same as transaction decode.

### A shape difference in the source files

The xrpl-py definitions carry TRANSACTION_FORMATS.
The xrpl-py definitions carry LEDGER_ENTRY_FORMATS.
The Xahau JSON carries neither table.
The generator today consumes the xrpl-py Python module.
The Xahau generator input is a bare JSON file with no formats table.
Required-field validation for Xahau transactions needs a formats source from elsewhere.
Section 4 records the gap as open question Q2.

## 3. Oracle verdicts for the Xahau surface

### xahau-py

The map claim stands partly corrected.
The repo is `Xahau/xahau-py` on GitHub.
The PyPI release is 3.0.0.
The release date is 2024-10-09.
The repo head commit date is 2024-10-09.
The code stands unchanged since that date.
The definitions in xahau-py name 44 transaction types.
41 of the 44 stand in the xahau.js head definitions.
Zero of the 41 shared types disagree on type code.
SetHook carries code 22 in both.
Invoke carries code 99 in both.
Remit carries code 95 in both, so xahau-py does cover Remit.
The map said xahau-py predates Remit maturity.
The definitions check does not support that claim.
xahau-py lacks 36 types that xahau.js head carries.
CronSet and SetRemarks stand among the missing.
Verdict: xahau-py is a valid second oracle for the older Xahau surface.
The valid surface is SetHook, Invoke, Remit, Import, ClaimReward, and the URIToken family, plus the shared XRPL base.
xahau-py is blind to Cron, Remarks, Manifest, and every later addition.
A Batch D cross-check may cite xahau-py only inside its valid surface.

### xahau.js fixtures

The xahau.js codec ships test fixtures in its repo.
The fixtures are the primary oracle for the post-2024 surface.
A fixture oracle costs more than a live parity oracle.
The map already prices that cost.
Verdict: fit as the primary oracle for CronSet, SetRemarks, and SetManifest serialization.
The fit holds only with the pin from open question Q1.

### Xahau testnet ledger history

Real validated transactions are a decode oracle.
The court holds its own SetHook transactions on Xahau testnet.
Section 5 names them.
Verdict: fit for decode agreement on real blobs.
The fit does not cover constructed refusal cases.
Refusal cases need the definitions and the fixture oracle.

### Xahau documentation examples

The Xahau docs and the Hooks docs carry example payloads.
Examples are illustrative, not generated by the codec.
Verdict: fit for field-shape orientation only.
No agreement claim may rest on a docs example.

## 4. The profile architecture design

This section is design.
SOL section 8.1 sets the requirement.
Distinct immutable protocol profiles replace any global definitions swap.
Each profile identifies its upstream source revision and its definitions digest.
Profile selection stays explicit wherever network-specific interpretation occurs.
No mutable global selection may change between preparation, policy evaluation, approval, and signing.

### The package as it stands

The package holds one generated definitions file.
The file is `fields.blood`.
The generator is `crosscheck/gen_fields.py`.
The generator reads the xrpl-py Python module.
The generated file declares one namespace, `xrpl`.
The decoder, the prepare layer, and the signing glue consult the generated tables.
The read frame carries a `NetworkConfig` struct per network.
The struct holds network ID, address version, reserve and fee defaults, and a default node.
The XRPL testnet constructor carries real values.
The Xahau testnet constructor carries the network ID and zeros for reserve and fee.
Section 6 fills the zeros from a live read-back.

### Where the profile boundary falls

The profile owns data, never algorithms.
A profile holds five things.
One: the field definitions table.
Two: the transaction type table.
Three: the ledger entry type table.
Four: the signing metadata, generated from the `isSigningField` flags.
Five: the network rules, carried as the existing `NetworkConfig` values plus the profile identity.
The codec, the decoder, the prepare layer, and the autofill logic stay shared.
Every shared function that interprets bytes takes the profile as an input.
No shared function reads a global current profile.

### The generated shape

The generator grows from one input to a manifest of inputs.
Each profile gets a manifest entry.
The manifest names the source file, the source repo, the source revision, and the expected SHA-256.
The manifest names the expected embedded definitions hash.
The generator refuses on any digest mismatch.
The generator emits one module per profile.
Each generated module carries its source identity as constants in its header.
The XRPL module keeps the existing tables.
The Xahau module lands beside it, not over it.
The generator must surface a definitions type that the wire tables do not name.
The existing generator already stops loudly on that condition for XRPL.
The same stop protects the Xahau input, including the absent Int32 and Int64 types.

### How a consumer names a profile

A consumer names a profile once, at the boundary of a unit of work.
The name is a value, not a setting.
The value travels with the transaction bag from preparation to evaluation to the signing boundary.
A verdict that names a transaction also names the profile that judged it.
A profile value and a `NetworkConfig` must agree on network identity.
A disagreement refuses before approval.
This rule gives the SUB-05 case a mechanical check: a network change after evaluation changes the carried value, and the carried value is part of what approval binds.
The design does not choose between a runtime value and a compile-time namespace at the signing boundary itself.
Open question Q3 records the choice for SOL.

### Migration in stages

Each stage keeps the frozen C.1 baseline green.
Stage 0: the C.1 freeze stands as the regression baseline.
Stage 1: the generator learns the manifest and the digest pin for the existing XRPL profile only.
The regenerated `fields.blood` must diff empty against the frozen file.
An empty diff proves the manifest machinery changes nothing.
Stage 2: the profile value threads through the decode entry points with XRPL as the only profile.
No behavior changes.
The full regression suite passes at its recorded counts.
Stage 3: the generator emits the Xahau module.
Xahau decode runs against testnet fixtures only.
No prepare path accepts the Xahau profile yet.
Stage 4: prepare and autofill accept a profile argument.
The profile and the `NetworkConfig` agreement check lands in this stage.
Stage 5: the SetHook evidence package from section 5 runs.
No stage moves the signing boundary.
No stage adds submission.

### Open questions for SOL

Q1: the Xahau definitions pin.
Head `5b8e3904` and release tag `xahau-binary-codec@2.3.1` carry different definitions files with different digests.
Which one does Batch D pin, and what event triggers a re-pin?
Q2: the Xahau formats source.
The Xahau JSON carries no TRANSACTION_FORMATS table.
Does required-field validation for Xahau derive formats from the xahau.js TypeScript models, or does Batch D scope required-field validation to XRPL until a formats source stands pinned?
Q3: profile at the signing boundary.
Does the profile travel as a runtime value into the signing glue, or does the signing boundary take a compile-time namespace per profile?
Q4: two homes for network identity.
`NetworkConfig` already carries network ID and reserve and fee values.
The profile also identifies a network.
Does the profile own network rules and `NetworkConfig` shrink to node selection, or does `NetworkConfig` stay the network home and the profile stay wire-only?
Q5: the pseudo-transaction types.
Cron, EmitFailure, Entropy, GenesisMint, and UNLReport decode under the Xahau profile.
Does Batch D scope their decode to the EmittedTxn and metadata path only, or to full transaction decode?
Q6: result codes.
The Xahau definitions add result codes the XRPL table lacks, including Hook and Import families.
Does the read frame render Xahau result codes from the profile table in Batch D, or does that wait for the Xahau read spells?

## 5. The SetHook evidence package design

SOL section 8.2 sets the requirement.
SetHook gets its own evidence package in Batch D.
SetHook does not inherit a production-ready label from the XRPL Payment corpus.
Serialization evidence stays separate from Hook safety analysis.
A correctly serialized SetHook transaction does not establish that its Hook code is safe to deploy.
Hook safety evidence belongs to the HookForge and HookSentinel directions.

### Fixture sources

The court already holds known-good SetHook transactions on Xahau testnet.
The Hookcraft log records them.
The S3 install stands at transaction `A9919F3A376C36FF1686624B41EFD09FD0010A92745883E3714BC0AA807DA1EB`.
The S4 install stands at transaction `011017066D6DE6247219E46B091CE6B30766DBB3AB1F46F3179849EB265CB345`.
The S4 install stands at ledger 15234599 with result tesSUCCESS.
The S4 HookHash is `0DEB58950D262747756051A6A7999FF236D5A4D176CF3AFDB34ADCD3C1BA58DA`.
The cookbook and backlog installs add four more: Ribcage, Pulse, Transfusion, and Bloodbank.
Each install log records its transaction hash.
The live testnet reported a complete ledger range of 13293254 to 15246599 at recon time.
Both named ledgers stand inside the retained range.
The blobs are retrievable from the network today.
Retention is a moving window, so the package must capture the blobs into the repo at build time.
A fixture that lives only on the network is a fixture with an expiry date.
Constructed variants come from the xahau.js fixture oracle and from xahau-py inside its valid surface.
Refusal cases are constructed locally and judged against the definitions.
No refusal case needs ledger acceptance.

### The test matrix

| ID | Case | Evidence source |
| --- | --- | --- |
| SH-01 | One Hook object inside the Hooks array, full field set | Court S3 and S4 blobs |
| SH-02 | Nested HookParameters array with several name and value pairs | Constructed, fixture oracle |
| SH-03 | HookParameters order preserved byte for byte | Constructed, fixture oracle |
| SH-04 | Several Hook objects in one array, order preserved | Constructed, fixture oracle |
| SH-05 | CreateCode form, the code as a Blob field | Court blobs |
| SH-06 | HookHash reference form, no CreateCode | Constructed, fixture oracle |
| SH-07 | HookOn omitted against HookOn at all zeros | Court blobs plus constructed |
| SH-08 | HookNamespace omitted against an explicit namespace | Court blobs plus constructed |
| SH-09 | Both CreateCode and HookHash present, refusal | Constructed, definitions |
| SH-10 | Neither CreateCode nor HookHash present, refusal | Constructed, definitions |
| SH-11 | HookHash at a wrong length, refusal | Constructed, definitions |
| SH-12 | An unknown HookApiVersion value, refusal or named verdict | Constructed, definitions |
| SH-13 | CreateCode at the documented size boundary | Constructed, fixture oracle |
| SH-14 | A total transaction at the size boundary | Constructed, fixture oracle |
| SH-15 | Signing fields generated from the Xahau profile flags | Definitions digest check |
| SH-16 | Emitted-transaction fields excluded from the signing set | Definitions digest check |
| SH-17 | A SetHook blob with NetworkID 21338 judged under the XRPL profile, refusal | Constructed, both profiles |
| SH-18 | A SetHook blob with NetworkID 21337 prepared against a 21338 config, refusal | Constructed, profile and config |
| SH-19 | SetHook type code 22 decoded under the XRPL profile, refusal by unassigned code | Constructed, XRPL definitions |
| SH-20 | A Grant-bearing Hook object with a HookGrant array | Constructed, fixture oracle |

Each case names its expected result before the build runs it.
The package records agreement counts per case family, in the house pattern.
The package records failures in the open, in the house pattern.

## 6. The read frame figures, sourced

The Batch B read frame records the Xahau reserve and fee fields as zero.
The design note defines zero as not yet read from the network.
This section supplies the read-back.

The source is a live `server_info` call to the Xahau testnet node at `https://xahau-test.net/`.
The call time is 2026-12-26 04:06:29 UTC, per the node's own clock.
The node reports network_id 21338.
The node reports build version `2026.10.16-tmp-dev`.
The validated ledger sequence is 15246599.
The validated ledger hash is `B0C7D25DD643C6E3F74FE614509D162542E77E86C3F259C5D08543EDB4E7E1C9`.
The node reports native_currency_code `XAH`.
The node reports base_fee_xrp at 0.00001.
The node reports reserve_base_xrp at 1.
The node reports reserve_inc_xrp at 0.2.
The field names carry the XRPL naming habit.
The values are XAH values on this network.

The figures for `xahau_testnet_config()` are:

| Field | Value in drops | Source value |
| --- | --- | --- |
| reserve_base_drops | 1000000 | 1 XAH |
| reserve_increment_drops | 200000 | 0.2 XAH |
| base_fee_drops | 10 | 0.00001 XAH |

The drops values equal the XRPL testnet values numerically.
The equality is a fact of the two networks today, not a rule.
The implementation must read the values from the Xahau config, never inherit them from the XRPL config.
One transport note stands on the record.
The node did not answer on port 51234 from this machine.
The node answered on the 443 endpoint.
The implementation stage should treat endpoint choice as config, which `NetworkConfig` already does through its node field.

## 7. The last eight Ledger casts, scoped

The registry holds 8 PROPOSED spells in the Ledger writing.
All 8 ride Batch D per the map.
Each scope below names the work, the oracle, and the hard part.

**Blood Forge.** The spell posts one `hook_validate` call on the Petition chain.
The oracle is the node's own verdict against the local pipeline checks.
The hard part is inheritance: the BG-01-A ruling reclassifies Petition until its structural parser lands, and Forge inherits the label of its chain.

**Blood Memory.** The spell reads Hook state through the `ledger_entry` hook-state form.
The oracle is the Pulse read-back pattern, which already proved the form live.
The hard part is generalization: one proven read shape becomes a named spell without growing new surface.

**Blood Hookscan.** The spell reads `account_objects` over Hook-bearing accounts.
The four built Hooks serve as fixtures.
The hard part is decode: the Hook ledger entry type exists only in the Xahau profile, so Hookscan waits on stage 3 of the profile migration.

**Blood Imprint.** The spell compares installed Hook hashes against expected hashes over Hookscan output.
The oracle is the HookHash in each install log.
The hard part is small: the spell stands or falls with Hookscan landing first.

**Blood Lineage.** The spell walks `account_tx` over SetHook history.
The spell rides the Batch B Chronicle work.
The hard part is history depth: long marker walks over retained ranges, with the retention window from section 5 as a live constraint.

**Blood Emission.** The spell decodes emitted transactions from metadata.
The decode needs the EmittedTxn ledger entry type and the EmitDetails field family from the delta.
The hard part is shape: an emitted transaction carries no signature, and the decoder must not demand one.

**Blood Sentinel.** The spell observes windows over Hookscan and Emission output.
The oracle is the composed output of its two inputs.
The hard part is composition discipline: a composed verdict must not claim more than its inputs prove.

**Blood Reward.** The spell reads ClaimReward eligibility facts from ledger reads.
The spell reports and never claims.
The hard part is the boundary, not the read: the claim transaction build waits for a separate signing ruling, and the spell must not grow one.

## 8. Corrections to the map

The sources disagree with the exsanguination map in five places.
The corrections stand here in one place.

One: the map names the xahau.js release line as 4.2.0.
The current release line is 4.3.0, released 2026-11-09.

Two: the map names the Xahau delta as 16 added transaction types.
The definitions carry 18 Xahau-only transaction types.

Three: the map frames the delta as additive.
The delta is not additive.
23 shared transaction types carry different type codes.
14 shared fields carry different field codes or flags.
One shared ledger entry type carries a different code.
A profile design must treat the two definitions as two sources, not as a base plus a patch.

Four: the map says xahau-py predates Remit maturity.
The xahau-py definitions carry Remit at code 95 in agreement with xahau.js.
The true gaps in xahau-py are CronSet, SetRemarks, SetManifest, and the later surface.

Five: the map counts approximately 47 shared transaction types.
The definitions count 59 shared transaction types by name.

One map claim stands confirmed with a sharper edge.
The map says several shared types stand defined but not enabled on Xahau.
The definitions alone cannot prove enablement.
Enablement is an amendment fact, not a definitions fact.
Batch D implementation must source enablement from the network, per type, before any prepare path accepts a shared type under the Xahau profile.
This pass records the point as a design constraint, not as a sixth correction.

## Close

The reconnaissance answers its five charges.
The definitions source stands identified and digested.
The delta stands counted from the definitions themselves.
The profile architecture stands designed against the package as it stands, with six open questions named for SOL.
The SetHook evidence package stands designed as 20 cases with named fixture sources.
The read frame figures stand sourced from a live node read-back.
The last eight Ledger casts stand scoped.
Implementation waits on the C.1 gate, as ruled.
