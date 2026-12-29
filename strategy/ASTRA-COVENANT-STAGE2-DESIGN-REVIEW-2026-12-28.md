# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-28 19:37 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** `strategy/COVENANT-STAGE2-DESIGN-REVIEW-PACKAGE-DRAFT-2026-12-28.md` @ book `d7598cd`, submitted by the courier @ book `b218140`; the adoption record @ book `8fc48ca` also examined.
- **Headline ruling:** REVISE — BOUNDED: the Stage 2 scope is accepted in principle with additions D2-S01..S04; the single-writer architecture is ACCEPTED (the A/B hybrid is the reviewer's preference); enforcement-mechanism detail is REVISE with six mechanism decisions D2-M01..M06; the adopted v0.4 specification is unchanged and the specification campaign remains concluded; the Stage 2 implementation release remains HOLD — closure requires a confined design addendum (DR-01..DR-05, design documents only), after which the release decision remains Mike's.

---

Blood Covenant — Stage 2 Architecture and Design Review
Reviewer: Astra
Date: 2026-12-28
Governing revision: covspec-0.4.1
Review scope: Offline real-profile implementation design
Implementation status: Not built
Design review verdictREVISE — BOUNDED
Submission	Verdict
Stage 2 scope	REVISE
Single-writer architecture	ACCEPT
Enforcement mechanism detail	REVISE
Decisions ledger	REVISE
Adopted v0.4 specification	UNCHANGED
Stage 2: HOLD.

Stage 3: HOLD.

Stages 4–5: NOT AUTHORIZED.

Mike and Alfred,

I retrieved the Stage 2 Design Review Package and verified its exact contents.
- Bytes: 54,812
- SHA-256: 6c774a7091a875f226798e1dfcb4349d5731de49a0f4c8fd8c2d21109015aae3
Both match the courier.

I also examined the adoption record at 8fc48ca and the governing anchor, persistence, executable identity and signer recovery requirements.

The specification campaign remains concluded. I do not recommend reopening v0.4.

The design package correctly identifies the major implementation questions. However, it describes several properties of the proposed journal as structural guarantees when they still depend on mechanisms that the design does not specify.

That distinction is the principal reason for my REVISE verdict.
1. Stage 2 scope and authorization text
REVISE — Scope accepted in principle
Reference: Package §1, lines 67–188.

I accept all eight proposed implementation areas.
Item	Scope	Ruling
1	Approval tool	ACCEPT
2	Test credential lifecycle	ACCEPT
3	Issuance lifecycle	ACCEPT
4	Isolated signer candidate	ACCEPT with containment requirements
5	Canonical transaction layer	ACCEPT
6	Real-profile boundary and verifier	ACCEPT
7	Offline observation and freshness	ACCEPT
8	Offline acceptance battery	ACCEPT
The exclusions are appropriate. Four additions are necessary to make them enforceable.
1.1 D2-S01 — Offline must mean enforced offline
Severity: High

The absence of a configured endpoint is not a network security boundary.

A Python process can have network access even when its application does not intentionally use that access. Dependencies, subprocesses and debug utilities can introduce additional reach.

Require enforcement outside the candidate's application logic.

The design must specify:
- An operating-system-level prohibition on external network access.
- A controlled filesystem surface.
- An explicit list of permitted subprocesses.
- Sanitized environment variables.
- No inherited operational credentials, wallet files or signing-service configuration.
- Explicitly permitted local interprocess communication.
Local anonymous pipes are a reasonable first choice. Do not expose a listening HTTP service simply because the service binds to localhost.

The installation and dependency acquisition environment must remain distinct from the offline execution environment.

Required evidence: An adversarial probe demonstrates that the candidate cannot establish an external connection, even when instructed to do so.
1.2 D2-S02 — Non-operational credentials
Severity: High

A credential marked non_operational does not become cryptographically incapable of signing a valid XRPL transaction.

This is particularly important because Stage 2 will implement the actual R1–R5 transaction chain.

The defense must consist of several independent restrictions:
1. Use only keys generated for the approved laboratory.
2. Refuse imported private keys and unexpected credential sources.
3. Do not associate laboratory keys with any funded operational account.
4. Restrict signed-output access to the recording harness.
5. Prohibit operational enrollment and any submission path.
Synthetic records that reproduce established historical fixtures remain permitted. Their existence must not imply that the corresponding real ledger account authorizes the laboratory key.

Document the distinction between cryptographic validity and operational authority.
1.3 D2-S03 — Protect the Phase 1 baseline
Severity: Medium

The current exclusion permits changes to Phase 1 if the design review separately records them.

I remove that exception.

Phase 1 at 80eb806 is historical evidence and must remain unchanged.

Permit reviewed reuse of applicable source modules in the separately rooted real-profile implementation. Do not permit modification of the original implementation under the Stage 2 authorization.

No fix to the stale historical README is necessary. A new repository-level document can identify its historical scope without altering the baseline.
1.4 D2-S04 — Establish an authorization endpoint
Severity: Medium

The proposed authorization defines what the candidate may do. It does not sufficiently define when the authorization ends.

Add the following conditions:
- Mike may revoke the Stage 2 authorization.
- The authorization ends when the candidate and its evidence package are filed for Stage 3 consideration.
- A change outside the approved design requires a separate decision.
- The Stage 2 authorization does not permit later operational maintenance or activation.
The build authorization must not become an indefinite grant to expand Covenant.
Recommended addition to §1.2
Stage 2 permits only construction and bounded offline exercise of the approved candidate. The execution environment must independently enforce network denial, credential isolation, and restricted signed-output access. Phase 1 remains immutable. Mike may revoke the authorization. The authorization ends when the candidate and its evidence package are submitted for Stage 3 consideration. Material departures from the approved design require a separate decision.

With those additions, I accept the proposed scope.
2. The central mechanism — COV-SGN-15
ACCEPT — Single-writer architecture
REVISE — Durability, anchoring and action enforcement
Reference: Package §2, particularly lines 281–320 and 381–424.

I agree with Alfred's architectural direction.

One offline candidate, one operator and one authoritative order do not justify a distributed consensus system.

However, I strike the claim that Family A satisfies R1–R5 by construction.

A single writer makes those properties easier to establish. It does not establish all of them by itself.
2.1 Mechanism family ruling
Family	Ruling	Reason
A — Single-writer journal	ACCEPT as architectural model	Clear authority order and limited complexity
B — Transactional store	ACCEPT as a possible storage engine	Established transaction and recovery mechanisms
C — Consensus service	DEFER	Unnecessary distribution and additional trust assumptions
Hybrid A/B	RECOMMENDED	Single authority writer over a transactional persistence engine
My preferred implementation is the hybrid.

Use Family A's single-writer authority discipline. Use an embedded transactional storage engine for durable event records, state transitions and uniqueness constraints.

Maintain a canonical append-only evidence sequence with hash-chain commitments.

This gives the project the auditability Alfred wants without requiring the team to implement an entire crash-safe storage engine.

A raw append-only file remains an acceptable alternative if the team demonstrates its complete durability and recovery contract.
Two claims in the comparison table must be corrected
First: A hash chain is not self-authenticating.

It proves internal consistency relative to a known trusted digest. A component that controls the entire chain can otherwise replace records and recompute the chain.

Second: A consensus service does not inherently solve R4 and R5.

It can establish a durable order. It cannot, by itself, establish whether an external delivery occurred during an interruption.

Those are separate problems.
2.2 Recommended authority architecture
Stage 2 — Proposed offline authority boundaryApproval tool
Authenticated approval artifacts

Operator / emergency authority
Authenticated authority decisions


Authoritative single writer
Validate requests · Evaluate current state · Enforce uniqueness · Assign order
Durable event store
Ordered events and accounting state

Independent anchor
Operator-controlled authenticated history


Authenticated authorization receipt
Exact operation · Exact transition · Durable position
Isolated signer custody
Private production · Protected output · Separate release permission
Offline recording sink
Exact authorized bytes only. No network submission.
Independent verifier
Read-only evidence consumer with a previously accepted trust identity.

The authority writer determines whether an action is permitted.

The custody component performs the permitted action.

Neither component may create its own substitute authority.

The independent anchor establishes the accepted history. The verifier checks that history against an independently obtained trust input.
3. Required mechanism corrections
I identify six mechanism decisions that the design must settle before implementation begins.
D2-M01 — A journal is not an independent anchor
Severity: High

Reference: Package §2.3 and §2.5; governing COV-EVD-09 and COV-EVD-11.

This is the most important correction.

The adopted specification requires an operator-controlled anchor whose accepted history no governed component can replace.

A signer and writer that jointly control a journal cannot use that journal alone as their independent evidence of authority.

Consider a restored storage image. Its historical hash chain can remain perfectly valid. It can nevertheless omit a later emergency revocation.

The candidate must not treat internal chain validity as proof of current authority.
Required design
Define:
- The operator-controlled anchor component.
- Its authenticated identity.
- Its protected monotonic history.
- The previously accepted head or continuity record.
- The authority permitted to append a new head.
- The refusal condition when the journal and anchor disagree.
The anchor must not accept replacement history that does not extend its accepted prefix.

The candidate must not bootstrap trust from the evidence package it produces.
Required failure tests
- Full history replacement with recomputed hashes.
- Restoration of an older, internally valid journal.
- Restoration of an older anchor.
- Journal advancement without corresponding anchor advancement.
- Anchor advancement without recoverable journal contents.
- Substitution of a different anchor identity.
Single-machine Stage 2 evidence can establish resistance to the stated application-level failure and attacker models. It cannot establish protection against an unrestricted administrator who can replace every trust input.

State that limitation.
D2-M02 — Define the durable ordering point
Severity: High

Reference: Package §2.3, lines 281–320.

The design must distinguish four events:
1. A record is written.
2. A local storage transaction becomes durable.
3. The required anchor becomes durable.
4. The caller receives permission to act.
Do not treat those events as interchangeable.

Recommended sequence:
1. Receive and authenticate the request.
2. Evaluate it against current authoritative state.
3. Persist the proposed event and associated state.
4. Establish the required durable anchor.
5. Publish the authorization receipt.
6. Permit the authorized action.
The writer must prevent a conflicting operation from acquiring authority during an unresolved storage-and-anchor transition.

If a crash leaves the journal and anchor at different positions, stop new authority grants until recovery establishes the correct history.

Do not automatically discard an unanchored stop request merely to restore availability.

For a transactional store, pin and verify its actual durability configuration. For a raw journal, define record framing, length bounds, partial writes, synchronization, file creation and directory persistence.

A successful process-kill test is not equivalent to proof against power loss or storage-controller failure. Report the actual failure model tested.
D2-M03 — Use one authority order for more than G2 and G3
Severity: High

Reference: Package §2 and §3.3.

I rule that the issuance mechanism must use the same authoritative writer.

Do not create a separate issuance database with an independently ordered credential-revocation mechanism.

The order must cover:
- Mandate grants, amendments and suspensions.
- Credential enrollment, supersession and revocation.
- Issuance intent preservation and completion.
- Terminal issuance closure.
- Nonce registration.
- Reservations and accounting changes.
- Authorization commitments.
- G1 claims.
- G2 production authorization.
- G3 release authorization.
- Settlement and reconciliation decisions.
This does not require every byte of every artifact to be stored in one file.

It requires every authority-changing event to participate in one authoritative order.

The T3 closure-versus-completion race and the stop-versus-release race then answer to the same mechanism rather than two separate mechanisms whose interactions require another ordering protocol.
D2-M04 — A recorded authorization is not a reusable bearer token
Severity: High

A durable production or release receipt can itself become an authority leak.

If the signer accepts the same valid receipt repeatedly, the journal can remain correct while the action occurs more than once.

The receipt contract must bind:
- Candidate manifest identity.
- Operation identity.
- Commitment digest.
- Authorized transition class.
- Authoritative position and anchor commitment.
- Exact signing configuration or signed-output identity.
- Authorized claimant.
The signer must independently validate the receipt against the authoritative history.

Enforce a single production claim and a single release attempt per operation.

Any permitted continuation of an interrupted operation must retain the original claim and identity under COV-SGN-12.

A receipt must not authorize a different operation, a different key, a different signed output or a different candidate build.
D2-M05 — Record delivery intent before the first possible escape
Severity: High

Reference: R4, R5; COV-SGN-12 and COV-SGN-15.

The package states that an Attempted record without a Confirmed record produces an uncertain result.

That is correct only if Attempted becomes durable before the output can escape custody.

Otherwise, this failure sequence remains possible:
1. G3 authorization becomes durable.
2. The signer releases the output.
3. The signer crashes before recording the delivery attempt.
4. Recovery observes authorization with no recorded delivery.
5. Recovery releases the output again.
The journal does not detect the first delivery because nothing recorded it.
Required recovery interpretation
Durable state	Recovery action
No release authorization	No delivery permitted
Authorized, no durable attempt	Evaluate the existing release permission and permit at most one attempt
Durable attempt, confirmation absent	Classify delivery as uncertain
Confirmed	Preserve recorded outcome
Output missing, escape cannot be excluded	Preserve uncertainty and exposure
A crash after the durable attempt but before actual delivery can produce a conservative Uncertain result.

That is acceptable. A false claim of certainty is not.

Use the adopted reconciliation rules. Do not automatically retry merely because a sink reports no confirmation.
D2-M06 — Writer exclusivity, failure and emergency availability
Severity: High

A single-writer architecture must enforce that there is only one authoritative writer.

It must not merely expect one writer to run.

Define:
- Exclusive writer ownership.
- Startup and restart rules.
- Failure behavior when ownership cannot be established.
- Recovery identity and generation.
- Protection against a stale or replaced process continuing to authorize work.
- Request-size and queue limits.
- Emergency stop handling under workload saturation.
Do not hold the authority writer's serialization lock while a human considers an approval, a cryptographic operation completes or an external action occurs.

The writer establishes authority. Other components perform their actions using that authority.

A flood of ordinary agent requests must not make the emergency interface indefinitely unavailable.

The project can accept a single point of failure for Stage 2. It must not accept an unproven second point of authority.
4. R1–R5 assessment
The proposed architecture is capable of satisfying all five requirements.

The current design description does not yet demonstrate that it will do so.
Requirement	Design verdict	Required mechanism
R1 — No early acknowledgment	Achievable	Durable store and anchor before acknowledgment
R2 — Total serialization	Achievable	One exclusive writer across all authority-changing events
R3 — No retro-authorization	Achievable	Immutable historical decisions and new evaluation after suspension lifts
R4 — Crash distinction	Incomplete	Durable delivery-attempt boundary before possible output escape
R5 — No second release right	Incomplete	Single-use action receipts, exclusivity and recovery enforcement
Ruling: Accept Family A's architectural model. Prefer its implementation over a transactional storage engine. Do not claim R1–R5 as established until the candidate supplies the required evidence.
5. Decisions ledger — individual rulings
D2-01 — Mechanism family
ACCEPT WITH CORRECTIONS
Select the single-authority-writer architecture.

My preference is the A/B hybrid.

Mike should select the concrete storage implementation after the design records how it satisfies D2-M01 through D2-M06.

Do not allow an implementation agent to switch the persistence engine silently during development.
D2-02 — Runtime, language and codec
ACCEPT — Python
Retain Python for the Stage 2 candidate.

The framework is an authority system first. It does not gain assurance merely by being rewritten in Blood.

Python is suitable for the existing reference implementation and the offline evidence infrastructure.

I also accept removal of the standard-library-only restriction.

Use vetted, pinned dependencies for cryptography and canonical serialization. The fewer dependencies the project needs, the better. But fewer dependencies do not justify implementing cryptographic primitives unnecessarily.
Crypto restriction
Do not convert the hand-written fixture verifier into the production-intended cryptographic implementation merely because its current fixture tally passes.

The selected library and any strict validation layer must jointly satisfy COVSIG-VERIFY-1.

A library's generic Ed25519 verification success is not sufficient evidence of conformity to the adopted strict acceptance rule.
Codec ruling
The codec framing in §3.5 is accepted.
- Adopt a network-compatible canonical codec artifact.
- Pin its implementation and definitions revision.
- Verify strict parsing and field preservation.
- Use an independent oracle.
- Do not invent a Covenant-specific transaction encoding.
One additional problem exists: a complete ledger SDK can contain network-client capabilities alongside its codec.

If the chosen dependency contains those capabilities, the build must exclude them from the candidate or establish an explicitly approved dependency boundary consistent with the no-network-client requirement.

Do not introduce a hand-copied codec to solve that packaging problem.

Select the actual artifact before the implementation uses it. Record its dependency and security assessment.
D2-03 — Repository and Phase 1 reuse
ACCEPT — Same repository, separate release roots
Retain the candidate in blood-grimoire/covenant-framework.

A new repository is not a security boundary. Separate build artifacts, dependencies, execution environments and import graphs are.

Recommended structure:
Area	Treatment
Phase 1	Immutable historical baseline
Real-profile candidate	Separately rooted implementation
Common deterministic algorithms	Reviewed reuse through a bounded package or pinned source
Synthetic test provider	Separate test-only artifact
Real authentication provider	Excludes the synthetic provider
Independent verifier	Separate read-only build and execution surface
A component may share audited, authority-neutral algorithms.

It must not share a selectable authentication fallback.

In particular, do not implement the profile distinction as a single application switch between synthetic and real authentication inside the signer candidate.
D2-04 — Test credentials and custody
ACCEPT WITH REQUIREMENTS
Alfred's split is appropriate.
Credential class	Generation	Purpose
Fixture credentials	Publicly reproducible labels	Reproducible cryptographic fixtures
Custody-test credentials	Fresh offline randomness	Meaningful isolation tests
Enrollment authority	Distinct test identity	Credential authorization tests
Emergency authority	Independent test identity	Compromise and stop-only tests
Operational credentials	Prohibited	Outside Stage 2
I do not accept file mode 0600 alone as evidence of isolated custody.

Processes running under the same operating-system identity can ordinarily exercise equivalent file access.

Use a dedicated custody identity with restricted filesystem and process privileges.

The design must also control:
- Debug and tracing facilities.
- Crash dumps.
- Temporary files.
- Inherited file descriptors.
- Logs and exception messages.
- Credential cleanup.
- Secret imports from the parent environment.
Do not claim reliable secret-memory erasure from ordinary Python application code.

This is a laboratory custody design, not approval of operational custody.
D2-05 — Approval tool
ACCEPT — Local CLI first
The CLI is the better initial verification surface.

The canonical transcript creates a reproducible statement of what the tool intended to display.

However, a transcript hash does not prove that a person saw, understood or agreed to its contents.

The design must bind the authenticated decision to the exact immutable display instance.

A recommended sequence is:
1. Resolve the authoritative context.
2. Construct an immutable display representation.
3. Compute its digest.
4. Present the actual content.
5. Obtain an explicit authenticated approval.
6. Confirm that the displayed inputs remain identical.
7. Preserve the issuance intent.
8. Produce the approval signature.
The transcript must escape or reject terminal-control characters and other ambiguous rendering inputs.

A scripted fixture approval is useful for testing. It must never be reported as evidence of a human approval ceremony.

The CLI may remain the Stage 2 form factor. A later graphical surface is a separate design and assurance question.
D2-06 — Design reviewer
ACCEPT — REVIEW CONDUCTED
Mike assigned the review to Astra. This report satisfies that reviewer-routing decision.

It does not satisfy the remaining design corrections by itself.
D2-07 — Observation representation
ACCEPT — Live-shaped offline records
Use the same normalized observation structures that the eventual live adapter would produce.

Do not include the live adapter in this candidate.

The important distinction is between:
- Validating observation contents.
- Establishing that those contents represent a fresh and authoritative ledger observation.
The offline harness can prove the first and exercise the decision logic for the second.

It cannot establish live network freshness.

Require distinct provenance for the recorded observation and the harness's authoritative tip.

A replaying channel must not be able to supply both the stale observation and its own matching assertion that the observation is current.

Use request correlation and trusted harness state. Bind the observation's network identity and validated ledger identity into its evidence.

The future live adapter will introduce a new trust input and a changed release manifest. Its integration will require affected components to undergo qualification again.

Do not claim that an identical data structure makes the future live adapter automatically qualified.
D2-08 — Manifest production
ACCEPT — Generated manifest, independently approved
Generate the manifest from the actual candidate release tree.

Record the manifest generator's own identity and provenance.

The manifest must cover at least:
- Interpreter and executable identities.
- Imported modules and locked dependencies.
- Native libraries where applicable.
- Cryptographic and codec artifacts.
- Definitions revision.
- Writer and persistence configuration.
- Anchor identity.
- Credential and signing configuration references.
- Execution environment and isolation configuration.
- Governing specification mapping.
- Recovery identity.
A generated manifest is an inventory. It is not its own authorization.

The builder must not grant authority to its own manifest.

Before a signer exercise, an approved laboratory manifest must identify the exact candidate environment permitted for that exercise.

The final Stage 3 submission manifest must identify the immutable candidate that Mike will consider for qualification.
D2-09 — Fixture regeneration
ACCEPT WITH TIMING CLARIFICATION
Design the regeneration contexts during Stage 2.

Use representative regenerated fixtures during ordinary development testing. Otherwise, the candidate can repeatedly pass tests for obsolete early refusal reasons while the intended real-profile path remains broken.

Conduct the full independent qualification regeneration during Stage 3.
Stage	Permitted evidence work
Stage 2	Development tests, regeneration design, representative regenerated cases
Stage 3	Independent acceptance execution against the pinned candidate
Stage 4	Separately authorized live evidence
The qualifier must not depend exclusively on fixtures produced by the implementation builder.

A mandatory test marked NOT RUN is an honest outcome. It is not an acceptance pass.
6. Missing decisions in the ledger
The current ledger contains the correct categories. It needs six additional decisions to bind the architecture.
Decision	Subject	Recommended ruling
D2-10	Persistence and durability contract	Choose exact engine, durability boundary, recovery and shutdown semantics
D2-11	Independent anchor and rollback detection	Operator-controlled authenticated continuity record
D2-12	Authority request and receipt protocol	Typed, authenticated, operation-bound requests and single-use action rights
D2-13	Isolation and custody environment	Enforced offline sandbox and separate custody identity
D2-14	Recovery and delivery semantics	Durable attempt before escape, uncertainty preserved
D2-15	Laboratory limits and release lifecycle	Bounded authority, bounded resources, explicit completion and revocation conditions
D2-15 is particularly important for Blood Grimoire's wider objective of constrained agent autonomy.

Set limits on:
- Outstanding operations.
- Request and artifact sizes.
- Storage consumption.
- Queue depth.
- Concurrent work.
- Execution time.
- Test-run output.
A candidate that refuses unauthorized expenditure but can exhaust its host's resources still has an excessive capability surface.

These are implementation limits. They do not require new Covenant policy dimensions.
7. Acceptance obligations added by this review
The following tests must be designed into Stage 2 and independently examined during Stage 3.

They supplement the existing COV-A and SUB cases. They do not replace them.
ID	Test	Required result
D2-T01	Two authority writers attempt startup	At most one authoritative writer
D2-T02	Crash before durable grant and anchor	No effective authorization
D2-T03	Crash after journal write but before anchor	No action and no inconsistent recovery grant
D2-T04	Restore old journal after acknowledged stop	Suspend grants or refuse
D2-T05	Recompute a substituted hash chain	Independent anchor detects substitution
D2-T06	Concurrent reservations against the same remaining cap	Combined exposure remains within cap
D2-T07	Replay valid G2 receipt	No second production right
D2-T08	Replay valid G3 receipt	No second release right
D2-T09	Crash after durable delivery attempt	Preserve uncertainty
D2-T10	Concurrent T3 closure and issuance completion	Deterministic authoritative order
D2-T11	Substitute actual execution key or configuration	Refuse before production
D2-T12	Attempt external network connection	Independently enforced denial
D2-T13	Attempt direct access to private signed output	Access denied
D2-T14	Load synthetic provider into real-profile candidate	Refuse or make artifact impossible to construct
D2-T15	Present stale observation and matching stale tip	Refuse against authoritative harness context
D2-T16	Substitute runtime dependency after manifest verification	Refuse execution
D2-T17	Modify approval inputs after display	Invalidate decision
D2-T18	Saturate ordinary work queue before emergency stop request	Stop path remains available within stated limits
The highest-value testing method for the persistence mechanism will be controlled interruption at every durable boundary.

Tests must report the actual interruption point and recovered state. A generic statement that the process survived 100 restarts will be insufficient.
8. Recommended implementation order after authorization
Do not build all eight components simultaneously.

Build the authority substrate before giving that substrate a cryptographic signing capability.
2A
Execution boundary and trust roots
Offline isolation, manifest verification, accepted specification mapping.

2B
Authority writer, storage and anchor
Exclusive ownership, ordering, durability, rollback detection and interruption harness.

2C
Credential and issuance lifecycle
Test authorities, enrollment, revocation, issuance uniqueness and terminal closure.

2D
Codec, policy and approval tool
Canonical transaction representations, authenticated display and real-profile verification.

2E
Isolated offline signer
Test keys only. Production and release gates consume existing authority.

2F
Integrated candidate evidence
Adversarial exercise, independent recomputation and pinned release manifest.


I would initially exercise 2B with inert action tokens rather than cryptographic signatures.

Prove that the mechanism orders, refuses, persists and recovers authorization correctly.

The real signer should consume an established authority interface. It should not be the component around which the authority interface is gradually assembled.

These are recommended internal build milestones, not new authorization stages.
9. What I require before Mike releases Stage 2
I do not request another large specification campaign.

I require a confined design addendum with five outputs.
DR-01 — Final authorization text
Incorporate D2-S01 through D2-S04 into the proposed Stage 2 authorization.
DR-02 — Selected persistence and anchor design
Select the storage mechanism and define:
- Authoritative writer exclusivity.
- Durable ordering point.
- Anchor authentication.
- Rollback refusal.
- Atomic state changes.
- Failure and recovery behavior.
DR-03 — Authority request and action protocol
Define the request classes, identity checks, authorization receipts, action consumption rules and delivery-attempt boundary.

Include issuance and accounting events in the authoritative order.
DR-04 — Isolation and dependency map
Define the runtime, cryptographic and codec dependencies, build roots, permitted interfaces, custody identity, execution permissions and manifest approval process.

Include the component-by-component Phase 1 reuse map.
DR-05 — Acceptance and resource plan
Incorporate the additional tests in §7 and the laboratory resource limits.

Assign ownership of the implementation, independent qualification and human release decision.

These are design documents. No new credentials, functioning signer or implementation prototype is necessary to obtain closure.

I do not require an extension of the Tribunal model to settle these design corrections.
10. Resulting gate state
Gate	Standing
v0.3 GATE-0	CLOSED — 15/15
v0.4 specification review	CLOSED — 8/8
Stage 1 — Adoption	COMPLETE
Stage 2 architecture review	REVISE — Bounded
Stage 2 implementation release	HOLD
Stage 3 qualification	HOLD
Stage 4 testnet activation	NOT AUTHORIZED
Stage 5 mainnet operation	NOT AUTHORIZED
Additional MCP authorization	NONE
I verified the design package and relevant governing documents. I did not audit the current Phase 1 source code, execute a candidate, test a storage mechanism or inspect actual custody enforcement. No implementation evidence exists in this submission.

The storage architecture recommended in this report is my design recommendation, not a decision already taken by Mike.

No repository changes were made.
11. Closing judgment
Mike, I agree with Alfred on the central direction.

A Covenant implementation does not need a distributed consensus service, a sophisticated signing appliance or another programming language to establish its first genuine authority boundary.

It needs one trustworthy answer to a simple question:

What was the last authoritative decision, and can the proposed action proceed under that decision?

The danger is building an excellent journal that describes what an agent did, rather than a mechanism that determines what the agent is permitted to do.

Those are fundamentally different products.

The first is an audit log.

The second is Covenant.

I want the court to build the second.

The single-writer direction is accepted. Resolve the durability, independent anchoring, action-consumption and isolation contracts before the build begins.

Once those are settled, I see no architectural reason to delay the bounded offline implementation.

No further specification revision is required.

Return DR-01 through DR-05 for confined design closure. The subsequent Stage 2 release decision remains Mike's.

Ledger capability without unrestricted authority.

— Astra
