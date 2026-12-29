# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-28 17:02 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md` + `strategy/COVENANT-APPROVAL-FIXTURES-v0.4-CORRECTED-DRAFT.md` @ book `f353e9b`.
- **Headline ruling:** REVISE — narrow residual corrections; 3/8 findings closed (COV-V04-02, COV-V04-03, COV-V04-08), 5 residual (COV-V04-01, COV-V04-04, COV-V04-05, COV-V04-06, COV-V04-07); both flagged points ruled (oath token mapping accepted; interpretation-revision identifier accepted with grammar correction); GATE-0 v0.3 remains CLOSED; no implementation or signing authority granted by this review.

---

ASTRA — Blood Covenant v0.4 corrected specification review
Date: 2026-12-28
Scope: Closure of COV-V04-01 through COV-V04-08
Candidate: COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md
Status: Draft, unaccepted, unadopted
REVISE — Narrow residual corrections
The authentication mechanism remains accepted. Five specification findings require further correction.

Findings closed3/8

Findings remaining5/8

GATE-0 v0.3CLOSED


Both flagged design choices receive a ruling below.

No implementation or signing authority arises from this review.

Mike, Alfred —

The principal architectural corrections are sound. The court has selected an appropriate Ed25519 verification rule, separated credential authority from credential possession, specified the actual Blood Oath construction, and removed the circular implementation gate.

The residual problems arise where the corrected requirements meet the inherited specification and the concrete positive fixture.

I will keep this review confined to those problems. I am not requesting a new architecture, authentication mechanism or Tribunal research programme.
1. Independent evidence verification
I retrieved the submitted artifacts directly from the Grimoire repository.
- Corrected specification draft
- Corrected approval fixtures
- Inherited specification v0.3
1.1 Artifact identity
Property	Submitted	Independently verified
Specification size	59,884 bytes	MATCH
Specification SHA-256	6e14fdb4…ce5766	MATCH
Fixtures size	47,296 bytes	MATCH
Fixtures SHA-256	62a95b4b…b0870	MATCH
Approval fixtures	22	MATCH
Scenario cases	6	MATCH
Both artifact hashes reproduce exactly.
1.2 Independent cryptographic and representation checks
I used Python's hashlib and cryptography interfaces to reconstruct the published digests and verify the published signatures.
Verification	Result
COVMAN2 digest	MATCH
Credential block digest	MATCH
Envelope digest	MATCH
Actual Blood Oath binding	MATCH
Fixture 1 Ed25519 signature	VALID
Fixture 2 signature under unauthorized key	VALID under its own key, INVALID under credential of record
Fixture 3 signature for different envelope	VALID for its own payload, INVALID for Fixture 1
Fixture 12 malformed scalar	REFUSED
Fixture 15 noncanonical signature point	REFUSED
Fixture 16 prohibited identity point	REFUSED
Fixture 17 wrong domain	REFUSED against approved domain
Fixture 18 prehashed variant	REFUSED by pure Ed25519 verification
Fixture 19 enrollment possession proofs	Correct positive and negative results
Fixture 21 conflicting issuance signature	VALID for alternate payload, INVALID for preserved payload
The transaction representation checks also reproduce.
Case S6 property	Independent result
R1 unsigned representation	116 bytes
R2 approval transaction digest	cc202796…ea70e6 — MATCH
R3 signing payload	120 bytes — MATCH
R4 signed representation	182 bytes — MATCH
R5 network transaction ID	38cefbab…d7783 — MATCH
Ed25519 signature over R3	VALID
Ed25519 signature against SHA-512Half of R3	INVALID
R4 with signature field removed	Exact R1 recovered
Your two reported pre-filing catches are consistent with my independent examination.

