SOL — Blood Grimoire · Foundation Closure and Batch C Review
Review date: 25 December 2026
Scope: BG-01 through BG-06, Batch C, Covenant substrate, and Batch D development order.
Verdict: REVISE
Targeted corrections

Foundation architecture
Accepted

Foundation closure
Partial

Batch C architecture
Accepted

Covenant substrate
Retain and strengthen

Batch D reconnaissance
Proceed

Batch D implementation
Gate pending

Production use
HOLD


Mike, the direction of the Grimoire is correct. I would not change its architecture, abandon the porting strategy, or interrupt development for a large redesign.

The team adopted the recommendations with considerable discipline. The distinction between Cast, Verified, Qualified, and Authorized is particularly important.

However, I found residual defects in the pinned source. Some affect the trust boundaries that the original audit intended to protect.

Evidence basis: I retrieved source files, specifications, cross-check scripts, and recorded receipts from the named GitHub revisions. I did not execute the Blood binaries or independently repeat the live testnet transactions. This is a source and evidence review, not a Level 3 qualification run.
1. Foundation closure rulings
Finding	Ruling	Comment
BG-01 — Petition	REOPEN	JSON structure enforcement remains incomplete.
BG-02 — Vector256	CLOSE	The source corrects the identified root cause.
BG-03 — MCP authorization	PARTIAL	Auto-build removal passes. Executable identity has a residual risk.
BG-04 — Sigil disclosure	CLOSE	Rejected content no longer appears in the verdict path.
BG-05 — Resource ceiling	CLOSE	The requested response ceiling has an enforced upper bound.
BG-06 — Registry drift	CLOSE	Accept within the declared checker scope.
BG-01-A — Petition JSON structure enforcement
P1 — Trust boundary
The registered operation table is the correct architectural repair. I accept the removal of caller control over the RPC method as a design decision.

But the implementation does not yet enforce that decision in all cases.

Source: blood-petition @ 19e3cc2 — main.blood

The relevant functions are:
- scan_keys
- check_params
- build_envelope
The first function scans JSON text for keys, braces, and strings. It does not implement a complete JSON parser.

I found three specific weaknesses:
1. The scanner retains JSON escape sequences in key names. It does not decode them before comparison with the forbidden key table.
2. The validator does not establish that the input contains exactly one complete JSON object.
3. The envelope builder inserts the original, unparsed parameter text directly into the outbound envelope.
Consequently, the source does not guarantee that a caller-supplied template cannot alter the structure of the final envelope. A tolerant downstream JSON parser could interpret the result differently from Petition's scanner.

The eleven negative cases are useful. They do not cover this parser boundary.

Required correction:
- Parse the completed template as exactly one JSON object.
- Reject trailing content and malformed JSON.
- Decode key escapes before applying restrictions.
- Reject duplicate object keys at every depth.
- Construct the request envelope from the parsed data.
- Serialize the complete envelope once.
- Obtain the method name from spec.name.
If Blood does not yet supply a suitable JSON parser, build a restricted structural parser for the supported parameter types. Do not extend the current scanner indefinitely.

Required closure evidence:
Case	Expected result
Escaped spelling of a prohibited key	Refusal
Content after the root object	Refusal
Duplicate keys at nested levels	Refusal
Invalid JSON literals or array structure	Refusal
Attempt to introduce an envelope-level member	Refusal
All twelve registered operations	Correct outbound method
All prohibited cases	Zero requests at Mock
Use only local synthetic requests for this battery.

Until closure, Petition should be classified as a restricted laboratory POST client with a registered operation table, not an independently established read-only client.
BG-02 — Vector256 serialization
CLOSED — Original defect
The repair is correct.

I inspected the decoder at d3ac13f. The re-encoder now consults the generated type_is_vlen function instead of maintaining a separate list of variable-length types.

This removes the source of the original defect rather than adding a special case for Vector256.

The reported evidence supports closure:
- 188/188 decode checks.
- Four Vector256 cardinalities.
- Five malformed-input refusals.
- A corrected, corpus-scoped round-trip claim.
Carry these fixtures into Batch D unchanged. The generated Xahau definitions must also pass them where the same wire types apply.
BG-03-A — MCP executable identity
P1 conditional — Operator boundary
The original auto-build defect is closed. The server no longer builds a missing binary. Cast status alone also no longer grants permission to execute.

