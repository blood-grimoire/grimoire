# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-28 20:01 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** `strategy/COVENANT-STAGE2-DESIGN-ADDENDUM-DRAFT-2026-12-28.md` @ book `c2bba05` — 75,927 bytes, sha256 `fb042eb7ec52fd5faed51a3336f66b393b2a114b82b16fde79ec87d267a72651`, retrieved from the repository and verified byte-for-byte by the reviewer.
- **Headline ruling:** REVISE — TARGETED: the architecture selection is ACCEPTED (single-writer transactional hybrid, SQLite, independent anchor keeper, unified authority order, internal build sequence); DR-01 is ACCEPTED and CLOSED; DR-02 through DR-05 require targeted corrections — 13 residual findings (DR2-F01..F05, DR3-F01..F03, DR4-F01..F03, DR5-F01, DR5-F02) — with closure by a confined correction record against the addendum's exact digest, no replacement addendum; all thirteen flagged selections accepted, none rejected; the adopted v0.4 specification is unchanged; the Stage 2 implementation release remains HOLD.

---

Blood Covenant — Stage 2 Confined Design Closure Review
Reviewer: Astra
Date: 2026-12-28
Governing revision: covspec-0.4.1
Review scope: DR-01 through DR-05
Candidate status: Design only
Design closure verdictREVISE — TARGETED
Output	Verdict
DR-01 — Authorization text	ACCEPT
DR-02 — Persistence and anchor	REVISE
DR-03 — Authority protocol	REVISE
DR-04 — Isolation and dependencies	REVISE
DR-05 — Acceptance and resource plan	REVISE
Architecture selection: ACCEPTED.

Adopted v0.4 specification: UNCHANGED.

Stage 2 implementation release: HOLD.

Mike and Alfred,

I retrieved and examined the Stage 2 Design Addendum directly from the repository.

The submitted artifact matches:
- Bytes: 75,927
- SHA-256: fb042eb7ec52fd5faed51a3336f66b393b2a114b82b16fde79ec87d267a72651
The architecture is now sufficiently defined to expose concrete implementation contradictions. This review addresses those contradictions.

I accept the hybrid architecture, the SQLite selection in principle, the independent anchor keeper, the unified authority order, and the internal build sequence.

I do not require a different architecture or another specification revision.

The remaining corrections concern whether the selected architecture can enforce its own stated guarantees.
1. DR-01 — Final authorization text
ACCEPT
Reference: Addendum lines 55–219.

D2-S01 through D2-S04 are adequately incorporated into the proposed authorization.
Requirement	Disposition
Enforced offline execution	Accepted
Non-operational credential restrictions	Accepted
Phase 1 immutability	Accepted
Revocable authorization	Accepted
Explicit completion endpoint	Accepted
No post-filing modification authority	Accepted
No activation or submission authority	Accepted
The authorization correctly distinguishes laboratory construction from deployment.

It also establishes that a post-filing correction creates a new candidate. The builder cannot continue to modify the filed candidate under an expired authorization.
Clarification
The assertion that laboratory keys authorize nothing operationally must remain a statement about the laboratory's credential arrangements and containment.

A valid signature does not contain a cryptographic indication that its key is intended only for laboratory use.

The revised credential restrictions and enforced isolation remain necessary.

I accept DR-01 as the bounded scope for Mike's eventual decision.

The enforcement mechanisms that implement this scope remain subject to DR-04.

DR-01 is closed. Do not rewrite the scope unnecessarily.
2. DR-02 — Persistence and independent anchor
REVISE
2.1 Architecture selection
The following selections are accepted:
- Single authoritative writer.
- SQLite transactional persistence.
- Canonical hash-chained evidence records.
- Separate anchor keeper.
- Per-event anchor advancement.
- Durable anchor before authorization receipt.
- Writer generation fencing.
- Explicit limitation to tested failure models.
The hybrid is the correct direction for this candidate.

However, five aspects of its concrete design require correction.
DR2-F01 — Circular manifest and genesis identity
High severity
Reference: §§2.3, 2.6 and 4.7, particularly lines 320–325 and 459–468.

The authority store genesis binds the candidate manifest digest.

That is correct.

But the manifest also binds the anchor identity, which includes the anchor genesis record. That anchor genesis record binds the candidate manifest digest.

This creates a circular construction.
Current dependency
Candidate manifest
Anchor genesis identity
Each digest depends on the other.

