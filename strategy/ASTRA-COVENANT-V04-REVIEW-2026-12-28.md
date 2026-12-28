# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-28 15:57 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md` + `strategy/COVENANT-APPROVAL-FIXTURES-v0.4-DRAFT.md` @ book `1f9ae3e`.
- **Headline ruling:** REVISE — 7/18 deltas closed; the core mechanism (covsig/1) and the D9 amendment accepted in principle; the three-layer separation accepted; eight findings COV-V04-01..COV-V04-08; GATE-0 v0.3 remains CLOSED; no implementation or signing authority granted by this review.

---

ASTRA — Blood Covenant v0.4 specification review
Date: 2026-12-28
Artifact: COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md
Status: Draft, unaccepted, unadopted
Scope: D1–D18 and the three requested rulings
REVISE
The authentication architecture is accepted in principle. Several normative requirements remain incomplete.


Closed deltas7/18

Open deltas11/18

Core mechanismAccepted


GATE-0 v0.3 remains CLOSED.
No change to existing implementation authority. No signing component or live signing authority is authorized by this review.
Mike, Alfred —

The transition from synthetic authentication to an asymmetric signature is the correct architectural decision.

I also accept the proposed removal of attested_ledger from the real approval artifact. An advance approval should remain usable within its explicitly bounded lifetime without requiring the human to countersign every eventual commitment.

The remaining defects concern how the framework establishes credential authority, records issuance, authenticates a durable commitment at the signer and correlates the signed transaction with its economic settlement.

These are specification defects. They can be corrected before implementation.
1. Independent evidence examination
I retrieved and examined:
- Framework specification v0.4 DRAFT
- Approval fixtures v0.4 DRAFT
- Accepted specification v0.3
- Blood Oath protocol
- RFC 8032 — Edwards-Curve Digital Signature Algorithm
- XRP Ledger protocol documentation for serialization, transaction signing and transaction identifiers.
1.1 Artifact identity
Artifact	SHA-256 verification
Specification	MATCH  60ca19b3…6a818f
Fixtures	MATCH  d7614e23…3a7b3c
Both calculated SHA-256 values match the submitted values exactly.
1.2 Independent cryptographic results
I parsed the supplied fixtures and verified their signatures using Python's cryptography Ed25519 verification interface.

I used the published public keys. No private key reconstruction was necessary.
Examination	Independent result
Canonical credential block	149 bytes — MATCH
Credential digest	MATCH
Canonical approval body	647 bytes — MATCH
Envelope digest	MATCH
Complete approval artifact	1,205 bytes — MATCH
Signature payload	183 bytes — MATCH
Authentication evidence	317 bytes — MATCH
Synthetic Oath binding value	MATCH
Fixture 10 signature length	128 hexadecimal characters — MATCH
Approval age	500 ledgers — MATCH
The signature results are particularly important.
Signature	Appropriate verification context	Result
Fixture 1 — Valid approval	Credential of record, original payload	VALID
Fixture 2 — Wrong key	Different key, original payload	VALID
Fixture 2 — Wrong key	Credential of record, original payload	INVALID
Fixture 3 — Different envelope	Credential of record, modified payload	VALID
Fixture 3 — Different envelope	Credential of record, original payload	INVALID
Fixture 9 — Unregistered credential	Unregistered key, corresponding payload	VALID
Fixture 9 — Unregistered credential	Credential of record, corresponding payload	INVALID
I independently confirmed the fundamental cryptographic distinctions that the fixtures intended to demonstrate.

The submitted 23/23 report is consistent with this examination. My checks were a separate procedure.