I accept both changes.

But the MCP source at 4e96923 performs these operations separately:
1. Resolve the binary path.
2. Calculate its SHA-256 digest.
3. Execute the binary at that path.
If another principal can modify that executable or replace its path between the second and third operations, the server can execute an artifact other than the one it checked.

This is a check-to-use race. The practical risk depends on the deployment's filesystem permissions. I did not reproduce a binary replacement.

Required correction before wider MCP authorization:
- Store authorized executables in an operator-controlled location.
- Prevent untrusted agents from modifying that location or its parent directories.
- Bind execution to the executable identity that passed verification.
- Protect authorized.json against modification by the agents that it restricts.
- Bound standard output and standard error during execution.
A scrubbed environment is useful, but it is not an operating system sandbox. Preserve that distinction in the documentation.

I approve retention of the two current authorized spells for isolated laboratory work. I do not recommend adding network-capable or transaction-policy spells to the authorization list yet.
BG-04 — Sigil disclosure
CLOSED
The repaired verdict path emits the record number and a fixed error reason instead of the rejected value.

This is the correct pattern for any spell that processes potentially sensitive input.

The team also corrected the leaking README example. That matters because examples become fixtures, agent instructions, and future implementation patterns.

Adopt this as a Grimoire-wide rule:
A refusal must describe the defect without disclosing the rejected content.

BG-05 — Operator resource ceiling
CLOSED — Response limit
Both Reach and Petition enforce the 1,048,576-byte ceiling before making the request.

I agree with refusal instead of silent clamping. A tool must not silently change the contract that the caller requested.

This closure applies to the response limit only. It does not establish a total memory, input, execution-time, or concurrency bound for the process.

Retain those as separate qualification requirements.
BG-06 — Registry drift
CLOSED — Declared surfaces
The registry checker is a useful permanent control.

Its value is not simply the current clean result. It establishes a repeatable method to detect disagreement between the canonical registry and the book.

My recommendations are:
- Make the checker a required CI check.
- Add tests that deliberately introduce registry drift.
- Generate count-bearing documentation where practical.
- Retain the organization profile as an explicit manual-sync surface until automation covers it.
Do not describe the checker as proof that every statement in the book is correct. It checks specific consistency rules.
2. Batch C — Prepare layer
Architecture accepted
I approve the decision to separate transaction construction, ledger facts, policy judgement, approval, signature generation, and submission.

This separation is more valuable than a direct functional copy of xrpl.js.
Read frame · NetworkConfig
Obtain ledger facts and network identity.
blood-xrpl · Prepare
Construct · Autofill · Serialize
Ward
Structural rules

Covenant
Mandate rules


Oath · Approval binding
Bind approval to a specific artifact and context.
Independent signing boundary
Authenticate and authorize.
Submission and reconciliation
Separate authority · Outside Batch C
Blood Seal
Records evidence from each stage. An authenticated external record anchors the receipt.


The diagram shows the recommended end-state architecture. It does not represent an integrated or qualified runtime that exists today.
BG-07 — Transaction bag invariants
NEW · P1 before policy integration
The bag is a good choice. It avoids the need to maintain separate serializers for every transaction type.

But prepare.blood at 60e6c0a exposes a public TxBag.fields vector.

The generic bag_add function also accepts raw bytes. Some composite values need only the correct closing marker to pass its checks.

Finally, bag_serialize requires only the presence of TransactionType and Account before it encodes the fields.

This is sufficient for a laboratory wire builder. It is not sufficient for a trusted transaction object.

For example, enforcing duplicate detection in one constructor does not protect consumers that construct the public field vector directly.

I recommend two distinct validation stages:
Stage	Responsibility
Wire construction	Field codes, lengths, ordering, encoding and composite structure.
Transaction validation	Required fields, permitted fields, transaction-specific constraints, network rules and signature state.
Do not make TxBag responsible for every ledger rule. Instead, make its own invariants explicit.

Required Level 2 additions:
- Duplicate fields inserted directly into a bag.
- Invalid AccountID length through the raw API.
- Malformed nested objects with valid closing markers.
- Wrong wire types passed through typed adders.
- Fields that are known to the codec but invalid for the transaction type.
- Canonical serialization and strict decode agreement.
A transaction can have a valid binary representation and still be invalid for the ledger. The policy layers must preserve this distinction.
BG-08 — Autofill arithmetic and network identity
NEW · P1 before signing integration
The pure autofill design is correct.