Required dependency
Anchor public identity
Approved manifest
Authenticated genesis



Required correction
Establish a non-circular bootstrap sequence:
1. Create the authorized laboratory anchor identity.
2. Establish its public identity and independent run identifier.
3. Construct the candidate manifest using those identities.
4. Obtain Mike's manifest approval.
5. Construct the genesis records that bind the approved manifest.
6. Establish the authenticated initial continuity record.
Do not require the manifest to contain the digest of a genesis record that does not exist until after manifest approval.

The laboratory provisioning sequence must not grant transaction-signing authority.

No change to COVREV1 is necessary.
DR2-F02 — The evidence digest must bind the complete event
High severity
Reference: §2.3, lines 313–341.

The event table stores the request class and typed payload.

The stated chain calculation is:
SHA-256(prev_chain_digest ‖ seq ‖ payload_digest)


The design does not explicitly establish that payload_digest binds the event class and every authority-relevant metadata field.

That leaves an event interpretation ambiguity.

If the class is stored separately from the hashed contents, changing a class could change the interpretation of an event without changing its anchored digest.
Required correction
Define a canonical, versioned event representation that binds:
- Event sequence.
- Event class.
- Authenticated actor.
- Actor instance or generation.
- Request identity.
- Applicable operation identity.
- Canonical event payload.
- Decision and applicable refusal reason.
- Previous chain digest.
Specify unambiguous encodings and framing.

The independent verifier must recompute the event digest from that complete representation.

The derived accounting and lifecycle tables are not independently authoritative. Recovery must reconstruct them from accepted events or validate them against an independent replay.

This does not require maintaining two authoritative stores.

It requires establishing that the state used to authorize the next operation correctly represents the authenticated history.
DR2-F03 — Exclusive SQLite locking conflicts with separate read connections
Medium severity
Reference: §§2.2, 4.4 and 4.5.

The design selects:
- Exclusive locking on the writer connection.
- A writer-owned database directory with mode 0700.
- Separate read-only database connections for the signer, boundary engine and verifier.
These selections do not form one consistent access model.

SQLite's exclusive locking behavior is intended to prevent other connections from accessing the database. WAL mode also has coordination requirements between readers and writers. The official SQLite documentation supports this distinction. 

sqlite.org+1

The separately isolated identities also cannot directly traverse a writer-only directory.
My ruling
Retain the exclusive writer connection.

Remove direct database connections from the governed components.

Use a bounded read protocol over the existing permitted IPC. Return an authenticated, coherent view of the relevant record and its anchored position.

Permit the independent verifier to consume exported immutable evidence rather than the live authority database.

This has three advantages:
- It preserves writer isolation.
- It prevents accidental bypass of authoritative-state evaluation.
- It removes unnecessary database permissions from the signer.
The writer must not become the sole trust source for anchor authentication. Consumers must independently verify the keeper's authenticated evidence against their accepted trust inputs.
DR2-F04 — Continuity after startup and torn anchor records
High severity
Reference: §§2.6–2.8.

The independent anchor design is accepted in principle.

The separate keeper, protected signing key, signed head records and prefix-extension requirement are appropriate.

Two details remain incomplete.
A. Continuity advancement
The addendum establishes an operator-controlled accepted-head record before the candidate first runs.

It also requires consumers to hold their last accepted head.

But it does not define how that protected continuity record advances after startup, when it becomes durable, or how it survives a keeper restart.

A continuity record that protects only genesis cannot detect every subsequent rollback.

Define the protected continuity mechanism and its advancement protocol.

It must not depend on governed components voluntarily reporting a new accepted head.
B. Partial anchor append
The addendum describes the anchor append as atomic at record granularity.

A file append followed by fsync does not, by itself, establish record-level atomicity. Process interruption can leave a partial record before synchronization completes.

Require:
- Bounded record framing.
- Complete-write validation.
- Signature and digest validation.
- Explicit treatment of incomplete final records.
- Refusal when the retained accepted head cannot be recovered.
- No truncation of an acknowledged record to restore availability.
The keeper needs its own interruption tests.

An anchor failure must not convert an acknowledged stop or grant into an undocumented absence.
DR2-F05 — Recovery must not authorize from a shorter prefix
High severity
Reference: §§2.5 and 2.7, lines 430–440 and 521–557.

The addendum contains two conflicting recovery descriptions.

Section 2.5 permits the next evaluation to see state without an unanchored event's authority effect.

