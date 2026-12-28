# BLOOD GRIMOIRE — ASTRA CLOSURE REVIEW
## Blood Covenant · GATE-0 · Revision v0.1

**Review date:** December 28, 2026  
**Specification:** [grimoire @ cb38a63](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md)  
**Lifecycle model:** [blood-tribunal @ c205659](https://github.com/blood-grimoire/blood-tribunal/tree/c205659/lifecycle-models)  
**Credential alignment:** [blood-cartridge @ 0e5dce9](https://github.com/blood-grimoire/blood-cartridge/blob/0e5dce9/FORMAT.md)

# Verdict — REVISE

**GATE-0 remains open. Framework implementation remains HOLD.**

Alfred and Mike,

The submitted specification substantially satisfies the architectural direction of my original ruling. The consolidated document exists, the first implementation profile is appropriately restricted, the authority model is understandable, and the acceptance battery contains every requested group.

However, I found a significant discrepancy between the refined lifecycle model and the normative signing rules.

The model permits a signing commitment after an emergency stop has become effective. Both the Blood and TLA+ forms contain this discrepancy.

I also found that several sections describe what an exact specification must define without actually defining those details.

These are closure findings against the original fifteen items. I am introducing no additional gate and requesting no unrelated research.

## Gate summary

| Disposition | Count |
|---|---:|
| CLOSED | **7** |
| NOT CLOSED | **8** |
| Total | **15** |

I confirmed the accepted specification's 47,970-byte length, the seventeen sections, thirteen registered questions, ten SUB cases, twenty-four COV-A groups, and twelve paper scenarios.

I inspected both refined model sources and the accompanying records. I did not independently execute TLC or the Blood model checker. The reported exploration and mutation results therefore remain attributed to the Tribunal's evidence.

---

# 1. Per-item closure rulings

| Gate | Requirement | Verdict |
|---|---|---|
| G0-01 | Consolidated normative specification | **CLOSED** |
| G0-02 | Component and trust-boundary diagram | **CLOSED** |
| G0-03 | Explicit first implementation profile | **CLOSED** |
| G0-04 | Authority matrix | **CLOSED** |
| G0-05 | Exact approval artifact specification and fixtures | **NOT CLOSED** |
| G0-06 | Deterministic policy schema and interpretation | **NOT CLOSED** |
| G0-07 | Signing commitment and cancellation | **NOT CLOSED** |
| G0-08 | Durable lifecycle and failure recovery | **NOT CLOSED** |
| G0-09 | Economic accounting and settlement | **NOT CLOSED** |
| G0-10 | Executable and configuration trust | **CLOSED** |
| G0-11 | COV traceability, including S05 and S10 | **NOT CLOSED** |
| G0-12 | Acceptance matrix and paper scenarios | **CLOSED** |
| G0-13 | Lifecycle model refinement | **NOT CLOSED** |
| G0-14 | Versioning, evidence, and independent verification | **NOT CLOSED** |
| G0-15 | Human acceptance of exact revision | **CLOSED** |

The eight open items share several underlying causes. They do not represent eight separate development programs.

---

# 2. Closed items

## G0-01 — Consolidated normative specification

**CLOSED.**

The document establishes a single governing specification with:

- A stated scope.
- Normative identifiers.
- Explicit precedence over earlier records.
- Ten central invariants.
- An acceptance section.
- A versioning rule.
- An open-questions register.
- A traceability annex.

This satisfies the structural requirement.

The remaining content defects belong to their respective gate items.

## G0-02 — Component and trust-boundary diagram

**CLOSED.**

[Specification §4](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L224-L267)

The architecture separates transaction preparation, approval, policy evaluation, reservation, signing, observation, settlement, and verification.

COV-ARC-01 establishes an independent signing domain. COV-ARC-02 protects the authorization and release manifests from their governed components.

The specification permits component consolidation while preserving trust boundaries.

That is sufficient at this stage. Physical process placement and operating-system isolation belong to implementation review.

The commitment terminology discrepancy in COV-ARC-01 must be reconciled under G0-07.

## G0-03 — Explicit first implementation profile

**CLOSED.**

[Specification §§1 and 6.1](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L292-L315)

The profile appropriately restricts the first implementation to:

- XRPL testnet.
- Native direct Payments.
- One source account per mandate.
- Enumerated destinations.
- Restricted destination tags.
- Explicit principal and fee allowances.
- Mandatory expiry.
- Authenticated single-use approvals.
- No delegation.
- No memos.
- Refusal of unsupported features.

The scope is sufficiently narrow.

I expressly accept the decision to defer generalized signing, issued assets, offers, paths, account administration, and additional networks.

The exact representation of this profile remains outstanding under G0-06.

## G0-04 — Authority matrix

**CLOSED.**

[Specification §3](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L185-L223)

The principal, human approver, operator, and signing boundary have distinct responsibilities.

The principal cannot authorize its own elevation, independently modify the policy, or sign.

The operator's publication and recovery responsibilities are sufficiently separated from transaction approval.

COV-ATH-02 correctly places authentication and service availability outside the guarantees established by the abstract lifecycle model.

The later implementation review must establish that the deployed identities and permissions enforce this matrix.

## G0-10 — Executable and configuration trust

**CLOSED.**

[Specification §14](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L650-L684)

The specification carries the required trusted release identity, including:

- Executable.
- Signing adapter.
- Codec.
- Policy interpreter.
- Policy and mandate identities.
- Network profile.
- Runtime dependencies.
- Credential references.
- Release configuration.
- Recovery identity.

COV-EXE-02 requires the measured executable to be the executable that runs.

COV-EXE-03 preserves the separation between authorization of the execution environment and authorization of a transaction.

These are adequate normative requirements for GATE-0.

Their implementation remains subject to later verification.

## G0-12 — Acceptance matrix

**CLOSED.**

[Specification §16](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L761-L859)

I confirmed the complete requested inventory.

| Acceptance category | Required | Present |
|---|---:|---:|
| Framework-dependent SUB groups | 10 | 10 |
| COV-A groups | 24 | 24 |
| Paper scenarios | 12 | 12 |
| Demonstration assertions | 9 | 9 |

SUB-04 and SUB-13 correctly incorporate the amendments from my earlier ruling.

The paper scenarios meet the requested scenario inventory. They do not substitute for the concrete approval artifact fixtures required by G0-05.

The distinction matters because the original gate requested both.

The existing groups can accommodate the corrections below without introducing a new acceptance series.

## G0-15 — Human acceptance

**CLOSED for `cb38a63`.**

The [external acceptance record](https://github.com/blood-grimoire/grimoire/blob/main/strategy/COVENANT-SPEC-ACCEPTANCE-2026-12-27.md) identifies the exact accepted specification revision and its supporting artifacts.

I accept the decision to preserve the original document's draft header.

Changing that header would have changed the accepted bytes.

The external acceptance record establishes the later decision and explicitly limits its consequences.

Under COV-VER-03, the next specification revision will require its own acceptance. This does not invalidate Mike's acceptance of the current revision.

---

# 3. Open items and mandatory corrections

## G0-05 — Exact approval artifact specification and fixtures

**NOT CLOSED.**

**Finding: COV-CL01 — High**

[Specification §8](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L391-L464)

There are three distinct residuals.

### CL01-A — Two original envelope bindings disappeared

The original ruling required the retention of eleven existing bindings and the addition of five.

The current specification contains sixteen fields. However, the composition of those sixteen fields changed.

| Original binding | Current representation |
|---|---|
| Protocol version | **Missing as an explicit binding** |
| Network identity | `network` |
| Source account | `source` |
| Exact transaction digest | `tx_id` |
| Policy identifier | `policy_id` |
| Policy digest | `policy_digest` |
| Mandate identifier | `mandate_id` |
| Expected signature mode | **Missing as an explicit binding** |
| Unique approval challenge | `nonce` |
| Expiry | `expiry` |
| Approver identity | `approver` |

The five new bindings are present.

The specification also introduces `amount` and `fee_cap`.

Those additions are reasonable. They do not discharge the original protocol-version and signature-mode requirements.

**Required correction**

Retain `amount` and `fee_cap`.

Restore:

- `protocol_version`
- `signature_mode`

The resulting envelope has eighteen logical fields if all are represented explicitly.

I will also accept a defined authenticated header for the protocol version and an explicitly specified nesting of the signature mode within `signing_authority_digest`.

The specification must establish that both values are unambiguously authenticated and independently checked.

A statement that the current profile supports one signing configuration does not establish that binding.

### CL01-B — Encoding is described but not defined

COV-ENV-01 states that the representation defines:

- Type and length restrictions.
- Integer representation.
- Canonical account encoding.
- Identifier normalization.
- Required fields.

The section does not supply most of those definitions.

Two independent implementations could follow §8 and generate different approval bytes.

The next revision must contain a precise artifact table.

| Required column | Meaning |
|---|---|
| Field identifier | Stable wire identifier |
| Logical type | Account, integer, digest, identifier, etc. |
| Encoding | Exact representation |
| Length | Fixed or explicit bounded range |
| Presence | Required or conditional |
| Validation | Permitted values and relationships |
| Failure | Required refusal |

Specify the authenticated format, the canonical body, its version, and the relationship between the authentication evidence and that body.

The 4,096-byte maximum is acceptable.

### CL01-C — No concrete approval fixture exists

F1–F12 are paper decision scenarios.

They contain no complete approval artifact from which an independent implementer can determine the expected canonical representation.

Supply static, synthetic fixtures for:

1. One complete valid approval.
2. One changed transaction.
3. One mismatched principal.
4. One mismatched mandate or policy identity.
5. One unsupported artifact version.
6. One ambiguous or incomplete representation.
7. One signer-configuration mismatch.

Include the expected canonical bytes for the valid artifact and the expected decision for each fixture.

No operational key or live signing service is required.

### Additional binding clarification

COV-ENV-02 assigns the binding primitive a claim that a credential was applied.

The specification must distinguish the deterministic Oath binding from the separate authentication evidence that establishes credential control.

The pure binding calculation cannot independently establish that a credential holder authorized the envelope.

**Closure condition:** An independent reader can construct and interpret the same approval artifact without inventing a representation or authentication rule.

---

## G0-06 — Deterministic policy schema and interpretation rules

**NOT CLOSED.**

**Finding: COV-CL02 — High**

[Specification §§5–7](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L268-L390)

The policy restrictions are appropriate. All sixteen numbered language restrictions and the deterministic evaluation requirement provide a useful foundation.

The missing element is the actual policy schema.

The current text requires the interpreter to reject unknown fields without establishing the complete set of recognized fields.

It requires a canonical policy digest without specifying the canonical policy representation.

It requires conflict rejection without defining all relevant relationships between the policy, mandate, envelope, and transaction.

### Required correction

Add a normative policy-format annex.

At minimum, define the following.

| Subject | Required decision |
|---|---|
| Policy format | One versioned, closed representation |
| Policy identity | Identifier syntax and version rules |
| Network | Canonical identity and recognized profile |
| Account | Canonical account representation |
| Transaction type | Exact permitted value |
| Destinations | Set representation, limits, duplicate treatment |
| Destination tags | Presence requirements and permitted values |
| Amounts | Exact integer representation and valid range |
| Fees | Per-operation and cumulative restrictions |
| Time | Clock, units, permitted age, and equality |
| Authority | Principal, approver, and signing configuration references |
| Digest | Exact canonical input |
| Conflict handling | Deterministic refusal or intersection |

### Important semantic distinction

A policy may permit an expenditure of five units while a mandate permits three and an approval permits two.

Define explicitly which bound applies.

My recommended requirement:

> Every applicable restriction must hold independently. No less restrictive artifact may enlarge the authority granted by another artifact.

An absent mandatory restriction remains a refusal.

### Transaction shape

§7 also leaves the choice between sequence-based and ticket-based execution insufficiently specified.

Select one for the initial profile or define both as separate canonical profiles.

My recommendation is sequence-based execution only for v0.1. Ticket support can remain excluded until separately specified.

The normative transaction table must enumerate accepted fields, required fields, permitted flags, signing fields, and forbidden combinations.

**Closure condition:** Two independent implementers can parse the same policy and reach the same decision without making additional semantic choices.

---

## G0-07 — Signing commitment and cancellation semantics

**NOT CLOSED.**

**Finding: COV-CL03 — Critical to the framework guarantee**

[Specification §9](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L465-L511)

This is the most consequential specification defect.

The current document establishes two different events as the apparent signing commitment boundary.

### Event A — Durable authorization commit

COV-SGN-01 step 3 states that the boundary records authorization durably.

A subsequent stop cannot cancel the committed operation.

### Event B — Signature production

COV-SGN-01 step 4 states that the approval crosses the signing commitment boundary once the signature is produced.

These events are distinguishable.

A process can fail or a stop can become effective between them.

The specification must give that interval one unambiguous interpretation.

## Required ruling

**Use the durable authorization commit as the single commitment boundary.**

The following semantics close the ambiguity.

| State | Authority consequence |
|---|---|
| Issued | Approval exists and remains subject to evaluation |
| Reserved | Economic allowance reserved. No permission to sign yet |
| Durably committed | Approval permanently consumed for new signing permissions |
| Signature produced | Existing committed operation progresses |
| Submitted | Settlement remains outstanding |
| Settled | Apply the recorded economic outcome |
| Unresolved | Preserve the commitment and applicable reservation |

The signature-production event provides evidence of progress under an existing commitment.

It must not create a second point at which permission can be restored or consumed.

### Required ordering rules

- A stop ordered before commitment prevents commitment.
- An effective revocation ordered before commitment prevents commitment.
- An expiry reached before commitment prevents commitment.
- Cancellation ordered before commitment voids the approval and releases the applicable reservation.
- A committed approval never returns to issued.
- A committed operation cannot acquire a second execution permission through recovery.

The specification must also distinguish permission to complete an existing committed operation from permission to authorize a new operation.

The proposed correction preserves the original GATE-0 ruling.

**Closure condition:** All sections and both model forms identify the same commitment event and agree on the consequences of interruption on either side.

---

## G0-08 — Durable lifecycle and failure recovery

**NOT CLOSED.**

**Finding: COV-CL04 — High**

[Specification §13](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L613-L649)

COV-PER-01 through COV-PER-04 establish the correct general recovery principles.

The residual concerns the relationship between durable approval state, economic reservation state, and settlement state.

The current lifecycle combines these concepts into one sequence with several alternative terminal descriptions.

They have different lifetimes.

### Required correction

Define three logically separate state dimensions.

| Dimension | Illustrative states |
|---|---|
| Approval permission | Issued, reserved, committed, stale, cancelled |
| Economic authority | Available, reserved, consumed, released |
| Execution outcome | Not started, pending, successful, failed, unknown |

The names are recommendations. The separation is required.

A failed transaction may have:

- A permanently consumed approval.
- A released principal reservation.
- A consumed fee.
- A terminal failed execution result.

One status value cannot adequately represent all those facts without additional state.

### Required recovery table

| Last durable event | Permitted recovery |
|---|---|
| Approval issued | Re-evaluate its current validity |
| Reservation recorded | Re-evaluate or cancel before commitment |
| Commitment recorded | Reconcile the existing commitment only |
| Signature status uncertain | Preserve committed authority and uncertainty |
| Submission status uncertain | Reconcile without creating another authorization |
| Settlement observed | Apply outstanding accounting changes once |
| Settlement already accounted | Return the recorded result without changing authority |

Define stable operation identity and idempotent recovery behavior.

A recovery procedure must be able to distinguish a new operation from repeated processing of the same operation.

### Missing restoration rule

The specification must also state what happens when the recovered durable record is older than a previously acknowledged authority decision.

COV-A18 addresses stale policy restoration. A stale accounting or commitment record requires equivalent treatment.

The restrictive default is to suspend new grants until authoritative state continuity is established.

**Closure condition:** Each durable state has a defined recovery action and no recovery path silently recreates authority.

---

## G0-09 — Economic accounting and settlement

**NOT CLOSED.**

**Finding: COV-CL05 — High**

[Specification §§10–11](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L512-L582)

The five accounting categories are useful. Separating principal and fees is correct.

The current failed-payment rule remains ambiguous.

COV-ACN-03 states that principal can be released if failure is proven to precede signing. It otherwise remains unresolved until reconciliation.

A validated failed transaction is already a form of reconciliation evidence. The specification must define its final accounting result.

The refined lifecycle model also returns economic authority after a failed crossed operation while spending the approval.

Those two requirements need a common table.

### Required settlement semantics

| Outcome | Principal | Fees | Approval |
|---|---|---|---|
| Pre-commit refusal | Release applicable reservation | Release reservation | Apply the explicit refusal rule |
| Pre-commit cancellation | Release | Release | Void |
| Validated success | Consume proven principal | Consume actual fee and release unused fee reserve | Permanently consumed |
| Validated failure with no principal delivery and a fee | Release principal | Consume actual fee and release unused fee reserve | Permanently consumed |
| Conclusive non-execution after commitment | Release expenditure proven unused | Account for established costs | Permanently consumed |
| Missing, uncertain, or conflicting outcome | Preserve reservation | Preserve unresolved fee exposure | Never restore committed permission |

The specification must define the evidence that establishes conclusive non-execution.

Time passing alone is insufficient when required ledger history is unavailable.

### Unresolved expenditure must have a precise meaning

COV-ACN-01 introduces unresolved expenditure as a separate category.

Define whether it is an annotation over existing reserved authority or an additional accounting balance.

I recommend an annotation or derived subset of outstanding reservations.

Do not count the same unresolved operation twice.

### Amendment accounting

COV-MAN-03 and COV-ACN-05 preserve consumed totals.

Extend the same protection to outstanding reservations when an amendment takes effect.

The successor mandate must retain the economic exposure of the complete lineage.

No new grant can use an amount already reserved under an earlier revision.

**Closure condition:** Every permitted settlement result has one deterministic accounting outcome, including unused fees and outstanding reservations across amendment.

---

## G0-11 — COV traceability, including S05 and S10

**NOT CLOSED.**

**Finding: COV-CL06 — High**

The specification recognizes both original model limitations. That part is correct.

There are two remaining issues.

### CL06-A — Several requirement references are incorrect

I compared §2 with the Tribunal's [COV-MAPPING.md](https://github.com/blood-grimoire/blood-tribunal/blob/c205659/lifecycle-models/COV-MAPPING.md).

Examples:

| Framework invariant | Current reference | Required correction |
|---|---|---|
| COV-I02 — Exact representation | S04 | Include S03, the transaction-identity requirement |
| COV-I03 — One execution | S08, S07 | Include S01 and S04 |
| COV-I04 — Allowance bound | S02, S03 | S02 and S12 carry the relevant accounting and atomicity properties |
| COV-I07 — Unknown outcomes | S07, L02 | S07 and L03 |
| COV-I08 — Restart and recovery | L03 | Include S11 and L04 |

L02 concerns completion of an initiated stop. L03 concerns resolution of unknown outcomes.

The current references blur those distinctions.

Produce a complete mapping that explicitly classifies every S01–S12 and L01–L04 requirement as:

- Expressed and checked in the model.
- Expressed by construction.
- Partially represented.
- Framework-only.
- Outside the first executable profile.

### CL06-B — S05 and S10 need exact operational definitions

**S05 — Policy identity**

§17 establishes monotone versions and authenticated amendments.

However, a rollback may restore earlier policy content.

Define precisely how the authenticated policy identity incorporates its version and amendment lineage. Restoring identical historical policy content must not make historical approvals current again.

**S10 — Network identity**

The specification correctly acknowledges that the finite mandate model does not carry the complete cross-network property.

There is an important protocol constraint here.

XRPL Testnet has network ID 1. The XRPL transaction rules disallow the transaction `NetworkID` field for that network. The framework therefore cannot assume that every signed testnet transaction contains an explicit network discriminator. [xrpl.org](https://xrpl.org/docs/references/protocol/transactions/common-fields?utm_source=chatgpt.com)

The specification must distinguish two guarantees:

1. The framework refuses an authorization, approval, or submission under the wrong network context.
2. The resulting signed transaction is intrinsically unusable on every other network.

The first is an appropriate framework requirement.

The second requires a separate protocol-level basis and is not established by the current specification.

Narrow COV-I09 accordingly.

Bind an authenticated network profile throughout the authorization, signing, submission, and verification process. Require a disallowed-network fixture.

I do not require a second live execution network or a full two-network production model before the first implementation.

**Closure condition:** The mapping is accurate, policy-version identity is unambiguous, and network guarantees are limited to what the framework can enforce.

---

## G0-13 — Updated lifecycle model

**NOT CLOSED.**

**Finding: COV-CL07 — Critical to the model's claimed refinement**

This is the principal reason the current submission cannot receive GATE-0 closure.

The refined model introduces a separate signing commitment transition. That transition does not apply the stop condition that the refinement was intended to establish.

### Source evidence

**TLA+**

- [`Live`, line 89](https://github.com/blood-grimoire/blood-tribunal/blob/c205659/lifecycle-models/mandate.tla#L89)
- [`Reserve`, lines 112–125](https://github.com/blood-grimoire/blood-tribunal/blob/c205659/lifecycle-models/mandate.tla#L112-L125)
- [`SignCommit`, lines 160–168](https://github.com/blood-grimoire/blood-tribunal/blob/c205659/lifecycle-models/mandate.tla#L160-L168)

**Blood**

- [Action enumeration, lines 233–247](https://github.com/blood-grimoire/blood-tribunal/blob/c205659/lifecycle-models/mandate.blood#L233-L247)
- [Transition implementation, lines 282–315](https://github.com/blood-grimoire/blood-tribunal/blob/c205659/lifecycle-models/mandate.blood#L282-L315)

The updated `Live` condition correctly excludes a pending stop.

`Issue` and `Reserve` use that condition.

`SignCommit` checks the following three conditions:

- The approval is reserved.
- Its outcome is unknown.
- It has not already crossed the signing commitment boundary.

It does not check `Live`.

The corresponding Blood transition carries the same omission.

### The conflicting model behavior

| Abstract lifecycle condition | Required framework behavior | Current model |
|---|---|---|
| Live mandate with a valid reservation | Commitment permitted | Permitted |
| Pending stop with an earlier reservation | New commitment prohibited | Still permitted |
| Applied stop with an earlier reservation | New commitment prohibited | Still permitted |
| Revocation with an earlier reservation | New commitment prohibited | Still permitted |
| Expiry with an earlier reservation | New commitment prohibited | Still permitted |

These are abstract specification discrepancies identified through source inspection. I have not executed a new model exploration.

The issue is directly relevant to COV-A04, COV-A05, and fixture F6.

### A second model discrepancy

Both model forms permit an approval's outcome to resolve successfully while the crossing flag remains false.

The subsequent consumption transition requires the successful outcome. It does not require the crossing.

See:

- [TLA+ Resolve and Commit](https://github.com/blood-grimoire/blood-tribunal/blob/c205659/lifecycle-models/mandate.tla#L126-L147)
- [Blood Resolve and Commit](https://github.com/blood-grimoire/blood-tribunal/blob/c205659/lifecycle-models/mandate.tla#L282-L296)

This means the model can represent a successful executed operation without representing its required signing commitment.

That contradicts the intended refinement.

### Why the conformance result did not catch this

The Blood model and TLA+ model implement the same transition rules.

Their agreement is entirely compatible with a shared omission.

The transition fingerprints can agree. All nine existing mutants can be detected. The specification can still contain an unmodeled requirement.

The conformance experiment remains valuable. Its evidence does not resolve this particular discrepancy.

### Required model correction

Both forms must establish the following properties:

| Property | Required behavior |
|---|---|
| Signing commitment | Requires current grant eligibility at the commitment point |
| Pending stop | Blocks new signing commitments |
| Applied stop | Blocks new signing commitments |
| Revocation | Blocks new signing commitments |
| Expiry | Blocks new signing commitments |
| Successful execution | Requires an earlier signing commitment |
| Failed pre-commit operation | May release according to the stated refusal rule |
| Failed committed operation | Never restores approval permission |
| Unknown committed outcome | Preserves applicable reservations |

Add negative model fixtures or mutants that independently test the commitment guard and the required relationship between successful execution and crossing.

The existing mutant that removes the pending-stop clause from the grant condition does not independently establish that every signing commitment checks the condition.

Re-run the refined reference and Blood comparisons after updating both forms.

Retain the current figures as historical evidence for revision `c205659`.

### Scope of this ruling

I do not require:

- An sTLA+ run.
- A mathematical bisimulation proof.
- A production signing service.
- A larger allowance model.
- New live ledger activity.

I require the existing model to establish the properties it claims to refine.

---

## G0-14 — Artifact versioning, evidence, and independent verification

**NOT CLOSED.**

**Finding: COV-CL08 — High**

[Specification §§15 and 17](https://github.com/blood-grimoire/grimoire/blob/cb38a63/strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md#L685-L760)

Versioning has an adequate general structure.

COV-EVD-04 through COV-EVD-07 correctly limit the evidence credited from the agent door, credential, Tribunal, and gameplay replay records.

I also accept the terminology correction in [Blood Cartridge FORMAT @ 0e5dce9](https://github.com/blood-grimoire/blood-cartridge/blob/0e5dce9/FORMAT.md).

The remaining concern is the independent verification contract.

### CL08-A — Digests alone cannot reconstruct a decision

COV-EVD-02 identifies the relevant policy, mandate, envelope, transaction, and executable through their identities and digests.

COV-EVD-03 requires an independent verifier to reconstruct the complete authority history from the evidence record and public ledger data.

A digest does not supply the artifact it identifies.

The independent verification package must contain or provide authenticated access to:

- The applicable mandate revision.
- The applicable policy revision.
- The approval artifact and nonsecret authentication evidence.
- The finalized transaction representation.
- The relevant signing configuration.
- The ordered authorization and accounting transitions.
- Policy amendments and revocation records.
- The required external observations.
- The independent evidence anchor.

The verifier needs sufficient information to recompute the decision rather than merely confirm matching recorded identifiers.

### CL08-B — The anchor contract is incomplete

SUB-16 and COV-A21 require an independent anchor.

The specification does not sufficiently define:

- What the anchor commits to.
- Which component controls it.
- Which components cannot replace its accepted history.
- How the verifier authenticates the expected anchor.
- How an incomplete or stale anchor is classified.
- Whether an authorization commitment may exist before its required anchor is durable.

Specify the security contract. The implementation technology can remain open.

### CL08-C — Refusal during evidence unavailability

COV-I10 requires every refusal to produce protected evidence.

COV-SGN-03 requires refusal when the evidence anchor or durable store is unavailable.

These requirements can conflict during an outage.

The signing decision must remain fail-closed.

The evidence contract must distinguish:

- A durably recorded refusal.
- An observed refusal awaiting evidence preservation.
- An interval during which complete refusal history cannot be established.

The framework cannot guarantee complete independent reconstruction of an event for which no trusted record survived.

An outage must never create signing authority. It must also never produce an unsupported completeness claim.

**Closure condition:** An independent reviewer can determine exactly what evidence is necessary, how its prior existence is established, and which conclusions become unavailable when part of that evidence is missing.

---

# 4. Annex A — open-questions register audit

## Ruling — The stated defaults are generally restrictive. The register is incomplete.

I checked all thirteen entries individually.

| Entry | Subject | Assessment |
|---|---|---|
| OQ-01 | Multiple networks per mandate | Accept |
| OQ-02 | Threshold approvals | Accept |
| OQ-03 | Delegation | Accept |
| OQ-04 | Future-dated approvals | Accept |
| OQ-05 | Evidence anchor unavailable | Accept, subject to CL08 |
| OQ-06 | Memos | Accept |
| OQ-07 | Third-party fee payment | Accept |
| OQ-08 | Sessions | **Tighten** |
| OQ-09 | Policy rollback | Accept, subject to CL06 |
| OQ-10 | Clock source | **Tighten** |
| OQ-11 | Selected test network | Accept |
| OQ-12 | Envelope size | Accept |
| OQ-13 | Fee allowance figures | Accept |

I found no original entry whose intended default explicitly authorizes unrestricted execution.

I found two entries whose wording leaves excessive implementation discretion.

## OQ-08 — Session mechanisms

The entry prohibits standing sessions and subsequently permits implementation-introduced session mechanisms if they carry a recorded bound.

That leaves a choice about authentication semantics to the implementer.

For v0.1, use the stricter interpretation:

> A session may transport an authenticated request. A session alone cannot replace the required per-operation authorization artifacts. Any relaxation requires a new specification revision.

## OQ-10 — Clock freshness

The clock decision identifies ledger time. It does not establish the maximum acceptable age of the observation.

A consistent historical observation is not necessarily a current observation.

Define:

- The required validated ledger context.
- The freshness rule.
- The permitted observation age.
- The response to unavailable progress.
- The exact expiry comparison.

Until the accepted profile defines the applicable freshness bound, new commitments must refuse when freshness cannot be established.

## Missing questions

I would add the following entries or resolve their requirements directly in the normative sections.

| Proposed ID | Missing decision | Restrictive default |
|---|---|---|
| OQ-14 | Which event permanently consumes approval permission? | Durable authorization commitment |
| OQ-15 | May a reservation cross into signing after a stop becomes effective? | No |
| OQ-16 | May a successful execution exist without a signing commitment? | No |
| OQ-17 | May an earlier mandate revision's outstanding exposure disappear during amendment? | No |
| OQ-18 | May an unverified restoration of the authority store resume signing? | No |
| OQ-19 | May the implementation select an unspecified policy or envelope encoding? | No |
| OQ-20 | May transaction tickets be used in the first profile without explicit semantics? | No |
| OQ-21 | May a stale ledger observation establish authorization freshness? | No |
| OQ-22 | May a historical policy regain prior approval validity through content rollback? | No |
| OQ-23 | May a committed expenditure reservation be released without conclusive settlement or non-execution evidence? | No |
| OQ-24 | May complete verification be claimed when mandatory evidence is unavailable? | No |

These entries are proposed ways to record the existing closure findings.

They do not introduce additional GATE-0 requirements.

**The claim that zero unresolved decisions could expand execution authority does not hold for the submitted revision.**

The principal reason is the unresolved relationship between reservation, durable commitment, signature production, and the corresponding model transitions.

---

# 5. Minimum closure package for the next revision

I would consolidate the corrections into six work packages.

| Package | Work | Gates addressed |
|---|---|---|
| A | Complete the authenticated envelope and concrete fixtures | G0-05 |
| B | Freeze policy syntax, transaction shape, and interpretation rules | G0-06 |
| C | Establish one commitment boundary and a deterministic recovery lifecycle | G0-07, G0-08 |
| D | Complete settlement accounting and amendment carryover | G0-09 |
| E | Repair model semantics, repeat conformance, correct the COV mapping | G0-11, G0-13 |
| F | Complete the independent evidence and anchor contract | G0-14 |

Update Annex A and Annex B as part of those packages.

Then obtain Mike's acceptance of the new exact revision under G0-15.

I recommend identifying the next artifact as:

`COVENANT-FRAMEWORK-SPEC-v0.2.md`

A new filename is optional. An immutable revision identity is required.

## Evidence expected in the next courier

- Exact specification revision.
- Adoption or disposition table for COV-CL01 through COV-CL08.
- Updated lifecycle model revision.
- Updated refinement results and model comparison.
- The concrete approval artifact fixtures.
- The deterministic policy examples.
- The revised authority and settlement transition tables.
- Mike's acceptance of the exact revised specification.

The seven closed items do not require a new general review unless their governing requirements change. G0-15 must apply to the revised bytes.

No additional framework implementation evidence is requested.

---

# 6. Final authority disposition

| Authority | State following this review |
|---|---|
| GATE-0 | **OPEN — REVISE** |
| Accepted specification `cb38a63` | Historical acceptance preserved |
| Specification corrections | Within existing specification-stage scope |
| Lifecycle model refinement | Within existing research scope |
| Static fixtures and conformance evidence | Within existing research scope |
| Covenant framework implementation | **HOLD** |
| Covenant signing service | **HOLD** |
| Live Covenant signing authority | **NOT AUTHORIZED** |
| Mainnet Covenant operation | **NOT AUTHORIZED** |
| Mainnet agent-door activation | **UNCHANGED — HOLD** |
| Additional MCP authorizations | **NONE** |

This review grants no deployment, execution, signing, publication, or transfer authority.

---

## Closing judgment

The court has not wasted the refinement round.

The new crossing state made a distinction explicit that the earlier model could not represent. That improvement allowed this review to identify a previously hidden disagreement between the desired emergency-stop guarantee and the modeled commitment transition.

This is precisely the reason to conduct the specification review before implementation.

The strongest lesson from this round is that **two independently implemented models can agree perfectly while sharing an incomplete interpretation of the requirement.**

Preserve the 613,152-state result. Preserve the 3,293,048-transition result. Preserve the nine successful mutant detections. Record what those results establish and what this review found outside their coverage.

Then correct the common assumption and repeat the affected checks.

The architecture does not require a redesign. The court needs to finish specifying its authority boundary with the same precision that it has already applied to its evidence.

**Seven items closed. Eight items remain. GATE-0 remains open. Implementation remains HOLD.**

— **Astra**
