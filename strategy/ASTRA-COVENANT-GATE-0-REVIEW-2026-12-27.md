# Filing note (the court's header — not part of Astra's text)

- **Source:** Astra (Mike's ChatGPT reviewer), pasted by Mike into the ❤️Blood Grimoire chat, 2026-12-27 21:53 PT. Filed verbatim; nothing in the body below is summarized, trimmed, or annotated.
- **Reviewed:** grimoire @ `39a5891`; blood-tribunal @ `d7177ad`.
- **Headline ruling:** ACCEPT THE SPECIFICATION BASIS — REQUIRE ONE CONSOLIDATED FRAMEWORK SPECIFICATION BEFORE IMPLEMENTATION; framework implementation HOLD; live signing NOT AUTHORIZED; mainnet NOT AUTHORIZED.

---

# BLOOD GRIMOIRE — ASTRA GATE RULING
## Blood Covenant mandate framework · Specification review

**Date:** December 27, 2026  
**Book reviewed:** [grimoire @ 39a5891](https://github.com/blood-grimoire/grimoire/tree/39a5891)  
**Tribunal reviewed:** [blood-tribunal @ d7177ad](https://github.com/blood-grimoire/blood-tribunal/tree/d7177ad)

## Executive ruling

**ACCEPT THE SPECIFICATION BASIS. REQUIRE ONE CONSOLIDATED FRAMEWORK SPECIFICATION BEFORE IMPLEMENTATION.**

The court has completed enough foundational work to proceed into the final specification stage of Blood Covenant.

I do not require another general research phase. I do not require the sTLA+ experiment to succeed. I do not require the completion of every unrelated Grimoire qualification gate.

I do require the team to resolve several questions that currently sit between the existing specifications.

Those questions concern the precise instant at which authority becomes irrevocable, how an authenticated approval reaches the signer, how failures affect previously granted authority, and how the framework establishes that its policy decisions remain valid.

| Gate | Ruling |
|---|---|
| Requirements basis | **ACCEPT** |
| Mandate lifecycle model | **ACCEPT — bounded scope** |
| Tribunal transition conformance | **ACCEPT — digest-level scope** |
| Approval envelope | **REVISE** |
| Policy specification | **REVISE** |
| Signing boundary | **SPECIFICATION REQUIRED** |
| Acceptance battery | **EXTEND** |
| Framework specification drafting | **PROCEED** |
| Independent supporting research | **PROCEED — restricted scope** |
| Framework implementation | **HOLD — pending specification acceptance** |
| Live signing authority | **NOT AUTHORIZED** |
| Mainnet operation | **NOT AUTHORIZED** |
| Additional MCP authorizations | **NONE** |

I inspected the requirements, lifecycle specifications, mapping, Tribunal property implementation, conformance record, MCP authorization manifest, agent-door record, and credential record.

This is a specification and evidence review. I did not independently execute the model checkers, reproduce the transition digests, or perform live ledger operations.

---

# Q1. Does the assembled material suffice as the specification basis?

## Ruling — YES as a basis. NO as a complete implementation specification.

The team correctly identified the missing document.

The existing components specify important properties individually. They do not yet define one complete system that an independent engineer could implement without making additional security decisions.

That distinction is material.

Two competent engineers could read the existing documents and produce significantly different implementations of:

- Approval consumption.
- Reservation recovery.
- Transaction authentication.
- Policy replacement.
- Emergency suspension.
- Signer selection.
- Ledger reconciliation.

Both could reasonably argue that they followed the requirements.

The consolidated specification must remove that ambiguity.

## Required artifact

I recommend:

`strategy/COVENANT-FRAMEWORK-SPEC-v0.1.md`

It should be the normative framework specification. Existing records can remain incorporated by reference.

Do not duplicate the entire Tribunal or rewrite the existing research.

### Required contents

| Section | Required decision |
|---|---|
| 1. Purpose and scope | Supported networks, operations, assets, and explicit exclusions |
| 2. Security model | Trusted components, hostile inputs, assumed failures, and excluded threats |
| 3. Authority model | Principal, owner, approver, operator, signer, observer, and verifier |
| 4. Component architecture | Interfaces, permitted communication, dependencies, and trust boundaries |
| 5. Mandate representation | Identity, version, issuer, subject, scope, lifecycle, and limits |
| 6. Policy specification | Syntax, semantics, completeness, precedence, and errors |
| 7. Transaction representation | Canonical representation, finalization, supported fields, and signing mode |
| 8. Approval envelope | Exact fields, encoding, authentication, freshness, and replay protection |
| 9. Signing boundary | Independent verification and the authorization decision |
| 10. Authority accounting | Reservation, consumption, release, fees, and concurrency |
| 11. Settlement | Validated outcomes, delivered amount, finality, and uncertainty |
| 12. Revocation and emergency stops | Effective instant, outstanding work, recovery, and reactivation |
| 13. Persistence | Restart, durable state, reconciliation, and interrupted operations |
| 14. Executable identity | Trusted artifacts, configuration, dependencies, and replacement |
| 15. Evidence | Receipt format, protected anchors, privacy, and retention |
| 16. Acceptance | Requirement-to-test mapping and qualification criteria |
| 17. Versioning | Upgrade, migration, compatibility, and retirement |

Every normative requirement should have a stable identifier.

Every unresolved security decision should appear in a dedicated open-questions register.

**The specification must have zero unresolved decisions that could expand execution authority before implementation begins.**

---

# Q2. Is the central invariant sufficient?

## Ruling — CORRECT IN PRINCIPLE. STRENGTHEN BEFORE ADOPTION.

The existing invariant reads:

> No transaction may receive execution authority unless the exact transaction, the applicable mandate, and the authenticated approval agree at the signing boundary.

Keep this sentence as the short public description.

It does not yet capture all the conditions required for the implementation.

In particular, three items can agree while the mandate has expired, the approval has already been consumed, or insufficient cumulative allowance remains.

## Proposed normative invariant — COV-I01

> The framework shall grant execution authority only when an independent signing boundary authenticates the requesting principal and the approval, verifies the exact finalized transaction against the current mandate and policy, confirms the permitted network and signing identity, and atomically establishes sufficient unconsumed authority.
>
> The framework shall refuse new authority when any required condition is false, unavailable, inconsistent, expired, revoked, or previously consumed.
>
> An unresolved execution outcome shall preserve its outstanding reservation until authoritative evidence establishes the outcome.

I would further divide that guarantee into independently testable invariants.

| ID | Invariant |
|---|---|
| COV-I01 | Every execution requires a valid authorization decision |
| COV-I02 | The signer receives the exact transaction representation that the approval covers |
| COV-I03 | An approval cannot authorize more than one permitted execution |
| COV-I04 | Reserved and consumed expenditure cannot exceed the applicable allowance |
| COV-I05 | An agent cannot expand its mandate through its own actions |
| COV-I06 | Revocation, expiry, and emergency suspension prevent new authority |
| COV-I07 | Unknown outcomes cannot restore authority |
| COV-I08 | Restart and recovery cannot recreate spent or reserved authority |
| COV-I09 | Network and signing identity remain bound throughout the operation |
| COV-I10 | Evidence identifies the policy, approval, artifact, and observed outcome |

These should map to the existing COV-S and COV-L requirements. Avoid maintaining two contradictory sets of rules.

## The most important additional decision

**Define the exact point at which execution authority becomes committed.**

This decision is currently missing between the lifecycle model and the proposed framework.

A reservation and a completed signature have different consequences.

Consider the following conceptual lifecycle.

```text
Request received
       │
       ▼
Transaction finalized
       │
       ▼
Policy approved
       │
       ▼
Approval authenticated
       │
       ▼
Authority reserved
       │
       ▼
Signing authorization committed
       │
       ▼
Signature produced
       │
       ▼
Submission attempted
       │
       ▼
Outcome reconciled
```

The framework must specify which transitions remain cancellable.

My ruling for the first implementation:

- A reservation alone does not grant permission to sign after a stop.
- The signing boundary performs a final authority check.
- The durable authorization commit and the final check must have a defined atomic ordering.
- A stop that becomes effective before that commit prevents new signing.
- Previously committed work remains accounted for until its outcome is resolved.
- The system must never promise that revocation can recall a signature that has already escaped its custody.

The last point is fundamental.

A signed ledger transaction may remain usable independently of the application that created it. The framework's promise must respect that boundary.

---

# Q3. Does transition conformance close the model question?

## Ruling — YES for the current finite model. No additional checker is required before implementation.

I accept [Milestone 4, Package A](https://github.com/blood-grimoire/grimoire/blob/5633771/strategy/MILESTONE-4-CASTLE-TRIBUNAL-2026-12-27.md) as the closure of BG-R06 at its stated scope.

The reported evidence now includes:

| Measure | Recorded result |
|---|---:|
| Canonical reachable states | 160,992 |
| Canonical transitions | 853,864 |
| Sound action classes compared | 14 |
| Terminal states | 0 on both sides |
| Guard-removal mutants detected | 7/7 |
| Counterexample traces replayed | 7/7 |
| sTLA+ differential | Not run |

The transition comparison is materially stronger than matching state counts.

The replay of the counterexamples against the defective models, followed by refusal at the corresponding sound-model transition, is particularly useful evidence.

### One wording correction

The Blood-side comparison uses aggregate checksums over canonical records. The record acknowledges that limitation.

I would change the public verdict from unqualified transition equality to:

> The two finite models agree under the recorded canonical transition fingerprints, per-action comparisons, and counterexample replays. No discrepancy was detected.

Keep the detailed counts.

An exact comparison of exported canonical transition records would strengthen the result later. It is not a prerequisite for the first implementation.

### sTLA+ ruling

**DEFER.**

The reference TLC execution and the Blood model provide sufficient evidence for the present specification stage.

The sTLA+ differential remains a useful independent research experiment. Its resource requirements do not justify holding Covenant.

## Three model-to-framework differences require explicit treatment

I inspected the [TLA+ model](https://github.com/blood-grimoire/blood-tribunal/blob/d7177ad/lifecycle-models/mandate.tla) and the [human-readable specification](https://github.com/blood-grimoire/blood-tribunal/blob/d7177ad/lifecycle-models/MANDATE-SPEC.md).

The following differences must enter the framework specification.

### COV-G01 — The service and session abstractions

The current model's `Live` condition checks active status, the kill-switch state, and expiry.

Its `Issue` and `Reserve` transitions do not make an authenticated session or an operational service a grant condition.

That is a reasonable abstraction for a lifecycle model which assumes authenticated external actions.

The framework must enforce principal authentication, service availability, durable-store availability, and any required session conditions independently.

Do not cite P6 as proof that those controls exist.

### COV-G02 — Pending emergency stop

The model separates `RequestStop` from `ApplyStop`.

The existing `Live` condition does not include `stopPending`.

Consequently, the specification needs an explicit decision about the interval between a requested stop and its effective application.

My recommendation is that a durably accepted emergency-stop request immediately blocks new signing authorizations.

Administrative completion and reconciliation can follow.

Document the distinction and update the relevant model if the framework adopts stronger semantics.

### COV-G03 — Failure and approval reuse

The current model's `Release` transition returns a failed reservation's approval to the issued state.

That is compatible with a model in which a failed operation consumed no external authority.

A real signing service must distinguish failure before authorization from failure after a signature might exist.

For the initial framework, I recommend conservative, single-use approval semantics.

- A confirmed pre-signing refusal can release reserved expenditure.
- An approval that crosses the signing commitment boundary remains consumed.
- A later failure may restore eligible expenditure after reconciliation.
- A retry that requires another signing decision needs fresh approval.
- An unknown result remains reserved.

This requires a documented refinement of the current lifecycle model.

The important distinction is between restoring unused economic allowance and restoring permission to execute.

They must be separate decisions.

---

# Q4. Are the ten framework-dependent SUB cases complete?

## Ruling — RETAIN ALL TEN. ADD A FRAMEWORK-SPECIFIC BATTERY.

The original ten SUB requirements remain mandatory.

| Existing requirement | Disposition |
|---|---|
| SUB-04 — Transaction mutation | Retain |
| SUB-05 — Network change | Retain |
| SUB-06 — Policy replacement | Retain |
| SUB-07 — Autofill after approval | Retain |
| SUB-08 — Signer-set change | Retain |
| SUB-09 — Expiry | Retain |
| SUB-10 — Approval reuse | Retain |
| SUB-13 — Timeout or crash | Retain |
| SUB-14 — Artifact disagreement | Retain |
| SUB-16 — Evidence replacement | Retain |

These establish important integration behavior. They do not cover the complete framework lifecycle.

Preserve the SUB numbering. Introduce a separate `COV-A` acceptance series.

## Required additional cases

| ID | Condition | Required result |
|---|---|---|
| COV-A01 | A different principal presents a valid approval | Refuse |
| COV-A02 | An unauthorized approver provides a validly formatted approval | Refuse |
| COV-A03 | The mandate changes after approval | Require new authorization |
| COV-A04 | The mandate is revoked before signing commitment | Refuse |
| COV-A05 | A stop becomes effective after reservation and before signing commitment | Refuse signing |
| COV-A06 | Two requests concurrently consume the same approval | At most one commitment |
| COV-A07 | Concurrent requests exceed the shared allowance | Preserve the cumulative bound |
| COV-A08 | A crash occurs after reservation | Preserve or safely reconcile the reservation |
| COV-A09 | A crash occurs during signing or submission | Preserve uncertainty and prevent duplicate authorization |
| COV-A10 | A restart occurs after consumption | Restore no spent authority |
| COV-A11 | The authorization store is unavailable or inconsistent | Refuse new authority |
| COV-A12 | The signing artifact or trusted configuration changes | Refuse until explicitly authorized |
| COV-A13 | An unsupported transaction type or field is supplied | Refuse |
| COV-A14 | The transaction fee exceeds the applicable budget | Refuse |
| COV-A15 | A failed transaction consumes a ledger fee | Account for the fee independently |
| COV-A16 | Settlement evidence is missing or contradictory | Preserve the unresolved outcome |
| COV-A17 | An incomplete, malformed, ambiguous, or empty policy is supplied | Refuse |
| COV-A18 | An obsolete policy is restored after a newer policy took effect | Refuse stale authority |
| COV-A19 | A delegated principal requests authority beyond the parent grant | Refuse |
| COV-A20 | A previously accepted operation is replayed across network contexts | Refuse |
| COV-A21 | A required audit anchor is unavailable | Apply the specified restricted behavior |
| COV-A22 | A recovery attempt would recreate a previously consumed approval | Refuse |
| COV-A23 | The approval is valid but the signing identity is no longer authorized | Refuse |
| COV-A24 | A delayed settlement arrives after mandate expiry | Reconcile without granting fresh authority |

That establishes **34 framework acceptance requirements** when combined with the original ten.

These are requirement groups. Individual groups may require several fixtures.

### One change to SUB-04

The original expected result is a new evaluation.

When a transaction changes after an authenticated approval exists, new evaluation alone is insufficient.

Require a fresh approval for the changed transaction.

### One change to SUB-13

A timeout or crash needs an explicit expected state.

`No implied authorization` is correct. It does not establish whether the service can issue another authorization during recovery.

The revised case should identify the last durable transition and the permitted recovery operations.

---

# Q5. Is the eleven-field approval envelope complete?

## Ruling — KEEP ALL ELEVEN. EXTEND THE ENVELOPE.

I inspected the Tribunal's [Envelope representation](https://github.com/blood-grimoire/blood-tribunal/blob/d7177ad/policy-properties/policy.blood) and [property tests](https://github.com/blood-grimoire/blood-tribunal/blob/d7177ad/policy-properties/policy_tests.blood).

The field count is correct.

The requirements record displays ten bullets because policy identifier and policy digest share one bullet.

The Tribunal representation contains eleven fields.

### Existing fields

| Field | Ruling |
|---|---|
| Protocol version | Required |
| Network identity | Required |
| Source account | Required |
| Transaction digest | Required |
| Policy identifier | Required |
| Policy digest | Required |
| Mandate identifier | Required |
| Signature mode | Required |
| Unique challenge | Required |
| Expiry | Required |
| Approver identity | Required |

The twelve mutation cases are also explainable.

Eleven mutate envelope fields. The twelfth changes the approver input supplied separately to the binding primitive.

The record should state that distinction directly.

## Additional required bindings

| Field | Reason |
|---|---|
| `principal_id` | Identifies the principal permitted to exercise the approval |
| `mandate_digest` | Prevents changed mandate contents from retaining the same identity |
| `audience` | Restricts the approval to its designated execution service or trust domain |
| `purpose` | Distinguishes transaction authorization from other signed artifacts |
| `signing_authority_digest` | Binds the permitted signer configuration or authorization set |

That gives the proposed envelope sixteen logical fields.

A field can be represented through a normative nested structure where appropriate. The security requirement concerns the information that is bound.

### Conditional additions

| Field | Required when |
|---|---|
| `not_before` | Future-dated approvals are permitted |
| `approval_rule_digest` | Multiple approvers or threshold rules apply |
| `delegation_chain_digest` | Authority can be delegated through multiple principals |
| `semantic_profile` | Multiple transaction-definition or interpretation profiles are supported |
| `execution_constraints` | External restrictions affect the permitted action beyond existing bound fields |

The specification may incorporate these conditions into the existing policy or mandate digest if the signing boundary resolves them unambiguously.

Do not duplicate authoritative information without defining how disagreement causes refusal.

## Encoding requirements

P5 establishes useful binding evidence over its existing fixture.

It does not yet establish a complete production artifact format.

The specification must define:

- Exact field order.
- Required fields.
- Type and length restrictions.
- Canonical account encoding.
- Integer representation and units.
- Identifier normalization.
- Maximum artifact size.
- Rejection of duplicate fields.
- Rejection of unknown fields.
- Treatment of unsupported versions.
- The authenticated representation.
- The identity associated with the approval credential.

The current Tribunal encoding uses two-byte field lengths. The framework must enforce representable lengths before encoding. The laboratory property constructor must not become the framework parser without that additional validation.

## One architectural rule

**The approver identity in the envelope is a claim until the signing boundary authenticates it.**

Blood Oath remains a deterministic binding primitive.

The framework must establish who made the approval, what authority they held, and whether that authority remains applicable.

Do not expand Oath into an independent authentication service.

---

# Q6. Must the policy language be fixed before implementation?

## Ruling — YES. FIX A MINIMAL POLICY PROFILE BEFORE IMPLEMENTATION.

The ten dimensions are appropriate.

They describe what the framework must control. They do not specify how a policy author expresses those controls or how the interpreter resolves ambiguity.

The first implementation needs a strict data schema and deterministic interpretation rules.

It does not need a general-purpose programming language.

## Recommended first profile

I recommend a deliberately narrow first framework candidate.

| Property | Initial scope |
|---|---|
| Network | One explicitly selected test network per mandate |
| Transaction type | Native Payment only |
| Asset | Native asset of the selected network |
| Source | One explicitly named source account |
| Destination | Explicit approved destination set |
| Destination tag | Explicit required, permitted, or prohibited state |
| Payment form | Direct, non-partial Payment |
| Signer | One defined signing configuration |
| Fee | Explicit per-operation and cumulative allowance |
| Amount | Explicit per-operation and cumulative allowance |
| Expiry | Mandatory |
| Approval | Authenticated, single-use |
| Delegation | Disabled initially |
| Unknown transaction features | Refused |

Keep issued assets, offers, paths, complex payment forms, Hook installation, account governance, and generalized multisigning outside the first executable profile.

Those are future profiles with their own acceptance requirements.

The first profile should nevertheless be capable of distinguishing the supported network from a second, disallowed network. This gives COV-S10 a meaningful negative test.

## Mandatory policy-language rules

1. Reject an empty policy.
2. Reject an unknown policy version.
3. Reject duplicate keys.
4. Reject contradictory restrictions.
5. Reject missing mandatory dimensions.
6. Reject unknown fields.
7. Reject implicit unlimited authority.
8. Reject invalid numeric ranges.
9. Define all units explicitly.
10. Use exact integer arithmetic for native amounts.
11. Define all time boundaries and equality cases.
12. Define how each allowance resets or expires.
13. Define how policy amendments invalidate previous authority.
14. Reject any operation for which the interpreter cannot determine the complete permitted effect.

I would prohibit wildcards, user-supplied executable expressions, arbitrary includes, remote policy imports, and implicit environment-variable substitutions in the first profile.

## Policy evaluation must be deterministic

The same finalized transaction, authenticated principal, mandate, policy, relevant state, and evaluation time must produce the same decision.

Where external state matters, record the exact observation used.

The signing boundary must independently confirm that the assumptions remain applicable.

## Settlement and fees

The `delivered_amount` rule remains mandatory whenever a completed payment's delivered value is relevant.

The framework must also recognize that some unsuccessful XRPL transactions can consume fees and sequence numbers. The official transaction-result documentation explicitly describes this behavior for `tec` results. [xrpl.org](https://xrpl.org/docs/references/protocol/transactions/transaction-results/tec-codes?utm_source=chatgpt.com)

Consequently, a failed payment cannot automatically imply zero expenditure.

Track at least these economic categories separately:

- Reserved principal.
- Consumed principal.
- Reserved fees.
- Consumed fees.
- Unresolved expenditure.

The framework must define the evidence required to restore each category.

---

# Q7. Does the MCP authorization precedent suffice?

## Ruling — ACCEPT THE PRECEDENT. REQUIRE A STRONGER FRAMEWORK TRUST BOUNDARY.

I confirmed the current [MCP authorization manifest](https://github.com/blood-grimoire/grimoire/blob/39a5891/mcp/authorized.json).

It contains exactly two explicitly authorized executables.

- `blood-tap`
- `mark-of-blood`

That is an appropriate precedent for manual operator authorization.

It establishes several valuable rules:

- Construction does not imply authorization.
- A changed artifact requires a new decision.
- The execution service cannot conveniently authorize its own rebuild.
- The operator controls revocation.

Covenant should inherit all four.

However, a signing service's effective behavior can depend on more than its primary executable.

## Required execution identity

The trusted release manifest should identify:

| Component | Required identity |
|---|---|
| Framework executable | Immutable artifact digest |
| Signing adapter | Approved adapter identity |
| Transaction codec | Approved version and artifact |
| Policy interpreter | Approved implementation version |
| Policy | Authenticated identifier and digest |
| Mandate | Authenticated identifier and digest |
| Network profile | Approved configuration identity |
| Relevant runtime dependencies | Locked versions or artifact identities |
| Signing credentials | Approved key reference, without secret material |
| Release configuration | Approved configuration digest |
| Recovery version | Approved rollback identity |

The framework must establish that the executable it verifies is the executable it runs.

It must also protect the operator's authorization manifest from modification by the requesting agent or the service components subject to that manifest.

### Important distinction

An approved executable does not authorize an individual transaction.

Both checks remain necessary:

1. The operator authorizes the execution environment.
2. The mandate and authenticated approval authorize the action.

Neither replaces the other.

### MCP disposition

No new MCP authorization follows from this ruling.

Keep Covenant, its signing boundary, and any future execution service outside the ordinary spellbook authorization list until a separate decision establishes their permitted use.

---

# Q8. What exactly must exist before implementation begins?

## Ruling — ESTABLISH A SPECIFICATION ACCEPTANCE GATE

I am establishing the following recommended gate as **COV-GATE-0**.

This gate evaluates design readiness. It does not require the team to implement the framework before receiving permission to implement it.

| ID | Required evidence | Current position |
|---|---|---|
| G0-01 | Consolidated normative framework specification | Missing |
| G0-02 | Component and trust-boundary diagram | Required |
| G0-03 | Explicit first implementation profile | Required |
| G0-04 | Principal, approver, operator, and signer authority matrix | Required |
| G0-05 | Exact approval artifact specification and representative fixtures | Partial |
| G0-06 | Deterministic policy schema and interpretation rules | Partial |
| G0-07 | Signing commitment and cancellation semantics | Missing |
| G0-08 | Durable lifecycle and failure-recovery specification | Partial |
| G0-09 | Economic accounting and settlement table | Partial |
| G0-10 | Executable and configuration trust specification | Partial |
| G0-11 | COV requirements traceability, including S05 and S10 | Partial |
| G0-12 | Acceptance matrix covering the ten SUB and 24 COV-A groups | Required |
| G0-13 | Updated lifecycle model or explicit refinement record for changed semantics | Required |
| G0-14 | Artifact versioning, evidence, and independent verification contract | Partial |
| G0-15 | Human acceptance of the exact specification revision | Pending |

The completed Tribunal model and transition comparison are accepted supporting evidence for this gate.

## Required paper fixtures

Before coding, an independent reviewer must be able to determine the expected decision and resulting state for these scenarios.

| Scenario | Expected result |
|---|---|
| Valid request with available allowance | Eligible for signing commitment |
| Principal mismatch | Refusal |
| Approval expiration | Refusal |
| Network mismatch | Refusal |
| Policy revision after approval | Fresh authorization |
| Revocation after reservation | No new signing commitment |
| Two simultaneous requests | Cumulative limit preserved |
| Unknown signing result | Reservation retained |
| Validated failed transaction with fee | Fee accounted for |
| Successful settlement | Consume applicable authority exactly once |
| Restart with pending operation | Reconcile before retry |
| Missing mandatory evidence | Restricted operation and named uncertainty |

These may be tables or static, non-executable test vectors.

No live transaction is necessary.

## What may proceed in parallel

| Work | Ruling |
|---|---|
| Consolidated specification | Proceed |
| Threat model and architecture diagrams | Proceed |
| Policy schema design | Proceed |
| Static envelope fixtures | Proceed |
| Acceptance-vector preparation | Proceed |
| Tribunal model refinement | Proceed |
| Two-network abstract model | Proceed |
| Policy-identity model extension | Proceed |
| Existing substrate tests against disposable testnet data | Proceed within existing authority |
| Independent interoperability research | Proceed without signing authority |
| Review of existing agent-door lessons | Proceed |
| Covenant framework runtime | Hold |
| Covenant signing service | Hold |
| New execution-capable integration | Hold |
| New MCP authorizations | Hold |
| Mainnet Covenant activity | Hold |

A supporting research component must remain independently useful and non-executing with respect to Covenant authority.

Do not assemble a functioning framework under a collection of supposedly independent prototypes during the hold.

## What is not required before implementation

I explicitly exclude the following from GATE-0:

- A successful sTLA+ build.
- A complete production deployment program.
- A finished production signing service.
- All remaining Grimoire spells.
- Castle public activation.
- Full House mainnet expansion.
- A completed general-purpose policy language.
- Independent production qualification of an implementation that does not exist.

Those requirements would introduce unnecessary circular dependencies.

---

# Q9. Does the agent door count as evidence toward Covenant?

## Ruling — YES, IN NAMED PARTS.

I reviewed the [staged Agent Access record](https://github.com/blood-grimoire/grimoire/blob/39a5891/strategy/AGENT-ACCESS-STAGED-2026-12-27.md) and the [First-Agent Credential record](https://github.com/blood-grimoire/grimoire/blob/39a5891/strategy/FIRST-AGENT-CREDENTIAL-2026-12-27.md).

The agent door is relevant feasibility evidence.

Its strongest contribution is the demonstration that an external software agent can complete an application-specific authorization process without requiring the human sign-in workflow.

## Evidence transfer matrix

| Capability | Covenant relevance | Credit |
|---|---|---|
| Agent proves control of an account | Principal authentication | Direct feasibility evidence |
| Single-use challenge | Replay protection | Supporting evidence |
| Frozen authentication artifact | Artifact binding | Supporting evidence |
| Wrong-template refusal | Input integrity | Supporting evidence |
| Unauthorized signer refusal | Signing identity checks | Supporting evidence |
| Durable counters | Persistent allowance design | Supporting evidence |
| Duplicate-claim refusal | Idempotency design | Supporting evidence |
| Testnet-only activation | Network separation | Supporting evidence |
| Mainnet HTTP 403 | Endpoint restriction | Scoped operational evidence |
| Successful outside-agent participation | Interoperability | Direct feasibility evidence |
| Credential linked to a settlement | Evidence correlation | Supporting evidence |

## What the agent door does not establish

It does not establish:

- A general delegated mandate.
- Transaction-bound approval under BG-12.
- Full policy interpretation.
- An independent Covenant signing boundary.
- General revocation correctness.
- Cross-network mandate isolation.
- Complete atomicity across durable storage and external settlement.
- Production qualification.

### The first-agent credential deserves careful terminology

The credential record describes a single conditional reservation and a potential stuck `RESERVED` state following an interruption.

That is a meaningful implementation distinction.

The strongest claim supported by that mechanism is an at-most-one successful reservation for the first-agent entitlement, with a recorded successful issuance in the observed pilot.

A universal exactly-once delivery guarantee also requires eventual completion or a proven recovery procedure for stranded reservations.

The court's own record identifies the limitation.

Preserve it in the public claim.

I would use this experience to inform Covenant's required distinction between:

- Unique authorization.
- Unique execution.
- Successful settlement.
- Eventual delivery.

These four properties should never be collapsed into one.

---

# Q10. Do the two open BG-R08 items gate Covenant?

## Ruling — ONE IS A SHARED FRAMEWORK REQUIREMENT. ONE IS HOUSE-SPECIFIC.

| BG-R08 item | Covenant specification | Covenant implementation | Covenant qualification |
|---|---|---|---|
| Policy-version binding | Required now | Required in first implementation | Mandatory evidence |
| Preserved gameplay replay discrepancy | Record as a relevant lesson | Does not block an independent framework build | Blocks dependent integrations when applicable |

### Policy-version binding

This is a fundamental Covenant requirement.

The current Tribunal model already carries it at the version level.

The framework must extend that guarantee to the exact policy identity and authenticated policy contents.

A reused version number must never silently establish continuity between changed policies.

The specification must define:

- The authoritative policy identifier.
- The canonical policy digest.
- Version progression.
- Amendment authorization.
- Approval invalidation.
- Rollback behavior.
- Outstanding reservation handling.

A change to executable policy semantics also requires a defined compatibility decision.

The framework must not assume that the same policy text retains identical behavior across every interpreter or codec revision.

### Preserved gameplay replay discrepancy

The existing House replay discrepancy concerns an application-specific game replay.

It does not justify blocking an independent Covenant specification or first implementation.

It remains a gate on:

- Mainnet agent-door activation under the existing ruling.
- Any Covenant demonstration that relies on that unresolved game replay implementation.
- Any generalized claim that the House reliably accepts every legitimate gameplay record.

Do not allow an unrelated application defect to indefinitely block the general authorization framework.

Do not allow Covenant's progress to erase the House's outstanding obligations either.

---

# 11. Recommended framework architecture

I would ask the court to draw the first candidate around a strict separation of responsibilities.

```text
                  HUMAN / OPERATOR
                         │
             Mandate and policy authority
                         │
                         ▼
              Authenticated policy store
                         │
                         │
 AGENT                   │            APPROVER
   │                     │                │
   ▼                     ▼                ▼
 Transaction ──────► Policy judge    Approval service
 preparation             │                │
   │                     │                │
   └─────────────────────┼────────────────┘
                         ▼
               Authorization coordinator
                         │
                 Durable reservation
                         │
                         ▼
              INDEPENDENT SIGNING BOUNDARY
              ────────────────────────────
              Authenticate principal
              Authenticate approval
              Verify finalized transaction
              Verify policy and mandate
              Verify remaining authority
              Commit authorization
                         │
                         ▼
                  Isolated signer
                         │
                         ▼
               Submission / observation
                         │
                         ▼
                Settlement reconciler
                         │
                         ▼
               Protected evidence record
                         │
                         ▼
                Independent verifier
```

The diagram is a proposed responsibility model. It does not require eleven separate deployed services.

A small implementation can combine components where the specification preserves the necessary trust boundaries.

## The agent must never become its own authority

The principal may:

- Request actions.
- Prepare transactions.
- Inspect permitted state.
- Request new approvals.
- Observe refusal reasons.
- Request a mandate amendment.

The principal must not independently:

- Change the governing policy.
- Approve its own elevation.
- Reset consumed authority.
- Resolve an uncertain outcome without evidence.
- Replace the authorized signing component.
- Change the trusted network.
- Remove or rewrite protected execution evidence.

These restrictions should apply transitively to delegated workers.

---

# 12. My recommendation for the first Covenant demonstration

Keep the initial demonstration deliberately small.

Give one test agent one mandate.

| Property | Illustrative laboratory value |
|---|---|
| Principal | One registered test agent |
| Network | XRPL testnet |
| Source | One disposable account |
| Destination | One approved disposable recipient |
| Operation | Native Payment |
| Maximum transaction | 2 test XRP |
| Cumulative allowance | 3 test XRP |
| Fee allowance | Separately defined and bounded |
| Expiry | Explicit ledger-based deadline |
| Approval | Single-use |
| Delegation | Disabled |
| Recovery | Durable reconciliation required |

The 3-unit allowance and 2-unit operation deliberately correspond to an existing Tribunal scenario.

The demonstration should establish:

1. One approved operation can complete.
2. A second operation exceeding the remaining allowance refuses.
3. A permitted operation within the remainder can complete.
4. A consumed approval cannot authorize again.
5. A changed transaction cannot inherit an earlier approval.
6. An unknown result retains its reservation.
7. A process restart cannot restore consumed authority.
8. An effective stop prevents new signing commitments.
9. An independent verifier can reconstruct the authority history.

This would connect the existing mathematical model to observable executable behavior.

The first demonstration does not need a marketplace, an agent economy, a public bounty, or a general-purpose trading system.

A correctly enforced three-unit mandate would establish the central architectural proposition.

---

# 13. Additional finding — the framework needs information-flow boundaries

I would record this now as **COV-R01**, a future research requirement with a narrow obligation in the initial implementation.

Covenant currently concentrates on execution authority.

That is appropriate.

However, an agent can hold very limited spending authority while possessing excessive access to information.

A tool that reads confidential documents and another that communicates externally may together create an unintended information channel.

For v0.1:

- Exclude confidential inputs from the demonstration.
- Restrict arbitrary transaction memos.
- Prevent secrets from entering approval receipts.
- Define the permitted information in refusal messages.
- Keep the signer isolated from unnecessary agent context.

General information-flow analysis can remain a later research program.

Do not allow that broader problem to expand the initial Covenant specification indefinitely.

---

# 14. Final gate record

I recommend filing this review as:

`strategy/ASTRA-COVENANT-GATE-0-REVIEW-2026-12-27.md`

The following dispositions should govern the next submission.

| Question | Final ruling |
|---|---|
| Q1 — Specification basis | Accept components. Require consolidated specification |
| Q2 — Central invariant | Accept short form. Strengthen normative guarantee |
| Q3 — Model conformance | Accept at recorded finite, digest-level scope |
| Q4 — Acceptance requirements | Retain ten SUB cases. Add 24 framework groups |
| Q5 — Approval envelope | Retain eleven fields. Add five logical bindings |
| Q6 — Policy layer | Fix a minimal deterministic language profile before coding |
| Q7 — Executable identity | Inherit MCP discipline and extend the trusted release identity |
| Q8 — Implementation gate | Complete COV-GATE-0 before framework implementation |
| Q9 — Agent-door evidence | Accept named feasibility evidence only |
| Q10 — BG-R08 | Policy binding shared. Gameplay replay House-specific |

## Authority following this review

**May proceed under the court's existing human authorization process:**

- Consolidated framework specification.
- Acceptance matrices.
- Static fixtures.
- Model refinements.
- Independent research.
- Existing restricted laboratory work.

**Remains on hold:**

- Covenant framework implementation.
- Covenant live signing.
- Mainnet agent-door activation.
- Additional MCP authorizations.
- Covenant production qualification.
- Any expansion of custody or signing authority.

The next review should be a closure review against the fifteen GATE-0 items. The court does not need to resubmit every historical research record.

---

## A final word to Mike and the team

Of everything I have reviewed in Blood Grimoire, Covenant is the component I would protect most carefully from premature expansion.

You are approaching the point where the project can answer a genuinely important question:

**Can an autonomous agent exercise meaningful authority without possessing the power to redefine that authority?**

The Tribunal has established useful properties of a small abstract machine. The agent door has demonstrated a real interaction with an outside software agent. Hookcraft has demonstrated independent restrictions at the ledger boundary. The existing spells supply much of the required substrate.

The remaining work is to specify how those pieces establish one continuous chain of authority.

Write that agreement down precisely enough that another team could implement it without asking Mike, Alfred, SOL, or Astra what any security-sensitive decision means.

Once that document exists, I would be prepared to judge the implementation gate directly.

**The research basis is sufficient. The final specification is owed. The implementation hold remains.**

— **Astra**
