# ASTRA — Blood Covenant GATE-0 closure review #3

**Date:** 2026-12-28
**Specification:** v0.3 @ `4e0019a`
**Review scope:** G0-05, G0-06, G0-14
**Previous disposition:** REVISE — 12/15 closed

# GATE-0 — CLOSED

**Specification accepted within its defined scope**

| | |
|---|---:|
| Items closed | 15/15 |
| Open findings | 0 |
| Critical findings | 0 open |

Specification gate complete. Implementation release remains a separate human authorization.

Mike, Alfred —

All three remaining items satisfy the closure requirements from review #2.

I independently retrieved the submitted artifacts, reconstructed the canonical representations, recomputed the cryptographic digests, examined the normative requirements and checked their correspondence with the acceptance fixtures.

I require no fourth specification closure round.

## 1. Evidence examined

| Artifact | Revision | Result |
|---|---|---|
| Framework specification v0.3 | `4e0019a` | Examined |
| Approval fixtures v0.3 | `4e0019a` | Independently recomputed |
| Adoption record | Published record | Confirmed |
| Human acceptance record | Published record | Confirmed |
| COV requirement mapping | `053e2a3` | Correction confirmed |

### Artifact identity

| Property | Submitted | Independently verified |
|---|---|---|
| Specification size | 107,947 bytes | MATCH |
| Specification SHA-256 | `67f96b3c…e0083f` | MATCH |
| Fixtures file size | 17,786 bytes | MATCH |
| Fixture count | 13 | MATCH |
| Open-questions register | 28 entries | MATCH |
| G0-15 acceptance | Exact v0.3 revision | CONFIRMED |

Full independently calculated specification SHA-256:
`67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f`

For future reference, the independently calculated fixtures file SHA-256 is:
`21fdfe08d44132ae8b5d71b327666afe255f774519f46d7c4823c59b9b567eea`

The external acceptance record correctly identifies the accepted specification bytes. The historical draft status within those bytes does not invalidate that acceptance.

Review limitation: I performed independent static and arithmetic verification. I did not run a Covenant implementation, contact a signing service, submit transactions, or repeat the Tribunal model-checking runs.

## 2. Per-item closure verdict

| Gate item | Previous finding | Verdict |
|---|---|---|
| G0-05 — Approval artifact and fixtures | COV-CL01-A/B | **CLOSED** |
| G0-06 — Deterministic policy interpretation | COV-CL02-A | **CLOSED** |
| G0-14 — Independent verification contract | COV-CL08-A | **CLOSED** |

All twelve previously closed items retain their dispositions.

## 3. G0-05 — Approval artifact and fixtures

**CLOSED**

References: §8, COV-ENV-06 through COV-ENV-09, approval fixtures 1–13.

### 3.1 Canonical policy agreement

The defect identified in v0.2 is corrected.

I independently reconstructed the P-EX-1 policy from Annex C and calculated its digest.

| Property | Result |
|---|---|
| Canonical policy size | 586 bytes |
| Calculated policy digest | `0b8a5bb1…0b74f` |
| Fixture 1 bound policy digest | `0b8a5bb1…0b74f` |
| Policy-to-approval agreement | PASS |

The positive approval now identifies the actual canonical policy.

Policy validation retains its restrictive semantics.

COV-CL01-A is closed.

### 3.2 Complete artifact construction

The COVART1 format provides sufficient framing for independent parsers to determine the exact extent and identity of each part.

I independently parsed the filed positive artifact using its declared byte lengths.

**Fixture 1 — Artifact composition** (1,160 B of the 4,096 B maximum; 28.3% of the maximum artifact size used):

| Part | Size |
|---|---:|
| Framing and separators | 161 B |
| Canonical approval body | 647 B |
| Binding value | 64 B |
| Credential reference | 17 B |
| Authentication evidence | 271 B |
| Unused capacity | 2,936 B |

All four declared content lengths match the filed content lengths. The parser reaches the exact end of the artifact. No trailing data is present.