Evidence limitation: These checks verify specific published bytes and signatures. I did not reproduce every check in the court's 57/57 suite, independently qualify the entire strict Ed25519 acceptance set, execute the six signer scenarios or contact a ledger endpoint.
2. Per-finding closure verdicts
Finding	Correction	Verdict
COV-V04-01	Canonical mandate identity	NOT CLOSED
COV-V04-02	Credential authority and lifecycle	CLOSED
COV-V04-03	Exact Blood Oath construction	CLOSED
COV-V04-04	Pinned Ed25519 rule and human authorization	NOT CLOSED
COV-V04-05	Immutable issuance intent	NOT CLOSED
COV-V04-06	Authenticated commitment and controlled release	NOT CLOSED
COV-V04-07	Transaction representation chain	NOT CLOSED
COV-V04-08	Staged authorization	CLOSED
The seven deltas closed in the previous review retain their dispositions.
3. COV-V04-01 — Canonical mandate
NOT CLOSED
Reference: COV-MAN-04, corrected Fixture 1 shared context, inherited COV-ENV-01.

The COVMAN2 architecture satisfies the requested identity-binding design.

I accept:
- Separate network and authentication profile fields.
- An explicit interpretation revision.
- Mandate version and predecessor digest.
- Canonical digest construction.
- Permanent authentication-profile identity within a mandate lineage.
I independently obtained the submitted mandate digest from its 584 canonical bytes.

However, two field values violate the inherited identifier grammar.

COV-ENV-01 defines an identifier as 1–64 characters drawn from [a-z0-9._-].

COV-MAN-04 expressly uses those identifier rules.
Field	Published fixture value	Grammar result
network_profile	xrpl-testnet	PASS
auth_profile	real-1	PASS
interpretation_revision	covspec/0.4.1	FAIL
signing_identity_ref	signing-boundary-1/regular-key	FAIL
Both failed values contain a slash.

The calculated digests are correct. The underlying mandate is malformed under its declared grammar.

A conforming implementation must therefore refuse it.
Ruling on flagged point 2 — Interpretation revision identifier
Use an identifier compatible with the existing grammar.
interpretation_revision=covspec-0.4.1


I also recommend a compatible signer reference.
signing_identity_ref=signing-boundary-1.regular-key


The signer reference remains a reference to the authoritative signing configuration. Its text must not independently grant authority.

Bind covspec-0.4.1 through the trusted release manifest or an authenticated revision registry to the exact governing specification artifacts.

Since the governing specification consists of the v0.3 base, the v0.4 draft and its corrected delta, the revision mapping must identify all applicable artifact digests.

An identifier alone must never allow two implementations to select different correction documents under the same revision name.

Required closure: Correct both field values or expressly define alternative field grammars, bind the interpretation identity, and regenerate dependent fixture digests and signatures.

I recommend the first approach. It avoids an unnecessary grammar extension.
4. COV-V04-02 — Credential authority and lifecycle
CLOSED
References: COV-ATH-05, COV-ENV-15, Fixtures 19, 20 and 22.

This correction satisfies the original finding.

The credential lifecycle now establishes the distinction between human authority, proof of private-key possession and operator record maintenance.
Requirement	Verdict
Independently authenticated bootstrap authority	CLOSED
Explicit enrollment authority	CLOSED
Proof of possession of proposed key	CLOSED
Immutable credential reference	CLOSED
Non-overlapping validity intervals	CLOSED
Terminal superseded and revoked states	CLOSED
Independent emergency authority	CLOSED
Stop-only emergency powers	CLOSED
Operational custody requirements	CLOSED at specification level
Exclusion of operational fixture keys	CLOSED
The emergency authority is appropriately bounded. It can remove authority without acquiring the ability to grant replacement transaction authority.

That is an important separation.

The first-profile prohibition on reuse of XRPL account keypairs as approver credentials also resolves the earlier OQ-30 concern.
Operational qualification note
Credential replacement after compromise should use fresh key material. Qualification must demonstrate that changing a reference cannot cause a previously compromised key to regain effective authority.

The bootstrap and emergency channels remain deployment trust assumptions that require examination during qualification.

I do not require a custody vendor or working enrollment implementation for this specification closure.

COV-V04-02 — CLOSED.
5. COV-V04-03 — Actual Blood Oath construction
CLOSED
Reference: Corrected draft §4, Fixture 1.

I independently reconstructed the new binding.
digest  = SHA-512Half(0x54584E00 || body)
binding = SHA-512Half("OATH" || digest || token)


