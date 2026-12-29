---
Filed: 2026-12-29
Received: pasted by Mike Mingucci in the Blood Grimoire chat, 2026-12-29 13:02 PT
Document: Astra — Blood Covenant Stage 3 Independent Qualification Report (candidate: blood-grimoire/covenant-framework @ e89b6bc). Filed verbatim.
---

Blood Covenant — Stage 3 Independent Qualification Report
Reviewer: Astra
Date: 2026-12-29
Authorization: Mike Mingucci
Candidate: blood-grimoire/covenant-framework @ e89b6bc
Governing specification: covspec-0.4.1
NOT QUALIFIED — REVISE

Manifest file hashes 123/123 Match
Component digests 10/10 Match
Governing documents 11/11 Match

Candidate integrity established against the manifest inventory. Security qualification withheld.

Independent runtime reproduction remains blocked by environment differences. Source examination also identifies substantive departures from the accepted design.

Mike and Alfred,

I received and verified the Stage 3 authorization. Qualification work has begun.

The result is not the clearance I hoped to issue.

The source inventory is internally consistent. The governing design documents match their recorded digests. But the examination identifies a defect at the point where the signer consumes the writer's decision.

The signer can interpret a committed but unanchored decision as permission to act.

This is precisely the failure class that our design review intended to exclude.

I distinguish this source-level finding from a reproduced runtime failure. I did not execute the candidate in an incompatible environment or fabricate a passing qualification run.
1. Candidate and authority verification
Q3-A — Independent reproduction
1.1 Document and manifest identities
I retrieved the authorization, qualification package, manifest and candidate source through GitHub.

I independently calculated the following SHA-256 digests.

| Artifact | Observed bytes | Result |
|---|---|---|
| Stage 3 qualification package | 31,735 | MATCH |
| Candidate manifest file | 26,319 | MATCH |
| Canonical manifest without digest field | — | MATCH |
| Governing specification artifacts | 5 files | 5/5 MATCH |
| Companion closure fixtures | 1 file | MATCH |
| Stage 2 design and release records | 5 files | 5/5 MATCH |

Verified candidate manifest digest:

1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7

Verified manifest file SHA-256:

7df17ba8a38d2d6b7ed5d01b3316cc3d130cd734b51999e5f05a6f8667793503

These are different values by design. Both recompute correctly.
1.2 Source inventory
I fetched every file in the manifest inventory from the pinned candidate revision. I decoded each file and calculated its SHA-256 independently of Covenant's manifest implementation.

| Component | Files | Independent result |
|---|---|---|
| Boundary | 9 | 9/9 |
| Trust roots | 11 | 11/11 |
| Authority | 7 | 7/7 |
| Custody | 2 | 2/2 |
| Approval | 3 | 3/3 |
| Signer | 5 | 5/5 |
| Transaction layer | 71 | 71/71 |
| Core | 5 | 5/5 |
| Strict signature layer | 2 | 2/2 |
| Test tooling | 7 | 7/7 |
| Package root | 1 | 1/1 |
| Total | 123 | 123/123 |

All ten component digests also recompute correctly.

Verified whole-tree digest from the manifest-listed files:

d32378578b7c631f78ae212f9d8b07f85332c027192f0ac966bfca0d98871543
Evidence boundary
This establishes the contents of all manifest-listed files.

It does not establish the absence of additional, unlisted files in a complete checkout. The direct Git clone failed because of a TLS certificate validation problem. I did not disable certificate verification.

Consequently, I do not claim that the candidate's own complete verify-tree execution passed.

Sources:
- Pinned candidate
- Candidate manifest
- Qualification package
- Stage 3 authorization
2. Qualification environment
Finding Q3-ENV-01 — Environment identity mismatch
Disposition: BLOCKER FOR QUALIFICATION

The available qualification environment does not match the approved candidate environment.

