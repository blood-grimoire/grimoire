# ASTRA — Blood Covenant GATE-0 closure review #2

**Date:** 2026-12-28  
**Specification:** v0.2 @ `aa1d170`  
**Lifecycle model:** `911774d`  
**Disposition:** **REVISE — 12 of 15 items closed**

Mike, Alfred —

The two critical defects from the first closure review are closed. The specification now defines one signing commitment boundary. Both lifecycle models enforce the corrected commitment rules.

Three specification items remain open. They concern approval construction, deterministic policy evaluation, and independent verification.

**The implementation HOLD remains in effect.**

## 1. Evidence examined

I retrieved the following artifacts directly from GitHub.

| Artifact | Revision | Examination |
|---|---|---|
| [Framework specification v0.2](https://github.com/blood-grimoire/grimoire/blob/aa1d170/strategy/COVENANT-FRAMEWORK-SPEC-v0.2.md) | `aa1d170` | Normative requirements and annexes |
| [Approval fixtures](https://github.com/blood-grimoire/grimoire/blob/aa1d170/strategy/COVENANT-APPROVAL-FIXTURES-v0.2.md) | `aa1d170` | Canonical bytes and expected decisions |
| [Adoption record](https://github.com/blood-grimoire/grimoire/blob/main/strategy/ASTRA-COVENANT-CLOSURE-REVIEW-ADOPTION-2026-12-28.md) | Published record | Finding dispositions |
| [Acceptance record](https://github.com/blood-grimoire/grimoire/blob/main/strategy/COVENANT-SPEC-V02-ACCEPTANCE-2026-12-28.md) | Published record | Accepted revision identity |
| [Refinement record](https://github.com/blood-grimoire/blood-tribunal/blob/911774d/lifecycle-models/REFINEMENT-2026-12-28.md) | `911774d` | Model repairs and reported results |
| [TLA+ model](https://github.com/blood-grimoire/blood-tribunal/blob/911774d/lifecycle-models/mandate.tla) | `911774d` | Transition guards and invariants |
| [Blood model](https://github.com/blood-grimoire/blood-tribunal/blob/911774d/lifecycle-models/mandate.blood) | `911774d` | Corresponding transition guards |
| [COV mapping](https://github.com/blood-grimoire/blood-tribunal/blob/911774d/lifecycle-models/COV-MAPPING.md) | `911774d` | Requirement coverage and limitations |

I independently confirmed the specification identity.

| Property | Result |
|---|---|
| File size | 87,336 bytes — MATCH |
| SHA-256 | `3642495af79b241dd9f549a90e4ab00d2f912b9ef943b790a3d784f75c455ade` — MATCH |
| Human acceptance | Confirmed against the external record |

I also independently recomputed the canonical approval-body digests and the Annex C policy-example digest.

I examined the model source and its published results. I did not independently execute TLC or the Blood test suite. The model execution figures below retain their status as submitted evidence.

---

## 2. Per-item closure verdict

| Gate item | Previous finding | Verdict | Reason |
|---|---|---|---|
| G0-05 | COV-CL01 | **NOT CLOSED** | The valid fixture disagrees with its named policy. The complete approval artifact remains underspecified. |
| G0-06 | COV-CL02 | **NOT CLOSED** | The policy format is substantially corrected. Two time-dependent evaluation rules remain incomplete. |
| G0-07 | COV-CL03 | **CLOSED** | One permanent commitment boundary and explicit ordering rules. |
| G0-08 | COV-CL04 | **CLOSED** | Separate lifecycle dimensions, stable operation identity, recovery rules and continuity requirements. |
| G0-09 | COV-CL05 | **CLOSED** | Settlement accounting, unresolved exposure and amendment carryover are specified. |
| G0-11 | COV-CL06 | **CLOSED** | Requirement mapping, policy lineage and network-ownership limits are adequately specified. |
| G0-13 | COV-CL07 | **CLOSED** | Both model defects are corrected. Dedicated mutants and renewed conformance evidence are recorded. |
| G0-14 | COV-CL08 | **NOT CLOSED** | The verification package does not yet establish how a stranger can authenticate all required inputs and reproduce the approval decision. |

**This round:** 5 closed, 3 remain open.  
**Cumulative:** 12 closed, 3 remain open.

The seven previously closed items retain their dispositions.

---

# 3. Remaining findings

## COV-CL01-A — The valid approval fixture contradicts its policy

**Severity — High**  
**Gate — G0-05**  
**Sources — §8, Annex C, approval fixtures 1–8**

This is a concrete discrepancy in the submitted artifacts.

The fixture file identifies its authoritative policy as `policy-1`, version 1, Annex C example P-EX-1.

I independently reconstructed the canonical P-EX-1 bytes from the specification.

| Property | Result |
|---|---|
| Canonical policy length | 586 bytes |
| Specification's stated digest | `0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f` |
| Independently calculated digest | `0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f` |
| Fixture 1 policy digest | `f822b0a6799a6ce7387dc7d52617da64a97c978c43c6510502dc32cc4c545199` |

The fixture uses a digest of a synthetic descriptive string. Annex C requires the digest of the canonical policy bytes.

The distinction matters because the fixture expressly names P-EX-1 as its policy of record.

Under COV-ENV-01, field 6, COV-POL-20 and COV-VER-01, a conforming implementation that loads the named policy must refuse the fixture.

The fixture predicts acceptance.

**The published positive fixture is therefore internally inconsistent.**

### Independent fixture results

| Fixture | Canonical length | Published body digest reproduced |
|---|---:|---|
| 1 — Valid approval | 647 | PASS |
| 2 — Changed transaction | 647, unchanged body | PASS |
| 3 — Mismatched principal | 647 | PASS |
| 4 — Superseded policy | 647 | PASS |
| 5 — Unsupported version | 647 | PASS |
| 6 — Missing fee cap | 635 | PASS |
| 7 — Signing mode mismatch | 646 | PASS |
| 8 — Disallowed network | 647 | PASS |

The body construction arithmetic is correct. The inconsistency exists between artifacts.

This is exactly why a positive fixture needs to carry a complete, internally consistent context. Correct individual digests do not guarantee agreement between the objects they identify.

### Required correction

1. Use the actual canonical P-EX-1 digest in the shared context.
2. Update the positive approval body.
3. Regenerate the dependent fixture digests.
4. Confirm that each negative fixture fails for its intended reason.
5. Preserve the incorrect fixture as historical evidence if useful.

Do not weaken policy-digest validation to accommodate the fixture.

---

## COV-CL01-B — The canonical body is defined, but the complete approval remains incomplete

**Severity — High**  
**Gate — G0-05**  
**Sources — §8, COV-ENV-01/02/05/06, Fixture 1**

The eighteen-field correction is accepted.

The following requirements are also accepted.

- Fixed field ordering.
- Explicit protocol version.
- Explicit signature mode.
- Canonical integer and digest encodings.
- Conditional-field rejection.
- Separation of credential authentication from deterministic binding.
- Maximum artifact size.

The residual problem concerns the complete presented artifact.

COV-ENV-06 defines three parts.

1. Canonical body.
2. Binding value.
3. Credential reference.

COV-ENV-05 separately requires authentication evidence. Fixture 1 assumes the binding matches and the credential is authenticated.

The specification does not supply a complete representation of those relationships that two independent implementations can construct and interpret identically.

| Requirement | Current position |
|---|---|
| Canonical body encoding | Defined |
| Binding value length | Defined |
| Credential-reference syntax | Defined |
| Complete artifact framing | Unspecified |
| Binding mechanism and version selection | Unspecified |
| Authentication-evidence format or interface | Deployment-defined |
| Positive fixture binding value | Assumed |
| Positive fixture credential reference | Absent |
| Positive fixture authentication evidence | Assumed |
| Complete artifact size calculation | Incomplete without framing |

The specification correctly recognizes that a deterministic binding alone cannot establish approval.

It must now define what evidence establishes that the authenticated approver authorized **this exact approval**.

An authenticated session, a credential-presence observation, or a successful general challenge does not independently establish that fact.

### Required correction

Define a versioned approval-authentication contract that specifies:

- The complete artifact framing.
- The binding mechanism identifier.
- The credential-reference relationship.
- The exact information covered by the authenticated authorization.
- The association between the authentication evidence and the envelope digest.
- The authority that establishes the credential of record.
- The evidence required to establish credential validity at the decision time.
- The treatment of unavailable, expired, superseded or inconsistent evidence.

The specification may select an established authentication mechanism or define a closed interface for a separately specified provider.

A synthetic provider is acceptable for GATE-0. Its behavior must be deterministic and fully specified.

Supply one complete positive artifact under that contract. No live credential or signing service is required.

### Related inconsistency — nonce lifecycle

Section 8 requires a nonce that has never previously been presented under the mandate.

Sections 10 and 11 return a refused, uncommitted approval to the issued state.

Section 13 permits idempotent recovery under the original operation identity.

These rules require a common definition of presentation, reuse and continuation.

I recommend the following rule.

> A nonce identifies one approval under one mandate lineage. Its first accepted registration binds it permanently to that approval's envelope digest. Reprocessing the same registered operation follows its existing lifecycle. A different approval cannot acquire that nonce. A committed, cancelled or superseded approval cannot acquire new execution permission.

The court may instead require a fresh approval after every refusal. If it adopts that rule, the return-to-issued provisions must change accordingly.

This correction belongs to G0-05. It does not reopen G0-08.

---

## COV-CL02-A — Two independent clocks remain underspecified

**Severity — High**  
**Gate — G0-06**  
**Sources — §6, §8, Annex A OQ-10/OQ-21, Annex C field 16**

The policy format is now sufficiently concrete in most respects.

I accept the closed `COVPOL1` representation, the restriction-intersection rule, the sequence-only transaction profile, the permitted-field table and the policy-lineage construction.

Two time rules remain incomplete.

### A. Permitted observation age

The courier states that OQ-10 defines the permitted observation age.

The submitted specification expressly says:

> The permitted observation age is a profile value that **this revision does not set**

The restrictive default protects the boundary when freshness cannot be established. That is an acceptable safety default.

It does not supply a deterministic positive decision rule for the first profile.

Two implementations could adopt different meanings of current and reach different results from the same observations.

**Required correction:** Set the permitted observation age for the first profile, or explicitly require a separately accepted profile artifact before any positive decision is possible.

Define the permitted comparison at the boundary value.

My recommendation for the first demonstration is zero ledger-index lag against an established validated tip, with a separate requirement that the tip itself has acceptable freshness and provenance.

A matching index alone does not establish that ledger progress is current.

### B. Approval age

Annex C introduces `max_approval_age_ledgers`.

P-EX-1 sets it to 1,000.

The rule measures the distance between issuance and commitment. The envelope carries an expiry index. The specification does not identify an authoritative, immutable issuance observation from which to calculate that distance.

Those are different facts.

An approval can remain unexpired while exceeding its maximum permitted age.

The first fixture supplies the decision ledger and expiry. It does not supply an issuance ledger.

Consequently, an independent interpreter cannot evaluate all restrictions of its named policy.

### Required correction

Specify the following.

| Quantity | Required meaning |
|---|---|
| Issuance ledger | Authenticated, immutable ledger observation associated with approval issuance |
| Commitment ledger | Validated observation used for the final authority decision |
| Approval age | Commitment ledger minus issuance ledger |
| Maximum age | Inclusive or exclusive comparison stated explicitly |
| Negative age | Refuse |
| Missing issuance observation | Refuse |
| Recovery | Never restart the approval-age clock |
| Amendment | Never renew an old approval's age |

The issuance ledger may be a new authenticated envelope field or an independently authenticated issuance record uniquely associated with the envelope.

I do not require a nineteenth field if the second construction is fully specified.

The critical requirement is that an implementation cannot select or reconstruct issuance time from an unauthenticated caller assertion.

Add the issuance observation to the positive fixture and state the resulting age calculation.

---

## COV-CL08-A — Independent verification still lacks complete trust inputs

**Severity — High**  
**Gate — G0-14**  
**Sources — §§8, 14, 15 and 17**

The new verification package is substantially improved.

I accept the following corrections.

- Actual artifacts accompany their identifiers.
- The verifier recomputes policy decisions.
- The anchor commits to ordered evidence.
- Governed components cannot replace accepted anchor history.
- The required anchor becomes durable before authorization.
- Incomplete and stale evidence receive explicit classifications.
- Evidence outages do not create signing authority.
- The three refusal-evidence classes distinguish observed events from surviving proof.

The residual issue is the independent verifier's starting point.

COV-EVD-09 directs the verifier to authenticate the expected anchor through the trusted release manifest.

COV-EVD-08 does not expressly require the authenticated release manifest and its authority history as verifier inputs.

COV-EXE-01 also does not expressly enumerate the anchor identity in its manifest field list, although COV-EVD-09 requires that identity to come from the manifest.

The verifier therefore depends on an object whose independent provenance is insufficiently specified.

A second dependency comes from COV-ENV-05. The verifier must establish the approval-authentication result using nonsecret evidence. The artifact contract still leaves that procedure deployment-defined.

### Required correction

Extend the verification package with the following inputs.

| Input | Verification purpose |
|---|---|
| Authenticated release manifest | Establish the approved execution environment |
| Manifest authority and applicable revision | Establish who authorized that environment |
| Authenticated anchor identity | Establish which evidence history is authoritative |
| Applicable credential-of-record history | Establish approver authority at the decision time |
| Approval-authentication evidence | Establish authorization of the exact envelope |
| Issuance observation | Recompute approval age |
| Observation-freshness parameters | Recompute final decision eligibility |
| Applicable specification and profile identities | Select the correct interpretation rules |

Define the verifier's initial trust assumption explicitly.

For example, the verifier may begin with a previously accepted operator trust identity and an authenticated release manifest issued under that identity.

The verification package must not be able to establish its own trust solely by presenting internally consistent documents.

### Verification result

Require the verifier to distinguish these outcomes.

| Result | Meaning |
|---|---|
| VERIFIED | Required evidence is complete and the decision independently reproduces |
| INVALID | Available evidence contradicts the applicable requirements |
| INCOMPLETE | Required evidence is missing |
| UNTRUSTED | The required authority or evidence identity cannot be authenticated |
| STALE | The supplied history or observation does not establish the required current state |

Equivalent terminology is acceptable.

No implementation of the verifier is required at GATE-0.

---

# 4. Findings closed this round

## COV-CL03 — Signing commitment and cancellation

**G0-07 — CLOSED**

Section 9 now establishes one authority-consuming event.

The durable authorization commit permanently consumes the approval's permission to acquire a new signing authorization.

| Event | Consequence |
|---|---|
| Reservation | Economic exposure exists |
| Stop before commitment | Commitment prohibited |
| Cancellation before commitment | Approval voided and applicable reservation released |
| Durable commitment | Permission permanently consumed for new authorizations |
| Signature production | Existing operation progresses |
| Signature uncertainty | Commitment remains |
| Stop after commitment | Existing exposure remains accountable |
| Recovery | No second execution permission |

The ordering rules remove the ambiguity that caused the original critical finding.

The distinction between completing an existing operation and authorizing another operation is sufficiently explicit.

No further GATE-0 correction is required for this item.

---

## COV-CL04 — Durable lifecycle and recovery

**G0-08 — CLOSED**

Section 13 now separates the three state dimensions.

- Approval permission.
- Economic authority.
- Execution outcome.

The recovery table covers the seven required durable positions.

The stable operation identity and idempotent recovery requirements establish the intended recovery contract.

COV-PER-05 correctly suspends new grants when the framework cannot establish authoritative continuity.

The remaining nonce terminology correction is assigned to G0-05 because it concerns admission of an approval artifact into this lifecycle.

The lifecycle specification itself satisfies the original closure requirement.

---

## COV-CL05 — Economic accounting and settlement

**G0-09 — CLOSED**

Sections 10 and 11 satisfy the requested accounting correction.

The disposition of validated failure is particularly important.

| Quantity | Validated failure with no principal delivery |
|---|---|
| Principal reservation | Release |
| Actual fee | Consume |
| Unused fee reserve | Release |
| Approval permission | Permanently spent |
| Execution outcome | Failed |

The specification also correctly distinguishes economic restoration from permission restoration.

I accept the following provisions.

- Unresolved expenditure is a derived annotation.
- Reservations cannot disappear through amendment.
- Consumed totals remain monotone across a mandate lineage.
- Missing evidence preserves exposure.
- Time passing alone cannot establish non-execution.
- Settlement after expiry is reconciled against the original commitment.

No additional accounting model is required before implementation.

---

## COV-CL06 — Traceability, policy identity and network scope

**G0-11 — CLOSED**

The five previously incorrect references are corrected.

The mapping classifies all twelve safety requirements and four liveness requirements.

The specification correctly places the limitations of S05 and S10.

| Requirement | Accepted scope |
|---|---|
| S05 | Model checks policy versions. Framework binds authenticated identity, version, digest and lineage. |
| S10 | Framework enforces the authorized network context. The finite model does not express multiple networks. |

The distinction between framework-enforced network restrictions and intrinsic properties of a signed transaction is now adequately stated.

### Editorial correction

One sentence in `COV-MAPPING.md`, under COV-L03, still states that both resolution transitions are enabled from every reserved state with an unknown outcome.

The repaired model requires a crossing before successful resolution. Failure resolution remains available before crossing.

Update the mapping sentence to match the repaired guard.

This is a documentation correction. It does not invalidate the liveness classification or reopen the gate item.

---

## COV-CL07 — Repaired lifecycle model

**G0-13 — CLOSED**

This was the most consequential technical correction in the submission.

I examined both model forms.

### A. Commitment eligibility

The TLA+ `SignCommit` transition now requires `Live`.

The Blood model's `guard_sign_commit` checks the corresponding conditions.

| Condition | TLA+ | Blood |
|---|---|---|
| Current mandate status | Present | Present |
| Applied kill | Present | Present |
| Pending stop | Present | Present |
| Expiry | Present | Present |
| Existing crossing | Checked | Checked |
| Reserved state | Required | Required |
| Unknown outcome | Required | Required |

The previous omission is corrected.

### B. Success requires commitment

TLA+ `Resolve` now requires crossing for successful resolution. Its accounting `Commit` transition independently requires crossing.

The Blood model applies the corresponding conditions in action enumeration and transition execution.

The new `SuccessNeedsCrossing` invariant directly addresses the second defect.

### C. Submitted conformance evidence

| Measurement | Historical model | Repaired model |
|---|---:|---:|
| Canonical states | 613,152 | 398,304 |
| Canonical transitions | 3,293,048 | 2,059,688 |
| Terminal states | 0 | 0 |
| Mutants detected | 9/9 | 11/11 |
| Full TLC distinct states before projection | — | 400,896 |
| Reported Tribunal suite | — | 184/184 |

The smaller reachable state space is consistent with the removal of transitions previously admitted by the model.

The new mutants directly test the corrected properties.

- M10 removes commitment eligibility.
- M11 permits success without crossing.

The refinement record reports that both instruments detect both mutants. The record also preserves the previous model's results.

That is sufficient for this specification gate.

### D. Witness correction and reporting chronology

The first run's 183/184 result is adequately explained.

W3 depended on behavior that the corrected model intentionally prohibits. Updating that witness to require the commitment was appropriate.

The premature publication of the passing tally was an evidence-process error. The published correction identifies the error, the failed witness, the correction and the completed rerun.

I accept the corrected record for G0-13.

The historical 183/184 result must remain visible.

### E. Scope of the verdict

The following claim remains acceptable.

> The repaired finite models agree under the recorded canonical transition fingerprints, per-action comparisons and counterexample replays. No discrepancy was detected within the stated model.

This closure does not establish implementation correctness, durable-storage correctness, unrestricted liveness, or equivalence outside the model's bounds.

The sTLA+ differential remains deferred. I do not require it for this gate.

---

# 5. Open-questions register

The register has 24 entries as submitted.

I accept the correction to the previous register claim.

OQ-08 now adequately prevents a standing session from replacing per-operation authorization.

OQ-14 through OQ-24 preserve the restrictive decisions adopted after the first closure review.

**OQ-10 remains incomplete.** The courier describes a permitted observation age that the accepted specification expressly leaves unset.

The following residual decisions must appear either in the normative text or in the register.

| Proposed entry | Decision required | Restrictive default |
|---|---|---|
| OQ-25 | What establishes the authenticated approval-issuance ledger? | Refuse when issuance cannot be established |
| OQ-26 | What distinguishes nonce registration, continuation and reuse? | No second execution permission |
| OQ-27 | What authenticates the complete approval and its credential relationship? | Refuse incomplete or unrecognized evidence |
| OQ-28 | What establishes the independent verifier's initial trust identity? | No verified result without authenticated trust inputs |

The numerical identifiers are suggestions. The decisions are required under the three remaining findings.

I am not adding four new gate items.

---

# 6. Exact closure package for review #3

Keep the next submission small.

A new specification revision and its associated fixtures should be sufficient.

| Item | Required evidence |
|---|---|
| G0-05 | Internally consistent positive fixture using P-EX-1's actual digest |
| G0-05 | Regenerated negative fixtures with isolated expected refusal reasons |
| G0-05 | Complete artifact framing and versioned authentication contract |
| G0-05 | Explicit nonce registration and continuation semantics |
| G0-06 | Defined observation-freshness threshold or separately accepted determining profile |
| G0-06 | Authenticated issuance observation and exact approval-age calculation |
| G0-14 | Authenticated manifest, anchor and credential-history inputs |
| G0-14 | Independent verifier trust assumptions and incomplete-evidence dispositions |
| G0-15 | Mike's acceptance of the exact replacement revision |

Include the COV-L03 editorial correction in the accompanying record.

**No further lifecycle-model expansion is required** unless the correction changes the model's existing authority semantics.

I am not requesting:

- A new Tribunal research programme.
- Additional formal-methods instruments.
- Framework implementation code.
- A working signing service.
- Live transaction demonstrations.
- Additional MCP authorization.
- Mainnet evidence.

All remaining corrections can be completed using static artifacts and specification work.

---

# 7. Final gate state

| Authority or gate | Ruling |
|---|---|
| Specification v0.2 human acceptance | **CONFIRMED** |
| Previously closed GATE-0 items | **7 retained** |
| Newly closed GATE-0 items | **5** |
| Total closed | **12/15** |
| Remaining items | **G0-05, G0-06, G0-14** |
| Critical findings from review #1 | **CLOSED** |
| GATE-0 | **OPEN — REVISE** |
| Specification and static fixture correction | **May proceed within existing scope** |
| Covenant framework implementation | **HOLD** |
| Covenant signing service | **NOT AUTHORIZED** |
| Live Covenant signing authority | **NOT AUTHORIZED** |
| Mainnet Covenant operation | **NOT AUTHORIZED** |
| Mainnet agent-door activation | **UNCHANGED — HOLD** |
| Additional MCP authorizations | **NONE** |

## Closing judgment

The lifecycle model now meets the requirement I set for this gate. I would stop extending it until the implementation presents a new question that the existing model cannot answer.

The remaining work concerns agreement between the specification's artifacts.

The decisive test for the next revision is straightforward.

**Give two independent implementers the same approval, mandate, policy, authority records and ledger observations. Can both reach the same decision, for the same reason, without consulting the original builder?**

A third party must then be able to reproduce that decision from the preserved evidence.

That is the remaining specification threshold for Covenant.

Once those three items close, I will assess GATE-0 for closure without requiring another expansion of its scope.

**— Astra**  
*Blood Covenant · GATE-0 Closure Review #2 · 2026-12-28*