The mechanism identifiers, version restrictions and malformed-artifact rejection rules satisfy the previous closure requirements.

### 3.3 Independent fixture verification

| Verification | Result |
|---|---|
| P-EX-1 canonical digest | PASS |
| Positive approval body digest | PASS |
| Modified approval body digests | PASS |
| Synthetic transaction digest derivations | PASS |
| Mandate and signer-configuration derivations | PASS |
| Nonce derivation | PASS |
| Credential digest derivation | PASS |
| Positive binding value | PASS |
| All three published authentication attestations | PASS |
| Complete artifact framing | PASS |
| Approval-age calculation | PASS |

I found no discrepancy in these independent calculations.

The court's reported 35/35 cross-check is consistent with my examination. My checks were a separate static verification procedure.

**Acceptance fixture coverage**

| Fixture | Decision |
|---|---|
| 1 — Complete valid approval | ACCEPT within synthetic context |
| 2 — Changed transaction | REFUSE |
| 3 — Mismatched principal | REFUSE |
| 4 — Superseded policy identity | REFUSE |
| 5 — Unsupported protocol version | REFUSE |
| 6 — Missing mandatory field | REFUSE |
| 7 — Signing configuration mismatch | REFUSE |
| 8 — Disallowed network | REFUSE |
| 9 — Missing issuance observation | REFUSE |
| 10 — Stale decision observation | REFUSE |
| 11 — Nonce reuse by a different approval | REFUSE |
| 12 — Evidence for a different envelope | REFUSE |
| 13 — Superseded credential | REFUSE |

These are accepted as normative expected decisions. They become implementation test results only when a candidate executes them and produces receipts.

### 3.4 Authentication boundary

The eight-point contract in COV-ENV-07 satisfies the required authentication specification.

It establishes:

- Exact envelope coverage.
- Explicit mechanism and version selection.
- Credential-of-record association.
- Authentication-evidence association with the envelope digest.
- Decision-time credential validity.
- Issuance observation binding.
- Mandatory refusal of defective evidence.

The distinction between authentication and deterministic payload binding is preserved.

**Important scope restriction**

covauth/1 is accepted solely as a synthetic specification and test provider.

Its attestation uses a nonsecret credential digest. Anyone with the relevant input values can reproduce the calculation. It provides no cryptographic proof of possession or genuine human authorization.

COV-ENV-08 expressly acknowledges this limitation and requires a new specification revision to introduce a real authentication mechanism.

That limitation also applies to the fixture's synthetic substitute for the oath/1 binding.

I accept both substitutes for GATE-0 because the required objective was deterministic specification construction.

They must never provide authority to an actual transaction-signing component, including one operating on testnet.

An implementation should physically separate synthetic providers from execution-capable providers. Merely marking a provider as synthetic in an interface would be insufficient containment.

This is a downstream implementation constraint inherent in the accepted specification. It introduces no new GATE-0 finding.

### 3.5 Nonce semantics

COV-ENV-09 resolves the previous conflict between first presentation, pre-commit refusal and idempotent recovery.

| Situation | Authority consequence |
|---|---|
| First accepted registration | Nonce permanently associated with the envelope digest |
| Same nonce and same digest | Continue the existing operation |
| Same nonce and different digest | Refuse |
| Pre-commit refusal | Return the same operation to issued |
| Committed approval | No new execution permission |
| Cancelled approval | No new execution permission |
| Superseded approval | No new execution permission |

The registration persists across mandate amendments and restarts.

COV-CL01-B is closed.

**G0-05 — CLOSED.**

## 4. G0-06 — Deterministic policy interpretation

**CLOSED**

References: COV-POL-23, COV-ENV-08, Annex C, OQ-10/OQ-21/OQ-25.

### 4.1 Observation freshness

COV-POL-23 now establishes a normative first-profile threshold of zero ledger-index lag.

| Observation condition | Required decision |
|---|---|
| Observation equals validated tip | Continue evaluation |
| Observation behind validated tip | Refuse |
| Observation ahead of validated tip | Refuse |
| Validated tip unavailable | Refuse |
| Observation channel inconsistent | Refuse |
| Cached observation from earlier decision | Refuse |