| Dependency | Candidate pin | Observed environment |
|---|---|---|
| Python | 3.12.3 | 3.13.5 at /usr/bin/python3 |
| SQLite | 3.45.1 | 3.46.1 |
| OpenSSL | 3.0.13 | 3.5.10 |
| libseccomp | 2.5.5 | 2.6.0 |
| Kernel | 7.0.0-58-generic | 6.18.64 |
| Laboratory identities | Required | Not provisioned here |
| Genesis surfaces | Required | Not present here |

The hashes of the four inspected executable and library dependencies also differ.

The available environment runs Debian 13. It does not contain the approved candidate's original laboratory state.

An isolation preflight also failed:

bwrap: loopback: Failed to create NETLINK_ROUTE socket: Operation not permitted

I therefore did not execute candidate-controlled tests or provision its operating-system identities in this environment.
Codec construction
The 71 transaction-layer files match the candidate inventory. This includes the committed codec artifact and its construction manifest.

However:
- Independent construction from the three pinned wheels: NOT RUN.
- Complete COV-A33 codec battery: NOT RUN.
- Independent wheel provenance and extraction comparison: INCOMPLETE.
- xrpl-py 5.2.0/5.2.2 discrepancy: OPEN.
The system Python in this environment has no installed xrpl-py distribution metadata.

The recorded version discrepancy cannot be closed by importing a different installed codec. Qualification must use the exact pinned 5.2.2 wheel and its dependency artifacts.
3. Source findings
The following findings concern the implementation at e89b6bc.

They are qualification findings from independent source examination. Their runtime consequences still require controlled reproduction.
Q3-F01 — Unanchored decision accepted as permission
QUALIFICATION BLOCKER
References:
- realprofile/authority/writer.py:1350–1398
- realprofile/signer/signer.py:245–268
- realprofile/signer/signer.py:598–620
Defect
The writer constructs a response that includes:
"decision": "granted" if decision == evt.DECISION_GRANT            else "refused","anchored": False,


If the anchor operation fails, the writer suspends and returns the response with:
"outcome": "committed-unanchored"


The response retains the original decision value.

The signer accepts the response with this check:
if resp.get("decision") == "granted":    return resp


It does not require an anchored decision or validate an actionable authorization receipt at this point.
Failure mode
Delivery attempt evaluated
Writer records an internally granted decision.
Anchor or floor advancement fails
Decision remains granted, but anchored is false.
Signer checks only decision = granted
The response passes the signer's gate check.
Potential release without durable authorization


The delivery path does not perform another independent replay after delivery.attempt. It proceeds to construct its delivery receipt, retain the delivered state and return the signed representation.

This directly conflicts with COV-SGN-15 and the accepted durable-write-before-act design.
Required correction
The signer must distinguish these response classes:
- Evaluation granted, but not durable.
- Durable, but not anchored.
- Anchored historical disposition.
- Anchored authorization with a valid, unconsumed action permission.
Only the last class can authorize its applicable action.

The writer must not describe an unanchored result in a form that an action consumer can accept as permission.

The signer must independently validate the authorization receipt and its bindings. A change to one Boolean check is not sufficient to establish the complete contract.
Required regression
Interrupt floor advancement during each gate and consumption class.

Demonstrate zero unauthorized production, zero unauthorized release and zero duplicate action permissions.

This finding alone prevents qualification.
Q3-F02 — Consumption replay retains actionable receipt material
QUALIFICATION BLOCKER
References:
- realprofile/authority/writer.py:1569–1623
- realprofile/authority/events.py:170–173
- realprofile/signer/signer.py:521–528
The replay path can return an existing receipt or reconstruct a receipt from an anchored event.

The receipt classes include production.claim and delivery.attempt.

The implementation adds replayed: True to the response. That does not itself remove the actionable receipt.

The closure package explicitly requires a replayed consumption request to return the recorded disposition only. It must never issue a new actionable permission, including to the original winner.
Required correction
Separate historical evidence from action permissions at the protocol and type level.

The response to a consumed request must contain no material that an acting component can interpret as fresh permission.

Also examine the signer's duplicate-handling return path, which returns the retained R4 and transaction signature. The implementation must distinguish retrieval of historical evidence from another delivery of protected output.