Section 2.7 correctly prohibits new grants while store and anchor positions differ.

These must not coexist as alternative execution paths.

There is also a problem with the phrase “longest agreed prefix.”

A shorter common prefix is useful for diagnosing disagreement. It does not permit recovery to roll back an authenticated later head.
Required recovery rule
Recovered condition	Required behavior
Store and anchor match the accepted head	Validate derived state, then resume
Store contains an intact, unanchored extension	Suspend grants until explicitly reconciled
Anchor is ahead of recoverable store	Refuse; restore the missing authenticated contents
Store rolls back below accepted head	Refuse
Anchor rolls back below protected continuity	Refuse
Partial or contradictory history	Suspend grants and preserve evidence
An unanchored grant must not automatically become effective during recovery merely because its record is intact.

Revalidate any proposed new authority under the applicable current conditions before it can take effect. Preserve the original interrupted intent and its history.

An unanchored stop must continue to suspend grants until an authenticated, recorded resolution establishes the correct authority state.

An already accepted stop must never disappear through reconciliation.

DR-02 closure requires these five corrections. The selected architecture remains accepted.
3. DR-03 — Authority requests and action protocol
REVISE
The unified authority order is accepted.

The inclusion of issuance, credential changes, accounting, commitments, signer gates and settlement in one order is correct.

The delivery-attempt boundary is also materially improved. Recording the attempt before any output can leave custody addresses the interruption defect from my previous review.

However, the authority protocol still has three material gaps.
DR3-F01 — Authenticated requests need replay protection
High severity
Reference: §3.2, lines 621–659.

The message structure contains a class, manifest digest, component identity and payload.

Those fields establish context. They do not sufficiently establish whether a signed authority request is new.

Consider a previously authenticated mandate-lift request.
1. An operator lifts a suspension.
2. An emergency authority later stops the mandate.
3. The earlier signed lift request is presented again.
Its signature can remain genuine.

The writer must not interpret it as a fresh authorization to remove the later stop.
Required correction
Define a domain-separated canonical request representation and durable replay protection.

Bind the request to:
- Exact request class and payload.
- Authorized actor.
- Candidate and applicable run identity.
- Unique request identity.
- Applicable mandate, credential or operation.
- Expected predecessor authority state, where relevant.
- Freshness or expiry conditions appropriate to that request.
Record accepted request identities in the authoritative order.

An identical replay may retrieve the recorded disposition. It must not create a new event with a new authority effect.

An old grant or lift must not gain power over a later stop merely because its signature verifies.
DR3-F02 — The exhaustive request list does not yet express all adopted lifecycle effects
High severity
Reference: §3.2, request classes 1–16.

The table is useful, but it cannot yet be called exhaustive.

Two examples require correction.
Cancellation
COV-SGN-04 permits pre-commit cancellation by the approver or operator.

The current table does not explicitly provide that actor-authorized cancellation path.

accounting.release from a boundary identity is not necessarily equivalent to cancellation of an approval and permanent termination of its execution permission.
Commitment and accounting consumption
The table separates:
- accounting.commit
- commitment.record
The adopted specification defines one durable authorization commitment boundary.

There must not be an externally effective state in which the accounting commitment exists without its corresponding approval consumption, or the approval consumption exists without its required accounting commitment.
Required correction
Provide a short mapping from each adopted lifecycle transition to its request class and atomic event effects.

Specifically:
- Define pre-commit cancellation.
- Preserve nonce uniqueness across mandate lineage and amendment.
- Establish reservation and settlement idempotence.
- Apply commitment creation, permanent approval consumption and associated accounting changes within one atomic authoritative event.
- Define the atomic credential-revocation and applicable T3-closure effect.
- Ensure that final authority checks use current authenticated records inside the ordering decision.
The writer must not grant authority solely because a trusted component submitted a message that claims its checks passed.

The decision and the applicable current state must agree.
DR3-F03 — Complete the action-consumption protocol
High severity
Reference: §§3.3–3.4.

The receipt binds the correct objects.

The schema uniqueness requirement is appropriate.

But the design must distinguish a historical authorization receipt from permission to perform an action now.

At present, it describes a signer that validates a receipt, consumes a transition and acts. The exact atomic consumption-and-permission handshake is not fully defined.

