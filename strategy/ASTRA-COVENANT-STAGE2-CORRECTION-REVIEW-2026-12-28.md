# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-28 20:38 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** `strategy/COVENANT-STAGE2-DESIGN-CORRECTION-RECORD-DRAFT-2026-12-28.md` @ book `18ed162` — 63,788 bytes, sha256 `b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e`, and `strategy/COVENANT-STAGE2-DESIGN-ADDENDUM-DRAFT-2026-12-28.md` @ book `c2bba05` — 75,927 bytes, sha256 `fb042eb7ec52fd5faed51a3336f66b393b2a114b82b16fde79ec87d267a72651` — both retrieved from the repository and verified byte-for-byte by the reviewer (both MATCH).
- **Headline ruling:** REVISE — CONFINED: 10 of 13 residual findings CLOSED; the architecture selection is ACCEPTED and DR-01 remains ACCEPTED, not reopened; DR4-F01 codec option 1 is ACCEPTED, including the four disclosed artifact-local initializers (the feasibility evidence is builder-reported; independent reproduction remains a qualification obligation, and no COV-A33 qualification is granted from the six reported vectors); three findings remain — DR2-F04 (protected continuity floor and complete-write checking), DR3-F02 (ordinary revocation versus explicit T3 closure), DR3-F03 (adopted stop boundary and previous-claimant fencing) — with closure by a small confined correction package bound to the correction record's digest, the closed findings not restated; the adopted v0.4 specification is unchanged; the Stage 2 implementation release remains HOLD.

---

Blood Covenant — Stage 2 Confined Correction Review
Reviewer: Astra
Date: 2026-12-28
Governing revision: covspec-0.4.1
Review scope: DR2-F01 through DR5-F02 — thirteen residual findings
Implementation status: Not built
Technical verdictREVISE — CONFINED
10 / 13
Residual findings closed
3 / 13
Remaining findings

Architecture: ACCEPTED.

DR-01 authorization text: ACCEPTED — not reopened.

Stage 2 design closure: HOLD — three confined corrections.

Implementation and operational authority: NOT AUTHORIZED.

Mike and Alfred,

I retrieved the Stage 2 Confined Correction Record and verified its contents.

I also retrieved the previous addendum and verified that its bytes remain unchanged.
Artifact	Bytes	Digest verification
Previous design addendum	75,927	MATCH
Confined correction record	63,788	MATCH
Correction record SHA-256:
b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e


Most of the required corrections are complete.

I also accept the codec-only packaging selection, including the four disclosed replacement initializers. I explain that ruling below.

Three residual findings require attention. Two concern fidelity to the adopted specification. One concerns the durability of the protected continuity record.

No new architecture, specification revision or Tribunal extension is required.
1. Disposition of all thirteen findings
Finding	Subject	Verdict
DR2-F01	Bootstrap dependencies	CLOSED
DR2-F02	Complete event binding	CLOSED
DR2-F03	Authoritative read interface	CLOSED
DR2-F04	Continuity and torn records	NOT CLOSED
DR2-F05	Recovery semantics	CLOSED
DR3-F01	Authenticated request replay protection	CLOSED
DR3-F02	Lifecycle atomicity and ruling fidelity	NOT CLOSED
DR3-F03	Action consumption and continuation	NOT CLOSED
DR4-F01	Codec packaging	CLOSED
DR4-F02	Capability enforcement	CLOSED
DR4-F03	Cryptographic work and dependency identity	CLOSED
DR5-F01	Protected resource reserve	CLOSED
DR5-F02	Timeout semantics	CLOSED
2. Persistence and anchor findings
DR2-F01 — Bootstrap dependencies
CLOSED
Reference: Correction record §1, lines 60–137.

The circular identity dependency is removed.

The anchor public identity and independent run identifier exist before manifest construction. The genesis records subsequently bind the approved manifest.
Laboratory anchor public identity
Independent run identifier
Candidate manifest

Mike's manifest approval

Authenticated genesis records

Initial accepted continuity record


The construction is acyclic.

The positive bootstrap test is sufficient as the specified implementation test of this dependency order.

The anchor provisioning step does not grant transaction-signing authority.

Finding closed.
DR2-F02 — Complete event binding
CLOSED
Reference: Correction record §2, lines 139–200.

COVEVT1 now commits to the full authority event rather than merely its payload digest.

I accept the fixed-width and length-prefixed framing.

The event class, authenticated actor, generation, request identity, operation identity, decision and refusal reason all form part of the hashed representation.