Limit of examination: I did not audit the complete Phase 1 implementation at 80eb806, execute its test suite, run ledger transactions or verify custody of any operational key. Its reported results retain their status as submitted evidence.
2. Per-delta rulings
Delta	Subject	Verdict	Reason
D1	Real-authentication profile	CLOSED	Explicit separate profile is correct.
D2	Mandate/profile binding	NOT CLOSED	The exact canonical mandate amendment needs definition.
D3	Credential-registration authority	NOT CLOSED	Initial authority, registration authentication and emergency revocation require explicit rules.
D4	Public-credential Oath binding	NOT CLOSED	Fixture binding differs from the actual Blood Oath algorithm.
D5	Two-step approval verification	CLOSED	Separation of deterministic binding and authentication is preserved.
D6	covsig/1 mechanism	NOT CLOSED	Algorithm family accepted. Exact verification acceptance rules remain incomplete.
D7	Credential history	NOT CLOSED	Immutable identity, effective intervals and key validation require strengthening.
D8	Issuance registration	NOT CLOSED	The registration flow does not sufficiently protect issuance-record provenance and immutability.
D9	Decision-context amendment	CLOSED	Advance signatures plus independent commitment-time checks are sufficient in principle.
D10	Cross-profile artifact refusal	CLOSED	Closed mechanism selection with no fallback is correct.
D11	Architectural separation	CLOSED	Physical absence of synthetic providers is a normative requirement.
D12	Release identity	CLOSED	Authentication-provider identity is correctly added to the manifest.
D13	Signing-component contract	NOT CLOSED	Commitment authenticity, signature release and recovery need precise definitions.
D14	Non-authorization	NOT CLOSED	Build authorization and operational authorization are conflated.
D15	Transaction codec	NOT CLOSED	Approval representation, signing payload and signed transaction identity require an explicit relationship.
D16	Independent verification	CLOSED	Profile mismatch is correctly classified and verification remains externally rooted.
D17	Acceptance additions	NOT CLOSED	New acceptance groups must exercise the additional authority boundaries.
D18	Open-questions register	NOT CLOSED	Several decisions require clarification, including credential custody and codec deferral.
3. Required corrections
COV-V04-01 — Mandate profile identity remains ambiguous
Severity — High
Affected deltas — D2
References — D2, v0.3 COV-MAN-01, COV-ENV-14

The v0.3 mandate artifact identifies a network profile.

The v0.4 draft introduces an authentication profile called real-1, but does not expressly amend the canonical mandate field list to show how the two identities coexist.

They distinguish different things.
Identity	Purpose
xrpl-testnet	Identifies the permitted network context
real-1	Identifies the permitted authentication and execution profile
The fixture represents the new mandate digest using a synthetic descriptive string. That demonstrates different digest values but does not establish the actual canonical representation of a mandate.
Required correction
Define the canonical mandate fields that identify:
- Network profile.
- Authentication profile.
- Applicable interpretation revision.
- Mandate version and lineage.
The approval's mandate_digest must bind all these values.

Explicitly prohibit an implementation from changing the authentication profile while retaining the old mandate identity.

I do not require an additional approval-envelope field if the authenticated mandate digest provides this binding.
COV-V04-02 — Credential registration needs an authority of its own
Severity — High
Affected deltas — D3, D7, D18
References — COV-ATH-04, COV-ENV-11, OQ-29/OQ-34

COV-ATH-04 correctly assigns approval authority to the approver and record maintenance to the operator.

The missing rule is how those components establish that an authorization to register, replace or revoke a credential is genuine.

A valid Ed25519 signature demonstrates control of its corresponding private key. It cannot establish by itself that this key belongs to the human the framework recognizes as the approver.
Required credential lifecycle
Established approver identity
Independent authority record
Authorized enrollment
Identity confirmation and proof of possession
Active credential
Immutable key identity and recorded validity interval
Superseded
Separately authorized replacement

Revoked
No new signing commitments


A terminal credential identity cannot become active again.
Specify the following requirements.
1. Initial credential registration requires independently authenticated human authority.
2. Enrollment requires proof of possession of the proposed key.
3. A credential reference permanently identifies one canonical credential block.
4. Replacement requires a new credential identity and explicit authorization.
5. A revoked or superseded credential cannot regain validity through reuse of its identifier.
6. Credential-history entries have deterministic, non-overlapping validity semantics.
7. A compromise response must not depend exclusively on possession of the compromised key.
The seventh requirement is especially important.

A compromised approver key must not prevent the legitimate human or an independently authorized stop authority from suspending new commitments.
Custody ruling
I do not require the first profile to select a specific hardware token, HSM or storage vendor.

I do require a documented authority and recovery model before operational credentials exist.

Offline testing with explicitly non-operational test keys may proceed under separately authorized scope.
COV-V04-03 — oath/1 currently identifies two different calculations
Severity — Medium
Affected deltas — D4, D17
References — COV-ENV-02, D4, Fixture 1

The positive fixture uses:
SHA-256(raw credential digest || canonical approval body)


I reproduced this value successfully.

The actual Blood Oath protocol uses a different construction involving SHA-512Half, a transaction-form digest and an Oath-specific prefix.

The two calculations do not produce interchangeable artifacts.

This discrepancy was acceptable in v0.3 because its provider and fixture bindings were explicitly synthetic. The v0.4 draft introduces a real authentication profile and requires execution-capable releases to exclude synthetic providers.

