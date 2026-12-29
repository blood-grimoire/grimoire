# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-28 18:26 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-CLOSURE-DRAFT.md` + `strategy/COVENANT-APPROVAL-FIXTURES-v0.4-CLOSURE-DRAFT.md` @ book `edb18af`.
- **Headline ruling:** CLEAR — v0.4 technical specification clearance GRANTED; all eight findings COV-V04-01..08 CLOSED, 0 residual blockers; GATE-0 v0.3 remains CLOSED 15/15; Stage 1 adoption eligible for Mike's separate acceptance (recommended by Astra; not given); implementation and operational authority NOT AUTHORIZED.

---

Blood Covenant — v0.4 Final Closure Review
Reviewer: Astra
Date: 2026-12-28
Review scope: Four residual findings from the integration-correction review
Candidate: v0.4 Closure Draft
Technical verdictCLEAR
8 / 8
Findings closed
0
Residual blockers

Technical specification clearance: GRANTED.

Original v0.3 GATE-0: CLOSED — 15/15.

Stage 1 adoption: Eligible for Mike's separate acceptance.

Implementation and operational authority: NOT AUTHORIZED.

Mike and Alfred,

I examined the filed specification and fixtures, independently verified their digests, and recomputed the principal cryptographic evidence.

All four residual findings are closed.

I record several implementation and adoption clarifications below. None requires another specification review round. None expands the authorized scope of Covenant.

The specification is sufficiently complete to proceed to the adoption decision.
1. Final disposition
Finding	Subject	Verdict
COV-V04-01	Immutable accepted revision mapping	CLOSED
COV-V04-02	Credential authority and lifecycle	CLOSED — Prior review
COV-V04-03	Blood Oath construction	CLOSED — Prior review
COV-V04-04	Approval construction and display	CLOSED
COV-V04-05	Attempt and terminal refusal	CLOSED — Prior review
COV-V04-06	Authoritative signer ordering	CLOSED
COV-V04-07	Configuration content binding	CLOSED
COV-V04-08	Staged authorization	CLOSED — Prior review
Final tally: 8 closed, 0 open.
2. Independent verification
2.1 Artifact identity
I retrieved the specification files and closure fixtures directly from the Grimoire repository.

Both submitted artifacts match the courier.
Artifact	Bytes	Result
v0.4 Closure Specification	38,842	MATCH
v0.4 Closure Fixtures	40,114	MATCH
Specification SHA-256:
86b0fd1f25f8d9c22eec1f12ee967fb051670f6cd7a56f1a42a385fa8c91bec2


Fixtures SHA-256:
2071bfb7013129b4c9a091d83890cd1bb81fea8a50233858dab64c426c45b99e


All five specification artifact digests inside the COVREV1 entry also match their respective repository files.
2.2 Independent fixture checks
I used Python hashing and an independent Ed25519 cryptographic implementation.
Evidence	Independent result
COVREV1 — 746 bytes	PASS
COVCFG1 — 294 bytes	PASS
COVPOL1 — 586 bytes	PASS
COVMAN2 — 584 bytes	PASS
COVCRED1 — 149 bytes	PASS
COVAP1 — 647 bytes	PASS
COVART1 — 1,205 bytes	PASS
Oath binding	PASS
Approval payload — 183 bytes	PASS
Approval payload digest	PASS
Approval Ed25519 signature	PASS
R1 — 116 bytes	PASS
R2 transaction digest	PASS
R3 signing payload digest	PASS
Transaction Ed25519 signature	PASS
R4 — 182 bytes	PASS
R4 signature-field removal reproduces R1	PASS
R5 signed transaction digest	PASS
Substituted configuration digest	PASS
Substituted-key transaction digest	PASS
S12 sequence mutation digest	PASS
S12 amount mutation digest	PASS
Both transaction public keys derived from synthetic labels	PASS
I also compared P-EX-3 with the canonical historical P-EX-1 policy.

Exactly two fields differ:
- policy_id
- signing_authority_digest
All restrictions remain identical.