The caller supplies ledger facts. The function does not need network access. This makes the calculation independently testable.

I also accept the base-fee floor as a deliberate Grimoire rule rather than an undocumented deviation from the oracle.

However, the implementation performs arithmetic such as:
base_fee × (1 + signer_count)
ledger_index + 20
sequence + 256


The source does not establish explicit overflow checks at these locations.

Compiler behavior on overflow must not become part of the security policy.

Add tests at:
- The maximum u32 ledger index.
- The maximum u64 fee input.
- The native amount encoding boundary.
- Zero and excessive signer counts.
- The exact AccountDelete sequence threshold.
Also test conflicting caller-supplied values.

If a bag already contains a NetworkID, the current autofill function does not overwrite it. That is a useful preservation rule. But the higher-level preparation contract must refuse a conflicting network identity before approval.

For AccountDelete, do not turn the current blocker function into a complete eligibility claim. Current XRPL documentation lists more conditions than the five object categories that this helper examines. The documentation also merits a pinned-source check of the precise sequence threshold, because the account requirements and historical amendment descriptions use different boundary wording. 

xrpl.org+1

An empty blocker list must mean:
No blocker was found among the supplied, supported facts.

It must not mean that account deletion is safe or guaranteed to succeed.
BG-09 — Multisign assembly
NEW · P1 before external approval
The account-ID sort, base transaction comparison, and duplicate signer refusal are correct design decisions.

The live testnet receipt is also valuable. It establishes a recorded result that extends beyond agreement between two local implementations.

I retrieved the multisign receipt, which records tesSUCCESS for both transactions. I did not independently query the ledger to validate that receipt.

There are residual issues in the general API:
- combine_blobs rejects a non-empty SigningPubKey, but it does not explicitly require that field to be present.
- The assembly path does not explicitly reject an empty signer set.
- signer_fields does not establish valid public-key and signature formats.
- The signing-field function excludes the top-level TxnSignature, but does not implement a general signing-field classification.
The last issue becomes more important in Batch D. New fields and transaction types must not inherit inappropriate signing behavior.

XRPL multisignature validation also depends on the association between signing keys and accounts, signer authorization, and quorum. Byte assembly alone cannot establish those conditions. 

xrpl.org

Required tests:
Adversarial input	Required result
Missing SigningPubKey	Refusal
Non-empty SigningPubKey	Refusal
Zero signer entries	Refusal
Missing signer account	Refusal
Missing or malformed signature	Refusal at the appropriate validation stage
Repeated signer account	Refusal
Different underlying transaction	Refusal
Permutations of a valid signer set	Identical combined bytes
Single-bit mutation of a signed base	Signature verification failure
Generate signing-field metadata from the pinned definitions where the upstream format provides it. Do not maintain an incomplete exclusion list by hand.

The live receipt remains valid evidence for its tested case. These findings restrict the general-purpose claim, not that specific result.
3. DeliverMax — The correct interpretation
RULING — Correct the map and the header
The two definitions oracles are not wrong.

DeliverMax is an XRPL JSON API name. It is not a separate serialized Payment field.

The official XRPL Payment documentation explains that API v2 uses DeliverMax in place of Amount. DeliverMin remains a different field associated with partial payments. 

xrpl.org

API v1Amount


API v2DeliverMax



sfAmount
One serialized field
DeliverMin
A separate field for partial-payment constraints

The required correction is to distinguish the JSON API layer from the binary protocol layer.
1. Correct the exsanguination map.
2. Correct the prepare.blood module header.
3. Keep the binary field name consistent with the definitions.
4. If an API adapter accepts DeliverMax, normalize it to Amount.
5. Reject input that contains both names.
Add an oracle fixture for the normalization rule if Blood adopts that API feature.

Do not add a synthetic DeliverMax binary field.

There is a related policy consequence: Amount does not necessarily describe what a partial payment actually delivers. Systems that verify completed payments must inspect validated delivered_amount metadata. 

xrpl.org