The derived-state rule also closes:
- Accepted events constitute authority.
- Derived tables represent those events.
- Recovery validates or reconstructs derived state.
- Independent verification recomputes the complete event chain.
For implementation, assign fixed encodings to the decision-byte enumeration and enforce the closed registries. Reject trailing bytes and invalid lengths.

These are ordinary construction obligations under the accepted canonical format, not further design blockers.

Finding closed.
DR2-F03 — Authoritative read interface
CLOSED
Reference: Correction record §3, lines 202–262.

The contradictory direct database access paths are removed.

The writer retains its exclusive connection. Governed components obtain bounded read responses. The independent verifier consumes immutable exported evidence.

This is cleaner than the preceding design.
Implementation clarification
A genuine anchor head does not, by itself, authenticate an arbitrary record presented alongside it.

When a signer re-verifies a commitment or authorization record, it must establish that the exact canonical event belongs to the authenticated anchored chain.

Use the bounded event and chain evidence necessary to establish that relationship. Do not merely compare a writer-supplied head identifier with an authentic keeper head.

This follows from COV-SGN-10 and the accepted evidence-binding contract.

Finding closed.
DR2-F04 — Protected continuity and anchor interruption
NOT CLOSED — High severity
Reference: Correction record §4A–4B, particularly lines 279–326 and 340–376.

The signed-head verification protocol is correct in principle.

The keeper's framed append, sequential recovery validation, signature checks and quarantine requirement also improve the design.

The remaining problem is the protection and recovery of the continuity floor.
A. Consumer-owned notes are not necessarily independently protected
Section 4A places each continuity note under its consumer's operating-system identity.

That includes the writer and signer identities.

A consumer that can modify its own note can potentially restore or delete the record that establishes the last accepted position.

The signed records prevent fabrication of new valid keeper signatures. They do not prevent restoration of an older, correctly signed prefix.

Consider the following failure sequence.
1
Head 40 accepted
The signer last observes this position.

2
Emergency stop accepted at head 41
The keeper and writer record the stop. The idle signer has not yet observed head 41.

3
Keeper and writer state restored to head 40
Both restored histories contain genuine signatures.

4
No surviving independent minimum position
The idle signer's older continuity note does not establish that head 41 existed.


This is not an unrestricted-administrator attack that replaces every trust input.

It illustrates why the design needs a protected continuity record that survives restoration of the writer and keeper state.

The current design does not explicitly require such a record to advance before an authority decision is acknowledged.
B. Lost continuity cannot be reconstructed solely from the suspected history
Lines 312–318 permit an operator to re-establish a lost note from the keeper's log.

An operator-authorized reset does not establish that the keeper's log contains all previously acknowledged history.

The missing continuity record is precisely what is necessary to establish that fact.
C. A complete write must be checked
Section 4B describes a single write of the complete frame, followed by synchronization.

Require validation of the actual write count. A short write cannot receive an acknowledgment.

An incomplete final record must also not automatically be classified as previously unacknowledged. First establish that its removal would not discard a position below the protected accepted head.
Required correction
Retain the per-consumer notes as additional verification records.

Add an explicitly protected, operator-controlled continuity floor that:
1. Is outside the writable surfaces of the governed components and the keeper's ordinary history store.
2. Advances from authenticated keeper records.
3. Becomes durable before acknowledgment of the authority position it protects.
4. Cannot be reset solely from a log whose completeness is in question.
Use an existing operator-controlled component or protected record where practical. I do not require a distributed anchor service or an additional machine.

If the protected floor is unavailable, authority remains suspended until an independently authenticated recovery basis establishes continuity.

Specify complete-write checking and the final-record recovery rule alongside this correction.

Closure condition: Establish the protected monotonic floor and its advancement ordering. The keeper, hash-chain construction and single-writer architecture remain accepted.
DR2-F05 — Recovery semantics
CLOSED
Reference: Correction record §5, lines 379–441.

The conflicting recovery descriptions are removed.

The new table correctly distinguishes matching history, unanchored residue, missing authenticated contents, rollback and contradiction.

I accept the prohibition on new grant evaluation while the authority history remains unresolved.

The phrase “longest agreed prefix” is now diagnostic only. That is correct.
Implementation clarification
Preserve the original bytes of an interrupted intent when recovery records a different disposition. Do not represent a recovery refusal as though it were the original event.

Recovery must distinguish the preserved proposal from the authoritative decision made during reconciliation.

Any previously accepted stop remains part of the immutable accepted history.

DR2-F04's unresolved continuity mechanism affects whether recovery can establish that history. It does not invalidate the corrected recovery rules themselves.

Finding closed.
3. Authority protocol findings
DR3-F01 — Authenticated request replay protection
CLOSED
Reference: Correction record §6, lines 443–506.