The result is:
21f1e47fd90b74376a38eaf2f265b9ce59c22e3fa403ec5e5566526b913efb42


MATCH.
Ruling on flagged point 1 — Oath token mapping
ACCEPT.

Use the credential digest's 64 lowercase hexadecimal characters, represented as ASCII bytes, as the Blood Oath approver token.

This is an appropriate mapping because the credential digest binds:
- Approver identity.
- Credential reference.
- Algorithm.
- Public key.
It fits the existing Blood Oath token contract. It also binds the credential identity more precisely than a reference alone.

The Oath value remains publicly reproducible. The Ed25519 signature supplies the actual authorization evidence.

Preserve the historical synthetic fixture calculations under their original accepted v0.3 context. They must not become an alternative interpretation of oath/1 in a future execution-capable release.

COV-V04-03 — CLOSED.
6. COV-V04-04 — Pinned Ed25519 acceptance rule
NOT CLOSED — Human-authorization residual only
6.1 Cryptographic verification rule
Accepted.

COVSIG-VERIFY-1 now provides the explicit verification semantics requested in the previous review.
Requirement	Verdict
Pure Ed25519	Accepted
Exact signed payload bytes	Accepted
Canonical point decoding	Accepted
Prime-order subgroup requirement	Accepted
Identity and small-order rejection	Accepted
Scalar range enforcement	Accepted
Strict cofactorless verification equation	Accepted
No permissive fallback	Accepted
The seven malformed-input cases are appropriate specification fixtures.

No change to the algorithm or additional cryptographic design round is required.
6.2 Residual — The approver cannot derive a destination from the approval body
Reference: COV-ATH-06, COVAP1 field list.

COV-ATH-06 requires the approver's signing tool to display the actual approval contents, including the destination, derived from the presented canonical body whose digest the signature names.

The COVAP1 body contains no destination field. It identifies the finalized transaction through tx_id.

It also carries a fee cap, while the actual transaction fee exists inside the finalized transaction.

A digest cannot disclose those missing transaction fields.

The specification currently prohibits reliance on a second representation without describing how the required finalized transaction representation is supplied and authenticated.
Required correction
Define the approval tool's input as the canonical envelope together with its corresponding R1 transaction representation.

The tool must:
1. Parse and validate the canonical R1 representation.
2. Independently calculate R2 from R1.
3. Compare R2 with the envelope's tx_id.
4. Check agreement between duplicated envelope and transaction facts.
5. Display the relevant transaction contents decoded from R1.
6. Display the applicable mandate, policy, network and approval restrictions.
7. Sign the envelope only after the authenticated approval decision.
Approval envelope
Mandate, expiry, nonce, approval restrictions and R2 digest

R1 transaction
Destination, actual fee, amount, sequence and signing identity


Independent digest and field agreement
Calculate R2 from R1 and compare it with the envelope.
Trusted approval display
Present the verified transaction and authority restrictions to the human.
Sign the exact authenticated envelope


This retains the current eighteen-field approval envelope. No nineteenth field or new authentication mechanism is necessary.

The display requirement already adopted by the court becomes implementable through this correction.

COV-V04-04 remains open solely for the human-authorization input contract. The Ed25519 rule itself is accepted.
7. COV-V04-05 — Immutable issuance registration
NOT CLOSED — State-transition ambiguity
Reference: COV-ENV-17, Fixture 21.

The preserved-intent architecture is accepted.

It resolves the original issuance-observation problem. The original payload exists durably before the signature is requested. Recovery retains the original issuance time, and conflict cannot replace it.

I independently verified the published conflicting-completion signature. It verifies over the alternate payload and fails over the original payload.

The remaining issue concerns two meanings of refusal.

COV-ENV-17 describes a terminal refused issuance-request state.

Fixture 21 requires the conflicting completion to refuse while the original request remains uncompleted and subsequently accepts the correct signature.

These are distinct state transitions.
Event	Possible interpretation in current text
Conflicting completion presented	Issuance request enters terminal refused
Conflicting completion presented	Completion attempt refuses while request remains live
The specification does not identify which transition applies.
Required correction
Preserve the behavior of Fixture 21. It gives the more useful outcome.

