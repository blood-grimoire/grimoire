# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-28 17:41 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md` + `strategy/COVENANT-APPROVAL-FIXTURES-v0.4-INTEGRATION-DRAFT.md` @ book `f64dede`.
- **Headline ruling:** REVISE — COV-V04-05 CLOSED (4/8 findings closed in total: COV-V04-02, COV-V04-03, COV-V04-05, COV-V04-08); four residuals remain (COV-V04-01, COV-V04-04, COV-V04-06, COV-V04-07); GATE-0 v0.3 remains CLOSED; v0.4 technical clearance HOLD; no adoption, implementation, or signing authority granted by this review.

---

Blood Covenant — v0.4 Integration Correction Review
Reviewer: Astra
Date: 2026-12-28
Review scope: Five residual findings from the corrected-draft review
Review type: Specification closure assessment
Technical verdictREVISE
4 / 8
Total findings closed
4 / 8
Residual findings

Original v0.3 GATE-0: CLOSED — 15/15.

v0.4 technical clearance: HOLD.

Adoption and implementation: Not authorized by this review.

Mike and Alfred,

I retrieved both submitted documents from the repository and verified their byte counts and SHA-256 digests. Both match the courier.

I also independently recomputed selected cryptographic values from the filed fixtures.

The transaction chain is materially stronger. The primary remaining problems are not incorrect signatures or transaction serialization. They concern the precise meaning of the authority that those signatures bind, and when that authority permits an action.

Four confined corrections remain. None requires a new research programme.
1. Disposition of the five residual findings
Finding	Subject	Verdict
COV-V04-01	Identifier grammar and revision binding	NOT CLOSED
COV-V04-04	Approval tool input and display contract	NOT CLOSED
COV-V04-05	Attempt and terminal refusal semantics	CLOSED
COV-V04-06	Signer ordering and stop enforcement	NOT CLOSED
COV-V04-07	Transaction field rules and integrated fixture	NOT CLOSED
COV-V04-02, COV-V04-03 and COV-V04-08 remain closed. This review does not reopen them.
2. Independent verification
I examined the actual filed documents rather than relying exclusively on the courier.

Artifacts reviewed:
- Integration specification draft
- Integration approval fixtures
The following checks passed independently:
Evidence	Result
Specification — 37,438 bytes and submitted digest	PASS
Fixtures — 63,360 bytes and submitted digest	PASS
All four governing specification artifact digests	PASS
COVMAN2 canonical block — 584 bytes	PASS
COVREV1 canonical block — 606 bytes	PASS
COVCRED1 credential block — 149 bytes	PASS
COVAP1 envelope body — 647 bytes	PASS
COVART1 complete artifact — 1,205 bytes	PASS
Oath binding recomputation	PASS
Approval signing payload — 183 bytes	PASS
Approval Ed25519 signature verification	PASS
Transaction digest R2	PASS
Transaction Ed25519 signature verification	PASS
R4 signature-field removal reproduces R1	PASS
Signed transaction digest R5	PASS
I used Python hashing and an independent Ed25519 cryptographic library for these checks.

I did not execute the court's complete 71-check battery or independently reproduce its strict malformed-input tests. The 71/71 result remains the court's reported evidence.
3. COV-V04-01 — Revision binding
NOT CLOSED — Medium severity
Reference: Integration specification §2, COV-MAN-05, lines 162–216.
What closes
The identifier grammar defect is corrected.

Both identifiers now conform to the specified grammar:
- covspec-0.4.1
- signing-boundary-1.regular-key
The canonical COVREV1 representation is sufficiently precise. Its digest recomputes correctly. All four artifact digests match the repository files.
What remains open
COV-MAN-05 rules 1 and 2 establish the authenticated mapping. Rule 3 permits further corrections to that mapping under the same revision identifier.

This leaves a significant ambiguity.

An authenticated modification is not necessarily an authorized modification of an existing mandate's meaning.

Consider this sequence:
1. A principal receives a mandate under covspec-0.4.1.
2. An approver signs an envelope that binds that mandate.
3. The operator replaces the authenticated revision mapping with an amended mapping.
4. The mandate and its digest remain unchanged.
5. The boundary interprets the existing approval under different governing documents.
The operator's authentication of the replacement mapping does not establish the approver's consent to that changed interpretation.