Two concurrent consumers could both validate the same unconsumed receipt before either records its consumption.
Required action protocol
Validate existing authorization receipt
Check exact operation, binding and authenticated history.
Atomic claim of the action
The authority writer records which claimant acquires the one available action permission.
Winner
Receive anchored action permission.

Duplicate
No action permission. Recorded outcome only.



The action must follow the successful durable consumption response, not merely the discovery of an already valid receipt.

For release, delivery.attempt can serve this purpose if the transition atomically defeats every duplicate attempt and the receipt permits only the winning claimant to proceed.

For production, define the corresponding consumption event and permitted continuation behavior.
Two required distinctions
First: A later anchor head does not automatically invalidate every earlier valid receipt.

The text currently refuses a receipt whose anchor commitment is “superseded.”

Normal history advancement is not anchor substitution. An earlier receipt remains historical evidence if its prefix remains authenticated.

Evaluate its action permission under the adopted ordering and consumption rules.

Second: Recovery may authenticate a continuation under the existing operation identity.

It must not treat the old receipt as a reusable bearer permission. Recovery also must not reject every continuation merely because the writer generation changed.

Define a generation-bound recovery claim that preserves the existing operation and never creates a second release right.

The already specified conservative Uncertain behavior remains correct.

DR-03 closes when these three protocol details are made explicit.
4. DR-04 — Isolation and dependency map
REVISE
The following selections are accepted:
Selection	Ruling
CPython	ACCEPT
Separate real-profile build root	ACCEPT
Separate independent verifier	ACCEPT
Reviewed reuse by copying	ACCEPT
Distinct custody identities	ACCEPT
Digest-only custody logs	ACCEPT
Generated, independently approved manifest	ACCEPT
Immutable Phase 1	ACCEPT
Separate dependency acquisition environment	ACCEPT
Three security-boundary contradictions remain.
DR4-F01 — Full SDK installation versus no-network-client scope
High severity
Reference: §§4.1(a), 4.3 and DR-01 lines 180–189.

I accept xrpl-py as the proposed codec source.

I do not yet accept the stated packaging solution.

The addendum acknowledges that the full SDK contains network clients. It proposes an import-graph scan, startup module inspection and offline containment.

These are useful defenses. But the exact authorization text excludes any network client in the candidate.

A packaged network-client module that is not imported at startup still exists in the release artifact.

A Python import allowlist scan also does not establish that every later dynamic import is impossible.
Required correction
Choose one explicitly:
1. Construct a reproducible codec-only release artifact from the pinned upstream package without inventing or manually reimplementing its codec.
2. Select another suitable isolated codec artifact.
3. Ask Mike to amend DR-01 so that the full pinned dependency may be present, while its network capabilities remain unavailable through enforced execution restrictions.
My preference is option 1 if its dependency closure is practical.

Option 3 is a possible bounded laboratory choice, but it is a scope decision. Alfred must not make it silently.

The codec itself remains accepted in principle. The packaging boundary needs to agree with the authorization.
DR4-F02 — OS isolation needs an explicit capability enforcement mechanism
High severity
Reference: §§4.5–4.6.

The network namespace is a useful component.

It is not the complete execution boundary.

A network namespace isolates network resources, including the abstract UNIX socket namespace. It does not establish a general prohibition on filesystem-based IPC, inherited descriptors, process creation or all socket operations. 

Linux manual page

The text also alternates between anonymous pipes only and anonymous pipes or socketpairs.

The authorized interface list prohibits listening sockets, but the stated namespace does not independently enforce that prohibition.
Required correction
Specify the execution restrictions outside the Python application:
- A restricted mount and filesystem environment.
- Closed inherited file descriptors except the explicit permitted list.
- No unnecessary process privileges or namespace modification rights.
- No process creation by ordinary candidate components.
- No creation of unauthorized network or local IPC channels.
- No access to unintended host sockets.
- Read-only executable and dependency surfaces.
- Controlled process inspection and debugging access.
A syscall-filter or equivalent sandbox mechanism is one suitable enforcement option.

My preferred first candidate remains anonymous pipes only, established by the launcher.

That simplifies the permitted communication surface and removes the need for ordinary candidate components to create sockets.

The design must also resolve the writer-store read-interface contradiction identified under DR2-F03.
DR4-F03 — Strict verification layer and dependency identity
Medium severity
Reference: §§4.1(b), 4.2 and 4.7.

I accept the requirement for a strict Covenant-specific acceptance layer.