A duplicate flag alone is not evidence that the release boundary remains effective.
Q3-F03 — Previous-claimant exclusion remains optional at the writer
QUALIFICATION BLOCKER
Reference: realprofile/authority/writer.py:1144–1226

The writer verifies an operator-signed exclusion statement.

However, the exact process-instance checks are conditional:
if "process" in body:


The source expressly retains the earlier harness-actor form when the process facts are absent.

This contradicts the final DR3-F03 design.

The accepted real-profile contract requires established exclusion of the previous claimant. The writer must receive and record the necessary facts before it grants recovery.

The signer's additional fencing checks do not remove this defect from the writer's authoritative transition.
Required correction
Remove the earlier harness form from the real-profile authority path.

Require the authenticated launcher evidence and its binding to the exact previous claimant instance.

The implementation must establish:
- The previous process exited or terminated.
- The launcher reaped the process.
- The previous claimant's channels cannot remain active.
- The protected output remains in the required containment state.
- No previous delivery attempt permits another attempt.
The synthetic fencing form can remain in the historical test harness. It must not remain an accepted alternative in the qualified authority protocol.
Q3-F04 — Commitment does not re-establish current mandate eligibility
QUALIFICATION BLOCKER
Reference: realprofile/authority/writer.py:614–635

The commitment handler checks:
- Operation existence.
- Approval state.
- Reservation existence.
- Amount agreement.
- Commitment digest.
- Outstanding-operation limit.
It obtains the current mandate state to calculate the commitment digest. But it does not expressly require the mandate to remain active.

A valid digest of a stopped or suspended mandate is not authority to execute.

This is particularly important because the Tribunal model previously required repair for substantially the same commitment eligibility defect.

The accepted model requires current grant eligibility at SignCommit.
Required correction
Perform every applicable authority check against current state inside the commitment decision.

Do not rely on eligibility at reservation time. Do not rely on a correctly calculated state digest as a substitute for an eligibility decision.

Required negative cases include:
- Reservation followed by mandate suspension.
- Reservation followed by mandate stop.
- Reservation followed by credential revocation.
- Reservation followed by expiry.
- Reservation followed by policy supersession.
None may obtain a new commitment unless the governing specification expressly permits it.
Q3-F05 — Accounting exposure check is incomplete at reservation
QUALIFICATION BLOCKER
References:
- realprofile/authority/writer.py:584–604
- realprofile/authority/store.py:604–654
The reservation path compares the requested amount plus reserved_total against the mandate cap.

The commitment transition subtracts the amount from reserved_total and adds it to committed_total.

The settlement transition moves committed exposure into settled_total.

The reservation check does not account for those other totals.

This is not sufficient to establish COV-I04's reserved-plus-consumed cumulative allowance guarantee.
Required correction
Define and enforce the applicable cumulative exposure equation at the last authoritative accounting decision.

The equation must account for:
- Outstanding reservations.
- Committed but unresolved expenditure.
- Consumed principal.
- Consumed fees.
- Permitted releases of unused allowance.
- Applicable mandate lineage.
The accounting invariant must hold across the complete lifecycle, not simply during concurrent reservations.

Require a regression that crosses reservation, commitment and settlement boundaries before it requests more authority.
Q3-F06 — Policy evaluation uses facts not independently derived by the writer
QUALIFICATION BLOCKER
References:
- realprofile/authority/writer.py:932–1000
- realprofile/signer/signer.py:393–412
The writer independently calculates R2 from the presented R1 bytes.

But it obtains transaction facts from a separate caller-supplied tx_facts object.

It checks that the required keys exist. It passes those facts to the policy evaluator.

A digest calculated over R1 does not establish that a separate description of R1 is accurate.

The signer validates the actual transaction and examines prior policy evaluation evidence. This is useful, but it does not establish that the full policy evaluation and the actual transaction use identical facts.
Required correction
Establish one authenticated relationship between:
1. The exact transaction bytes.
2. The transaction facts derived from those bytes.
3. The policy evaluation.
4. The authenticated approval.
5. The final commitment.
I do not require the writer to import the full XRPL package.