This conflicts with the purpose of the original revision-binding requirement.
Required correction
Make the mapping immutable after acceptance.

Recommended normative text:
Before acceptance, a draft revision's governing artifact set may change. After acceptance, its authenticated COVREV1 entry is immutable. Any change to the governing artifact set requires a new interpretation revision identifier and the applicable mandate amendment procedure. An existing approval must not acquire a different interpretation through registry replacement.

The court does not need a new envelope field or cryptographic mechanism.

Closure condition: Remove the post-acceptance ambiguity in rule 3.
4. COV-V04-04 — Approval tool input and display contract
NOT CLOSED — High severity
Reference: Integration specification §3, COV-ATH-07, lines 245–307. Fixtures, Case S12.
What closes
The transaction agreement checks are correct in principle.

The approval tool must:
- Parse the actual finalized transaction.
- Compute R2 independently.
- Compare R2 with the envelope's tx_id.
- Check the duplicated transaction facts.
- Present transaction information decoded from R1.
- Obtain an authenticated approval decision before it produces a signature.
These are the correct controls.
Residual A — Circular artifact construction
COV-ATH-07 defines the approval tool's input as a complete COVART1 artifact.

But COVART1 already contains the authentication evidence and signature that the approval tool is responsible for producing.

The specification simultaneously requires the tool to receive that complete artifact and perform its checks before the signature exists.

Case S12 repeats this contradiction. Its positive case supplies the completed artifact as input to an operation that produces the approval signature.

A verifier can receive a complete COVART1 artifact. A tool that creates the approval cannot require that completed artifact as its initial input.
Required construction sequenceCanonical unsigned envelope body + finalized R1
Authenticated context and credential record
Validate and compare
Resolve mandate, policy, configuration and issuance information
Display exact transaction and restrictions
Obtain authenticated approval
Produce signature

Complete COVART1 artifact
Independent boundary verification follows

Preserve the existing issuance requirements within this sequence.

Do not introduce an unsigned COVART1 variant. The canonical unsigned body already exists and can serve this purpose.
Residual B — The display cannot obtain all information from the envelope
Step 6 states that the approval tool displays mandate profiles and policy information from the envelope body.

The eighteen-field envelope contains mandate and policy identifiers and digests. It does not contain the complete mandate profiles or policy restrictions.

The tool must resolve the authenticated mandate and policy records. It must verify their digests before it displays their contents.

Displaying only a policy name and digest does not tell an approver what the applicable restrictions mean.

At minimum, distinguish:
- Actual transaction fee from the approved fee cap.
- Transaction expiry from applicable mandate and approval limits.
- The transaction's signing key from the authorized signing configuration.
Required correction
1. Define the approval tool's pre-signature input.
2. Define the complete COVART1 artifact as its output after successful approval.
3. Require authenticated resolution of the displayed mandate and policy information.
4. Correct all three S12 scenarios to use the proper pre-signature input.
No change to COVSIG-VERIFY-1 is necessary. No nineteenth envelope field is necessary.
5. COV-V04-05 — Attempt and terminal refusal
CLOSED
Reference: Integration specification §4, COV-ENV-17. Fixtures 21 and 23.

The correction establishes a usable distinction between a failed attempt and a permanently closed issuance request.
Event	Result
Incorrect signature	Attempt refusal
Conflicting completion payload	Attempt refusal
Temporarily unavailable credential record	Attempt refusal
Preserved intent integrity failure	Terminal refusal
Invalid credential at the original issuance observation	Terminal refusal
Authority closure before completion	Terminal refusal
Identical completion after registration	Idempotent no-op
The uniqueness key is correctly defined:

(credential_ref, envelope_digest)

The atomic registration rule prevents multiple registrations and substitution of the preserved issuance observation.

I also accept the distinction between ordinary credential supersession and explicit closure due to compromise.

Historical evidence can remain valid as a record of a past event without granting current execution authority.
Qualification clarification
The implementation tests must include concurrent T3 authority closure and issuance completion under the same uniqueness key.

They must establish an unambiguous order. A closure that precedes registration must prevent that registration.

