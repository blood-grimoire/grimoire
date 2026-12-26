# Hookcraft Hardening Pass H1 — the record

Date: 2026-12-26. Authority: Mike's green light of 2026-12-26, in his words: "Let's green light sols recs". Specification: SOL's Hookcraft closure audit (strategy/SOL-HOOKCRAFT-REVIEW-2026-12-26.md). Adoption: strategy/SOL-HOOKCRAFT-REVIEW-ADOPTED-2026-12-26.md at commit 1d8b3e3. Scope: findings HC-01 through HC-11, in SOL's priority order P0, P1, P2. Network: Xahau testnet only. Accounts: throwaway only. Compiler: Blood 0.0.23. Census: unmoved, 65 spells, 49 cast, 16 proposed. Registry verdict at close: No drift.

## Per-finding status

### HC-11 — evidence integrity — CLOSED

Commit: 16db633.

Log 0015 carries an appended incident section. The original text stands unrewritten. The section states the incident plainly. The section records the consumer search. The section records the reconciliation.

The consumer search stands clean. The search covered the hookcraft tree, the dual chapter and evidence, the whole grimoire repo, and the spike tree. The search used text grep, filename search, and git history search. Zero matches stand anywhere.

The DUAL reconciliation stands at FULL PASS. All nine hashes verify on the ledger. Each hash exists. Each hash stands validated. Each ledger index matches. Each result code matches. Each Hook execution matches. The ATIM read-backs verify at their own ledgers: 851584732 at ledger 15250436, 851584881 at ledger 15250485, 0 at ledger 15250487.

The receipt checker stands built at tools/check_receipts.py. The checker verifies each claimed transaction against the live node. The checker verifies existence, validated status, ledger, result, accounts, amount, Hook executions, and the installed Hook hash. The checker verifies emitted transactions and the parent link. A missing or unverifiable claim reports PENDING. A hash shape alone passes nothing.

The ten-entry run stands at 72 claims: 69 PASS, 3 FAIL, 0 PENDING. Each FAIL is one install HookHash comparison. Each FAIL names a module file that a parallel H1 worker replaced after the original fire. The node hash matches the module as committed at fire time in all three cases: bridle at 7c5f00d, dual at 7c5f00d, vigil at 7fddea9. The mismatches record post-fire module replacement. The mismatches do not record false receipts. The reading note stands in hookcraft/research/receipt-check-2026-12-26.txt.

The standing rule stands in the cookbook README. A live-fire result counts as accepted evidence only when the receipt checker passes on it.

### HC-05 — TOLL missing-tag collision — CLOSED

Commit: 3f0fd78. New Hook hash: 888FF031FADD764826ACDADCE490FB3BF26F0B32E9861A01F2104C46BF8B7D24. Module: 4,440 bytes. WASM SHA-256: 56a6d799e476d5053050126293d621634ced94410ada613d30258fb47d82c23d. Validator: valid true, worst case 54,920.

Tag presence and tag value now stand as separate conditions. The paid path requires the amount match, the field presence, and the value match. The 4294967294 sentinel stands deleted. The stub pays tag 0 under mark 0. The stub pays tag 4294967295 under the maximum mark. The stub refunds an absent tag under mark 4294967294. Stub total: 19 of 19.

### HC-06 — TOLL payment forms and AMT states — CLOSED

Commit: 3f0fd78, the same build as HC-05.

The partial-payment flag rolls back with the reason "partial payment", code 7. An issued-currency amount rolls back with the reason "not native XAH", code 2. The disabled state now has an encoding: AMT present, exactly 8 bytes, value 0. A disabled gate accepts ordinary payments with no refund machinery. A valid invoice enforces. A missing AMT rolls back with "invalid AMT", code 8. A wrong-length AMT rolls back the same way. A read error rolls back the same way. The old open gate stands retired. The chapter records the change as SOL-directed. A DTAG defect fell in the same pass: a missing or malformed DTAG under a valid invoice now rolls back with "invalid DTAG", code 9. The old DTAG fallback stands deleted.