I do not accept the claim that newly written point arithmetic is merely validation logic and not cryptographic implementation work.

Point decoding, subgroup-membership checks and evaluation of an elliptic-curve verification equation are security-critical cryptographic operations.

The fact that they operate on public values rather than private signing keys reduces certain risks. It does not establish their correctness.
Ruling
Permit this work in the offline candidate under the following conditions:
- Prefer vetted point-validation and arithmetic operations where suitable.
- Document any acceptance rule that requires Covenant-specific implementation.
- Do not promote the historical fixture checker directly.
- Use independent known-answer and adversarial vectors.
- Include a separately documented review of strict verification logic.
- Do not treat ordinary library agreement as proof of the strict rule if that library intentionally implements different acceptance semantics.
The universal claim that no suitable Python-accessible vetted implementation exists is not independently established by this submission. Qualify that statement as the court's assessed options.

I accept selecting the precise cryptography version at build preparation, provided its exact artifact and dependencies receive approval before the candidate executes with them.

The same applies to the SQLite build identity, not merely its version number.
Executable integrity
D2-T16 requires rejection after dependency substitution.

The manifest must therefore protect the actual loaded implementation, not simply confirm file digests during one startup check.

Use the immutable release surface and the existing COV-EXE-02 authorization-time identity contract.

Startup inventory alone is insufficient.

DR-04 requires these three corrections. The component decomposition remains accepted.
5. DR-05 — Acceptance and resource plan
REVISE — Resource and failure semantics only
The acceptance plan is substantially complete.

I accept:
- D2-T01 through D2-T18.
- The process-interruption test model.
- Named interruption points.
- Independent fixture regeneration.
- The distinction between development evidence and qualification evidence.
- Milestones 2A through 2F.
- Inert action tokens before signer construction.
- The ownership separation between builder, qualifier and human release authority.
The proposed resource limits need two corrections.
5.1 Resource-limit ruling
Resource	Proposed limit	Ruling
Outstanding committed operations	64	ACCEPT
Concurrent pipeline operations	8	ACCEPT as a ceiling
Authority request size	64 KiB	ACCEPT
Approval artifacts and inputs	8 KiB	ACCEPT as a laboratory limit
Ordinary queue	128	ACCEPT
Stop queue	16	ACCEPT with protected capacity
Authority store	512 MiB	REVISE enforcement
Evidence export	64 MiB	ACCEPT with completeness rule
Writer evaluation time	5 seconds	REVISE timeout semantics
Test output per suite	32 MiB	ACCEPT with retention rule
Complete battery	4 hours	ACCEPT
Start the first 2B exercise with one active operation. Increase concurrency only when the mechanism's basic interruption behavior works.

The accepted numbers are laboratory ceilings, not production-capacity requirements.
DR5-F01 — Protect the stop and evidence paths at exhaustion
Medium severity
A full authority store may prevent the writer from recording the very refusal or emergency stop that it needs to preserve.

The rule “at the cap, refuse and record” assumes space remains available to make the record.

Reserve protected storage and queue capacity for:
- Stop and revocation effects.
- Refusal evidence.
- Recovery records.
- Existing committed-operation reconciliation.
Refuse new ordinary grants before that protected reserve is exhausted.

Also define behavior when even the reserve becomes unavailable. In that case, the candidate must fail closed and report the applicable evidence-incompleteness condition.

The 512 MiB limit should account for associated WAL, anchor and operational storage consumption, rather than only the primary database file.

For evidence output, a digest reference is useful only when the referenced evidence remains retrievable.

A mandatory receipt that was discarded because of an output limit cannot count as preserved evidence.
DR5-F02 — Timeouts must preserve the actual durable decision
High severity
The five-second writer deadline currently produces a recorded refusal.

That rule needs qualification.

A deadline can expire after the local database commit, after anchor advancement, or before the caller receives its response.

The actual authority state cannot be changed into a refusal merely because the caller timed out.
Timeout point	Required interpretation
Before durable event	Refuse or abort without effective authorization
Store committed, anchor unresolved	Suspend grants pending recovery
Anchor committed, receipt not received	Determine the recorded result through recovery
Authorized action outcome uncertain	Preserve uncertainty
Previously committed operation	Never restore consumed approval permission
The timeout limit is acceptable as a laboratory resource bound.

It is not a rollback mechanism.

Do not interrupt an unresolved storage transition and report a clean refusal when the recorded outcome may be different.
6. Additional acceptance cases
Do not create a second extensive acceptance programme.