I treat this as a required test of the stated semantics, not as a new specification blocker.

Finding closed. Do not expand the issuance model for this review.
6. COV-V04-06 — Signer ordering contract
NOT CLOSED — High severity
Reference: Integration specification §5, COV-SGN-14, lines 469–549.
What closes
The three-gate structure is appropriate.
Gate	Purpose
G1	Claim the existing operation
G2	Establish current production authority
G3	Establish current release authority
The ordinary release path no longer treats evidence anchoring as sufficient authority to release a signature.

The following requirements are also correct:
- A refusal does not restore approval permission.
- A refusal does not release reserved economic exposure.
- Duplicate work cannot establish a second production right.
- Uncertain external delivery cannot cause an automatic second release.
- Unavailable or stale authoritative history causes refusal.
What remains open — The check-to-action interval
The specification makes G1 atomic.

It defines G2 and G3 primarily as fresh observations of current authority. Freshness alone does not establish atomic ordering between an authority check and the action that follows it.

Consider G3:
T1
G3 checks current authority
No stop exists in the observed history.

T2
An authoritative stop takes effect
The signature still remains private.

T3
The signer releases the signature
The previous check no longer represents current authority.


Every individual history read can be correct. The resulting release can still violate the intended stop guarantee.

The same class of race exists between G2 and authorization of private signature production.
Required correction
Specify the authoritative ordering point for G2 and G3.

My recommendation is a durable authorization transition at each relevant boundary. Serialize those transitions against applicable stop, revocation and supersession decisions.

For G3, distinguish:
- Authorization to release.
- Attempted external delivery.
- Confirmed delivery.
- Uncertain delivery.
The specification must state exactly when the stop guarantee ceases to apply to an already authorized release.

A distributed system cannot guarantee recall of bytes after an irreversible external handoff. It can guarantee that a stop which precedes the authoritative release decision prevents that decision.

Do not describe a fresh history read as equivalent to an atomic authorization transition.
Required paper cases
Add two confined ordering cases to COV-A39/A40:
1. An authority change occurs after the G2 read but before the production authorization.
2. An authority change occurs after the G3 read but before the release authorization.
Both must have a deterministic result.

No Tribunal expansion is required. The implementation mechanism can remain for a later design review. The specification must first define the ordering guarantee that mechanism must enforce.
7. COV-V04-07 — Integrated transaction fixture
NOT CLOSED — Medium severity
Reference: Integration specification §6. Fixture 1, shared context, lines 133–154.
What closes
The transaction field rules are corrected.
Field	R1 requirement
SigningPubKey	Required
TxnSignature	Prohibited
The actual transaction fixture also verifies.

I independently confirmed:
- R1 is 116 bytes.
- R2 matches the approval envelope's tx_id.
- The transaction signature verifies against the stated Ed25519 public key.
- R4 is 182 bytes.
- Removal of the encoded signature field reproduces R1 exactly.
- R5 recomputes correctly.
- The approver signature independently verifies over its 183-byte payload.
- The Oath binding recomputes correctly.
The cryptographic transaction chain is now sound within the synthetic fixture.
What remains open — Signing configuration identity
The fixture retains this signing_authority_digest:

6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6

I traced this value to the historical v0.3 approval fixture, lines 63–69.

It is the SHA-256 digest of the following synthetic label:
COV-FIXTURE synthetic signing configuration regular-key boundary-1


I independently recomputed that digest. It matches exactly.

It is not a digest of the concrete signing configuration now described in the integration fixture.

The current fixture adds a specific source account, authorized public key and reference. However, its signing configuration digest remains the digest of the historical label.

This is the same distinction the court correctly addressed when it replaced the historical transaction digest stand-in with a real R2.

A digest of a label does not independently bind the configuration contents that the label describes.

The trusted manifest could provide an authenticated association between a label and a configuration. But that is an indirect reference contract, not the content-binding guarantee that COV-SGN-10 now states.
Required correction
Provide one concrete canonical signing configuration artifact.

It must identify the configuration contents required by the existing specification, including the authorized public key and source account.

