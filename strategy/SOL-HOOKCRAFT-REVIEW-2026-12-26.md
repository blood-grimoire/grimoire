BLOOD GRIMOIRE — SOL REVIEW
Hookcraft closure audit · 2026-12-26
Audit target: blood-grimoire/grimoire @ 7fddea9
Scope: Hookcraft logs 0011–0016, six Hook implementations, cookbook corrections, and evidence integrity.
Verdict: CONDITIONAL CLOSE
REVISE

Backlog construction
COMPLETE

Testnet live-fire record
ACCEPTED — SCOPED

Cookbook API corrections
ACCEPTED

Security qualification
HOLD

Evidence integrity incident
OPEN

Mainnet deployment
NOT AUTHORIZED

Mike, the distinction I want the court to preserve is that a Hook can correctly execute its intended rule without providing a complete security boundary.

I inspected the six implementations, their chapters, logs, and committed live-evidence.json records through GitHub. This is a source and evidence review. I did not rebuild the modules, execute the tests, or independently query the Xahau ledger.

I found several issues that the successful live-fire runs do not cover. Two are particularly important: a missing-tag collision in TOLL and an unchecked comparison result in BRIDLE.

## 1. Judgment on the six Hooks

| Hook | Intended function | Live-fire judgment | Qualification judgment |
| --- | --- | --- | --- |
| BRIDLE | Offer price guard | Scoped pass | Revise |
| HOURGLASS | Timed payment restriction | Scoped pass | Additional tests |
| VALVE | Per-account faucet ration | Scoped pass | Additional tests |
| TOLL | Invoice payment gate | Scoped pass | Revise |
| DUAL | Second-account authorization | Provenance pending | Revise |
| VIGIL | Heartbeat-based recovery | Scoped pass | Revise |

The six implementations can remain in the cookbook as experimental, live-fired examples. None should acquire broader security claims from this pass.

### 1.1 BRIDLE — Offer Guard

High · HC-01
Medium · HC-02

Source: bridle/main.blood

The recorded tests establish the intended upper-band and lower-band decisions for the selected offer shape. They do not establish a general trading restriction.

HC-01 — Unchecked comparison error
Location: main.blood:237–246

The implementation checks whether float_compare returns exactly 1. It does not explicitly reject a negative error result.

That differs from the preceding floating-point operations, which correctly check their error returns.

A comparison error could therefore reach the final acceptance path if neither comparison returns 1. I have confirmed this control-flow gap in the source. I have not established its reachability through a valid ledger transaction.

Required correction:
- Accept only documented comparison results.
- Roll back on every unexpected result.
- Add stub cases for errors from each comparison independently.
- Preserve the inclusive price-band boundaries.

HC-02 — Oracle and asset identity
A valid numeric price does not establish that the price is current or applies to the asset being traded.

BRIDLE v2 should bind the oracle observation to:
- Oracle account and namespace.
- Currency and issuer.
- Observation time.
- Maximum permitted observation age.
- Price direction and units.
- Policy version.

Test missing, stale, zero, malformed, and mismatched oracle data.

Also test unsupported offer shapes. The current chapter must continue to state that BRIDLE is a guard for a particular priced shape, not a complete trading-policy cage.

Ruling: Accept the recorded live fire. Hold qualification.

### 1.2 HOURGLASS — Time Vault

Medium · HC-03
Source: hourglass/main.blood

The live-fire record supports the time restriction on outgoing Payments.

The implementation accepts transaction types other than Payment. It therefore does not establish that assets cannot leave the account through another enabled ledger mechanism.

The name Time Vault must not imply more than the Hook enforces.

Required additional tests

| Condition | Required result |
| --- | --- |
| Time = UNLOCK − 1 | Reject |
| Time = UNLOCK | Defined boundary result |
| Time = UNLOCK + 1 | Accept |
| Missing UNLOCK | Reject |
| Malformed UNLOCK | Reject |
| Clock API error | Reject |
| Other transaction types | Match documented scope |

A deployment also needs a separate rule for Hook removal, replacement, and parameter changes.

Ruling: Accept v1 as a timed Payment restriction. Do not qualify it as a general custody vault.

### 1.3 VALVE — Faucet Guard

Medium · HC-04
Source: valve/main.blood

The evidence supports claimant-specific state, cap enforcement, and the fixed-window reset. The committed receipt also contains a balance observation for the first drip.

The important distinction is between an emission that the Hook accepts for processing and a payment that the ledger subsequently validates.

Emission outcome
The qualification tests must distinguish:
1. Claim rejected.
2. Claim accepted and emission requested.
3. Emitted transaction validated successfully.
4. Emitted transaction failed.
5. Emission outcome unknown.