Install: 3CA6A512BE4A7F20C6D044994042190921173ED0C4BB5AAEC711F2DA35063978. The exact payment paid: D3C94EBD6CB7D8E5740CE48827CE1B0E99082FC23EB06E1E11709F9C54CA6E1A. The absent-tag refund fired under parent 836041DF14AC997CD84F5FBAE035C8C3FD7DFC8756124C296294D69DCC39FE45. The refund emitted as F4321AC8560B457E7AF08547B60E759F3E360F0EC41F4FCC02B1715259591724, 2,000,000 drops, tesSUCCESS. The wrong-amount refund emitted as 0B6C3002B2F331280465C21D68B0FDCB2584FFC1B0627EB976156B66A5969D31, 1,500,000 drops, tesSUCCESS. The wrong-tag refund emitted as D0A8028704E04F71293E027579DAB694771CE11BDE898167F21D2F52E92ABBF2, 2,000,000 drops, tesSUCCESS. Each refund carries its own receipt in live-evidence-h1.json. The receipt checker passes the Toll H1 evidence at 23 of 23 claims.

One platform fact fell out of this work. HookParameters live on the shared HookDefinition, keyed by HookHash, on this node. An install with fewer parameters inherits the parameters of an earlier install of the same Hook hash. The AMT-missing case needed a variant build with a new Hook hash for this reason. The chapter records the fact.

### HC-01 — BRIDLE comparison errors — CLOSED

Commit: 4145446. New Hook hash: AFE69653647A29D7A3DC314AA456D0F43CCC7EEA768118A252A49BE9EBA0DF33. Module: 5,132 bytes. WASM SHA-256: 7B4E3D8C2CAA74D5423C2806236605A27C154209A70C65583661DFC388AE7FE7. Validator: valid true, worst case 55,150.

The band test now accepts only the documented float_compare results. Any other return from either comparison rolls back with "compare error", code 7. The stub forces an error on the first comparison only, on the second only, and on both. Each case rolls back. The stub also forces an unexpected value of 2. That case rolls back. The inclusive edges at 2.34 and 2.86 still accept. HC-01 stub cases: 5 of 5.

Install: A018203AE3A06701A4AEEC82D1411F6D2C02D7AD7A7C80876CEE9A622F7C1F9C. The in-band offer at 2.6 stood: 045B7E35517BCE89014FCD7C4AB8D2256FFEEB61F47B3D8FBEE5AB70EC6E02D0. The offer at 4.0 rolled back: 00B78C15B833278C49E3FA3FC73C10F2AECBC389EF6235C05DA5189841C44B08. The offer at 2.0 rolled back: 53E0BD42B9C0198EE2CE5470F4EB4D05B9A19D72F4442E291A4172968A136D48. The receipt checker passes the Bridle H1 evidence at 9 of 9 claims.

### HC-02 — BRIDLE oracle binding — CLOSED WITH A RECORDED LIMITATION

Commit: 4145446, the same build as HC-01.

The observation now binds the oracle account, the namespace, the currency, the issuer, the observation time, a maximum age, the price direction and units, and a policy version. Each failure rolls back under its own named reason, codes 8 through 24. HC-02 stub cases: 16 of 16. Total Bridle stub: 35 of 35.

The limitation stands in the chapter. Pulse writes PRICE and LTIME. Pulse writes no currency, no issuer, and no policy version. Those three bindings come from Bridle install parameters, not from the oracle observation itself. PRICE and LTIME stand as separate state entries. Two foreign reads fetch them.

A harness defect fell out of this work. The first H1 live attempt rolled every offer back with "currency mismatch". The Hook stood right. The harness stood wrong. The stub encoder and the runner placed the currency code at byte 9 of the currency field. The real field carries the code at bytes 12 through 14. The stub agreed with itself over the wrong layout. Only the live node told the truth. The closing run fires the same wasm with the corrected parameter value. The chapter and the log record the attempt hashes.

### HC-08 — VIGIL claim lifecycle — CLOSED

Commit: 067f9a7. New Hook hash: 24F909DBC18D081E2D4976E4B8313DA8D1B92DF2D69EED216CB212B935A5C1B6. Module: 5,610 bytes. WASM SHA-256: 5575fa6dadb93b956752dc4228c740937a687595a9be3231a22f77fe051b67fb. Validator: valid true, worst case 55,347.

The chapter gained the lifecycle model before the code changed. The states stand as SOL named them: Uninitialized, Active, Eligible, ClaimPending, Settled, RecoveryRequired. A heartbeat opens one recovery epoch. The epoch carries the HTIM value as its name. One epoch permits one claim. A CLAIM entry binds the claim to the epoch. The Hook writes CLAIM at acceptance, before emission. A second claim in the same epoch rolls back with "already claimed", code 11. A failed CLAIM write rolls back with "state failed", code 8. A new heartbeat opens a new epoch and re-arms exactly one claim.