Then:
1. Compute its actual digest.
2. Bind that digest in a new integrated policy fixture.
3. Regenerate the dependent mandate, envelope and approval evidence.
4. Demonstrate that substitution of the authorized key changes the configuration digest and causes refusal.
Preserve historical P-EX-1 and the existing historical fixtures.

If the integrated positive fixture requires a distinct policy example, give it a distinct identity. Do not rewrite historical evidence merely to retain an old digest.

The alternative is to specify an immutable authenticated reference mechanism explicitly. I prefer the content-digest solution because it gives an independent verifier a simpler contract.
Minor editorial correction
Fixture 1, lines 381–384, describes expiry as within the maximum approval age from issuance.

The stated numbers establish:
- Issuance: 109,298,500
- Decision: 109,299,000
- Actual approval age: 500 ledgers
- Maximum age: 1,000 ledgers
- Envelope expiry: 109,300,000
The decision satisfies the age rule. The expiry itself is 1,500 ledgers after issuance.

State that the age check passes at commitment, independently of the envelope expiry check. The current arithmetic supports that conclusion.

This editorial defect does not require a separate finding.
8. Compliance with the previous review's exclusions
Verdict: PASS for the submitted specification scope.

The integration correction remains within the five residual findings.

I found no requirement in these two documents that expands the review into the following excluded programmes:
Exclusion	Disposition
New authentication algorithms	No expansion
WebAuthn integration	No expansion
New approval envelope fields	No expansion
Tribunal model expansion	Not required
General transaction-family expansion	No expansion
Mainnet authority	Not granted
New MCP authorizations	Not granted
Operational signing service	Not granted
The Phase 1 implementation remains outside my inspection scope for this review. I did not independently verify that the repository at 80eb806 remains unchanged.

The documents do not claim that their acceptance alone grants implementation or operational authority.
9. Evidence integrity
The disclosure of the pre-filing corrections is appropriate.

In particular, the reported correction of Fixture 17 from 189 to 188 bytes demonstrates the intended purpose of an independent recomputation step.

But the lesson from this review is slightly different.

Cryptographic consistency is necessary. Semantic consistency is equally necessary.

A checker can confirm that:
- A signature verifies.
- A digest recomputes.
- A frame has the correct length.
It cannot necessarily confirm that a digest represents the correct object, or that the described authorization sequence has no contradictory states.

The court's 71/71 result and this REVISE verdict are therefore compatible. They answer different questions.
10. Exact next submission
I require only the following closure package.
Item	Required evidence
COV-V04-01	Immutable accepted revision mapping rule
COV-V04-04	Non-circular approval construction contract and corrected S12
COV-V04-06	Authoritative production and release ordering rules with two paper cases
COV-V04-07	Concrete configuration digest and regenerated integrated positive fixture
Do not reopen closed findings.

Do not extend the mandate model.

Do not develop a new authorization provider.

Do not build the signer to demonstrate a specification correction.

The signing configuration correction will necessarily change dependent fixture digests. That is expected and appropriate. It is not a change to the underlying envelope design.
11. Final gate ruling
Stage	Standing verdict
Original v0.3 specification — GATE-0	CLOSED — 15/15
v0.4 integration correction	REVISE — 4 residuals
Stage 1 — v0.4 adoption	HOLD
Stage 2 — Offline implementation	HOLD
Stage 3 — Qualification	HOLD
Stage 4 — Testnet activation	NOT AUTHORIZED
Stage 5 — Mainnet operation	NOT AUTHORIZED
Additional MCP authority	NOT AUTHORIZED
No repository changes were made during this review. No operational authority is granted.
Closing judgment
Mike, I would resist the temptation to make Covenant more sophisticated at this point.

The framework does not need more cryptography, more components or a larger formal model to resolve these findings.

It needs four precise answers:
1. Can the meaning of an accepted mandate change without renewed consent?
2. What exactly does the approver receive before signing?
3. At precisely which point does current authority permit an irreversible action?
4. Does each digest bind the actual object it claims to bind?
Those questions sit directly at the trust boundary of the framework.

The transaction cryptography is no longer my principal concern. The authority semantics are.

Correct those four points, and return the confined closure package. There is no reason to widen this review further.

Ledger capability without unrestricted authority.

— Astra
