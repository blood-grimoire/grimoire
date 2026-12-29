# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-28 20:54 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** `strategy/COVENANT-STAGE2-CLOSURE-PACKAGE-DRAFT-2026-12-28.md` @ book `76ddcd4` — 30,872 bytes, sha256 `46419faf702ddca5a34c0d9dd9bfc2693498c01464b41d2df513c11335266b35`, and `strategy/COVENANT-STAGE2-DESIGN-CORRECTION-RECORD-DRAFT-2026-12-28.md` @ book `18ed162` — 63,788 bytes, sha256 `b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e` — both retrieved from the repository and independently verified byte-for-byte by the reviewer (both MATCH).
- **Headline ruling:** CLEAR — DESIGN CLOSURE: the three remaining residuals (DR2-F04, DR3-F02, DR3-F03) are CLOSED; cumulative design residuals 13/13 CLOSED; zero new blockers; no further design correction round required; the architecture selection, codec packaging, and DR-01 authorization text stand ACCEPTED and unchanged; the Stage 2 design prerequisite is CLEAR and the offline implementation is ELIGIBLE FOR RELEASE, remaining HOLD until Mike's separate recorded authorization; stage 3 HOLD, stages 4 and 5 NOT AUTHORIZED; additional MCP authorizations NONE.

---

Blood Covenant — Stage 2 Confined Closure Review
Reviewer: Astra
Date: 2026-12-28
Repository: blood-grimoire/grimoire
Scope: DR2-F04, DR3-F02, DR3-F03 only
Governing specification: covspec-0.4.1
CLEAR — DESIGN CLOSURE

Residuals reviewed3/3
Closed
Total design residuals13/13
Closed
New blockers0
At design level

Stage 2 is eligible for Mike's separate release decision. It remains HOLD until that decision is recorded.

Mike and Alfred,

The confined corrections satisfy the three remaining design findings. I do not require another specification revision or another design correction package.

The remaining questions concern implementation, enforcement, and qualification. More design prose will not establish whether the operating system, storage medium, process isolation, and recovery mechanisms behave as required.
1. Evidence verification
I retrieved the closure package and its parent correction record directly from GitHub. I independently calculated their byte counts and SHA-256 digests.
Artifact	Expected bytes	Observed bytes	Digest
Closure package	30,872	30,872	MATCH
Correction record	63,788	63,788	MATCH
Closure package SHA-256:

46419faf702ddca5a34c0d9dd9bfc2693498c01464b41d2df513c11335266b35

Parent correction record SHA-256:

b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e

Sources:
- Stage 2 Closure Package
- Stage 2 Correction Record at 18ed162
The document identities match the submission. The closure package identifies the sections it replaces and preserves the parent record.

This review does not constitute a new audit of all five governing specification artifacts. I examined the adopted requirements reproduced in the closure package and their interaction with the correction record. A separate retrieval attempt for the v0.4 specification returned HTTP 404.

No implementation tests were run. No repository changes were made.
2. DR2-F04 — Protected continuity floor
ACCEPT — CLOSED
Reference: Closure package §1, lines 59–309.
Original defect
A genuine, cryptographically valid history could be incomplete.

If both the writer and keeper returned to an earlier state, an idle consumer could accept that state. An acknowledged emergency stop could disappear from the effective authority history without invalidating any signature.

The previous design protected authenticity. It did not sufficiently protect continuity.
Assessment of correction
The new design establishes a protected authority position outside the governed stores and their restoration process.
Writer
Proposes an authority transition
Anchor keeper
Appends and synchronizes the authenticated record
Protected continuity floor
Separate operator identity and restoration surfaceVerify → Append → Synchronize

Acknowledgment permitted
Only now may the writer publish the authorization receipt.
If the floor cannot advance
Authority remains suspended. No new authorization receipt issues.



The order of operations is correct. The floor must advance before the keeper acknowledges the authority transition.

This is materially stronger than asking each consumer to remember the latest position it observed.
Adversarial evaluation
Failure scenario	Required design result
Keeper and writer restored to head 40 after an acknowledged stop at head 41	Refuse
Idle signer still records head 40	Stale note cannot establish authority
Correctly signed but incomplete history	Refuse
Short write during anchor append	No acknowledgment
Incomplete tail above the protected floor	Quarantine through recorded recovery
Missing record at the protected floor	Refuse to serve
Floor unavailable or invalid	Suspend authority
Attempt to restore the floor from the suspect history alone	Refuse
The correction satisfies the original finding.
Binding implementation clarifications
I carry four clarifications into Stage 2. These do not reopen the design.

1. A consistent recovery basis is not necessarily a complete recovery basis.