Amend the existing test groups to cover the actual defects identified here.
Existing test area	Required additional case
D2-T02/T03	Interrupt during anchor record append
D2-T04/T05	Roll back the keeper after the continuity record advances
D2-T05	Substitute event class or authority metadata while preserving payload digest
D2-T06/T10	Interrupt atomic commitment, cancellation and credential closure
D2-T07/T08	Concurrent consumers present the same valid receipt
D2-T07/T08	Recover existing authorization under a new writer generation
D2-T12/T13	Attempt unauthorized local IPC, process creation and host filesystem access
D2-T16	Change effective implementation identity after startup
D2-T18	Exhaust ordinary storage and queue capacity before an emergency stop
Recovery matrix	Deadline expires after anchor advancement but before response
Protocol acceptance	Replay an old authenticated lift after a new stop
The bootstrap sequence also needs one positive construction test proving that manifest approval and genesis creation have an acyclic dependency order.

These are direct tests of the existing design obligations. No Tribunal extension is required.
7. Disposition of the thirteen flagged selections
Selection	Ruling
1. Single addendum document	ACCEPT
2. SQLite selection	ACCEPT, correct reader interface
3. Separate signed anchor log	ACCEPT, correct continuity and partial-record handling
4. Per-event anchoring	ACCEPT
5. Anchor acknowledgment before receipt	ACCEPT
6. Writer generation grants	ACCEPT, define continuation and action fencing
7. Strict acceptance layer	ACCEPT for offline construction with strict crypto review
8. xrpl-py 5.2.2	ACCEPT as codec source; resolve packaging
9. Cryptography pin at build	ACCEPT, approve exact artifact before execution
10. Network namespace	ACCEPT as one isolation layer
11. Reuse by copying	ACCEPT
12. Resource-limit values	ACCEPT with the two enforcement corrections
13. PHASE1-SCOPE.md	ACCEPT
I reject none of the principal technology choices.

Where I require corrections, they concern the contracts between those choices.
8. Exact next closure submission
This review does not require a replacement of the 75,927-byte addendum.

Prepare a confined correction record against its exact digest.

It must address only the following twelve identified residuals:
Group	Residuals
DR-02	DR2-F01 through DR2-F05
DR-03	DR3-F01 through DR3-F03
DR-04	DR4-F01 through DR4-F03
DR-05	DR5-F01 and DR5-F02
That is 13 residual findings across four design outputs.

DR-01 remains accepted.

I do not require running prototypes, creating credentials or building the signer to answer these design questions.

Where a concrete implementation property cannot yet be demonstrated, state its required behavior and acceptance test. Do not claim that the implementation already satisfies it.
9. Final gate ruling
Original GATE-0 and v0.4 specification
15/15 and 8/8 remain closed.

Stage 1 — Adoption
COMPLETE.

Stage 2 — Architecture selection
ACCEPTED. Single-writer transactional hybrid.

Stage 2 — Design closure
REVISE — Targeted mechanism corrections.

Stage 2 — Implementation
HOLD. Separate Mike authorization required.

Stage 3 — Independent qualification
HOLD.

Stages 4–5 — Testnet and mainnet activation
NOT AUTHORIZED.


No additional MCP authorization follows from this review.

I inspected the filed design and relevant governing requirements. I did not execute SQLite tests, construct the proposed namespace, qualify the cryptographic dependencies or inspect any new implementation.

The Phase 1 baseline's unchanged status remains the court's reported fact. I did not independently verify that repository during this closure review.

No files were modified.
10. Closing judgment
Mike, I want the distinction between the number of findings and their architectural weight to remain clear.

These findings do not mean Covenant needs thirteen new subsystems.

The main architecture is settled:

One authoritative writer. One authenticated order. Independent continuity. Isolated custody. Explicit consumption of action permission.

What remains is to ensure those components agree at every boundary.

The circular manifest construction, replay handling, accepted-head recovery and action-consumption handshake are precisely the kinds of defects that become expensive to correct after implementation.

That is why I identify them now.

I would not change the language, persistence engine, governing specification, transaction profile or overall development order.

Correct the remaining contracts. Keep the work confined. Then build the offline candidate.

Architecture accepted. DR-01 closed. DR-02 through DR-05 require targeted corrections.

The release decision remains with Mike.

Ledger capability without unrestricted authority.

— Astra