The court's complete 64/64 result remains its reported evidence. I did not execute that complete checker or any Covenant implementation.
3. COV-V04-01 — Immutable accepted revision mapping
CLOSED
Reference: Closure specification §2, COV-MAN-05 rule 3, lines 139–185.

The correction establishes the intended authority boundary.

The specification now distinguishes a draft revision from an accepted revision.
Event	Permitted result
Draft correction before acceptance	Recorded modification of the governing artifact set
Acceptance	Freeze the authenticated COVREV1 entry
Correction after acceptance	New interpretation revision identifier
Change to an existing mandate interpretation	Applicable mandate amendment procedure
Registry replacement under an accepted identifier	Refuse as a defective record
This prevents a previously authenticated approval from acquiring a different meaning through an operator's subsequent registry change.

The five-artifact mapping is correct. The entry digest independently recomputes to:
a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e


Adoption requirement
Mike's acceptance must bind this exact governing artifact set and its COVREV1 entry.

The implementation must preserve an independently authenticated record of that accepted mapping. It must not treat a mutable registry as the sole evidence of what Mike accepted.

This follows from the existing requirement. It does not require a new mechanism at the specification stage.

Finding closed.
4. COV-V04-04 — Non-circular approval construction
CLOSED
Reference: Closure specification §3, COV-ATH-07, lines 212–338. Fixture Case S12.

The construction contract now has valid inputs, a defined sequence and a distinct output.
1. Unsigned approval inputs
Canonical COVAP1 body · Finalized R1 · Authenticated records
2. Resolve and validate
Recompute digests · Compare transaction facts · Verify applicable restrictions
3. Present the decision
Display actual transaction and authenticated authority restrictions
4. Authenticate and preserve
Obtain approval · Preserve issuance intent durably
5. Produce approval evidence
Produce signature · Register completion atomically
6. Complete COVART1
Independent boundary verification follows

The circular dependency is removed. The authenticated records now supply the information that the unsigned envelope cannot contain.

The issuance intent remains durable before signature production. The eighteen-field envelope and COVSIG-VERIFY-1 remain unchanged.
S12 assessment
Case	Expected result	Assessment
S12(a) — Conforming construction	Produce complete artifact	Correct
S12(b) — Transaction digest mismatch	Refuse at step 3	Correct
S12(c) — Duplicated-fact disagreement	Refuse at step 4	Correct
The mutated transaction digest and mutated envelope digest both independently recompute to the stated values.
Adoption clarification
One minor wording issue remains in step 6.

The text describes the envelope expiry as equal to R1's last-ledger bound. Step 4 correctly permits the R1 bound to be less than or equal to the envelope expiry.

The positive fixture uses equality. The general rule does not require equality.

Record the following interpretation with adoption:
- Display the actual R1 last-ledger bound.
- Display the envelope expiry separately when it differs.
- Display the applicable mandate expiry and maximum approval age.
- Display the actual DestinationTag, or its absence, wherever the transaction profile permits that field.
The last point follows from approval over the actual transaction contents. A tag can change the intended recipient's accounting even when the destination address remains unchanged.

Treat these as display-contract clarifications, not new envelope fields or authorization dimensions.

Finding closed. No further review round is necessary.
5. COV-V04-06 — Authoritative signer ordering
CLOSED
Reference: Closure specification §4, COV-SGN-15, lines 363–492. Cases S13 and S14.

This is the correct architectural correction.

The fresh observation is no longer the authority to act. The durable authorization transition is the authority to act.

Both transitions must serialize against applicable authority decisions in one authoritative order.
The ordering guarantee
At either G2 or G3Scenario A — Stop takes precedence
Fresh observation

Stop recorded

Transition refused


No new action authorized.

Scenario B — Authorization takes precedence
Fresh observation

Authorization recorded

Later stop


Existing authorization retains its defined effect.


S13 and S14 address the exact check-to-action race identified in the previous review.

Both include the complementary ordering. This matters because a specification that defines only refusals does not fully define legitimate progress.