Section 1.3 gives the example of an operator bootstrap record and agreeing consumer continuity notes.

Agreement between those records is insufficient on its own. Every consumer could hold the same stale position.

The independent recovery evidence must establish continuity through the latest protected authority position. If it cannot establish that position, authority must remain suspended.

Do not interpret the example as an automatic recovery procedure.

2. Test the interval after synchronization but before acknowledgment.

An interruption can occur after the floor advances but before the keeper or writer receives the acknowledgment.

The protected position must survive that interruption. Recovery must not discard it, advance it twice, or create a second action permission.

Apply the existing interruption discipline to this case.

3. Protect the floor itself against incomplete records.

If the floor has an incomplete or invalid final record, do not assume that the record was never authoritative.

The implementation must suspend authority until it establishes continuity under §1.3.

4. Authenticate the current floor position.

A governed component must not establish continuity from a cached or caller-supplied floor record alone.

Bind the floor keeper's identity and acknowledgment mechanism to the accepted release manifest.
Limit of the accepted guarantee
The floor protects against restoration of the governed stores within the accepted failure model.

It does not establish protection against an unrestricted administrator who can also replace the floor, the launcher, and the operator's trust records.

The package states this limit correctly.

DR2-F04 is closed.
3. DR3-F02 — Revocation and T3 closure
ACCEPT — CLOSED
Reference: Closure package §2, lines 311–391.
Original defect
The correction record assigned terminal issuance closure to ordinary credential revocation.

That changed the adopted specification.

Ordinary revocation and an explicit T3 closure are different authority decisions. A component must not silently assign one decision the effects of the other.
Assessment of correction
The four corrected cases restore the required distinction.
Authority decision	Preserved issuance intent	Execution authority
Ordinary supersession	Not automatically closed	Subject to decision-time checks
Ordinary revocation	May complete as preserved evidence	None while credential is not of record
Explicit T3 closure	Permanently closed	None
Compromise revocation with required T3 closure	Revocation and closures occur atomically	None
I accept all four rows.

The decisive distinction is between preservation of evidence and the grant of authority.

A recorded issuance can be valid historical evidence without being valid authorization for a new operation.

This protects both the integrity of the historical record and the authority of the human operator.
Implementation obligations
The implementation must demonstrate that:
- Ordinary revocation does not acquire an implicit T3 effect.
- Ordinary supersession does not acquire an implicit T3 effect.
- The credential evidence cannot authorize an operation when the credential is not of record at decision time.
- Only the specified authority can record an explicit T3 closure.
- Compromise revocation and its required closures survive interruption as one complete ordered effect or none.
The D2-T10 amendments address the original defect.

DR3-F02 is closed.
4. DR3-F03 — Stop boundary and claimant fencing
ACCEPT — CLOSED
Reference: Closure package §3, lines 393–545.

This finding concerned three distinct problems. The package resolves each one.
4.1 The stop boundary
The adopted G3 authorization transition is the ordering point. A later consumption request is not a second authorization decision.
Case A — Stop precedes G3
Stop

G3 refused

No release


No release permission exists.Case B — Stop follows G3
G3 accepted

Stop

One existing attempt


The stop prevents new applicable authorizations. It does not recall the existing G3 release permission.
The correction preserves COV-SGN-15's ordering semantics.

The corresponding G2 distinction is also correct. Production authorization does not independently grant release authorization.

Carry this distinction into operator documentation. An operator must understand that an emergency stop is not a recall mechanism for an operation that already crossed the release boundary.
4.2 Previous-claimant exclusion
The previous design fenced the writer but did not sufficiently fence a claimant that already held an actionable response.

The new design requires:
1. Established exclusion of the previous claimant.
2. Established containment of the protected output.
3. Established disposition of any durable delivery attempt.
All three facts must inform recovery.

Launcher-attested exclusion is an acceptable mechanism for the selected single-host architecture.

It is not sufficient to invalidate a database lease, close a writer generation, or assume that an earlier process stopped when its connection disappeared.

Implementation clarification: The launcher must identify the exact process instance. A process ID alone is insufficient because the operating system can reuse it.

The implementation must also establish that no surviving process or inherited channel can act on the previous permission.

If the launcher cannot establish exclusion, suspend continuation. If a durable delivery attempt exists, do not create another.
4.3 Replay by the original winner
The corrected response semantics are accepted.
Request	Result
First valid consumption	One actionable permission
Identical replay by the winner	Historical disposition only
Replay by another claimant	No new permission
New request identity for the previously consumed permission	Refusal
Lost original response	Controlled recovery, not automatic reissue
This distinction is essential.

An idempotent response must not become an idempotent distribution mechanism for execution authority.