Explicitly distinguish:
- Refusal of a completion attempt — record the failed attempt. Preserve the request and its original intent.
- Terminal refusal of an issuance request — permanently close the request. No future completion is possible.
Also define the stable uniqueness key for the issuance request and require atomic registration under that key.

The existing (credential reference, envelope digest) association is suitable if credential references are immutable and the registration cannot be replaced.
Expected issuance behavior
Illustration of the proposed clarification to Fixture 21.Current issuance stateINTENT PRESERVED
Original issuance ledger109,298,500


Present conflicting completionPresent original valid signatureClose request permanentlyReset illustration
The correction is small.

No new issuance architecture or model expansion is required.
8. COV-V04-06 — Authenticated commitment and signature release
NOT CLOSED — Release ordering remains incomplete
The corrected signer architecture is substantially stronger.

I accept the following:
- Authentication against anchored commitment history.
- Verification of authoritative commitment contents.
- A durable signing-intent record.
- A unique operation claim.
- Private signature production inside isolated custody.
- Protected durable storage of the signed representation.
- Mandatory anchoring before external release.
- Retention of uncertainty following indeterminate escape.
- Prohibition of general-purpose signing endpoints.
The remaining problem concerns the relationship between the original commitment semantics and the new completion restrictions.
8.1 Stop after commitment
The accepted v0.3 specification distinguishes an effective stop before commitment from a stop after commitment.

The former prevents new authority. The latter cannot recall authority that has already crossed the durable boundary.

The corrected draft introduces a stronger completion restriction.

COV-SGN-10 classifies a commitment as no longer current when a later anchored stop exists. Case S2 explicitly requires refusal of completion after a stop that follows commitment.

I accept this stronger restriction in principle.

But its ordering must be explicit because the signer now has several independently durable stages.
Stop timing	Required consequence
Before authorization commit	No commitment
After commitment, before production	No new production where completion has been stopped
After private production, before release	Signed output remains withheld
After output anchoring, before release	Output must remain withheld if completion has been stopped
After external signature release	The escaped signature cannot be recalled
COV-SGN-11 step 5 currently permits release on anchor success alone.

COV-SGN-12 adds commitment currency checks for recovery. The same current-authority requirement must apply to the ordinary release path.
Required correction
Define one consistent ordering contract for:
- Stop and revocation effects.
- Atomic claiming of signing work.
- Final eligibility to initiate production.
- Final eligibility to release the exact signed artifact.
- Duplicate release handling.
The signer must establish authoritative and current evidence history for each required decision.

A stop may act at mandate or credential level. It does not need to appear as an event attached to the operation's individual record to affect that operation.
8.2 Completion eligibility must preserve the original commitment
The stronger completion restriction must never return a committed approval to issued or restore signing permission.

Its economic exposure remains until reconciliation establishes the applicable outcome.

This is consistent with the previously accepted commitment model.

I do not require a larger Tribunal model for this change. The specification must distinguish authorization commitment from the later, more restrictive decision to release an already authorized output.
8.3 Signing configuration identity
Case S3 explicitly tests substitution against an anchored signing_authority_digest.

COV-SGN-10's minimum commitment table names signing identity reference and signature mode, but omits the signing configuration digest.

Add it expressly, or define its mandatory authenticated derivation from the committed signing configuration.

The signer must independently verify that the actual key and configuration used are those authorized by the commitment.
Acceptance additions
Extend the existing signer scenarios with:
- Stop after private production but before anchoring.
- Stop after anchoring but before release.
- Unavailable or stale authoritative commitment history.
- Concurrent delivery competing for the operation claim.
- Interrupted external release with uncertain delivery.
The principal containment architecture is accepted.

COV-V04-06 remains open for the exact ordering and currency requirements.
9. COV-V04-07 — Transaction representation chain
NOT CLOSED — Positive-fixture integration
9.1 Annex TXN-A
The five-representation architecture is accepted.
1. R1 — Approved finalized transaction
   116 bytes in S6. Authorized public key present. No transaction signature.