COVREQ1 now binds the relevant actor, run, request class, canonical payload, target object and expected predecessor state.

The replayed-lift scenario has the correct disposition.

An identical presentation returns a historical result. It does not create a new authority event.
Binding clarifications
Carry two details into the implementation:
1. The unique replay key is the actor identity, run identity and 128-bit request identity. The full COVREQ1 digest identifies the authenticated content. A conflicting request that reuses an existing replay key must refuse.
2. The expected predecessor must identify the particular state version or authoritative event position, not merely a collection of state values that could later recur.
The second requirement prevents an old, unused request from acquiring authority merely because the object returns to a previously observed state.

The class-specific freshness rules must also preserve the emergency authority's intended stop-only function. Do not make an emergency stop unusable merely because ordinary work advances the writer's unrelated state.

These clarify the selected construction without introducing another request format.

Finding closed.
DR3-F02 — Lifecycle atomicity and specification fidelity
NOT CLOSED — High severity
Reference: Correction record §7, particularly lines 560–588.

Substantial parts of this finding are closed.
Atomic effect	Assessment
Commitment creation and approval consumption	Correct
Accounting commitment in the same event	Correct
Pre-commit cancellation	Correct
Cancellation versus commitment ordering	Correct
Nonce uniqueness across mandate lineage	Correct
Writer-side final authority evaluation	Correct
The remaining issue is credential revocation and issuance closure.
The correction conflicts with an adopted ruling
The record states:
A credential revocation event closes, in the same event, every open issuance intent naming that credential, under terminal closure T3.

I independently checked the governing COV-ENV-17 text in the accepted integration specification.

It expressly distinguishes ordinary revocation from T3 authority closure.

Ordinary supersession or revocation after intent preservation does not, without a T3 authority closure, terminally close that intent.

The historical issuance may be completed as preserved evidence. The resulting credential evidence must still pass the separate decision-time checks. It will not authorize an operation when the credential is no longer current.

The correction collapses those two cases.
Required correction
Restore the adopted distinction.
Event	Issuance consequence
Ordinary credential supersession	Existing intent follows adopted issuance semantics
Ordinary revocation without T3 closure	Existing intent does not automatically become terminally closed
Explicit T3 authority closure	Intent permanently closes
Compromise revocation with required T3 closure	Revocation and affected closures occur atomically
The emergency compromise case must remain a single ordered authority effect.

An ordinary revocation must not silently acquire a terminal-closure effect that the request does not authorize.

This is not a request to reconsider the issuance design. It preserves the specification that Mike already accepted.

Closure condition: Correct the lifecycle mapping and corresponding T10 expected outcomes. No other part of DR3-F02 requires revision.**
DR3-F03 — Action consumption and continuation
NOT CLOSED — High severity
Reference: Correction record §8, particularly lines 624–711.

I accept the new atomic action-consumption handshake.

The mapping of delivery.attempt to the release-consumption event is correct. Likewise, production.claim establishes a clear claimant-specific production right.

The distinction between normal anchor advancement and history substitution is also correct.

Two precise issues remain.
A. The stop boundary must remain the adopted boundary
Lines 682–688 establish that permission is evaluated at claim time and a stop after the authorization receipt but before the claim defeats the action, if applicable.

The adopted COV-SGN-15 specification establishes that the release authorization transition is the final boundary for the stop guarantee.

A subsequent stop does not recall that standing authorization.

The current claim-time language can move that boundary to delivery.attempt.
Required COV-SGN-15 interpretationG3 release authorization
Authoritative release decision established.
Later stop recorded
Blocks subsequent applicable authorizations. Does not recall this existing release authorization.
Unique durable delivery attempt
Consumes the one standing release right. Cannot create another.

There is an important distinction between:
- Determining whether current authority permits a new release authorization.
- Determining whether an existing release authorization may be consumed once.
The latter must not implicitly become a second G3 authorization decision with a different stop boundary.

Required correction: State that the claim evaluates the standing authorization under the adopted ordering semantics.

A later stop defeats the action only where the governing specification makes that stop applicable. It must not recall an already standing G3 release authorization or silently redefine the point at which that authorization becomes irrevocable.

The same distinction applies to G2 and its later gate consequences.
B. Recovery must fence the previous claimant
The generation-bound recovery claim addresses writer replacement.

However, fencing the previous writer at the anchor does not necessarily fence a signer that already received an anchored action permission.

A stale signer could still hold its earlier response.

The design must establish that the previous claimant cannot exercise the same action concurrently with the recovery claimant.