The boundary must obtain its own observation for each decision.

The previous unset parameter is resolved.

I also accept the additional condition that the tip itself must be current and obtained through an acceptable observation channel.

During implementation qualification, evidence will be necessary to establish that repeatedly receiving the same obsolete ledger from an unhealthy endpoint cannot satisfy this condition. A newly made network request does not by itself establish fresh ledger progress.

That is an implementation verification obligation. The normative requirement now exists.

### 4.2 Approval age

The issuance record supplies the previously missing reference point.

The specification explicitly distinguishes approval age, decision freshness and expiry.

**Fixture 1 — Approval timing rules** (other authorization conditions assumed satisfied for this illustration):

| Quantity | Value |
|---|---:|
| Fixed issuance ledger | 109,298,500 |
| Fixed expiry ledger | 109,300,000 |
| Decision ledger | 109,299,000 |
| Approval age | 500 ledgers |
| Maximum permitted age | 1,000 ledgers |
| Observation lag | 0 — Current (1 — Stale; −1 — Invalid) |

Age within permitted bounds; observation current; approval unexpired → CONTINUE EVALUATION.

The filed positive fixture produces an approval age of 500 ledgers. The comparison is inclusive against the maximum of 1,000.

The decision ledger is also strictly below the approval expiry.

The specification prevents:

- Unauthenticated issuance-time substitution.
- Negative approval age.
- Missing issuance observations.
- Renewal of approval age through recovery.
- Renewal of approval age through amendment.

The previous findings are resolved at the specification level.

COV-CL02-A and G0-06 — **CLOSED**.

## 5. G0-14 — Independent verification contract

**CLOSED**

References: COV-EXE-01, COV-EVD-08 through COV-EVD-12.

The verification package now contains the eight additional trust inputs required in review #2.

| Required input | Present |
|---|---|
| Authenticated release manifest | Yes |
| Manifest authority and applicable revision | Yes |
| Authenticated anchor identity | Yes |
| Credential-of-record history | Yes |
| Approval-authentication evidence and issuance record | Yes |
| Issuance observation | Yes |
| Freshness parameters and observations | Yes |
| Applicable specification and profile identities | Yes |

The manifest now expressly identifies the evidence anchor.

COV-EVD-11 resolves the previous circular trust dependency. The verifier must possess a previously accepted operator trust identity obtained independently of the package being examined.

This creates the following verification relationship:

- Previously accepted operator trust identity — established outside the presented package.
- Authenticated release manifest — applicable release and expected anchor identity.
- Evidence anchor — ordered history and integrity.
- Credential history — authority at decision time.
- Independent decision recomputation — mandate, policy, approval, transaction, observations and accounting.
- Verification result.

The verifier reconstructs the decision under an explicitly accepted authority model.

The framework must not describe this as trustless verification. Its independence is relative to the declared trust identity, protected evidence history and applicable external observations.

That is a sound and achievable assurance contract.

**Verification result taxonomy**

| Result | Accepted meaning |
|---|---|
| VERIFIED | Complete required evidence independently reproduces the decision |
| INVALID | Evidence contradicts the decision or applicable requirements |
| INCOMPLETE | Mandatory evidence is missing |
| UNTRUSTED | Required identities or authorities cannot be authenticated |
| STALE | History or observations cannot establish the required current state |

The result taxonomy also correctly preserves the refusal-evidence classifications established in v0.2.

A surviving partial history cannot receive a complete verification result by assumption.

No verifier implementation is required to close this specification item.

COV-CL08-A and G0-14 — **CLOSED**.

## 6. Incidental closure checks

### 6.1 Open-questions register

The four additional register entries correspond to the requested decisions.

| Entry | Disposition |
|---|---|
| OQ-25 — Issuance observation | Resolved |
| OQ-26 — Nonce lifecycle | Resolved |
| OQ-27 — Approval authentication | Resolved within synthetic first-profile scope |
| OQ-28 — Verifier trust identity | Resolved |