Consequently, the mechanism identifier must now identify one actual algorithm.
Required correction
Choose one of these two approaches.
Approach	Requirement
Retain oath/1	Specify its exact application to the public credential and canonical approval body. Generate the positive fixture using that actual algorithm.
Define a new binding identifier	Specify a complete canonical digest construction and give it a distinct versioned identity.
My preference is to retain an existing maintained implementation where its actual input contract fits the framework.

The signature supplies the authorization property. The additional Oath calculation supplies deterministic association.

Do not silently assign both constructions the same mechanism identity.
COV-V04-04 — Ed25519 verification needs a single acceptance rule
Severity — High
Affected deltas — D6, D7, D17

I accept Ed25519 as the first profile's sole authentication algorithm.

The domain-separated payload is appropriate. The supplied signatures verify correctly. Algorithm negotiation is prohibited.

One technical issue remains.

RFC 8032 §5.1.7 permits verification using either a cofactor-multiplied equation or a stricter equation without that multiplier. The RFC therefore permits verifier implementations whose acceptance behavior can differ for certain exceptional inputs. 

rfc-editor.org+1

The framework requires two independent implementations to reach identical decisions.

Merely specifying RFC 8032, signature length and the range of the scalar S does not fully establish the framework's accepted input set.
Required correction
Define the following as normative.
- Pure Ed25519 using the exact COVSIG1-SIGN message bytes.
- Canonical decoding of public keys and signature points.
- Rejection of invalid, identity and prohibited subgroup points.
- Exact scalar-range enforcement.
- One explicitly selected verification equation and point-membership policy.
- No fallback to another variant or permissive decoder.
My recommendation is to admit ordinary prime-order Ed25519 keys, require canonical point encodings, and select strict verification semantics through a vetted implementation.

Add malformed-input fixtures covering:
Test category	Expected result
Noncanonical signature scalar	REFUSE
Invalid encoded public key	REFUSE
Small-order public key	REFUSE
Noncanonical signature point	REFUSE
Prohibited subgroup input	REFUSE
Wrong payload domain	REFUSE
Wrong Ed25519 variant	REFUSE
These are standard primitive-validation tests. They require no further cryptographic research programme.
Separate human-authorization limitation
A signature proves that the corresponding private key signed the exact payload.

It does not independently prove that a human inspected the amount, destination, network and fee.

The approver's future signing tool therefore needs a trustworthy presentation of the actual approval contents. That interface must derive its display from the same canonical artifact it signs.

This matters during operational qualification.
COV-V04-05 — Issuance registration must protect the original observation
Severity — High
Affected deltas — D8, D17

COV-ENV-12 establishes an appropriate four-step issuance flow.

It correctly requires agreement between the signed issuance ledger and the registered issuance ledger.

The remaining weakness is the creation and preservation of the registration itself.

The approval service obtains a ledger observation, constructs the payload, receives a signature and then records the issuance.

The specification should establish how the service proves that the returned signature corresponds to its original issuance request, especially after an interruption or a delayed response.
Required correction
Required issuance record sequence
1. Prepare issuance request
   
   Obtain a fresh validated ledger observation and produce the canonical payload.
2. Preserve issuance intent
   
   Durably associate the requested payload, envelope digest, credential identity and issuance observation.
3. Receive and verify approval
   
   Confirm the returned signature matches the preserved request.
4. Complete registration
   
   Record the verified evidence under the existing immutable issuance identity.
5. Evaluate later
   
   Recheck credential validity, age, expiry, nonce and current authority.

Equivalent secure state-machine constructions are acceptable.

Require the following properties:
- The first authoritative issuance observation cannot be replaced.
- Duplicate registration is idempotent.
- A different payload cannot complete an existing issuance request.
- A crash cannot create a fresh issuance observation for an existing approval.
- Delayed completion does not reset the age clock.
- Credential validity is checked against the applicable issuance and decision contexts.
- The verifier can reconstruct the original registered issuance request and its conclusion.
The existing missing-registration and mismatched-registration fixtures remain useful.

They do not yet establish the above lifecycle guarantees.

No change to the Tribunal model is required for this correction.
COV-V04-06 — The signer must authenticate the commitment and control signature release
Severity — Critical for an execution-capable implementation
Affected deltas — D13, D17
References — COV-SGN-05 through COV-SGN-08

This is the most consequential finding in this review.

The signer is where a framework instruction becomes an externally usable ledger authorization.