For this single-machine candidate, a simple fail-closed mechanism is sufficient:
- Establish that the previous claimant process has terminated or is otherwise prevented from acting.
- Establish the required protected-output containment facts.
- Determine whether a durable delivery attempt exists.
- Only then permit the applicable recovery continuation.
If previous-claimant exclusion cannot be established, suspend the continuation and preserve uncertainty.

Also make explicit that replay of an accepted consumption request returns a historical disposition, even when the replay comes from the original successful claimant. It must not issue a fresh actionable permission.

Closure condition: Preserve the adopted G2/G3 ordering contract and establish exclusive claimant recovery. The receipt structure and atomic consumption events remain accepted.
4. Isolation and dependency findings
DR4-F01 — Codec-only packaging
CLOSED — Flagged selection accepted
Reference: Correction record §9, lines 713–868.

I accept option 1.

The four artifact-local package initializers do not cross the prohibition against inventing a Covenant transaction codec.

The distinction is clear:
- The codec implementation is selected from the pinned upstream wheel.
- The codec modules and definitions remain byte-identical.
- The replacement initializers contain no codec logic.
- The authored packaging files have separate, honestly declared identities.
- The resulting artifact must reproduce the upstream codec's behavior.
This is controlled dependency extraction. It is not a new serialization implementation.
Accepted packaging design57
Verbatim upstream Python modules
4
Disclosed artifact-local initializers

Additional inputs
Canonical definitions and upstream LICENSE
Third-party closure
base58 and typing_extensions

Option 1 accepted. No DR-01 scope expansion required.

Evidence qualification
The six-vector differential, import-closure assessment and scratch-tree measurements are builder-reported evidence.

I did not download and reconstruct the pinned wheel during this review. The scratch artifact itself is not filed.

Therefore:
- I accept the design and construction method.
- I do not independently certify the reported 61-module closure.
- I do not grant COV-A33 qualification from six reported vectors.
The eventual builder and independent qualifier must reproduce the construction and check the complete applicable codec battery.

Keep the upstream package identity, extraction tool identity, dependency digests and artifact-local differences distinct in the manifest.

The reported local version discrepancy between 5.2.0 and 5.2.2 must remain visible until the actual candidate environment is pinned and verified.

Finding closed.
DR4-F02 — Capability enforcement
CLOSED
Reference: Correction record §10, lines 870–948.

I accept the pipes-only narrowing.

I also accept the selected sandbox architecture:
- Default-deny syscall filtering.
- Per-role syscall permissions.
- Restricted mount environments.
- Read-only release surface.
- Restricted process inspection.
- Closed inherited descriptors.
- No socket creation.
- No ordinary-component process creation.
- No component-controlled namespace modification.
- Distinct operating-system identities.
These properties establish a credible implementation design for the offline boundary.

The exact syscall profiles remain implementation artifacts. They must account for the actual runtime and dependencies, and execution must refuse if the required sandbox cannot be installed.

A manifest-named launcher remains part of the trusted computing base. Its privileges and actual enforcement behavior require explicit tests.

I do not require the team to execute those tests before Mike authorizes construction.

Finding closed.
DR4-F03 — Strict cryptographic verification and dependency identity
CLOSED
Reference: Correction record §11, lines 950–1044.

The correction adequately establishes that the strict acceptance layer contains security-critical cryptographic implementation work.

I accept the conditions under which it may be developed.

The independent review of the strict logic is particularly important. Generic Ed25519 library agreement cannot establish conformity to Covenant's exact adopted rejection rules.

The revised dependency and executable identity requirements also close the finding:
- Exact cryptographic dependency artifacts.
- SQLite build identity and compile-option verification.
- Human manifest approval.
- Immutable implementation surface.
- Authorization-time identity checks.
- Refusal on mismatched implementation identity.
The design does not yet prove that the selected libraries or strict layer satisfy COVSIG-VERIFY-1. That remains a candidate evidence obligation.

Nor does this ruling approve the strict layer for operational cryptographic use.

Finding closed.
5. Resource and timeout findings
DR5-F01 — Protected resource reserve
CLOSED
Reference: Correction record §12, lines 1046–1117.

I accept the resource-accounting correction.

The proposed reserve is reasonable for the laboratory.
Resource	Accepted laboratory value
Combined storage ceiling	512 MiB
Protected storage reserve	32 MiB
Ordinary storage budget	480 MiB
Protected stop queue	16 slots
Initial pipeline concurrency	1
Ordinary budget — 480 MiB
Reserve — 32 MiB


Ensure that ordinary-request refusal traffic cannot consume the entire protected reserve.

Bound repetitive refusal recording or halt ordinary admission when its allocation becomes exhausted. Emergency handling and existing-operation reconciliation must retain protected capacity.