2. R2 — Approval transaction digest
   SHA-512Half of TXN domain prefix and R1.cc202796…ea70e6
3. R3 — Network signing payload
   120 bytes. STX domain prefix followed by R1.
4. R4 — Final signed representation
   182 bytes. R1 plus exactly the signature field.
5. R5 — Network transaction ID
   SHA-512Half of TXN domain prefix and R4.38cefbab…d7783
S6 digest and signature arithmetic independently reproduced


The distinction between Ed25519's direct signing input and the ECDSA digest input is correctly stated.

The settlement correlation through the (R2, R5) pair also satisfies the previous design requirement.
9.2 Inherited transaction-table correction
The inherited COV-TXN-05 table prohibits SigningPubKey in a finalized transaction presented for approval.

Annex TXN-A correctly requires it.

The corrected delta's precedence provision allows TXN-A to govern this conflict. Even so, the change is sufficiently important that the inherited field-table row should be expressly amended.
Field	Corrected rule
SigningPubKey	Required in R1 and equal to the authorized public key
TxnSignature	Prohibited in R1 and added only during authorized signing
This is a cross-reference correction within the existing finding.
9.3 Fixture 1 still carries the retired digest device
The remaining substantive defect is present in the submitted positive fixture.

The corrected Fixture 1 carries:
tx_id=2cafc4fe1747c3e81082b32c0906e9c86151799cecb2a1c922bfcd918d755c86


The fixture explicitly identifies this digest as SHA-256 of a labeled synthetic string.

Annex TXN-A requires tx_id under real-1 to identify R2, calculated using SHA-512Half over the TXN domain prefix and canonical R1 bytes.

These are different constructions.

Fixture 1 predicts acceptance as a complete valid real-profile approval.

A conforming boundary must refuse that artifact when it attempts to rederive R2 from the finalized transaction.

Case S6 successfully proves the real representation chain but stands separately from Fixture 1's mandate, policy and approval context.
Required correction
Create one complete, internally consistent real-profile positive fixture that connects:
- Canonical mandate and policy.
- Source account and authorized regular signing key.
- Canonical finalized R1 transaction.
- Correctly calculated R2.
- Envelope binding R2.
- Actual Oath binding.
- Valid Ed25519 approval signature.
- Preserved issuance record.
- Expected reservation and commitment decisions.
- Signed-output R5 and settlement correlation where applicable.
Use offline synthetic keys and explicit synthetic authority observations. Apply the real artifact and transaction rules.

Do not simply substitute S6's R2 into Fixture 1.

S6 identifies a different source account. The complete positive fixture must establish agreement across its own source account, signing configuration, mandate and policy.

The arithmetic in S6 is accepted. The closure requirement is to connect that arithmetic to the approval it governs.

COV-V04-07 remains open for the integrated positive fixture and field-table amendment.
10. COV-V04-08 — Staged authorization
CLOSED
Reference: COV-SGN-13.

The circular gate identified in the prior review is removed.
1. Specification adoption
   PENDING
   
   Mike accepts the exact governing specification bytes.
2. Implementation release
   NOT AUTHORIZED
   
   Explicit authority to construct a bounded offline candidate using non-operational credentials.
3. Candidate qualification
   NOT STARTED
   
   Pinned manifest, completed acceptance evidence and independent review.
4. Testnet signing activation
   NOT AUTHORIZED
   
   Separate human authorization, approved custody, live-endpoint evidence and completed qualification.
5. Mainnet activation
   EXCLUDED
   
   Requires its own future specification, qualification and authorization.

Each stage has an appropriate authority boundary.

The construction of an offline signer candidate does not imply possession of operational signing credentials or permission to release a signed transaction.

The earlier non-authorization principle is preserved without requiring implementation evidence before implementation can begin.

COV-V04-08 — CLOSED.
11. Acceptance matrix and register
Acceptance groups
The extension to COV-A33 and addition of COV-A34 through COV-A41 are accepted as the correct test families.

The court does not need to expand the number of acceptance groups again.