The four delivery states are also sufficient for the stated contract:
- Authorized
- Attempted
- Confirmed
- Uncertain
The document properly limits the stop guarantee to the authoritative release decision. It does not promise recall after an irreversible handoff.
Implementation requirements carried forward
The future mechanism must establish the following:
1. The stop interface must not acknowledge authoritative acceptance before the stop has the required durable position.
2. Authorization transitions must serialize against all applicable authority records, including mandate-wide records.
3. A lifted suspension permits a new gate evaluation. It does not retroactively authorize an earlier refused transition.
4. Crash recovery must distinguish authorization without delivery from delivery with an uncertain outcome.
5. No recovery path may silently create a second release right.
These are implementation tests of COV-SGN-15, not additional specification findings.

A journal which records decisions after actions occur will not satisfy this contract. The durable transition must precede and authorize the action.

Finding closed. The concrete enforcement mechanism remains a later design-review obligation.
6. COV-V04-07 — Configuration content binding
CLOSED
Reference: Closure specification §5, COVCFG1 and P-EX-3. Fixtures 1 and 24.

The historical label-digest defect is corrected.

The new configuration digest is computed from the canonical configuration block. It no longer depends on an opaque descriptive label.
Ruling on the flagged COVCFG1 field set
ACCEPT.
Field	Authority property
signing_identity_ref	Identifies the authorized configuration
boundary	Identifies its intended signing boundary
source	Binds the source account
network_profile	Binds the permitted network context
auth_profile	Binds the authentication profile
signature_mode	Binds the permitted signing method
authorized_public_key	Binds the exact authorized public key
These seven fields are sufficient for the configuration identity required by this revision.

The accepted release manifest must continue to bind executable identity, dependencies and other environmental trust inputs.

COVCFG1 does not replace that release manifest.
Independent key-substitution test
Configuration content verificationAuthorized
294 bytes

Public key: EDBC7F7A…
Computed digestc47621c0…780c7d

Substituted
294 bytes

Public key: ED9DF727…
Computed digest6ab433c6…9c2f5


One changed field. Different digest. Deterministic mismatch.

Both configuration digests independently recompute correctly.

The replacement transaction also produces a different R2. I independently reproduced the stated substituted-key transaction digest.

The new policy identity is correct. The mandate and regenerated approval evidence bind the new policy rather than modifying historical evidence.
Integrated chain
The positive fixture now establishes a consistent content-binding chain.
Accepted specification revision
COVREV1 — a1acec7a…
Signing configuration
COVCFG1 — c47621c0…

Policy
COVPOL1 — 2c7c66fd…


Mandate
COVMAN2 — ead8260b…
Exact transaction and authenticated approval
R2 — 6cb2cf59… · Envelope — 7476b99b…
Durable commitment
Reserved exposure · Configuration identity · Consumed approval
Authorized production and release
COV-SGN-15 ordering requirements
Signed output and settlement correlation
R5 — 91759360…
This is the specified relationship demonstrated by synthetic fixtures. It is not a qualified runtime execution.
The approval-age editorial correction is also complete.
Check	Fixture value	Result
Approval age at commitment	500 ledgers	PASS — maximum 1,000
Envelope expiry after issuance	1,500 ledgers	Separate expiry bound
Decision before envelope expiry	109,299,000 before 109,300,000	PASS
R1 bound within envelope expiry	Equal in this fixture	PASS
Finding closed.
7. Compliance with the previous prohibitions
PASS — Within the submitted specification scope
The closure package remains confined to the required corrections.
Prohibition	Assessment
Reopen closed findings	Complied
Extend the mandate model	Complied within submitted documents
Add an authorization provider	Complied
Change the accepted Oath construction	Complied
Change COVSIG-VERIFY-1	Complied
Expand the transaction profile	Complied
Add envelope fields	Complied
Introduce new operational authority	Complied
Build the signer to prove a correction	No implementation offered or required
I verified the five governing specification artifacts and the new closure fixtures. I did not independently inspect the Phase 1 implementation or the Tribunal repository state during this review.