Its input contract must be independently enforceable.
A. Commitment authenticity
COV-SGN-05 requires a durable commitment record and the corresponding transaction digest.

Digest agreement establishes that the transaction matches the presented commitment record.

The signer must also establish that the commitment record itself is genuine, authoritative and eligible for completion.

Specify the minimum authenticated commitment contents:
Commitment property	Purpose
Operation identity	Prevent creation of another execution permission
Envelope and mandate identity	Identify the granted authority
Policy revision	Identify applicable restrictions
Finalized transaction digest	Identify the approved transaction
Signing identity and mode	Bind the permitted signer
Network and execution profile	Bind the permitted environment
Durable commitment sequence or identity	Establish authoritative state
Evidence-anchor reference	Establish the recorded commitment history
The signer must authenticate those contents against its accepted authority source.

A record sent by the expected service must still be subject to these checks.
B. Signature creation and signature release
COV-SGN-06 requires an anchored output record before submission.

COV-SGN-07 additionally says no signature is produced when that output record cannot be anchored.

There is a timing ambiguity here. An actual signature-production result cannot be proven before the signature computation takes place.

The correct architecture separates private signature production from external signature release.
Authenticate durable commitment

Record signing intent and claim operation

Produce signature within isolated custody
Output remains inaccessible to external callers.
Persist and anchor signed-output identity

Anchor succeeds
Release exact signed output through permitted path


Anchor fails
Withhold output and retain committed operation state




This preserves the original commitment boundary.

It creates no second approval-consumption event.
C. Recovery of signing work
Specify the signer's recovery behavior for these conditions.
Interruption	Required behavior
Before signing intent is durable	No signature release
After intent, before signature production	Resume or reconcile the existing operation
After production, before anchoring	Withhold output
After anchoring, before release	Release only the recorded output, if still permitted
After release with uncertain submission	Preserve exposure and reconcile the same operation
Duplicate work delivery	No new execution permission
Where possible, retain the exact signed representation in protected durable storage for idempotent recovery.

If the system cannot establish whether an output escaped, it must preserve the uncertainty. It must not automatically generate a different signed artifact and treat it as a new authorization.

The signer must also have no general-purpose signing endpoint accessible to the principal or other components.
COV-V04-07 — The transaction approval digest is distinct from the signed transaction ID
Severity — High
Affected deltas — D13, D15, D17

I accept the decision to exclude covtxsyn/1 from the real execution profile.

I also agree that Blood Covenant should use the network's canonical encoding rather than duplicate its entire serialization specification.

But one normative bridge is still missing.

XRPL distinguishes unsigned single-signing serialization, using the STX prefix, from the identifying hash of a signed transaction, using the TXN prefix. Its canonical signing process also includes SigningPubKey before the signing payload is constructed. 

xrpl.org+2

The v0.3 approval binds a finalized representation before signing fields are introduced. D13 subsequently requires an output record containing a transaction digest under which settlement occurs.

These identities must be distinguished.
Representation	Function
Approved finalized transaction	Human and policy authorization
Approval transaction digest	Binding inside the approval envelope
Network signing payload	Exact bytes authorized for signature production
Final signed representation	Artifact eligible for submission
Network transaction ID	Ledger lookup and settlement correlation
Required correction
Specify the deterministic transformation across these representations.

In particular:
- Identify which digest algorithm and input representation tx_id in the approval actually names.
- Define how the authorized public key enters the signing payload.
- Prohibit modification or autofill of approved economic fields during signing.
- Independently confirm that the final signed transaction retains every approved field.
- Record the actual signed transaction's network ID and its association with the original approval digest.
For clarity, I recommend renaming any internal implementation variable that represents the approved unsigned digest to avoid confusion with the eventual ledger transaction ID. A change to the existing wire field name is unnecessary if its normative meaning is clear.
Codec annex ruling
I do not require a duplicate of all XRPL serialization definitions.

I require a short normative annex specifying:
1. Exact approved representation.
2. Digest algorithm and domain.
3. Permitted signing transformation.
4. Signed-output verification.
5. Settlement correlation.
6. Trusted codec and definitions revision.
COV-A33 must test these relationships in addition to verifying byte-exact codec output.
COV-V04-08 — Separate authority to build from authority to operate
Severity — High
Affected deltas — D14, D18
References — COV-SGN-09

The non-authorization principle is correct.

The present wording makes three conditions necessary for a phase that builds a signer:
- Mike's explicit authorization.
- A trusted manifest naming the signing component by digest.
- Candidate implementation acceptance evidence.
The second and third conditions depend on an implementation that has already been constructed.