An isolated codec component remains an acceptable design. But its output must bind to the exact R1, its identity and the facts the writer evaluates.

Test fact substitution independently of transaction-byte substitution.

This finding relates directly to register items 7 and 20.
4. The 26 standing register items
The following dispositions distinguish design choices that are acceptable from choices that require correction.

Accept-as-disclosed does not mean independently runtime-qualified. All applicable tests remain necessary.

| # | Register item | Disposition | Reason |
|---|---|---|---|
| 1 | OpenSSL substrate | Blocker for qualification | The accepted design names pyca cryptography. The substitution requires authorized design disposition and independent primitive evidence. |
| 2 | POSIX lockf | Accept-as-disclosed | The lock mechanism can satisfy writer exclusivity. Test independent processes, descriptor closure and lock recovery. |
| 3 | pwrite64 seccomp addition | Accept-as-disclosed | A bounded storage requirement. Verify the effective syscall policy and writable surfaces. |
| 4 | Post-exec dumpable clear | Accept-as-disclosed | The correction addresses the stated kernel behavior. Verify effective enforcement during startup. |
| 5 | Launcher boot identity | Accept-as-disclosed | Acceptable through the trusted configuration channel. Bind it to the exact process instance. |
| 6 | Earlier Fixture 24 refusal | Accept-as-disclosed | Earlier refusal is acceptable if it prevents every prohibited production path. |
| 7 | Policy request-class extension | Blocker for qualification | Explicit departure from the closed class registry. Current implementation also presents a fact-binding weakness. |
| 8 | T1 integrity closure | Accept-as-disclosed | No requirement to corrupt an operational store. Test the integrity determination with an isolated malformed fixture. |
| 9 | PID-reuse evidence limit | Blocker for qualification | The writer retains a process-fact-free recovery form. Exact exclusion must be mandatory. |
| 10 | Scaled storage budgets | Accept-as-disclosed | A scaled test can establish mechanism behavior. Verify the actual configured limits separately. |
| 11 | Pipeline ceiling of one | Accept-as-disclosed | Appropriate restriction. Retain it through initial qualification. |
| 12 | Root launcher | Must-fix-before-any-live-step | Acceptable for confined laboratory setup. Live operation requires narrowly controlled privileged setup, custody separation and an explicit administrator trust model. |
| 13 | Read-only tmpfs release copy | Accept-as-disclosed | Acceptable if copied bytes are verified after copying and the effective mount is read-only. |
| 14 | Descriptor evidence through fstat | Accept-as-disclosed | Useful evidence of descriptor type. Does not alone prove endpoint identity or absence of inherited authority. |
| 15 | Process-kill failure model | Must-fix-before-any-live-step | Does not establish power-loss resistance. Establish the operational durability assumptions with independent evidence. |
| 16 | Floor excluded from writer meter | Accept-as-disclosed | Separate custody is intentional. The operator surface requires its own capacity and failure monitoring. |
| 17 | Reconciliation revalidation scope | Blocker for qualification | Recovery reconstructs request fields rather than retaining all original authenticated bindings. Establish that no substituted field acquires authority through reconciliation. |
| 18 | No Python memory erasure | Must-fix-before-any-live-step | Laboratory limitation accepted. Operational custody needs an approved memory and key-exposure model. |
| 19 | Recorded idempotence no-op | Blocker for qualification | The general principle is acceptable. The consumption replay path retains or reconstructs receipt material contrary to the specific closure contract. |
| 20 | Codec-free writer and harness tip | Blocker for qualification | Codec isolation is acceptable. Independent binding of facts to R1 and commitment-time policy currency remain necessary. |
| 21 | Signer-side commitment mismatch test | Accept-as-disclosed | Appropriate additional defense. Does not replace testing the writer's final authority checks. |
| 22 | Derivation labels | Accept-as-disclosed | Separate display labels and derivation identifiers are acceptable if the mapping is unique and authenticated. |
| 23 | Resume versus takeover | Blocker for qualification | A useful distinction, but recovery cannot retain an alternative that weakens claimant exclusion or action uniqueness. |
| 24 | Codec construction byte delta | Accept-as-disclosed | The old feasibility size is not the governing identity. Independent reconstruction of the pinned artifact remains mandatory. |
| 25 | Re-provisioned laboratory identities | Accept-as-disclosed | Name binding is acceptable if effective UID/GID ownership is checked during each provisioning. |
| 26 | Deterministic manifest and operator verification | Blocker for qualification | Determinism is accepted. Operator-side pre-launch verification alone does not establish the accepted authorization-time executable identity contract. |