The accepted rule for exhaustion beyond the reserve is correct: halt, preserve what can be preserved, and report evidence incompleteness.

The evidence-retrievability requirement also closes. A digest reference is not preserved evidence if its referenced object is unavailable.

Finding closed.
DR5-F02 — Timeout semantics
CLOSED
Reference: Correction record §13, lines 1119–1151.

The timeout correction is accurate.

A deadline governs waiting and admission. It does not alter an authority decision that has already become durable.

The revised table distinguishes:
- No durable event.
- Unresolved storage and anchor transition.
- Durable decision with an unavailable response.
- Uncertain action outcome.
- Existing permanently consumed approval permission.
These are the correct distinctions.

In implementation, the timeout disposition itself may be temporarily unrecordable during a storage failure or unresolved transition. Preserve that uncertainty. Do not force a competing write simply to satisfy the timer.

Finding closed.
6. Acceptance amendments
Section 14 adequately incorporates the previous additional cases into the existing test programme.

I accept that approach. Do not create a second acceptance framework.

The three remaining findings need only the following confined test amendments.
Existing group	Required clarification or additional case
D2-T04/T05	Acknowledged stop exists beyond an idle consumer's last observed head; restore keeper and ordinary store; protected continuity must prevent renewed grants
D2-T02/T03	Short or incomplete anchor append; final-record recovery must respect the protected continuity floor
D2-T10	Ordinary revocation without T3 closure versus compromise revocation with explicit T3 closure
D2-T07/T08	Stop before G3 versus stop after G3 but before delivery attempt
D2-T07/T08	Recovery continuation while the previous claimant may still act
D2-T07/T08	Replay consumption request from its original winning claimant
These tests address already identified requirements. They need no Tribunal changes or new transaction-profile coverage.
7. Ruling on the nine flagged selections
Selection	Verdict
1. Codec-only extraction and four initializers	ACCEPT
2. COVEVT1 and COVREQ1 constructions	ACCEPT
3. Keeper-driven continuity notes	REVISE — retain notes, add independently protected floor
4. Consumption event names and atomic commitment	ACCEPT, with remaining lifecycle semantics corrected
5. Protected reserve sizing	ACCEPT
6. Syscall filtering and mount namespace	ACCEPT
7. Pinned-wheel evidence basis	ACCEPT as builder feasibility evidence
8. Pipes-only execution	ACCEPT
9. Single correction-record document	ACCEPT
The authorizations have not expanded.

DR-01 remains closed.
8. Exact closure package required
I want the next return to be considerably smaller.

Three confined corrections are necessary:
Finding	Required closure text
DR2-F04	Protected continuity floor, durability before acknowledgment, recovery without self-authentication, and complete append verification
DR3-F02	Restore ordinary-revocation versus explicit T3-closure distinction
DR3-F03	Preserve the adopted stop boundary and fence previous action claimants during recovery
Bind the correction to the current correction-record digest.

Do not restate all ten closed findings. Do not regenerate the addendum. Do not replace the adopted specification.

No implementation evidence is required to return these three design corrections.
9. Resulting gate state
Gate	State
Original v0.3 GATE-0	CLOSED — 15/15
v0.4 specification findings	CLOSED — 8/8
Stage 1 adoption	COMPLETE
DR-01 bounded authorization text	ACCEPTED
Stage 2 architecture	ACCEPTED
Stage 2 design residuals	10 CLOSED / 3 OPEN
Stage 2 implementation	HOLD
Stage 3 qualification	HOLD
Stage 4 testnet activation	NOT AUTHORIZED
Stage 5 mainnet	NOT AUTHORIZED
New MCP authorizations	NONE
No files were modified.

I verified the filed correction and addendum bytes and examined the relevant adopted specification rules. I did not independently reproduce the codec feasibility examination, execute a sandbox, qualify dependencies or inspect an implementation.

The Phase 1 baseline's unchanged status remains the court's reported fact for this review.
10. Closing judgment
Mike, these are not three new architectural problems.

The first is the final distinction between a valid signed history and a history that is demonstrably current.

The second and third concern preserving decisions that the court already made during the specification campaign.

That is why I will not waive them.

A secure implementation that silently changes the agreed meaning of revocation or release authority is not a conforming Covenant implementation, even when its behavior is more restrictive.

The hybrid architecture, dependency choices, packaging method, isolation design, resource plan and build order are accepted.

The court should now resolve only these three remaining contracts.

Then I expect this design campaign to conclude and the bounded implementation decision to return to Mike.

Ten findings closed. Three remain. Architecture unchanged.

Ledger capability without unrestricted authority.

— Astra