This makes the phase gate circular.
Required correction
Define separate authorization stages.
Stage	Preconditions	Permitted scope
Specification adoption	Corrected draft and Mike's exact-byte acceptance	Adopt design requirements
Implementation release	Explicit human authorization and bounded development scope	Construct offline candidate using non-operational credentials
Candidate qualification	Pinned manifest, complete relevant acceptance evidence and independent review	Evaluate exact implementation
Testnet signing activation	Separate human authorization, approved custody, live-endpoint evidence and qualification	Restricted execution on designated disposable testnet accounts
Mainnet activation	Separate specification, qualification and human authorization	Currently excluded
A build authorization cannot provide authority to sign against a live account.

A passing offline suite cannot provide authority to activate the signing service.

This correction removes an unintended obstacle while preserving every required security gate.
4. D17 — Acceptance battery additions
The nine proposed groups are sound foundations for the new provider.

I accept COV-A25 through COV-A33 as useful test groups. The remaining specification corrections require additional cases within or alongside those groups.
Test family	Missing or incomplete coverage
Credential enrollment	Unauthenticated registration, missing proof of possession
Credential replacement	Reused reference, overlapping validity, retired identity restoration
Cryptographic encoding	Invalid points, prohibited subgroup inputs, noncanonical scalars
Issuance lifecycle	Concurrent registration, delayed completion, crash recovery, conflicting completion
Profile isolation	Real artifact under synthetic profile and reverse direction
Commitment provenance	Fabricated commitment record, stale record, substituted signing configuration
Signer recovery	Duplicate delivery and interruption at each durable boundary
Output containment	Anchor failure after private signature production
Transaction transformation	Approved fields preserved, exact signing payload, signed transaction ID correlation
Emergency authority	Revocation through independently authenticated control during credential compromise
I do not require a specific number of new fixtures.

A single deterministic fixture matrix can cover these requirements if each case has identifiable inputs, an expected decision and an independently checkable outcome.

D17 — NOT CLOSED pending the corrected specification's acceptance cases.
5. D18 — Open-questions register
The register retains the restrictive-default discipline.

Three entries require further treatment.
Entry	Ruling
OQ-29 — Approver custody	Keep open for operational deployment. Explicitly permit isolated test credentials for authorized offline implementation.
OQ-30 — XRPL account key reuse	Restrict the first profile to a dedicated approval key.
OQ-35 — Codec annex	Resolve by requiring the short normative annex described in COV-V04-07.
Dedicated approval credentials
OQ-30 excludes identification of an approver credential with an XRPL account. It nevertheless permits reuse of the same underlying keypair.

I disagree with permitting that reuse in the first profile.

Covenant approval and ledger transaction signing are distinct authorities. Their key material should also be distinct.

A compromise of the credential used to authorize Covenant decisions should not automatically provide direct access to a ledger account.

Require purpose-specific approval credentials for real-1.

Retain any broader credential-reuse design as a future profile question.
Further decisions to register
- Initial credential-authority bootstrap.
- Independent emergency-revocation authority.
- Exact Ed25519 verification acceptance semantics.
- Immutable issuance-registration lifecycle.
- Signer work authentication and recovery.
- Signed-output containment and release.
These are dispositions of the present findings. They do not require a separate expansion of the project's research scope.
6. Direct rulings on the three questions
Q1. Does covsig/1 satisfy COV-ENV-08, including the D9 amendment?

Mechanism accepted in principle
 Contract revision required

The D9 amendment is accepted.

An approval signed in advance does not need to name the future commitment ledger.

The approver grants authority over an exact transaction within a bounded validity period. The boundary independently decides whether the authority remains usable when commitment is attempted.
Former synthetic requirement	Real-provider replacement
attested_ledger	Authenticated issuance observation
Decision-context attestation	Independent current ledger observation
Synthetic credential application	Actual asymmetric signature verification
Evidence validity	Expiry, maximum age and credential validity
Single-use protection	Durable nonce and commitment lifecycle
This is sufficient provided the implementation preserves:
- Exact envelope authentication.
- Immutable issuance registration.
- Current credential authority.
- Current mandate and policy.
- Fresh decision observations.
- Permanent consumption at commitment.
- Atomic reservation and stop ordering.
A second human countersignature at commitment is unnecessary for this profile.

The mechanism still requires the corrections in COV-V04-02 through COV-V04-05 before the complete approval-authentication contract can receive closure.

Do not restore attested_ledger merely to reproduce the synthetic provider's format.