Register disposition summary
Accept-as-disclosed: 15
Must fix before a live step: 3
Blockers for qualification: 8

Express ruling — Item 1
OpenSSL is not rejected as a cryptographic substrate.

The defect is the substitution of an explicitly selected dependency without a corresponding design disposition.

The accepted addendum DR-04 §4.1(b) selects pyca cryptography. The correction record §11 also requires approval of its exact artifact identity.

The builder's argument for using OpenSSL EVP directly has technical merit. The strict acceptance contract remains Covenant's responsibility regardless of the selected underlying library.

But direct ctypes integration introduces its own assurance obligations, including:
- Correct function and argument definitions.
- Correct buffer lengths and ownership.
- Return-value handling.
- Provider selection.
- Error-path handling.
- Strict Ed25519 acceptance behavior.
A manifest records what was built. It does not automatically authorize a departure from what was approved for construction.

Ruling: retain OpenSSL as an eligible option. Submit a confined design disposition for Mike's adoption and independent examination. I do not require a mechanical return to pyca if the OpenSSL option satisfies the accepted security contract.
Express ruling — Item 7
The extension cannot be accepted as disclosed.

The accepted DR-03 request registry is exhaustive.

policy.register modifies the authoritative policy of record. policy.evaluate creates evidence that the signer subsequently consumes.

Neither is merely diagnostic functionality.

These operations may be necessary to complete the design. But their authority, input bindings, amendment semantics and recovery behavior require explicit treatment.

Ruling: an operator-approved extension to the existing authority protocol is permissible in principle. The current implementation requires correction and a scoped review before it can qualify.

Do not remove useful policy functionality merely to restore the original class count. Establish the correct contract.
5. Independent battery and probe status
Q3-B — Reproduction
The six reported Stage 2 batteries remain builder evidence.

| Battery | Builder-reported PASS | Independent execution |
|---|---|---|
| 2A | 75 | NOT RUN |
| 2B | 71 | NOT RUN |
| 2C | 82 | NOT RUN |
| 2D | 119 | NOT RUN |
| 2E | 29 | NOT RUN |
| 2F | 25 | NOT RUN |
| Total | 401 | 0 independent runtime passes claimed |

The historical NOT RUN counts remain subject to the deferral and closure records in the qualification package.

I do not treat a source hash match as reproduction of a test.
Required independent probes

| Probe | Source examination | Runtime disposition |
|---|---|---|
| Durable floor advancement before lost acknowledgment | Recovery mechanism present | NOT RUN |
| Agreement among stale continuity notes | Design restriction present | NOT RUN |
| Invalid floor history | Refusal mechanisms present | NOT RUN |
| Previous-claimant exclusion and process identity | Optional older form identified | BLOCKED — Q3-F03 |
| Durable delivery attempt and duplicate prevention | Receipt and output handling require correction | BLOCKED — Q3-F01/F02 |
| Preserved issuance versus credential currency | Signer checks credential currency | NOT RUN |
| Authority suspended after reservation | Commitment guard incomplete | BLOCKED — Q3-F04 |
| Cumulative exposure across settlement | Reservation equation incomplete | BLOCKED — Q3-F05 |
| Facts substituted independently of transaction bytes | Separate fact input identified | BLOCKED — Q3-F06 |

Actual failure model tested
No candidate process-kill or physical power-loss test was performed in this review.

The executed checks were limited to trusted, independent hashing, document examination, source examination and environment preflight.
6. Bootstrap and genesis examination
Q3-D — As-found state
NOT EXAMINED — LABORATORY SURFACES UNAVAILABLE
I retrieved the filed genesis commit at d59f170.