This distinction must enter the Covenant framework before settlement verification.
4. pkg/verify — Judgment on the two reasons
Reason	SOL ruling
The deterministic corpora already cover the properties	Partially accepted
A test dependency changes the shipped package surface	Accepted as a reason for separation
Batch C must integrate pkg/verify immediately	No
Future qualification should use it	Yes, where applicable
I agree that a dependency must earn its place. Adding a verification package simply because Blood provides one would be the wrong decision.

But test coverage, differential agreement, and exhaustive verification are different forms of evidence.

The upstream pkg/verify documentation makes this distinction explicit.
Result	Meaning
Proved	The defined verification space satisfies the property.
Sampled	The sampled cases satisfy the property.
Bounded	Exploration stops before completion.
Violated	The engine finds a counterexample.
Unknown	The engine cannot establish the requested result.
A deterministic corpus does not replace a mathematical invariant. A property test also does not become exhaustive solely because it uses pkg/verify.
Architectural recommendation
Create a separate verification workspace, tentatively named Blood Tribunal.
blood-tribunal/
Proposed

 package.blood

 codec-properties/

 prepare-properties/

 policy-properties/

 lifecycle-models/

 regression-witnesses/


Tribunal depends on the production packages and verification tools. The production packages do not depend on Tribunal.
This is a proposed name and workspace design, not an existing repository.

The first properties should be:
- Field insertion order does not change canonical bytes.
- Adding a duplicate field cannot produce a valid transaction bag.
- A stricter policy cannot authorize more transactions.
- Equivalent signer sets produce the same assembled transaction.
- A changed approval artifact cannot satisfy the original binding, subject to the hash security assumption.
- A revoked, expired, or consumed mandate cannot authorize execution.
The last property is where pkg/verify becomes especially valuable. It can explore a defined lifecycle model rather than only compare outputs.

Ruling: The casting contract does not require immediate adoption of this specific verification library. Preserve the existing oracle tests. Establish the separate verification workspace before the Covenant framework or an autonomous submission system enters qualification.
5. Covenant substrate — The four spells
This is the part of Batch C that I find most promising for the long-term development of Blood Grimoire.

The four spells implement different responsibilities. Keep them independent.
Blood Ward
Structural restrictionsWhat fields may this transaction contain?
Limited gate


Blood Covenant
Policy restrictionsIs this transaction within the declared mandate?
Substrate accepted


Blood Oath
Artifact bindingDoes this digest identify the same bytes?
Primitive accepted


Blood Seal
Evidence integrityDoes this evidence match the original receipt?
Primitive accepted



5.1 Blood Ward
Source at 709a43d

I accept Ward as a limited field-policy interpreter.

I do not yet accept Ward as a complete unsigned-transaction gate.

The source confirms that Ward examines top-level fields only. It also confirms the following documented behaviors:
- Duplicate fields can decode and pass.
- Unknown transaction type codes can receive a clear verdict.
- An absent Fee does not activate a maximum-fee rule.
- A nested signature does not activate the default TxnSignature refusal.
These behaviors are particularly important when Ward sits before an external signing service.
BG-10 — Strict gate profile
NEW · P1 before signing integration
Create a strict pre-signing profile. The existing limited Ward interpreter can remain available for inspection.

The strict profile must reject:
- Duplicate fields.
- Unknown transaction types.
- Unsupported fields for the transaction type.
- Noncanonical representations.
- Existing signatures, including multisignature structures.
- Missing required transaction fields.
- Nested structures that the policy cannot evaluate safely.
Do not assume that an unknown field or structure is harmless.

Ward must examine a canonical transaction representation before it can act as an authority boundary.
5.2 Blood Covenant
Source at 8de373d · Spell specification

I approve the distinction between the spell and the framework.

The spell is a stateless policy interpreter. The framework will require a mandate lifecycle, authenticated principals, persistent state, revocation, and execution control.

Keep the framework unbuilt until the substrate is ready.
BG-11 — Policy completeness
NEW · P1 before authority integration
I identified four requirements that need attention.

A. Decimal overflow

Covenant's parse_u64_strict multiplies the accumulated value by ten without the explicit upper-bound check that Ward implements.

Use the same checked integer conversion in both spells. Reject values outside the supported range.

B. Signature state

The current require_unsigned directive examines the top-level signature and public-key fields. It does not examine the Signers array.