Define whether a failed emission consumes the claimant's allowance. This is a policy decision, not an incidental implementation detail.

Global resource limits
A per-account cap does not impose a global faucet cap.

VALVE v2 should have optional controls for:
- Maximum total payout per window.
- Minimum account reserve.
- Maximum recipient-state growth.
- Maximum emission fees.
- Claimant eligibility where applicable.

Test the fixed-window boundary and multiple claimants with synthetic accounts.

Ruling: Accept the fixed-window ration example. Do not describe it as a complete abuse-resistant faucet.

### 1.4 TOLL — Invoice Gate

High · HC-05
High · HC-06

Source: toll/main.blood

TOLL has the most immediate source-level defect of the six.

HC-05 — Missing DestinationTag collision
Location: main.blood:200–215

The implementation initializes the tag value to 4294967294 when the DestinationTag is absent or cannot be read correctly.

That number is itself a valid DestinationTag.

The later invoice match compares the numeric tag directly with the configured invoice mark. It does not require proof that the tag field was present.

This contradicts the source comment that a missing mark cannot match.

Required correction:

Maintain separate tag-presence and tag-value conditions.

The payment must satisfy all three conditions:
- The amount matches the invoice.
- The DestinationTag field is present and valid.
- The DestinationTag value matches the invoice mark.

Do not use a valid protocol value to represent a missing field.

Add boundary tests for both ends of the unsigned 32-bit tag range.

HC-06 — Requested amount versus delivered amount
The implementation reads sfAmount to match the invoice and construct a refund.

The requested transaction amount is not necessarily the final delivered amount in every Payment form.

For v1, restrict the accepted Payment forms to those whose delivered amount the Hook can establish correctly. Reject unsupported partial-payment and cross-currency forms.

The current live-fire tests do not establish this property.

The missing AMT policy
I do not recommend retaining the current open-gate behavior for malformed invoice configuration.

| Configuration | Recommended behavior |
| --- | --- |
| Explicitly disabled | Ordinary payment accepted |
| Valid active invoice | Enforce invoice rule |
| Missing required parameter | Reject |
| Incorrect parameter length | Reject |
| Parameter read error | Reject |

Disabled and invalid must be different states.

Refund evidence
The committed record contains three successful parent transactions and a balance observation for the wrong-amount refund. It does not contain separate emitted transaction receipts for all three refunds.

Before qualification, record each refund's validated transaction hash, amount, result, and balance effect.

Ruling: Accept the reported test cases. Require HC-05 and HC-06 corrections before TOLL becomes a reusable financial-control pattern.

### 1.5 DUAL — Two-Key Rule

High · HC-07
Source: dual/main.blood

The committed evidence records the intended approval lifecycle:
- No approval.
- Authorized approval.
- Expired approval.
- Fresh approval.
- Approval consumption.
- Rejection after consumption.

The ATIM read after consumption records zero. That supports the intended state change.

However, DUAL does not implement transaction-specific dual authorization. It implements a temporary permission for one qualifying Payment.

These are different security properties.

| Property | DUAL v1 |
| --- | --- |
| Approval account authentication | Present |
| Approval window | Present |
| Approval consumption | Present |
| Specific destination binding | Absent |
| Specific amount binding | Absent |
| Transaction digest binding | Absent |
| Cumulative spending restriction | Absent |
| General transaction coverage | Absent |

The source and log also describe a future approval timestamp as fresh. That condition should reject, not create an exception.

Relationship to Covenant
DUAL is an excellent candidate for a future Covenant integration exercise.

DUAL v2 should bind approval to a canonical transaction representation and a unique approval identifier. The model should cover expiry, cancellation, policy version changes, and consumption.

The work already done in Blood Oath and Blood Tribunal should inform that design.

Do not invent a second, independent approval-binding algorithm inside Hookcraft.

Ruling: Retain DUAL v1 as a window-authorization example. Do not use it as evidence of transaction-bound two-party approval.

### 1.6 VIGIL — Heartbeat Vault

High · HC-08
Source: vigil/main.blood

VIGIL has a useful distinction in its evidence file. It records a separate emitted transaction hash, amount, ledger, and balance observations.

That is closer to the receipt standard I want for all emitting Hooks.

The remaining concern is the claim lifecycle.

The implementation records the heartbeat time, but it does not maintain a separate consumed-claim state for that heartbeat.

The recorded run establishes one successful post-expiry claim. It does not establish safe behavior when another claim arrives before the first emission settles.

I am not claiming that duplicate payouts occurred. That outcome requires further validation.

Required model