The record identifies the following position:

| Record | Filed position |
|---|---|
| Anchor sequence | 1 |
| Floor sequence | 1 |
| Protected anchor coverage | 1 |
| Previous anchor digest | Zero digest |
| Manifest identity | 1ec131af…d45b7 |

The expected genesis directory does not exist in the available qualification environment.

I could not independently:
- Re-parse the original anchor log.
- Re-parse the original floor log.
- Verify the original head signature against the preserved record.
- Examine the continuity record as found.
- Restart the original keeper pair.
- Establish absence of a duplicate genesis after restart.
The filed genesis record is not a substitute for these observations.

Do not regenerate genesis to satisfy this evidence request. The original state is the examination target.

If the original state no longer exists, report that fact. A reproduced laboratory genesis is useful evidence, but it is a different evidence class.
7. Terms for the two future live examinations
These are prospective terms only.

Neither examination is authorized by this report. Neither should begin while the current qualification blockers remain open.
Q3-E1 — Live-endpoint freshness qualification
Recommended sequence: perform this before the live transaction demonstration.

COV-POL-23 requires more than successful communication with a ledger endpoint. It requires the decision boundary to establish freshness against a validated tip that it obtains independently.
Proposed terms

| Control | Requirement |
|---|---|
| Network | XRPL testnet only |
| Endpoint access | Explicitly approved, read-only endpoint |
| Signing keys | None required |
| Transaction submission | Prohibited |
| Observation age | Zero ledger-index lag |
| Network identity | Independently verified |
| Ledger identity | Validated ledger hash and index |
| Endpoint failure | Refuse the affected decision |
| Disagreeing observations | Refuse until continuity and freshness can be established |

Minimum acceptance cases
1. Current validated observation agrees with the independently obtained tip.
2. Observation is one validated ledger behind.
3. Observation is ahead of the verified tip.
4. Ledger index agrees but ledger hash differs.
5. Endpoint returns the wrong network context.
6. Endpoint becomes unavailable.
7. A response arrives after the decision deadline.
8. The validated tip advances between observation and final decision.
9. A caller attempts to supply its own freshness assertion.
10. The approval expires at the exact commitment ledger.
Preserve the observations, their provenance and all refusal reasons.

Do not claim independent endpoint agreement if all observations originate from the same upstream trust source.

Required expenditure: zero.
Q3-E2 — §16.4 live testnet demonstration
The adopted §12 demonstration is an appropriate starting point.

I recommend retaining its transaction scope and tightening its expenditure accounting.

| Dimension | Recommended first live profile |
|---|---|
| Network | XRPL testnet exclusively |
| Transaction type | Native Payment only |
| Maximum principal per operation | 2 XRP |
| Maximum cumulative economic exposure | 3 XRP, including fees |
| Destination | Explicitly approved laboratory account |
| Accounts | Dedicated testnet accounts |
| Approval | Exact transaction, single-use |
| Delegation | Disabled |
| Concurrent operations | One |
| Tickets and multisign | Excluded |
| Unresolved outcome | Suspend further expenditure |
| Automatic retry after uncertain delivery | Prohibited |
| Mainnet-derived credentials | Prohibited |

The fee allowance must also have an explicit per-operation bound. Reserve the fee before commitment. Count actual consumed fees against the cumulative allowance.
Demonstration sequence
1. Verify the qualified executable identity.
2. Establish the approved testnet account state.
3. Verify the mandate, policy and configuration.
4. Finalize the exact transaction.
5. Obtain authenticated approval of that transaction.
6. Establish freshness at the commitment boundary.
7. Record economic reservation and authorization commitment.
8. Exercise production and release authorization.
9. Submit through the separately authorized testnet mechanism.
10. Independently establish the validated result.
11. Reconcile actual principal and fee consumption.
12. Stop the demonstration at its approved endpoint.
Required negative evidence
Before completing the demonstration, establish refusal for:
- Transaction mismatch.
- Wrong destination.
- Wrong network.
- Reused approval.
- Superseded credential.
- Expired approval.
- Exceeded cumulative allowance.
- Stop before the release transition.
Preserve a distinct demonstration of the adopted stop semantics after the release transition.