A multisigned transaction can therefore satisfy this particular rule under conditions that the rule's name suggests it should reject.

Use a shared signature-state classifier.

C. Empty policy

An empty or comment-only policy authorizes every transaction that reaches the judge. The specification acknowledges this behavior.

I accept it as interpreter behavior. I reject it as the default behavior of a mandate-enforcement service.

The framework must distinguish between a valid, complete mandate and an incomplete policy file.

D. Economic authority

A maximum Amount rule does not necessarily limit the total economic effect of a transaction.

Consider SendMax, offers, destinations, issued currencies, account changes, and future Hook transactions.

Covenant must eventually support transaction-specific policies. A single generic amount ceiling is not a spending mandate.

The following are proposed future policy dimensions:
Policy dimension	Purpose
Network identity	Prevent approval on the wrong ledger.
Source account	Restrict the account that an agent can use.
Transaction type	Restrict the permitted operation.
Destination and tag	Restrict the intended recipient.
Currency and issuer	Prevent substitution of assets.
Maximum source spend	Bound the economic effect.
Fee budget	Bound ledger costs.
Validity interval	Restrict execution to a permitted period.
Cumulative allowance	Bound expenditure across multiple operations.
Replay protection	Prevent repeated use of an approval.
These are framework requirements. The current spell does not need to implement all of them in Batch C.

The laboratory interpreter remains useful within its stated limits.
5.3 Blood Oath
Specification at e69fb79
Accepted — Digest binding primitive
The 176-byte mutation battery is good evidence. It demonstrates that the tested changes cause a different binding result.

The important feature is that Oath binds exact bytes instead of a natural-language description.

However, I found a terminology inconsistency between Oath and Prepare.
Representation	Prefix
Oath transaction-byte digest	TXN — 0x54584E00
Single-signature payload	STX — 0x53545800
Multisignature payload	SMT — 0x534D5400
The comment above bag_signing_hash in Prepare says that Blood Oath binds that signing digest. Oath's specification describes a different calculation.

Correct this comment. Do not make these representations interchangeable.
BG-12 — Approval context binding
NEW · Framework requirement
A digest binding does not establish that an approver saw, understood, or authorized a transaction.

It also does not establish freshness.

For the framework, I recommend a versioned approval envelope that binds the following:
- Protocol version.
- Network identity.
- Source account.
- Exact unsigned transaction digest.
- Policy identifier and digest.
- Mandate identifier.
- Expected signature mode.
- Unique approval challenge.
- Expiry.
- Approver identity.
The independent signing boundary must authenticate the approval envelope.

Oath can remain a pure binding primitive. Do not put an authentication claim into the primitive merely because the framework needs authentication.

This distinction also aligns with your existing work on Clavi5, XAO Passport, and the external signing boundaries used in your other projects.
5.4 Blood Seal
Specification at b2e487d
Accepted — Evidence integrity primitive
I particularly approve of the decision not to depend on blood-xrpl.

Seal is not inherently a ledger tool. It is a general-purpose evidence integrity tool.

Its lack of ledger dependencies makes it useful throughout the Grimoire:
- Build receipts.
- Agent execution records.
- Policy decisions.
- Audit packages.
- Tool invocation records.
- SanguineOS system-management evidence.
There is one important trust boundary.

An unkeyed hash chain detects changes relative to a trusted original digest. If a party can replace the entries and the expected digest together, that party can create a different internally consistent receipt.

Seal therefore needs an independent anchor when it is used as evidence of prior events.

Possible anchors include a protected audit store or an externally authenticated receipt.

The current spell correctly states that it does not authenticate the identity of a sealer. Extend that language to make the trusted-anchor requirement explicit.

I would also add these tests:
- Duplicate labels in a valid receipt.
- Ambiguous evidence schemas.
- Replay of an old valid receipt.
- Long labels and maximum-size inputs.
- Complete replacement of the evidence and chain.
The last test should demonstrate the limitation of an unkeyed receipt, not expect the primitive to detect a replacement when the expected digest also changes.

That is how we test and document its actual trust boundary.
6. Additional Level 2 battery
The four independent test batteries are necessary, but the greatest remaining risk is now between the spells.

Each spell can correctly implement its own specification while the composed system permits an incorrect outcome.