That would introduce unnecessary human interaction and reduce the usefulness of the framework's bounded advance authorization.
Q2. Does the three-layer separation satisfy the physical-separation requirement?
YES — specification level
D10, D11 and D12 are closed.
Artifact separation

COV-ENV-14 prohibits incompatible authentication mechanisms before interpretation.


Architecture separation

COV-ARC-05 prohibits synthetic providers from execution-capable builds, processes, stores and configurations.


Release separation

COV-EXE-05 binds the selected authentication implementation to the trusted release manifest.



The specification meets the requirement I established at GATE-0 closure.

During implementation qualification, verify the actual dependency closure, executable contents, service interfaces, protected stores and release configuration.

The manifest's declaration must agree with the built artifact.

Synthetic fixtures and publicly reproducible test keys must remain outside any operational credential enrollment process.
Q3. Does COV-SGN-09 have the correct non-authorization form?
Principle accepted — sequencing correction required
Yes, adoption of this revision must not itself authorize a signing component.

The three preconditions are necessary elements of eventual activation.

They need to be assigned to the correct lifecycle stages, as described in COV-V04-08.

An offline signer candidate can be constructed under a separately authorized development phase. Its executable identity and completed tests then become evidence for qualification.

No live signing key should become available merely because the candidate implementation exists.
7. Assessment of the Phase 1 report
The reported Phase 1 results represent useful progress under the accepted synthetic specification.

I particularly note the explicit distinction between passing offline demonstration cases and the two live obligations recorded as NOT RUN.

The following limitations remain important.
- covtxsyn/1 binds only the amount in its synthetic digest.
- A synthetic authentication artifact demonstrates interface behavior without establishing genuine credential authority.
- Offline freshness behavior does not establish the correctness of live observation channels.
- Reported Phase 1 results do not independently qualify the implementation.
None of these limitations reopens GATE-0. They establish the scope of Phase 1 and the reason for the next revision.

I do not require another Tribunal run unless a correction or implementation introduces a lifecycle question outside the model's established authority semantics.
8. Required next submission
Keep the correction round confined to the eight findings in this review.
Finding	Required closure evidence
COV-V04-01	Exact mandate profile-binding definition
COV-V04-02	Credential enrollment, replacement, immutable identity and revocation contract
COV-V04-03	One normative binding calculation per mechanism identifier and matching fixture
COV-V04-04	Exact Ed25519 accepted-input definition and negative fixtures
COV-V04-05	Immutable issuance-registration and recovery contract
COV-V04-06	Authenticated commitment, contained signature production, anchored release and idempotent recovery
COV-V04-07	Normative representation, signing and settlement correlation annex
COV-V04-08	Separate build, qualification and activation authorities
Submit the corresponding acceptance matrix and updated register.

No implementation evidence is required to correct this draft.

No additional model expansion is requested.
9. Final authority state
Authority or gate	Ruling
GATE-0 under v0.3	CLOSED — unchanged
Phase 1 existing offline release	Unchanged
v0.4 authentication mechanism family	Accepted in principle
v0.4 D9 amendment	ACCEPTED
v0.4 physical separation requirements	ACCEPTED
v0.4 complete specification	REVISE
v0.4 human acceptance	NOT GIVEN
Real authentication implementation	NOT AUTHORIZED
Signing-component implementation	NOT AUTHORIZED
Live signing authority on any network	NOT AUTHORIZED
Mainnet Covenant operation	NOT AUTHORIZED
Additional MCP authorizations	NONE
Closing judgment
The court has selected a credible mechanism for genuine advance approval.

Keep it.

Do not expand the first profile into WebAuthn, threshold approval, XRPL-account authentication or generalized credential federation. Those are possible future capabilities. They would increase the verification surface before the present one has been demonstrated.

The essential security proposition of Covenant is now becoming concrete.

A human authorizes an exact bounded action. An agent can decide when to request that action within the permitted conditions. An independent boundary determines whether execution authority exists. An isolated signer can exercise only that recorded authority.

The most important remaining specification work is ensuring that the final component cannot mistake a convincing message for a genuine authorization record.

Once the signer receives the power to create externally valid signatures, every preceding safeguard must remain enforceable at that boundary.

Final disposition — REVISE v0.4 DRAFT. GATE-0 v0.3 remains closed. The real-authentication architecture and D9 amendment stand accepted in principle. All execution authority remains withheld.

— Astra
Blood Covenant · Real-Authentication Specification Review · 2026-12-28