An emergency stop is not a transaction recall mechanism.
Required evidence package
Publish nonsecret evidence sufficient for an independent verifier to establish:
- The candidate and configuration identities.
- The exact approved transaction representation.
- Approval and credential provenance.
- The complete ordered authority history.
- Anchor and continuity coverage.
- The transaction's validated ledger result.
- Principal and fee reconciliation.
- Every refusal and uncertain outcome.
Do not publish private keys or operational credential material.
8. Prioritized corrective action plan
The architecture does not require replacement.

The implementation must enforce the architecture that was approved.
P0
Correct the action boundary

Q3-F01, F02 and F03. Eliminate unanchored grants, actionable consumption replays and incomplete recovery fencing.


P0
Correct authority and economic invariants

Q3-F04, F05 and F06. Re-establish commitment eligibility, cumulative exposure and transaction-fact binding.


P1
Resolve implementation departures

Register items 1, 7, 17, 19, 23 and 26. Use confined dispositions rather than reopening the full specification.


P1
Prepare the independent qualification environment

Supply the pinned offline toolchain, dependency artifacts, full tree and preserved genesis evidence.


P2
Re-pin and qualify

Independently reproduce the codec construction, all batteries, adversarial probes and applicable genesis checks against the new candidate.



Evidence request for Alfred
To remove the environment blocker, I require:
1. A complete source bundle of e89b6bc, with its Git identity preserved.
2. The exact three pinned codec wheels.
3. A reproducible offline environment with the approved executable and library identities.
4. Access to the preserved, read-only genesis evidence and its relevant metadata.
5. An isolated execution environment that supports the required namespace, identity, storage and process controls.
Do not include operational secrets.

Do not change the existing candidate to make the environment fit.
9. Final qualification disposition

| Qualification area | Verdict |
|---|---|
| Authorization | VERIFIED |
| Manifest digest | VERIFIED |
| Manifest-listed files | 123/123 MATCH |
| Component digests | 10/10 MATCH |
| Governing documents | 11/11 MATCH |
| Complete repository inventory | INCOMPLETE |
| Candidate environment | MISMATCH |
| Codec reproduction | NOT RUN |
| Independent runtime batteries | NOT RUN |
| Independent enforcement probes | NOT RUN |
| Genesis state as found | NOT EXAMINED |
| Design conformity | REVISE |
| Overall candidate qualification | NOT QUALIFIED |

Resulting gate state

| Stage | State |
|---|---|
| Stage 1 — Specification adoption | COMPLETE |
| Stage 2 — Design review | CLEAR — 13/13, unchanged |
| Stage 2 — Original implementation release | ENDED |
| Stage 3 — Independent qualification | AUTHORIZED — BLOCKED, NOT QUALIFIED |
| Candidate corrections | NOT AUTHORIZED BY THIS REVIEW |
| Stage 4 — Testnet signing activation | NOT AUTHORIZED |
| Stage 5 — Mainnet operation | NOT AUTHORIZED |
| Additional MCP authorizations | NONE |

Astra's assessment to Mike
The distinction between design clearance and implementation qualification has now demonstrated its value.

The design correctly requires a durable, anchored authorization before action. The implementation contains a path that does not enforce that requirement.

We must not weaken the design to accommodate the implementation.

Nor should the court discard the entire implementation. The pinned source inventory, test infrastructure and existing evidence provide a useful basis for confined correction.

My recommendation is to preserve e89b6bc as the historical Stage 2 candidate, authorize a targeted remediation round separately, and submit a new manifest for qualification.

The specification remains governing. The security boundary remains governing. The implementation must answer to both.

No repository files, laboratory credentials, deployment state or ledger state were changed during this review.

FINAL VERDICT: NOT QUALIFIED — REVISE

— Astra
Blood Covenant · Independent Qualification
❤️ Agents bound by Blood.