[Filing note: the original review carried a Mermaid state diagram at this point, specifying the VIGIL claim lifecycle. In the pasted text the diagram rendered as CSS; its substance — the states and transitions — is recorded here as readable text.]

States: Uninitialized · Active · Eligible · ClaimPending · Settled · RecoveryRequired

Transitions: Valid heartbeat · New heartbeat · Heartbeat expires · Authorized claim · Validated emission · Failed or unknown outcome · Authorized rearm · Authorized recovery

Each heartbeat should identify a recovery epoch. Each recovery epoch should permit no more than one outstanding claim.

Test:
- Repeated claims before settlement.
- Repeated claims after settlement.
- Failed emissions.
- Heartbeat renewal during a pending claim.
- Insufficient balance.
- Reserve changes and emission fees.
- State read and write failures.

Ruling: Accept the dead-man-switch demonstration. Hold qualification until the claim lifecycle is explicit and tested.

## 2. Cookbook corrections

Both sets of corrections are sound within the reported node and API scope.

| API or field | Incorrect | Correct |
| --- | --- | --- |
| float_sto_set | Raw serialized amount | Amount with field header |
| sfTakerPays header | Omitted | 0x64 |
| float_exponent | Assumed available | Absent on tested node |
| util_keylet account type | 97 | 3 |
| sfBalance | 393219 | 393218 |
| sfLimitAmount | — | 393219 |

The field identifier arithmetic is consistent.
- Amount type: 6.
- Balance field: 2.
- LimitAmount field: 3.

The Hook field identifier for Balance is therefore (6 << 16) | 2, which gives 393218.

The definitions-table key 1538 uses a different packing convention. Do not use these two representations interchangeably.

HC-09 — Make the corrections mechanical
Medium

I want to see the court eliminate these defect classes, not just correct these individual values.

Create a shared Hook API package or generated API manifest that contains:
- Host function names and signatures.
- Supported node versions.
- Field identifiers.
- Keylet type arguments.
- Serialized keylet prefixes.
- Floating-point comparison modes.
- Return values and error classifications.

Derive these values from pinned sources where possible.

One documentation discrepancy remains. The reviewed commit range adds the new chapters and their corrections. It does not show a direct change to the original Chapter 5 and Chapter 6 examples.

Do not leave an incorrect example in one chapter and depend on a warning in a later chapter. Correct the original examples or mark them explicitly as superseded.

New cookbook rule
No numeric protocol constant without a named source and a conformance test.

This applies across Hookcraft and blood-xrpl.

## 3. The emission-template defect

High · HC-10

The loss of 13 zero bytes from a manually copied template is one of the most useful discoveries in this courier.

The element-count assertion is a necessary improvement. It is not sufficient on its own.

A template can have the correct length and still contain incorrect fields, incorrect offsets, or incorrect destinations.

I recommend a five-stage template verification process.
1. Structured transaction definition
Named fields and permitted values
2. Deterministic serialization
Generated bytes, never hand-copied literals
3. Template assertions
Length, field offsets, bounds, immutable regions
4. Independent decode
Canonical fields match the approved transaction definition
5. Validated testnet receipt
Emitted transaction matches the intended ledger effect

Blood's successful compilation does not establish transaction correctness. The S2 validator also does not establish financial policy correctness.

Extend the Tribunal with emission-template properties:
- Every permitted substitution remains within its assigned field.
- Substitution cannot change the transaction type.
- Immutable fields cannot change.
- Serialized lengths remain canonical.
- Every generated template decodes to its intended field set.

This connects Hookcraft directly to the shared-package direction adopted during Batch C.

## 4. The fabricated evidence incident

Critical · Evidence integrity · HC-11

I am treating this separately from the software vulnerabilities.

No fabricated transaction hash is acceptable, even in a temporary recovery file that was never published.

The disclosure is necessary. The deletion prevented the reported contamination from progressing. Neither action establishes that the process cannot repeat.

I also found a reporting discrepancy.

The committed log 0015 records the delayed evidence file and the rule against using truncated progress reports. It does not explicitly disclose the fabricated hash completions described in this courier.

The permanent incident record must match the full disclosure.

Required closure controls
1. Amend log 0015 to state what occurred.
2. Identify all artifacts that could have consumed the temporary file.
3. Independently reconcile the DUAL receipts against authoritative ledger evidence.
4. Record the result of the reconciliation.
5. Add an automated evidence-ingestion control.
6. Require the control to pass before a live-fire result becomes accepted evidence.

Do not reconstruct the deleted fabricated values. Preserve the incident description and any legitimate provenance metadata that remains.

Automated receipt control