Install: F8457372819C10863894F973D0281B8A27B9BA41DECDBAEECF346098CDABBE42. The first claim emitted ADADCC7E1B29573F31EA41D23C32A76CC4B299D0D4AAFAB2878138B01DD08DE9, 993,001,000 drops, tesSUCCESS. The second claim in the same epoch rolled back as already claimed. The balance at that moment stood above KEEP. The CLAIM entry made the refusal, not the balance test. The second heartbeat opened the second epoch. The second claim emitted FF95C5D78D69FD77DFCE86DACAD31C49C9DBA43B01DD4715E6691B855EEF1E06, tesSUCCESS. Both claims reconcile to the drop. The receipt checker passes the Vigil H1 evidence at 11 of 11 claims.

The honest boundary stands in the chapter. The Hook cannot see the later validation of an emitted transaction. A synchronous emission failure rolls the claim back and discards the CLAIM write with it. An asynchronous failure leaves CLAIM standing in RecoveryRequired. The receipt check carries the settlement evidence off-Hook. Three SOL cases stand stub-proven or not-run with reasons in the chapter: failed emission live, a live mid-sequence reserve change, and a live state-write failure. The node offers no switch for the last two. Stub total: 28 of 28.

### HC-10 — emission templates — CLOSED, WITH TWO STAGE-5 PENDINGS AGAINST THE ORIGINAL EVIDENCE

Commits: grimoire 814b338, Tribunal bee0e5e.

All five emitting Hooks share one 238-byte Payment template. Eleven fields tile the range 0 to 238. Six fields accept substitution. The EmitDetails range stands host-written. The per-Hook difference stands semantic only: the destination source and the amount rule.

Stages 1 through 4 pass for all five Hooks: transfusion, bloodbank, valve, toll, vigil. Stage 5 passes for transfusion, bloodbank, and vigil against the original evidence. Stage 5 stands PENDING for valve and toll against the original evidence. The original evidence names no emitted transaction hash for those two. The Toll H1 evidence now carries emitted receipts for every refund, and the checker passes them. The Valve H1 evidence carries an outcomes table with emitted receipts, and the checker passes them at 8 of 8 claims. No worker re-fired a Hook to fill the original gap. No worker fabricated a receipt.

One stage-2 fact stands open as named hardening. All five Hooks still embed the template as a hand literal in main.blood. The tool regenerates the bytes by donor-segment splice and compares. Equality held for all five. A build-time generation step for all five stands named as remaining work. The pass does not claim it.

The Tribunal gained the emission-template properties. T1: a substitution stays within its field range. Verdict: Proved, 24 of 24. T2: a substitution cannot change the transaction type. Verdict: Proved. T3: immutable fields cannot change. Verdict: Proved over 174 immutable positions. T4: lengths and headers stay canonical. Verdict: Proved. T5: every generated template decodes to its intended field set. Verdict: Proved over 26 decodes, field region only. The host-written tail stands judged by stage 5, not by T5. Tribunal blood test: 23 of 23.

### HC-07 — DUAL clock and v2 specification — CLOSED

Commit: bd18c1d. Module: 3,684 bytes.

A future approval timestamp now rejects the spend. The stub proves the case at 18 of 18 total cases. The live fire covers knock, spend, consume, and reject. The future case cannot occur on the live ledger without a forged state write. The stub carries that case, and the evidence file says why.

Install: B2B563D064F99EE807FBFA611F4940A8DFA3C9E5FA8B421ED8596CB893D24438. The receipt checker reports one FAIL on this evidence file, at the install claim. The checker read a HookHash of 56B19F from the transaction metadata. That hash names the replaced v1 Hook node in the same metadata. Direct inspection settles the question: the install transaction carries CreateCode of 3,684 bytes, and its SHA-512 half is 2368EDEC288A149FA5F39050E1894181453EA54EDDF88DED1419FF9C1A35AD4F, the corrected module. The corrected module stands installed. The checker has an extraction defect on replacement installs. The defect stands recorded here as follow-up work for the checker. The remaining three claims in the file pass.

The chapter carries the DUAL v2 specification. The specification binds approval to a canonical transaction representation and a unique approval identifier. The specification covers expiry, cancellation, policy version, and consumption. The specification names Blood Oath and Blood Tribunal as its construction. No second binding algorithm stands invented. No v2 code stands built.

### HC-04 — VALVE emission outcomes — CLOSED

Commit: 2af92e5.

The court policy stands recorded in the chapter. A failed emission rolls the claim back. A failed emission does not consume the allowance. The claimant received nothing, so the claimant loses nothing.