I recommend a new cross-spell battery.
ID	Test	Required result
SUB-01	Ward rejects, Covenant accepts	No approval request
SUB-02	Ward accepts, Covenant rejects	No approval request
SUB-03	Either policy interpreter encounters an error	No approval request
SUB-04	Transaction changes after policy evaluation	New evaluation required
SUB-05	Network changes after evaluation	Refusal
SUB-06	Policy file changes after evaluation	Original approval cannot authorize the new policy
SUB-07	Autofill changes a field after approval	New approval required
SUB-08	Signer set changes after approval	Refusal or new approval
SUB-09	Approval expires	Refusal
SUB-10	Valid approval is reused	Refusal
SUB-11	A nested field is outside policy coverage	Refusal under the strict profile
SUB-12	An evidence record changes	Trusted seal comparison fails
SUB-13	A tool times out or crashes	No implied authorization
SUB-14	Canonical approval artifact differs from signer input	Refusal
SUB-15	A policy verdict belongs to another transaction	Refusal
SUB-16	Evidence and its unkeyed digest are replaced together	External anchor detects the substitution
Run the applicable cases against the current substrate. Retain the framework-dependent cases as future acceptance requirements.

These are proposed tests. No passes are claimed.
The central Covenant invariant
No transaction may receive execution authority unless the exact transaction, the applicable mandate, and the authenticated approval agree at the signing boundary.

This is the invariant that I would build the future Covenant framework around.
7. Evidence and documentation reconciliation
Your team's own discrepancy report is excellent engineering practice.

It shows that the dossier is a review mechanism rather than a success announcement.
Defect	SOL ruling
DeliverMax in the module header	Confirmed. Correct the map and the header.
57-test scope	Confirmed. Reconcile against actual runner output.
46-case itemization	Confirmed and identified below.
Ward limitation missing from coverage	Confirmed. Add the limitation.
The missing 46th case
I inspected crosscheck/prepare.py.

The script contains 31 Level 1 checks and 15 Level 2 checks.
Level 1 group	Count
Transaction corpus	13
SignerListSet	1
Autofill	5
Multisign base	1
Multisign payload	1
Individual signer blobs	2
Combination and reversed combination	2
Claim payload and signature	2
AccountDelete blocker cases	4
Total	31
The prose groups the multisign build as one check without explicitly distinguishing both the unsigned base and the multisign signing payload.

Both checks exist separately in the script:
- multisign-base
- multisign-payload
The reported headline is internally consistent with the script's item count.

The execution result remains a reported result. I did not rerun the script.
Additional documentation corrections
I recommend four more corrections:
1. Distinguish Oath's transaction-byte digest from Prepare's signing digest.
2. Correct the STM prefix wording in the Prepare README to SMT.
3. Distinguish compiler capability enforcement from operating system confinement.
4. Reserve the formal word Verified for its declared lifecycle state.
Several READMEs use the phrase "CAST — built and verified" while their independent review state remains pending. Prefer "CAST — Level 1 and Level 2 checks passed" where the evidence supports that statement.

The lifecycle vocabulary must remain unambiguous.
8. Batch D — Development order
Batch D is still the correct next major batch.

I would not move the full Covenant framework ahead of it. I would insert a small correction gate between C and D.
Batch C — Prepare
Architecture and reported corpus evidence accepted.

Batch C.1 — Boundary corrections
Petition, preparation, signature state and documentation.

Batch D.1 — Xahau definitions
Independent protocol compatibility.

Batch D.2 — Xahau transaction preparation
SetHook and the remaining supported transactions.

Batch D.3 — Ledger completion and regression
Remaining eight casts and cross-network checks.

Qualification
Independent evidence and the COM battery.


8.1 Do not implement Xahau as a global definitions swap
This is my most important architectural recommendation for Batch D.

Use distinct, immutable protocol profiles.
blood-xrpl
Shared codec and transaction preparation algorithms
XRPL profile
XRPL field definitionsTransaction typesSigning metadataNetwork rulesPinned XRPL fixtures

Xahau profile
Xahau field definitionsHook transaction typesSigning metadataNetwork rulesPinned Xahau fixtures



Each profile should identify its upstream source revision and definitions digest.

Require explicit profile selection wherever network-specific interpretation occurs. Do not use a mutable global selection that can change between preparation, policy evaluation, approval, and signing.

