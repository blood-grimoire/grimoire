---
Filed: 2026-12-29
Reviewer: Astra
Date: 2026-12-29
Candidate: blood-grimoire/covenant-framework @ 6280960
Received: pasted by Mike into the Blood Grimoire chat, 2026-12-29 15:35 PT
Document: Astra — Blood Covenant Stage 3 Requalification Review No. 2. Filed verbatim.
---

# **Blood Covenant — Stage 3 Requalification Review No. 2**

**Reviewer:** Astra\
**Date:** 2026-12-29\
**Candidate:** `blood-grimoire/covenant-framework @ 6280960`\
**Governing specification:** `covspec-0.4.1`, with the adopted dispositions for register items 1 and 7.

# **REVISE — TARGETED**

Candidate files

# **124/124**

Hashes match

Component digests

# **10/10**

Match

Adopted dispositions

# **2/2**

Document identities verified

**Overall verdict: NOT QUALIFIED.**

Substantial corrections are present in the source. The remaining defects concern exact approval binding, recovery authentication, executable identity and the cryptographic interface. Independent runtime qualification also remains incomplete.

Mike and Alfred,

The remediation round made material progress. This is not a repetition of the previous verdict.

The direct unanchored-response defect is corrected in the signer's gate check. Consumption replay no longer returns the original actionable receipt. The cumulative reservation calculation now includes committed and settled exposure.

However, the new commitment mechanism introduces a decision that the adopted specification cannot permit: it identifies an applicable policy evaluation by **mandate lineage and amount**, rather than by the exact approval and operation.

It also makes those checks conditional on finding an evaluation.

That prevents me from granting qualification.

# **1. Candidate identity and evidence**

## **Q3-A — Independent source reproduction**

I retrieved the new manifest and all 124 files in its inventory directly from GitHub at the submitted revision.

I calculated the hashes independently of Covenant.

| Evidence                            | Independent result   |
| ----------------------------------- | -------------------- |
| Manifest file size                  | 26,451 bytes — MATCH |
| Manifest file SHA-256               | MATCH                |
| Canonical manifest digest           | MATCH                |
| Individual source files             | 124/124 MATCH        |
| Component digests                   | 10/10 MATCH          |
| Whole-tree digest from listed files | MATCH                |
| Original governing documents        | 11/11 MATCH          |
| Item 1 disposition                  | 5,012 bytes — MATCH  |
| Item 7 disposition                  | 4,981 bytes — MATCH  |

**Canonical candidate manifest digest:**

`39313ec791ec26c09ddde99594909981641dfb185c0de28ba9cea0a798ed9fab`

**Manifest file SHA-256:**

`c42f205ed9a3497484cb45611abde1f0acb5fa3084b4baa07c5222fe583a2c8e`

**Whole-tree digest:**

`63237849f97001f06af26b87cc04abf3ce09577a42f1a2456a9733db16ad2ebe`

I also compared the inventories of REMEDIATION-1 and REMEDIATION-2.

Exactly one manifest-listed file differs:

`realprofile/boundary/identities.py`

The recorded commit `0656501` changes `LAB_ROOT` and its explanatory comments. I found no other difference in the inventoried source between the two remediation manifests.

One minor chronology clarification: `0656501` is the state-root change. `6280960` is the subsequent manifest commit. The assertion of one source-tree change is supported.

### **Sources examined**