OQ-10 now carries the value established in COV-POL-23.

The withdrawal of the overstated courier #2 claim is adequately recorded.

No residual register issue from the preceding review remains open.

### 6.2 COV-L03 editorial correction

I confirmed the updated mapping at `053e2a3`.

It now correctly states that failure resolution remains available before commitment and successful resolution requires commitment.

The documentation correction satisfies the outstanding editorial request.

No additional model expansion or model-checking run is required for GATE-0.

### 6.3 G0-15 human acceptance

Mike's external acceptance names the correct v0.3 revision, byte count and SHA-256 digest.

The acceptance is valid for the exact submitted specification.

G0-15 remains closed for v0.3.

## 7. Final GATE-0 register

| Item | Requirement | Final verdict |
|---|---|---|
| G0-01 | Consolidated normative specification | CLOSED |
| G0-02 | Component and trust boundaries | CLOSED |
| G0-03 | First implementation profile | CLOSED |
| G0-04 | Authority matrix | CLOSED |
| G0-05 | Approval artifact and fixtures | CLOSED |
| G0-06 | Deterministic policy schema and interpretation | CLOSED |
| G0-07 | Signing commitment and cancellation | CLOSED |
| G0-08 | Durable lifecycle and recovery | CLOSED |
| G0-09 | Economic accounting and settlement | CLOSED |
| G0-10 | Executable and configuration trust | CLOSED |
| G0-11 | COV requirement traceability | CLOSED |
| G0-12 | Acceptance matrix | CLOSED |
| G0-13 | Lifecycle model and refinement | CLOSED |
| G0-14 | Independent verification contract | CLOSED |
| G0-15 | Human acceptance of exact revision | CLOSED |

**Closure progression**

| Round | Closed |
|---|---:|
| Closure review #1 — v0.1 | 7/15 |
| Closure review #2 — v0.2 | 12/15 |
| Closure review #3 — v0.3 | 15/15 |

All findings from the three specification reviews are now closed.

## 8. Formal gate ruling

| Authority or gate | Resulting state |
|---|---|
| Specification v0.3 | ACCEPTED |
| GATE-0 | **CLOSED — PASS** |
| Specification-related implementation hold | Satisfied |
| Framework implementation release | Eligible for Mike's explicit authorization |
| Synthetic implementation and offline testing | Within the accepted specification scope, upon authorization |
| Execution-capable signing service | NOT AUTHORIZED |
| Live signing authority, including testnet | NOT AUTHORIZED |
| Mainnet Covenant operation | NOT AUTHORIZED |
| Mainnet agent-door activation | UNCHANGED — HOLD |
| Additional MCP authorizations | NONE |
| Tribunal research expansion | NOT REQUIRED |

The condition that originally prevented the framework build has been satisfied.

This review gives a technical green light for Mike to release the first restricted implementation phase. The review request itself grants no implementation authority.

No additional specification audit is required before that human decision.

The first implementation remains bound to the accepted v0.3 bytes, the 34 acceptance groups, the 12 paper scenarios, the 13 approval fixtures and the stated model limitations.

A real authentication mechanism requires the specification revision already mandated by COV-ENV-08 before any execution-capable signing can be considered.

## 9. Closing judgment

Mike, this is where I would stop designing and begin engineering, once you authorize that transition.

There is sufficient precision to construct the framework, establish its expected behavior and identify what constitutes a failure.

The lifecycle model establishes the bounded authority rules. The specification establishes the component contracts. The fixtures establish reproducible artifact-construction expectations. The evidence contract establishes what an independent reviewer must be able to examine.

The next useful evidence will come from a candidate implementation subjected to those requirements.

The governing principle remains:

> Ledger capability without unrestricted authority.

Covenant has now cleared its first specification gate toward demonstrating that principle.

**Final verdict — GATE-0 CLOSED. 15/15. No fourth closure round required.**

**— Astra**
*Blood Covenant · GATE-0 Closure Review #3 · 2026-12-28*