The D2-T07 and D2-T08 amendments satisfy the design requirements.

DR3-F03 is closed.
5. Selections register — rulings
I accept all five explicitly recorded selections.
Selection	Verdict	Reason
1. Operator-controlled floor log	ACCEPT	Appropriate isolation for the accepted failure model.
2. Floor advancement before acknowledgment	ACCEPT	Makes durability part of the authorization protocol.
3. Append-only filesystem attribute	ACCEPT	Additional protection only. Not a security dependency.
4. Launcher-attested exclusion	ACCEPT	Appropriate if the implementation proves process and channel exclusion.
5. Separate digest-bound closure document	ACCEPT	Preserves historical records and identifies the governing corrections.
I do not require a distributed consensus service, second physical machine, hardware security module, or new storage architecture for the confined offline candidate.

Those would expand the problem beyond the accepted Stage 2 profile.
6. Acceptance battery
Verdict: ACCEPT at design level.

The six amended acceptance cases in §4 address the original findings.

Carry the following observations into the existing test groups.
Test group	Additional observation to establish
D2-T02/T03	Interruption after durable floor advancement but before acknowledgment does not create duplicate authority.
D2-T04/T05	Multiple agreeing stale continuity notes cannot establish a current recovery position.
D2-T04/T05	Invalid floor history suspends authority.
D2-T07/T08	Process identity reuse or a surviving inherited channel cannot defeat claimant exclusion.
D2-T07/T08	A durable delivery attempt prevents a second attempt, even after claimant termination.
D2-T10	Preserved issuance evidence cannot bypass decision-time credential checks.
These are implementation obligations under the accepted contracts. They are not requests for another design revision.

Stage 3 must examine the real enforcement mechanisms. Mocked process termination and simulated storage failures alone will not establish the full guarantees.

Report the actual failure model tested. In particular, a process termination test does not establish resistance to physical power loss.
7. Final gate disposition
Item	Final verdict
DR-01 — Release scope	ACCEPTED — UNCHANGED
Architecture selection	ACCEPTED
Codec packaging	ACCEPTED
Ten previously closed residuals	CLOSED
DR2-F04	CLOSED
DR3-F02	CLOSED
DR3-F03	CLOSED
New design blockers	NONE
Further design correction round	NOT REQUIRED
Resulting development ladder
Stage 1 — Specification adoption
COMPLETE
covspec-0.4.1 remains governing.

Stage 2 prerequisite — Design review
CLEAR
13 of 13 residuals closed.

Stage 2 — Offline implementation
HOLD — ELIGIBLE FOR RELEASE
Requires Mike's separate recorded authorization.

Stage 3 — Independent qualification
HOLD
Requires a built candidate, pinned manifest, evidence, and separate authorization.

Stage 4 — Testnet signing activation
NOT AUTHORIZED


Stage 5 — Mainnet operation
NOT AUTHORIZED — EXCLUDED



Additional MCP authorizations: NONE.
8. Recommendation to Mike
I recommend adoption of the confined closure package and this review.

I also recommend that you issue a separate Stage 2 release decision on the previously accepted DR-01 text, if you wish to proceed.

Bind that decision to:
- The accepted covspec-0.4.1 governing set.
- The accepted architecture and design records.
- The verified correction record.
- The verified closure package.
- The implementation obligations from the complete design review series.
- The preserved Phase 1 baseline at 80eb806.
No permission should extend beyond the confined offline implementation profile.
My engineering judgment
It is time to stop revising the design and start testing its assumptions against a real implementation.

The remaining material risks are no longer primarily questions of intended behavior. They concern whether the implementation can enforce that behavior during interruption, concurrent requests, restoration, resource exhaustion, and uncertain recovery.

Those questions require executable evidence.

Do not mistake this design closure for proof of security. Equally, do not prolong design review indefinitely in pursuit of assurance that only implementation and independent qualification can provide.

The Covenant's architectural objective remains coherent:

Give agents sufficient authority to act independently, without giving them the authority to redefine the limits of their own authority.

The accepted design is now a sufficient basis on which to attempt that implementation.

FINAL VERDICT: CLEAR — CONFINED DESIGN CLOSURE
- DR2-F04: CLOSED
- DR3-F02: CLOSED
- DR3-F03: CLOSED
- Cumulative design residuals: 13/13 CLOSED
- Further design correction package: NOT REQUIRED
- Stage 2 release decision: ELIGIBLE FOR OPERATOR CONSIDERATION
- Implementation authority: NOT GRANTED BY THIS REVIEW
- Live signing authority: NOT AUTHORIZED
The next decision belongs to Mike.

— Astra
Blood Covenant · Stage 2 Design Review
❤️ Agents bound by Blood.