The five outcomes now stand executable in the runner and the evidence layer: claim rejected, claim accepted with emission requested, emitted transaction validated, emitted transaction failed, outcome unknown. The H1 run fired a sane install and a drip-above-balance install. The boundary case and the multi-claimant case stand in the outcomes table. The receipt checker passes the Valve H1 evidence at 8 of 8 claims.

The v2 global controls stand specified in the chapter: a total payout cap, a minimum reserve, a state-growth cap, an emission-fee cap, and claimant eligibility. No v2 control stands built.

### HC-03 — HOURGLASS boundary battery — CLOSED

Commit: 57dcaa4.

The exact-second boundary cases stand stub-proven at 13 of 13. The live fire covers the before case, the after case, and the non-Payment scope case. The chapter scope statement now reads as a timed Payment restriction. The chapter documents the deployment rule for Hook removal, replacement, and parameter change as a rule outside Hook scope. Install: 594F4F227D965061112AE5943FA728FF7FD3A5DD8D7CC62AC015C6E8CD352B99. The receipt checker passes the Hourglass H1 evidence at 5 of 5 claims.

### HC-09 — Hook API manifest and original examples — CLOSED

Commit: 29c969d.

The manifest stands at hookcraft/cookbook/hook-api-manifest.md with a machine-readable twin in JSON. The manifest holds 42 rows. Each row names a source. Each row names a conformance test. The manifest carries the field arithmetic warning: the definitions-table key 1538 uses a different packing from the Hook field identifier (6 << 16) | 2 = 393218.

Chapter 5 carries the float_sto_set correction in place, with a dated note. Chapter 6 carries the keylet type and sfBalance corrections in place, with dated notes. The incorrect forms stand corrected at their source. No chapter depends on a later warning.

SOL's rule stands adopted in the manifest: No numeric protocol constant without a named source and a conformance test.

## Qualification records, at the level the evidence supports

SOL's gates: H1 build, H2 semantics, H3 ledger, H4 security. The pass prepares H1 through H3 for each corrected Hook. The pass awards no H4. Independent review stays with SOL.

| Hook | H1 build | H2 semantics | H3 ledger | H4 |
| --- | --- | --- | --- | --- |
| TOLL | Pass: validator valid true, worst case 54,920 | Pass: stub 19 of 19 | Pass: checker 23 of 23 on H1 evidence | Not awarded |
| BRIDLE | Pass: validator valid true, worst case 55,150 | Pass: stub 35 of 35 | Pass: checker 9 of 9 on H1 evidence | Not awarded |
| VIGIL | Pass: validator valid true, worst case 55,347 | Pass: stub 28 of 28 | Pass: checker 11 of 11 on H1 evidence | Not awarded |
| DUAL | Pass: module 3,684 bytes | Pass: stub 18 of 18 | Pass with the checker defect noted: CreateCode inspection settles the install | Not awarded |
| VALVE | Stands on the v1 build record | Pass: outcomes executable | Pass: checker 8 of 8 on H1 evidence | Not awarded |
| HOURGLASS | Stands on the v1 build record | Pass: stub 13 of 13 | Pass: checker 5 of 5 on H1 evidence | Not awarded |

Compiler for every corrected build: Blood 0.0.23. Network for every fire: Xahau testnet. Node scope: the public testnet node as tested on 2026-12-25 and 2026-12-26.

## First-attempt failures, all recorded

The Bridle harness placed a currency code at the wrong byte offset. The stub passed over the wrong layout. The live node refused every offer. The chapter records the attempt hashes.

The Toll AMT-missing case took three attempts. Two installs inherited AMT from the shared HookDefinition. The platform fact stands recorded under HC-06.

A native partial payment cannot reach a Hook. The ledger rejects the form before validation with temBAD_SEND_NATIVE_PARTIAL. The live partial case fired as an issued-currency partial payment. That payment rolled back with the named reason.

The P2 worker ended without a narrative report. Its four commits stand in the repo: bd18c1d, 2af92e5, 57dcaa4, 29c969d. The coordinator read the commits and the evidence files directly. The record rests on the artifacts, not on the missing report.

The receipt checker found one extraction defect in its own operation. The defect stands recorded under HC-07. A checker fix stands as follow-up work.

## What this pass does not claim

Security qualification stands on HOLD. SOL holds H4. Mainnet stands NOT AUTHORIZED. The Covenant framework gate stands unlifted. DUAL v2 stands specified, not built. The VALVE v2 controls stand specified, not built. The build-time template generation for the five emitting Hooks stands named, not done. The receipt checker extraction defect stands open as follow-up.

*Agents bound by Blood. Authority bound by policy. Claims bound by evidence.*