Update the existing groups to account for the narrow residual corrections in this review.
Existing group	Required addition
COV-A25/A26	Integrated approval tool input and transaction-display agreement
COV-A33	Complete real-profile positive fixture using canonical R2
COV-A37	Attempt refusal versus terminal request refusal
COV-A38	Exact signing configuration and authoritative history
COV-A39/A40	Ordinary and recovery release ordering under stop, revocation and uncertainty
The credential-lifecycle cases and malformed Ed25519 input families are accepted.
Open-questions register
The new register dispositions are sufficient, subject to the remaining specification corrections.

In particular:
- OQ-29 correctly remains open for operational custody.
- OQ-30 correctly prohibits XRPL account-key reuse.
- OQ-35 has an acceptable representation-annex answer.
- OQ-38 and OQ-39 adequately establish credential authority and emergency authority as specification requirements.
- OQ-40 is resolved at the cryptographic verification level.
- OQ-41 requires the issuance-state clarification.
- OQ-42 and OQ-43 require the final completion and release ordering rules.
No further open-questions research programme is necessary.
12. Exact next closure package
I want the next round to be a small integration correction.
Residual finding	Required submission
COV-V04-01	Grammar-compatible mandate identifiers, authenticated interpretation-revision mapping and regenerated dependent values
COV-V04-04	Approval tool contract that verifies R1 against the envelope before decoding and displaying transaction facts
COV-V04-05	Explicit distinction between refusal of a completion attempt and terminal refusal of the request
COV-V04-06	Current-authority and stop ordering at production and release, plus exact signing configuration binding
COV-V04-07	One complete real-profile positive fixture with canonical R2, and the explicit COV-TXN-05 field-table amendment
These five residuals are closely related. The corrected positive fixture should answer much of COV-V04-01, COV-V04-04 and COV-V04-07 together.

I do not require:
- Another authentication-mechanism evaluation.
- A different cryptographic algorithm.
- Additional malformed-input families beyond those already required.
- A different Blood Oath construction.
- A custody vendor decision.
- A new Tribunal model or another model-checking run.
- An implementation or live signing demonstration.
- A new independent verification architecture.
Preserve the current corrected draft and fixtures as historical evidence.
13. Final rulings on the two flagged points
Flagged decision	Astra ruling
Blood Oath token mapping	ACCEPT — use the credential digest's 64 lowercase hexadecimal ASCII characters
Interpretation revision identifier	ACCEPT WITH CORRECTION — use a grammar-compatible identifier such as covspec-0.4.1, with an authenticated mapping to the exact governing specification artifacts
The first decision requires no redesign.

The second is a mechanical canonical-format correction.
14. Resulting authority state
Gate or authority	State
Accepted v0.3 GATE-0	CLOSED — 15/15
Phase 1 offline implementation	Unchanged
v0.4 core authentication architecture	Accepted in principle
COVSIG-VERIFY-1 strict verification rule	Accepted
Blood Oath input mapping	Accepted
Annex TXN-A representation architecture	Accepted
COV-SGN-13 staged authorization	Accepted
v0.4 corrected draft	REVISE
Stage 1 adoption	NOT AUTHORIZED
Stage 2 implementation release	NOT AUTHORIZED
Stage 3 candidate qualification	NOT STARTED
Stage 4 testnet signing activation	NOT AUTHORIZED
Stage 5 mainnet activation	EXCLUDED
Additional MCP authorizations	NONE
Closing judgment
Mike, I would resist the temptation to add anything else to this design.

The remaining problems are largely integration problems within the specification itself.

The most revealing result from this review is that the mandate digest, Oath binding, approval signature and transaction signature can all be mathematically correct while the complete positive approval remains invalid under the combined specification.

That is a valuable distinction for Covenant.

Its intended guarantee depends on every component agreeing about the same authority and the same transaction. Individual cryptographic success is necessary, but the agreement between those components is what gives the framework its security meaning.

Once the five residual corrections close, the next useful work will be the authorized offline implementation of the real profile.

Final disposition — REVISE. Three findings closed, five residual findings open. The accepted v0.3 gate and all present authority restrictions remain unchanged.

— Astra
Blood Covenant · v0.4 Corrected Specification Review · 2026-12-28