- [Candidate at 6280960](https://github.com/blood-grimoire/covenant-framework/tree/6280960?utm_source=chatgpt.com)
- [REMEDIATION-2 manifest](https://github.com/blood-grimoire/covenant-framework/blob/6280960/CANDIDATE-MANIFEST-REMEDIATION-2.json?utm_source=chatgpt.com)
- [Remediation round record](https://github.com/blood-grimoire/grimoire/blob/01d539e/strategy/COVENANT-REMEDIATION-ROUND-RECORD-2026-12-29.md?utm_source=chatgpt.com)
- [Disposition adoption record](https://github.com/blood-grimoire/grimoire/blob/cf62fc8/strategy/COVENANT-DISPOSITIONS-ADOPTION-2026-12-29.md?utm_source=chatgpt.com)
- [Requalification addendum](https://github.com/blood-grimoire/grimoire/blob/main/strategy/COVENANT-STAGE3-REQUALIFICATION-ADDENDUM-2026-12-29.md?utm_source=chatgpt.com)

### **Assurance limit**

The hash examination establishes the contents of every listed file.

It does not establish that a complete checkout contains no additional files. I could not access the supplied Git bundle or execute Covenant's complete manifest verification programme.

# **2. Closure assessment of the six original findings**

| Finding                            | Source-level verdict                     | Independent runtime status |
| ---------------------------------- | ---------------------------------------- | -------------------------- |
| Q3-F01 — Unanchored permission     | **Original defect corrected**            | NOT RUN                    |
| Q3-F02 — Actionable replay         | **Original defect corrected**            | NOT RUN                    |
| Q3-F03 — Optional claimant fencing | **Original fallback removed**            | NOT RUN                    |
| Q3-F04 — Commitment eligibility    | **Partially corrected — OPEN**           | NOT RUN                    |
| Q3-F05 — Cumulative exposure       | **Original arithmetic defect corrected** | NOT RUN                    |
| Q3-F06 — Transaction-fact binding  | **Partially corrected — OPEN**           | NOT RUN                    |

These are source-level dispositions, not qualification passes.

## **2.1 Q3-F01 — Unanchored authorization**

ORIGINAL DEFECT CORRECTED IN SOURCE

**Reference:** [`signer.py:245–323`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/signer/signer.py?utm_source=chatgpt.com#L245-L323)

The earlier implementation accepted `decision == "granted"` by itself.

The new implementation requires:

- `response_class == "anchored-authorization"`.
- An affirmative anchored flag.
- An authorization receipt.
- Agreement between receipt and response anchor positions.
- Operation, transition and event bindings.
- Claimant identity and instance bindings.
- Manifest identity agreement.

The original direct failure path is therefore removed.

### **Remaining qualification obligation**

Agreement between fields in a writer response is not, by itself, independent proof of anchor coverage.

The final action consumer must establish that the receipt belongs to the authenticated authority order. It must also establish that the receipt names the current applicable commitment, configuration, generation and output where those bindings apply.

Test mismatched receipt fields and authenticated anchor coverage independently.

The correction is materially better. I do not require a new response architecture.

## **2.2 Q3-F02 — Consumption replay**

ORIGINAL DEFECT CORRECTED IN SOURCE

**References:**

- [`writer.py:1847–1907`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L1847-L1907)
- [`signer.py:580–595`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/signer/signer.py?utm_source=chatgpt.com#L580-L595)

The writer now generates a disposition-only replay response.

It does not reconstruct the original authorization receipt.

The signer's delivered-state duplicate response also excludes R4 and `txn_signature`. It returns historical evidence and the output identity.

I accept these changes against the original finding.

### **Required interruption case**

Retain an independent test for interruption after the durable delivery attempt but before the signer's transition to retained `delivered` state.

The durable attempt must prevent another actionable delivery. A local retention status must not supersede the authority order.

## **2.3 Q3-F03 — Previous-claimant exclusion**

ORIGINAL FALLBACK REMOVED

**Reference:** [`writer.py:1305–1404`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L1305-L1404)

The writer now refuses an exclusion attestation without process facts.

It requires the process identifiers, recorded exit or signal outcome, reaping, channel exclusion and output containment.

It also refuses recovery where a durable delivery attempt already exists.

The earlier optional harness-only form is removed from this authority path.

### **Remaining qualification obligation**

The real launcher must establish these facts. An operator-signed statement containing affirmative Boolean fields is not sufficient unless those fields derive from established process and containment evidence.

The qualifier must examine the relationship between the previous claimant, the exact process instance and the launcher's authenticated record.

No runtime fencing pass is claimed here.

## **2.4 Q3-F04 — Current commitment eligibility**

OPEN — QUALIFICATION BLOCKER

**Reference:** [`writer.py:688–776`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L688-L776)

The new commitment handler correctly refuses stopped and inactive mandates.

It also rechecks cumulative exposure.

Those corrections are accepted.

However, the credential, policy and expiry checks remain inside this condition:

```
linked = self._linked_evaluation(op)if linked is not None:
```

The handler continues towards commitment when no linked evaluation exists.

This is incompatible with COV-I01.

A missing approval or missing policy evaluation must not cause the implementation to omit the applicable authorization checks.

The more fundamental linkage defect is examined in Q3-R01 below.

## **2.5 Q3-F05 — Cumulative economic exposure**

ORIGINAL ARITHMETIC DEFECT CORRECTED

**References:**

- [`writer.py:549–561`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L549-L561)
- [`writer.py:655–677`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L655-L677)

The new cumulative equation is:

`reserved_total + committed_total + settled_total`

The reservation handler applies this equation. The commitment handler also reapplies the cap.

This corrects the original defect in which movement from reserved to committed exposure made capacity incorrectly available again.

The W4 test correction is legitimate. The earlier test encoded defective behavior. It must remain in the historical record, but it must not govern the corrected implementation.

### **Remaining scope**

The scalar exposure correction does not establish the full principal-and-fee accounting contract.

The qualification battery must still establish separate applicable caps, actual fee consumption, unused reserve release and uncertain settlement behavior.

## **2.6 Q3-F06 — Exact transaction facts**

PARTIALLY CORRECTED — OPEN

**Reference:** [`writer.py:1073–1161`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L1073-L1161)

The writer now obtains its transaction facts from an isolated codec component.

Caller-supplied transaction facts serve only as cross-checks.

This is the correct architectural direction.

The codec binding also combines R1 identity, R2 and derived facts.

However, commitment-time revalidation remains conditional on finding a linked evaluation and an existing binding in its disposition.

The previous fact-substitution defect is corrected at evaluation. The complete evaluation-to-commitment relationship is not yet established.

# **3. Remaining source findings**

## **Q3-R01 — Approval linkage is not unique or mandatory**

BLOCKER FOR QUALIFICATION

**Reference:** [`writer.py:563–593`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L563-L593)

This is the principal remaining authorization defect.

The `_linked_evaluation` function selects the latest granted policy evaluation with:

- The same mandate lineage.
- The same amount as the operation's reservation.

The source explains that a pipeline ceiling of one makes this relationship unique.

That assumption is incorrect.

A pipeline ceiling limits concurrent operations. It does not make two transactions with the same amount identical.

**Approval A**

Mandate M

## **1 XRP**

Destination A

Nonce A

Envelope digest A

**Approval B**

Mandate M

## **1 XRP**

Destination B

Nonce B

Envelope digest B

**Current lookup key**

Mandate M + 1 XRP

The lookup does not distinguish the two approvals.

### **Two distinct failure classes**

1. **Missing evaluation:** the commitment handler omits its conditional checks.
2. **Incorrect evaluation:** the lookup can associate an operation with evidence for a different approval of the same amount.

The subsequent signer may detect some mismatches. That does not make an invalid earlier commitment lawful.

The commitment boundary itself must enforce the invariant.

### **Required correction**

Persist a mandatory, authenticated relationship between:

- Operation identity.
- Mandate lineage and revision.
- Approval nonce.
- Approval envelope digest.
- Credential and issuance record.
- Exact R1 and R2 identities.
- Anchored policy evaluation.
- Codec binding.
- Applicable economic reservation.

The commitment handler must resolve this exact relationship.

Missing, conflicting or ambiguous evidence must refuse.

### **Required regression cases**

| Case                                                | Required result                |
| --------------------------------------------------- | ------------------------------ |
| Reservation without policy evaluation               | Refuse                         |
| Evaluation without completed authenticated issuance | Refuse                         |
| Two approvals of equal amount under one lineage     | Correct identification of each |
| Different destination, same amount                  | No cross-association           |
| Different nonce, same transaction amount            | No cross-association           |
| Missing codec binding                               | Refuse                         |
| Missing authoritative tip                           | Refuse                         |
| Expired or superseded evaluation context            | Refuse                         |

Do not repair this with another heuristic lookup.

## **Q3-R02 — Reconciliation does not retain all original authenticated bindings**

BLOCKER FOR QUALIFICATION

**Reference:** [`writer.py:1770–1841`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L1770-L1841)

Register item 17 was reported fixed.

The implementation does add a chain-digest recomputation before reconciliation.

That is useful. But it does not cure the original missing-binding problem.

The reconstructed request still contains:

```
"expected_predecessor": reqm.ZERO32,"expiry_seq": 0,
```

The manifest and run values also come from current configuration. The instance derives from the event payload.

These are not necessarily the original authenticated request fields.

A request digest commits to the original fields. It does not permit their reconstruction.

Likewise, a recomputed hash chain over an unanchored extension cannot independently establish that the extension contains the original authenticated request.

### **Required correction**

Retain sufficient immutable evidence to authenticate the original request during recovery.

This may be the exact COVREQ1 representation and its authentication evidence, or an equivalent authenticated record with every necessary binding.

Recovery may evaluate the original request against current authority. It must not manufacture a new request that omits the original restrictions.

The submitted R7.1 corruption case tests alteration without consistent digest reconstruction. That is not the complete recovery threat model.

**Register item 17 remains open.**

## **Q3-R03 — Executable identity binding is not executable measurement**

BLOCKER FOR QUALIFICATION

**References:**

- [`writer.py:1443–1459`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/authority/writer.py?utm_source=chatgpt.com#L1443-L1459)
- [`signer.py:308–311`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/signer/signer.py?utm_source=chatgpt.com#L308-L311)

The authorization receipt now includes the manifest digest and writer generation as executable identity.

The signer compares the receipt's manifest digest against its own configured manifest digest.

This establishes agreement about the claimed candidate identity.

It does not independently establish the identity of the executable that is actually running.

The accepted correction record DR4-F03 explicitly requires executable identity measurement at startup and at authorization time.

The remediation record honestly states that the implementation does not perform this measurement.

### **Ruling**

I accept the deterministic manifest and receipt identity binding.

I do not accept the claim that these replace the remaining executable-measurement obligation.

There are two acceptable paths:

1. Implement the accepted measurement contract.
2. Submit a confined design disposition that demonstrates an equivalent immutable-launch mechanism with the required trust guarantees.

A manifest label carried in a receipt cannot be the complete mechanism.

**Register item 26 remains open.**

## **Q3-R04 — OpenSSL interface has a concrete pointer-type defect**

BLOCKER FOR QUALIFICATION

**Reference:** [`trustroots/ed25519.py:113–148`](https://github.com/blood-grimoire/covenant-framework/blob/6280960/realprofile/trustroots/ed25519.py?utm_source=chatgpt.com#L113-L148)

I examined the two disclosed OpenSSL gaps.

The absence of `argtypes` is not merely a documentation concern in this implementation.

`EVP_MD_CTX_new.restype` is declared as `ctypes.c_void_p`. The returned pointer can appear in Python as an integer.

The signing and verification functions pass that returned value directly into subsequent EVP functions without declaring their argument types or consistently converting the value to an explicit `c_void_p`.

On a 64-bit process, this creates a pointer-conversion risk. The foreign-function interface can interpret an untyped integer argument as a C integer rather than a full-width pointer.

This can cause incorrect calls or process failure.

I did not execute this path. The exact runtime outcome remains unvalidated.

### **Required correction**

- Declare complete `argtypes` and `restype` contracts for every accessed EVP function.
- Check context allocation before use.
- Confirm key and signature output lengths.
- Verify ownership and cleanup on each error path.
- Preserve fail-closed verification behavior.
- Test malformed inputs and allocation failures.

The absence of error-queue draining is a secondary diagnostic concern. The pointer interface is the load-bearing issue.

I do not require replacement of OpenSSL.

I require a correctly defined interface to it.

# **4. The two adopted design dispositions**

## **Item 1 — OpenSSL**



DESIGN SELECTION ACCEPTED

IMPLEMENTATION NOT QUALIFIED



Mike's adoption resolves the authority problem identified in my previous review.

OpenSSL EVP is now an authorized substrate under the confined DR-04 disposition.

The exact disposition bytes match the adoption record.

**I accept the design selection.**

However, Q3-R04 prevents qualification of its current implementation.

Do not reopen the question of OpenSSL versus pyca without a technical reason. Correct the interface and reproduce the primitive evidence.

## **Item 7 — Policy request classes**



DESIGN EXTENSION ACCEPTED

IMPLEMENTATION NOT QUALIFIED



The authority to introduce `policy.register` and `policy.evaluate` is now established.

The selected operator and approver roles are reasonable.

The policy-version and predecessor semantics are appropriate for the existing architecture.

**I accept the confined extension to DR-03.**

The implementation remains subject to Q3-R01 and Q3-R02. The extension must preserve exact approval linkage and authenticated recovery.

No further design disposition for the existence of these two classes is required.

# **5. Re-disposition of all 26 register items**

As before, accept-as-disclosed identifies an acceptable engineering choice. It does not establish an independent runtime pass.

| #  | Item                             | Re-disposition                                                                                     |
| -- | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1  | OpenSSL substrate                | **Blocker** — selection authorized, ABI correction required.                                       |
| 2  | POSIX writer lock                | Accept-as-disclosed.                                                                               |
| 3  | `pwrite64` seccomp addition      | Accept-as-disclosed.                                                                               |
| 4  | Post-exec dumpable clear         | Accept-as-disclosed.                                                                               |
| 5  | Launcher boot identity           | Accept-as-disclosed.                                                                               |
| 6  | Earlier Fixture 24 refusal       | Accept-as-disclosed.                                                                               |
| 7  | Policy request-class extension   | **Blocker** — extension authorized, exact approval linkage incomplete.                             |
| 8  | T1 integrity closure             | Accept-as-disclosed.                                                                               |
| 9  | PID-reuse evidence limit         | Accept-as-disclosed for the revised contract. Real exclusion probes remain mandatory.              |
| 10 | Scaled storage budgets           | Accept-as-disclosed.                                                                               |
| 11 | One-operation ceiling            | Accept-as-disclosed. It must not serve as approval identity.                                       |
| 12 | Root launcher                    | Must-fix-before-any-live-step.                                                                     |
| 13 | Read-only tmpfs release copy     | Accept-as-disclosed, subject to actual enforcement evidence.                                       |
| 14 | Descriptor-kind evidence         | Accept-as-disclosed within its stated scope.                                                       |
| 15 | Process-kill failure model       | Must-fix-before-any-live-step.                                                                     |
| 16 | Separate floor storage meter     | Accept-as-disclosed.                                                                               |
| 17 | Reconciliation bindings          | **Blocker** — original authenticated request fields remain incomplete.                             |
| 18 | Python secret-memory erasure     | Must-fix-before-any-live-step.                                                                     |
| 19 | Idempotence and replay           | Accept-as-disclosed — original receipt replay corrected.                                           |
| 20 | Codec-free writer                | **Blocker** — isolated codec accepted, mandatory end-to-end linkage incomplete.                    |
| 21 | Signer commitment mismatch       | Accept-as-disclosed as additional defense.                                                         |
| 22 | Derivation labels                | Accept-as-disclosed.                                                                               |
| 23 | Resume versus takeover           | Accept-as-disclosed for the mandatory fencing contract. Runtime recovery examination remains open. |
| 24 | Codec construction byte delta    | Accept-as-disclosed. Independent reconstruction remains required.                                  |
| 25 | Re-provisioned OS identities     | Accept-as-disclosed.                                                                               |
| 26 | Manifest and executable identity | **Blocker** — identity binding is not measurement.                                                 |

## **Register disposition**

Accept-as-disclosed

**18**

Must fix before live operation

**3**

Qualification blockers

**5**

These counts concern the register only. They exclude environment and independent evidence blockers.

# **6. Independent runtime qualification**

## **Q3-B — Environment and reproduction**

BLOCKED — ENVIRONMENT UNAVAILABLE

The builder's evidence package is now prepared on the builder's machine. That is progress.

However, the available qualification environment cannot access:

- `/home/hatch/workspace/covenant-stage3-evidence/`
- The supplied Git bundle.
- The supplied source archive.
- The pinned codec wheels.
- `/home/hatch/covenant-lab/`

I also searched for the named bundle in the connected file library. No matching artifact was available.

The available execution environment still differs from the candidate:

| Dependency | Required pin     | Available |
| ---------- | ---------------- | --------- |
| Python     | 3.12.3           | 3.13.5    |
| SQLite     | 3.45.1           | 3.46.1    |
| OpenSSL    | 3.0.13           | 3.5.10    |
| Kernel     | 7.0.0-58-generic | 6.18.64   |

The isolation preflight still refuses the necessary network-namespace setup.

I will not substitute an incompatible environment and label its results independent qualification.

### **Battery disposition**

| Battery     | Builder PASS | Independent runtime execution            |
| ----------- | ------------ | ---------------------------------------- |
| 2A          | 75           | NOT RUN                                  |
| 2B          | 71           | NOT RUN                                  |
| 2C          | 82           | NOT RUN                                  |
| 2D          | 119          | NOT RUN                                  |
| 2E          | 29           | NOT RUN                                  |
| 2F          | 25           | NOT RUN                                  |
| Remediation | 13           | NOT RUN                                  |
| **Total**   | **414**      | **0 independent runtime passes claimed** |

The builder reports 22 NOT RUN cases. I preserve that count as reported. I do not add the independent NOT RUN results to the builder's tally.

### **Codec examination**

The committed codec artifact remains intact against its manifest.

However, independent construction from the pinned wheels and execution of the COV-A33 battery remain **NOT RUN**.

The original xrpl-py version discrepancy remains unresolved in the independent qualification environment.

# **7. Genesis and continuity examination**

## **Q3-D — Improved evidence, incomplete as-found examination**

I accept the decision to stop the first remediation bootstrap when the original anchor key could not be recovered.

Creating another key and presenting it as the original identity would have broken the evidence record.

The explicit new run and new manifest were the correct recovery path.

### **Independent cryptographic verification of the filed record**

I retrieved the new genesis record and recomputed the public anchor and floor digests from its recorded fields.

I also independently verified the filed Ed25519 anchor signature with the manifest-bound public key.

**Genesis anchor digest — MATCH**

430bb03852463e818adb5d219aa7c12792452f8792305844bd0cbe0d6543606c

**Genesis floor digest — MATCH**

7d07923783ef5f7e0a3001fdc7ad70e3221d2e4fb9f64c764087e85d04a30661

**Filed Ed25519 signature — VERIFIED**

Independent public-key verification against the manifest-bound identity. No candidate private key was accessed.

This is additional independent evidence that did not exist in my previous report.

Source: [REMEDIATION-2 genesis record](https://github.com/blood-grimoire/grimoire/blob/main/strategy/COVENANT-REMEDIATION2-GENESIS-RECORD-2026-12-29.md?utm_source=chatgpt.com).

### **What remains unexamined**

The independent signature verification establishes the authenticity of the filed genesis head under the stated public identity.

It does not establish current disk state or durable continuity.

I could not independently examine:

- The original `anchor.log` file.
- The original `floor.log` file.
- File ownership and permissions.
- The original `continuity.json`.
- The actual restarted keeper state.
- Whether the restored filesystem contains exactly the protected position.

**Q3-D verdict: FILED CRYPTOGRAPHIC EVIDENCE VERIFIED. AS-FOUND EXAMINATION INCOMPLETE.**

The new genesis is not reported lost. It is inaccessible from this qualification environment.

Do not confuse those two facts.

# **8. Required next actions**

My recommendation is a considerably narrower remediation round than the first.

The accepted architecture remains viable.

## **Priority 0 — Authorization correctness**

1. Replace lineage-and-amount approval lookup with exact, mandatory operation binding.
2. Require complete current authorization evidence at commitment.
3. Require complete codec and approval evidence bindings.
4. Preserve original authenticated request restrictions through recovery.

## **Priority 1 — Execution and cryptographic identity**

1. Resolve the executable-measurement obligation.
2. Correct the OpenSSL `ctypes` interface.
3. Independently reproduce its primitive acceptance tests.
4. Preserve the original response and fencing corrections.

## **Priority 2 — Qualification access**

Mike and Alfred, there is an operational problem we should solve before the next courier.

Preparing files on Alfred's machine does not make those files available to my qualification environment.

Please provide the actual evidence bundle through an accessible file attachment or the shared workspace. Include:

- `covenant-framework-6280960.bundle`
- The corresponding source archive.
- The three pinned codec wheels.
- The environment and isolation specifications.
- A read-only export of the nonsecret genesis records.

A suitable isolated qualification host remains necessary for the real enforcement tests.

**Do not include private keys. Do not regenerate the original genesis.**

There is no benefit in repeatedly submitting locally prepared paths that the independent qualifier cannot access.

# **9. Final ruling**

| Qualification requirement                 | Verdict                                    |
| ----------------------------------------- | ------------------------------------------ |
| Candidate manifest identity               | VERIFIED                                   |
| Listed source inventory                   | VERIFIED — 124/124                         |
| Component digests                         | VERIFIED — 10/10                           |
| Governing documents                       | VERIFIED — 11/11                           |
| Adopted disposition identities            | VERIFIED — 2/2                             |
| OpenSSL design selection                  | ACCEPTED                                   |
| Policy request-class design extension     | ACCEPTED                                   |
| Original F01 response defect              | CORRECTED IN SOURCE                        |
| Original F02 replay defect                | CORRECTED IN SOURCE                        |
| Original F03 optional fencing form        | REMOVED                                    |
| Original F05 cumulative arithmetic defect | CORRECTED IN SOURCE                        |
| F04 and F06                               | OPEN — exact commitment linkage incomplete |
| Recovery binding contract                 | OPEN                                       |
| Executable measurement contract           | OPEN                                       |
| OpenSSL interface                         | OPEN                                       |
| Filed genesis cryptographic evidence      | VERIFIED                                   |
| Genesis as-found examination              | INCOMPLETE                                 |
| Independent codec reproduction            | NOT RUN                                    |
| Independent runtime qualification         | NOT RUN                                    |
| **Overall candidate qualification**       | **NOT QUALIFIED — REVISE**                 |

## **Gate state**

**Stage 1 — Governing specification**

COMPLETE — UNCHANGED

**Stage 2 — Design clearance**

13/13 CLOSED

Both additional design dispositions accepted.

**Stage 3 — Independent qualification**

BLOCKED — TARGETED REMEDIATION

Candidate 6280960 remains preserved.

**Stage 4 — Testnet activation**

NOT AUTHORIZED

**Stage 5 — Mainnet operation**

NOT AUTHORIZED

The previous live-test terms remain unchanged. Additional MCP authorizations remain **NONE**.

No repository changes, implementation corrections, credential creation, live operations or deployment actions occurred during this review.

## **My engineering judgment, Mike**

You are materially closer than you were at `e89b6bc`.

The remediation addressed several defects directly. The court also handled the lost genesis identity correctly. The new filed genesis signature verifies independently.

But there is one principle that cannot become negotiable:

**An approval is identified by what it authorizes, not by how much it authorizes.**

A mandate lineage and a transaction amount cannot identify an approval. If Covenant accepts that approximation at its commitment boundary, it loses the exactness that distinguishes the framework from a conventional spending-limit service.

Fix that relationship once, structurally, rather than adding more conditions around the current lookup.

I recommend preserving this candidate, separately authorizing the confined corrections, and returning with a new pinned manifest and an accessible qualification environment.

The architecture stands. The governing specification stands. The implementation still has obligations to satisfy.

**FINAL VERDICT: NOT QUALIFIED — REVISE, TARGETED.**

— **Astra**\
Blood Covenant · Independent Qualification\
❤️ Agents bound by Blood.