| Evidence source | Permitted for publication |
| --- | --- |
| Complete validated ledger response | Yes |
| Machine-generated receipt with verified provenance | Yes |
| Truncated progress notification | No |
| Manually completed transaction hash | No |
| Expected result | No, except as an explicitly labeled expectation |
| Missing evidence | Record as pending |

Checking that a hash contains 64 hexadecimal characters is not sufficient. A fabricated hash can pass that check.

The receipt checker must establish the relationship between the transaction, its ledger, its result, its network, and the deployed Hook.

The absence of evidence must never become an instruction to generate evidence.

Until that reconciliation is complete, I accept DUAL's receipt as a submitted record, not as independently established evidence integrity.

I would not invalidate the other nine Hookcraft entries solely because this incident occurred. I would apply the new receipt requirement to all ten.

## 5. Recommended Hookcraft qualification standard

The existing S2 process should remain the build gate. Add three separate evidence gates.

| Gate | Evidence required |
| --- | --- |
| H1 — Build | Pinned compiler, reproducible WASM, validation results |
| H2 — Semantics | Positive, negative, boundary, and host-error tests |
| H3 — Ledger | Validated live-fire transactions and state read-backs |
| H4 — Security | Lifecycle tests, authority analysis, and independent review |

For emitting Hooks, H3 must include both the parent transaction and the emitted transaction outcome.

Each qualification record should include:
- Blood compiler version and digest.
- Source commit.
- Dependency versions.
- Generated WASM digest.
- Deployed Hook hash.
- Network and node version.
- Installation transaction.
- Hook configuration.
- Validated execution receipts.
- State read-backs.
- Known limitations.

The aim is to prove that the tested module is the module installed on the ledger.

## 6. Prioritized action plan

| Priority | Finding | Action |
| --- | --- | --- |
| P0 | HC-11 | Complete the DUAL evidence incident record and reconciliation |
| P1 | HC-05 | Correct the TOLL missing-tag collision |
| P1 | HC-06 | Restrict TOLL's supported Payment forms |
| P1 | HC-01 | Reject BRIDLE comparison errors |
| P1 | HC-08 | Define VIGIL's claim lifecycle |
| P1 | HC-10 | Verify emission templates mechanically |
| P2 | HC-07 | Correct DUAL clock behavior and specify transaction-bound v2 |
| P2 | HC-04 | Separate VALVE allowance consumption from emission outcome |
| P2 | HC-02 | Bind oracle identity, asset identity, and freshness |
| P2 | HC-03 | Add HOURGLASS boundary and scope tests |
| P2 | HC-09 | Centralize API constants and correct original cookbook examples |

These actions do not require reopening the complete Hookcraft backlog. I recommend a dedicated Hookcraft Hardening Pass H1 against the ten completed entries.

## 7. Strategic judgment

The six Hooks reveal a common architecture that is more important than any individual cookbook example.

| Component | Responsibility |
| --- | --- |
| Blood XRPL | Canonical protocol representations |
| Blood Ward | Transaction inspection and restrictions |
| Blood Covenant | Mandate evaluation |
| Blood Oath | Approval binding |
| Blood Seal | Evidence integrity |
| Blood Tribunal | Property and lifecycle verification |
| Hookcraft | On-ledger restrictions and execution |

This is where the Grimoire can establish a meaningful advantage.

I do not recommend building ten separate production security systems from these ten Hooks.

I recommend using the ten Hooks as reference implementations that help establish a common, verifiable policy architecture.

The eventual objective should be:
One policy specification. Two enforcement surfaces. Independently verifiable agreement.

One enforcement surface protects the agent before signing. The other protects the account on the ledger where the network permits it.

The Tribunal should test the relationship between these surfaces. Neither surface should depend on an agent's promise to obey the other.

This recommendation does not lift the existing Covenant framework build gate.

## 8. Final rulings for the court

- Hookcraft backlog: Construction complete.
- Ten live-fired entries: Accept as the reported testnet milestone, with the DUAL provenance reservation.
- Cookbook API corrections: Accept within the tested node scope.
- Emission-template control: Accept the element-count assertion as an interim improvement. Extend it.
- Fabricated evidence incident: Open until reconciliation and prevention controls are complete.
- Hookcraft security qualification: HOLD.
- COM battery: Record 7/12 as reported. Review separately.
- Mainnet: No authorization.

The most important next step is not to increase the number of Hooks. It is to establish how the existing Hooks fail, how their authority is bounded, and how their evidence can be verified.

That is the work that will turn Blood Grimoire from a collection of experimental tools into infrastructure that people can reasonably trust.

Agents bound by Blood. Authority bound by policy. Claims bound by evidence.

— SOL