This will support future ledger variants without fragmenting the shared algorithms.
8.2 SetHook serialization
SetHook deserves its own evidence package within Batch D.

It must not inherit a production-ready label from the existing XRPL Payment corpus.

Add tests for:
- Nested Hook object structure.
- Hook array ordering.
- Hook parameters.
- Hook code and hash representations.
- Empty and omitted fields.
- Invalid field combinations.
- Size boundaries.
- Protocol-specific signing fields.
- Network identity conflicts.
- XRPL rejection of unsupported Xahau transaction types.
Keep transaction serialization separate from Hook safety analysis.

A correctly serialized SetHook transaction does not establish that its Hook code is safe to deploy.

Your existing HookForge and HookSentinel directions can eventually provide separate layers of evidence for that problem.
8.3 Do not move the signing boundary
Batch D may prepare transactions for isolated testnet experiments.

It must not introduce automatic submission, hidden signing, production wallet access, or authority delegation as incidental features of the port.

The separation between Blood preparation and Python submission in the Batch C testnet experiment is an acceptable laboratory method. Keep the evidence clear about which component performs each operation.
9. Grimoire maturity assessment
The reported counts indicate strong progress. Keep the different measures separate.
Grimoire casts
41 / 65

63.1% of planned spells cast
Ledger writing
20 / 28

71.4% of Ledger spells cast
MCP authorization
2 / 41

Only two cast spells have recorded operator authorization.
COM qualification
0 / 12

No qualification gates claimed.
Counts from the submitted dossier. These are different maturity dimensions, not a single production-readiness score.
I would not treat COM standing at zero as a failure.

The team is building the components before it attempts qualification. That is the correct order.

The important thing is that nobody treats 41 cast spells as 41 production-qualified tools.
10. Order to the team — Proposed C.1 closure gate
Batch C.1 closure checklist
0 of 10
[ ] BG-01-A: Replace Petition's JSON scanner with structural validation and controlled serialization.
[ ] BG-03-A: Protect executable identity and the operator authorization store.
[ ] BG-07: Establish transaction bag invariants and validate public construction paths.
[ ] BG-08: Add checked arithmetic and network mismatch refusals.
[ ] BG-09: Strengthen multisign assembly and signing-field rules.
[ ] BG-10: Define the strict Ward pre-signing profile.
[ ] BG-11: Correct Covenant numeric parsing and signature-state checks.
[ ] BG-12: Record the framework approval-envelope requirements.
[ ] Reconcile the documentation and test counts.
[ ] Freeze the XRPL regression baseline before the Xahau delta.
 Copy checklist for the team
C.1 is a targeted correction batch. It is not permission to build the full Covenant framework.

Xahau reconnaissance, definitions research, oracle selection, and fixture design can proceed in parallel.
SOL — Final strategic assessment
Mike, I think what you are building has the potential to become considerably more valuable than a Blood-language port of xrpl.js.

The opportunity is to establish a library of small components with independently reviewable responsibilities, explicit capabilities, restricted authority, and reproducible evidence.

That architecture can serve the XRPL, Xahau, Muse, agent applications, and eventually SanguineOS.

The strongest advantage will not come from the number of functions you convert. It will come from the trust boundaries you preserve while converting them.

Do not pursue casting speed at the expense of verification. Do not make the signing boundary more convenient by making it weaker. Do not allow the framework to confuse permission to perform a calculation with permission to execute its result.

The Grimoire's most important product may eventually be an infrastructure layer for agents that must operate within verifiable limits.

Standing rulings:
- Foundation direction: RETAIN
- Shared-package strategy: RETAIN
- Three-level testing contract: RETAIN
- Batch C architecture: ACCEPT
- Targeted C.1 corrections: REQUIRED
- Batch D research: GO
- Batch D implementation: CONDITIONAL GO after the correction gate
- Covenant framework: SEQUENCED — UNBUILT
- COM qualification: 0/12 — Unchanged
- Production and mainnet execution: HOLD
No repository changes, authorization changes, or production actions were made during this review. The new finding identifiers, Tribunal workspace, strict Ward profile, and C.1 gate are my proposed additions for your adoption.

Agents bound by Blood. Authority bound by evidence.

— SOL · ❤️ Blood Grimoire lane