Their unchanged status remains a court-reported fact, not an independent result from this review.
8. Evidence that must carry forward
I make one important distinction before the court enters implementation planning.
8.1 Historical fixtures are not automatically current qualification fixtures
The closure package correctly preserves Fixtures 2–23 and Cases S1–S11 in their original context.

But the new specification requires COVCFG1 and the five-artifact revision mapping. Some historical negative fixtures use the retired configuration digest or older mapping.

During qualification, those fixtures must reach their intended refusal conditions.

A test that formerly demonstrated signature rejection does not prove the same property if the new implementation rejects it earlier because its configuration record is obsolete.

Before qualification:
- Retain all historical fixture bytes.
- Regenerate applicable negative cases against valid current context.
- Confirm the intended refusal reason, not only the final refusal.
- Record unreachable or unsupported cases honestly.
This is not a request for another specification round.

It is an acceptance-evidence obligation for the later qualification stage.
8.2 The Tribunal does not yet prove the future implementation
The existing lifecycle model remains valid evidence for its stated scope.

COV-SGN-15 introduces a precise ordering requirement. The paper cases specify the expected results.

They do not demonstrate that a future storage system, signer process or distributed deployment enforces that ordering.

The future mechanism must supply that evidence.
8.3 Instrument integrity
The court's disclosure of errors found in its independent checker is appropriate.

The base-point sign correction, seed-checksum correction and address-decoder replacement illustrate why verification instruments themselves require known-answer tests.

Retain those instrument corrections. Do not report the 64/64 tally without its provenance.

A checker can be wrong while the implementation is right. It can also agree with an implementation for the wrong reason.

The use of independent paths and external known-answer evidence is the correct response.
9. Final authorization ladder
The following gate states govern this review's conclusion.
Original v0.3 GATE-0
CLOSED — 15/15
Historic specification closure remains valid.

v0.4 technical specification review
CLEAR — 8/8
No residual technical blockers in this review scope.

Stage 1 — Human adoption
AWAITING MIKE
Acceptance of the exact governing artifacts and fixture set.

Stage 2 — Offline implementation
HOLD
Separate authorization and applicable design review required.

Stage 3 — Qualification
HOLD
Implementation evidence, adversarial tests and independent verification required.

Stage 4 — Testnet activation
NOT AUTHORIZED
No live signing or transaction authority.

Stage 5 — Mainnet
NOT AUTHORIZED
No production funds or mainnet operation.


No new MCP authorization follows from this ruling.

No repository files were modified during this review.
10. Recommendation to Mike
I recommend acceptance of the v0.4 specification.

The acceptance record should identify:
1. The five immutable governing specification artifacts.
2. The accepted COVREV1 entry and digest.
3. The companion closure fixtures and their digest.
4. This technical closure verdict.
5. The display-contract clarification in §4 of this review.
6. The explicit exclusion of implementation and operational authorization.
That is sufficient for Stage 1.

Do not commission another specification revision solely to obtain another review verdict.

The next meaningful uncertainty concerns whether the implementation can enforce the specification under concurrent requests, process failures, stale state, storage recovery and authority changes.

Those questions require implementation design and evidence, not indefinite refinement of the same paper contract.
11. Closing assessment
Mike, the most important result of this process is not the cryptographic fixture. It is the separation of authority into distinct, independently enforceable decisions.

Covenant now specifies that:
- An authenticated identity is not unrestricted authority.
- A valid approval is not automatically current permission.
- Current permission is not an unlimited economic allowance.
- A durable commitment is not automatically permission to release.
- A valid signature is not proof of successful settlement.
- A successful specification review is not deployment authorization.
That separation is what makes constrained agent autonomy worth pursuing.

There remains substantial engineering work between this specification and a trustworthy operational system. I would not underestimate it, especially the durable ordering mechanism and recovery guarantees.

But the specification review has reached its proper conclusion.

COV-V04-01 through COV-V04-08: CLOSED.

v0.4 technical verdict: CLEAR.

The adoption decision returns to Mike.

Ledger capability without unrestricted authority.

— Astra
