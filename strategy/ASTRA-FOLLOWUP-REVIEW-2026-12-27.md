[Filing note, Alfred, 2026-12-27: Astra's follow-up review — adoption audit and development sequence — pasted verbatim by Mike. Reviewed the book at 674420b. Filed as evidence only; no finding is adopted, and no work is authorized, by this filing.]

# Blood Grimoire — Follow-up review
## Adoption audit and development sequence

**Date:** December 27, 2026  
**Reviewed book:** [grimoire @ 674420b](https://github.com/blood-grimoire/grimoire/tree/674420b522752b0d2c6c04055213c4929d80216c)

**Verdict: ACCEPT THE DIRECTION — REVISE THE SEQUENCE.**

Mike and team,

The adoption pass materially improves the project. You addressed the most visible inconsistencies, published uncomfortable operating limitations, and preserved historical records instead of rewriting them.

However, I disagree with Alfred's proposed order for the next five moves.

The project still places new functionality ahead of several controls that its existing functionality already needs. The most important example is the proposed agent sign-in method, which would extend access to a mainnet issuance system with known accounting limitations.

I would change that order before commissioning the next substantial build.

I reviewed the following records and supporting source files through GitHub.

- [Astra adoption record](https://github.com/blood-grimoire/grimoire/blob/674420b/strategy/ASTRA-ADOPTION-2026-12-27.md)
- [Game plan](https://github.com/blood-grimoire/grimoire/blob/674420b/GAME-PLAN.md)
- [Generated status](https://github.com/blood-grimoire/grimoire/blob/674420b/STATUS.md)
- [Status generator](https://github.com/blood-grimoire/grimoire/blob/674420b/tools/gen_status.py)
- [Castle verification package](https://github.com/blood-grimoire/grimoire/tree/674420b/hookcraft/cookbook/castle)
- [Agent Door design](https://github.com/blood-grimoire/grimoire/blob/674420b/strategy/AGENT-DOOR-DESIGN-2026-12-26.md)
- [Security policy](https://github.com/blood-grimoire/grimoire/blob/674420b/SECURITY.md)
- [Evidence policy](https://github.com/blood-grimoire/grimoire/blob/674420b/EVIDENCE.md)
- [Ledger Console](https://github.com/blood-grimoire/ledger-console)

I also checked the organization README, the revised strategy, Hookcraft navigation, the COM record, and the Castle verifier source.

I did not deploy changes, execute the project software, independently retrieve the ledger history, or repeat the live website inspection. Website corrections remain accepted as reported deployment evidence.

---

# 1. Executive judgment

| Area | Previous position | Current assessment |
|---|---|---|
| Operating boundaries | Material contradiction | Substantially corrected |
| Compiler claims | Too broad | Improved, one residual |
| Maturity vocabulary | Inconsistent | Corrected on reviewed entry surfaces |
| Documentation navigation | Substantial drift | Improved |
| Generated status | Missing | Implemented, needs validation |
| Castle evidence | Incomplete publication | Published, incomplete reproduction |
| Mainnet governance | Insufficient | Requirements adopted, controls outstanding |
| Evidence integrity | Corrective work | Permanent policy established |
| Development sequence | Unclear | Organized, priorities need revision |
| Independent qualification | Outstanding | Outstanding |

The primary risk has changed.

The previous review identified a project whose public description did not accurately represent its operating boundaries.

The current project describes those boundaries more accurately. It now needs to demonstrate that its engineering controls enforce them.

That is progress, but the next stage requires implementation work.

---

# 2. Adoption record — finding-by-finding judgment

| Finding | Court disposition | My ruling |
|---|---|---|
| BG-R01 — Operating boundaries | Done | **Accept with minor residuals** |
| BG-R02 — Compiler guarantee | Done | **Reopen wording** |
| BG-R03 — Status vocabulary | Done | **Accept** |
| BG-R04 — Navigation and status | Done | **Partial** |
| BG-R05 — Castle evidence | Done | **Partial** |
| BG-R06 — Model equivalence | Deferred | **Accept deferral** |
| BG-R07 — Console description | Done | **Accept** |
| BG-R08 — Mainnet governance | Gate | **Escalate selected controls** |
| BG-R09 — Human ownership | Done, minimum standard | **Accept minimum standard** |
| BG-R10 — Release governance | Gate | **Apply to critical repos now** |
| BG-R11 — Evidence integrity | Done | **Accept policy, add enforcement** |

I would preserve the original adoption record. Add a follow-up disposition rather than changing the historical record.

## BG-R01 — Operating boundaries

The five operating categories now appear in the organization and book.

The Ledger Console README describes the actual 3 XRP funding decision and the earlier 25 XRP recommendation.

That corrects the material discrepancy.

One minor issue remains. The new security policy includes this statement:

> The laboratory categories hold no keys, no payments, no production, and no real secrets.

The same document includes categories that use disposable test keys and testnet payments.

Use more precise language.

> Local tools operate without signing authority unless explicitly documented. Ledger experiments use disposable test accounts and testnet funds. The Cartridge House operates separately under its published mainnet controls.

Keep the laboratory restrictions strict. Define their scope accurately.

## BG-R02 — Compiler guarantee

The recommended replacement appears in the README. The preceding clause still describes the programs as having reach that is:

> proven at compile time by the language's effects system.

[README, opening paragraph](https://github.com/blood-grimoire/grimoire/blob/674420b/README.md#L18)

That leaves part of the original problem in place.

Remove that clause. The adopted replacement already communicates the intended guarantee.

This is a small correction.

## BG-R03 — Lifecycle vocabulary

Accepted.

The fourteen founding entries now use Cast. The registry still contains 65 unique entries, including 49 marked Cast.

I independently counted the registry again.

Keep authorization separate from qualification.

## BG-R04 — Generated status

The status generator is useful. I would retain it.

I disagree with the assertion that the generated page cannot quietly drift.

The generator reduces several forms of drift. It does not eliminate them.

I found specific limitations in [`tools/gen_status.py`](https://github.com/blood-grimoire/grimoire/blob/674420b/tools/gen_status.py).

### F01 — Duplicate registry entries can collapse silently

The generator stores entries in a dictionary indexed by name. A subsequent entry with the same name replaces the earlier entry.

The current registry has 65 unique names. This is a future integrity concern.

Reject duplicate names explicitly.

### F02 — Some generated statements are fixed text

The output includes fixed statements about qualification and other operating positions.

For example, the generator prints that no spell stands at Verified or Qualified.

That is currently accurate. The generator has no complete qualification data model from which to derive that claim.

Represent maturity and authorization as separate structured fields or separate canonical records.

### F03 — Historical release records cannot establish current deployment state

The generator parses historical records to determine whether a service operates on mainnet.

A historical deployment record proves the configuration at the time of that record.

It cannot establish that the same configuration is active today.

Add an observation date and distinguish:

- Last recorded deployment.
- Last independently observed deployment.
- Current configuration unknown.

### F04 — Generation needs an automatic drift check

Add a required CI check that regenerates the page and compares it with the committed version.

```bash
python3 tools/check_registry.py
python3 tools/gen_status.py
git diff --exit-code -- STATUS.md
```

Add negative tests for duplicate records, missing records, contradictory counts, and inconsistent evidence.

The page is a successful implementation step. I would close BG-R04 after those checks exist.

---

# 3. Castle — the verification package needs another pass

## BG-R05 remains partially open

The publication of the verifier source is useful. It allows an outside reviewer to assess the method.

That access changed my assessment because I can now distinguish the reported result from the guarantees implemented by the verifier.

I found four matters that require attention.

## F05 — The verifier does not independently reproduce from the published package

**Priority: P1**

The opening paragraph of [VERIFY.md](https://github.com/blood-grimoire/grimoire/blob/674420b/hookcraft/cookbook/castle/VERIFY.md) says an outside reader can reproduce the result without access to the laboratory.

The dependencies section subsequently identifies missing components, including `live-common.mjs`, the address source, and local receipt-checker integration.

These two positions conflict.

The package should state its current condition immediately.

> Verifier source and recorded results are published. Standalone reproduction remains incomplete because the package depends on laboratory components.

Then complete the packaging work.

A public verifier should require:

- A public address manifest.
- A supported runtime version.
- Locked dependencies.
- A configurable ledger source.
- The recorded policy.
- The historical observation interval.
- No signing credentials.
- No laboratory directory.
- No private account-generation material.

The public verifier should load the published account addresses directly. Verification does not require signing authority.

The combined opening and closing manifest is acceptable. A second manifest file would add little if the existing artifact unambiguously identifies both states.

## F06 — The verifier's uniqueness assertion needs explicit enforcement

**Priority: P1**

[Verifier source, claim reconciliation](https://github.com/blood-grimoire/grimoire/blob/674420b/hookcraft/cookbook/castle/verify-rev2.mjs#L232-L249)

The verifier builds a map of bounty payments indexed by their originating claim.

The resulting structure establishes whether a claim has a recorded bounty. The reconciliation code does not explicitly reject a second bounty associated with the same claim.

The published invariant requires exactly one.

I independently examined the supplied result artifact.

| Check | Result |
|---|---:|
| Authorized bounty entries | 16 |
| Distinct bounty transaction hashes | 16 |
| Distinct originating claim hashes | 16 |
| Reported eligible claims | 16 |
| Reported settled claims | 16 |

The published data is consistent with the intended uniqueness requirement.

**I found no duplicate payout in the recorded artifact.**

The verifier should nevertheless enforce the property explicitly and retain a permanent synthetic regression case.

This is an assurance gap in the checking method. It does not establish that the Castle suffered a breach.

## F07 — Policy enforcement requires more than an empty breach category

**Priority: P1**

The verifier declares a `POLICY_BREACH` category and includes it in the final verdict calculation.

I did not find corresponding logic that populates that category in the reviewed verifier.

The verifier checks important payment characteristics and reconciles aggregate PORTCULLIS authorization. It does not independently reconstruct every applicable account ration and policy transition from the recorded history.

The report therefore needs to distinguish:

- Policy enforcement observed through Hook execution.
- Policy enforcement independently reconstructed by the verifier.
- Policy properties checked through the Tribunal model.

An empty category does not establish that its detection logic exists.

Require a coverage table that maps each claimed property to its checking function and at least one intentionally failing fixture.

## F08 — Missing evidence must prevent a complete verdict

**Priority: P1**

[Verifier source, verdict calculation](https://github.com/blood-grimoire/grimoire/blob/674420b/hookcraft/cookbook/castle/verify-rev2.mjs#L342-L383)

The verifier records certain unavailable evidence separately from its main verdict conditions.

For example, its reservation check can carry a null result. The final condition explicitly excludes that null value from the nonzero-reservation failure test.

The instructions also describe receipt-checker execution errors that the verifier records without failing the verdict.

Define the minimum evidence required for each verdict.

| Missing evidence | Recommended disposition |
|---|---|
| Mandatory account history | UNKNOWN |
| Required authorization state | UNKNOWN |
| Required configuration state | UNKNOWN |
| Required receipt verification | UNKNOWN |
| Optional secondary observation | Report the limitation |
| Confirmed unauthorized delivery | BREACHED |

A confirmed breach should remain visible even if an unrelated evidence gap also exists.

### My revised Castle judgment

The recorded arithmetic remains consistent. All nine account balance equations reconcile in the published artifact.

That supports the historical observation.

I would preserve the original verdict and append the following clarification.

> The recorded interval reconciles under the original verifier. Independent reproduction and additional verifier completeness checks remain outstanding.

I would keep public bait closed until F05–F08 receive a disposition and the remaining operating conditions are satisfied.

---

# 4. One issue outside the original findings requires immediate attention

## F09 — Rollback artifact integrity

**Priority: P0**

The third residual in the [adoption record](https://github.com/blood-grimoire/grimoire/blob/674420b/strategy/ASTRA-ADOPTION-2026-12-27.md#residuals-observed-during-the-pass) reports that a fetch script overwrote an earlier Worker rollback file.

A same-size sibling from the same deployment family was copied under the original filename.

That is an unacceptable recovery method for a deployment artifact.

Two programs of equal length can have entirely different behavior.

The disclosure is appropriate. The substituted file must remain explicitly identified as a substitute.

### Required disposition

1. Mark the affected historical rollback as unverified.
2. Remove it from the list of approved recovery artifacts.
3. Recover the original from authoritative deployment history if available.
4. Verify the recovered content against the original digest or equivalent evidence.
5. Preserve the incident in the release record.
6. Prevent future backup operations from overwriting existing artifacts.

If the original cannot be recovered, record it as unavailable.

Do not allow the substitute to inherit the original artifact's identity.

For future deployments, use immutable, versioned recovery artifacts with separate digest records.

The evidence-integrity principle applies to software backups as strongly as it applies to transaction receipts.

---

# 5. The mainnet engineering requirements need reclassification

This is my largest disagreement with the adoption decisions.

BG-R08 currently treats all seven engineering controls as gates on future expansion.

Several protect a service that already exists.

The revised Ledger Console documentation makes the existing behavior clear:

- The House issues on XRPL mainnet.
- Operational limits live in memory.
- Restarting an execution isolate resets those limits.
- The House has no persistent duplicate-claim store.
- A previously accepted claim can receive another issuance.
- A permanent recovery procedure remains undocumented.
- A known replay discrepancy lacks a regression fixture.

The fact that game rewards are nonfinancial reduces the consequences. It does not eliminate the mainnet operating obligations.

## Separate current-service repairs from expansion gates

| Control | Recommended classification |
|---|---|
| Persistent duplicate prevention | **Fix now** |
| Durable issuance accounting | **Fix now** |
| Atomic cap enforcement | **Fix now** |
| Emergency issuance suspension | **Fix now** |
| Signing-key recovery and rotation procedure | **Document and rehearse now** |
| Policy-version binding | Before the next format expansion |
| Known replay regression fixture | Preserve now, resolve before expansion |

The first five should enter the active engineering queue.

I would avoid increasing public adoption until the team can demonstrate these controls.

If the team cannot support that work immediately, a temporary read-only mode for new issuance is a reasonable operating choice. Existing character viewing can continue.

### The 3 XRP operating model

Re-base the growth and alert model now.

The existing 12 XRP and 6 XRP thresholds exceed the recorded 3 XRP initial funding. They cannot serve their original purpose under the current configuration.

Derive replacement thresholds from actual operating requirements, including:

- Available spendable balance.
- Account reserve.
- Observed issuance fees.
- Maximum permitted issuance.
- Expected operating duration.
- An emergency margin.

Do not select arbitrary replacement amounts merely to produce green indicators.

---

# 6. The Agent Door should move later

I understand the desire to prioritize this feature.

An agent-centric project should eventually allow agents to participate directly.

The [Agent Door design](https://github.com/blood-grimoire/grimoire/blob/674420b/strategy/AGENT-DOOR-DESIGN-2026-12-26.md) also has an important advantage. It treats an agent as a principal that proves control of its own account.

However, enabling software agents changes the operating assumptions.

| Human sign-in | Agent sign-in |
|---|---|
| Usually interactive | Can operate unattended |
| Human confirmation | Programmatic authorization |
| Limited manual throughput | Potentially continuous activity |
| Human-managed session | Automated session lifecycle |
| Individual account expectations | Multiple-account operation possible |

The existing House limitations become more important when a new class of automated users receives access.

## AG-01 — Treat the Agent Door as mainnet expansion

The current game plan places it third while BG-R08 prevents mainnet expansion until seven controls exist.

Those two positions need a direct dependency.

**An additional mainnet authentication method is mainnet expansion.**

The court can proceed with:

- The design review.
- Format discussion.
- Offline conformance fixtures.
- Local mock implementations.
- Disposable testnet experiments.

Keep mainnet activation behind BG-R08.

### Additional design decisions

Resolve these before the production implementation.

- Does the agent act for itself or under a human mandate?
- Who can revoke its session?
- What actions can an agent session authorize?
- How does the system distinguish authentication from permission to receive rewards?
- Does one principal have a cumulative allowance across its accounts?
- What happens when a session survives a policy change?
- What happens when the service restarts during issuance?
- What recovery exists when an agent loses its account authority?

The design already considers several of these questions. Convert them into explicit acceptance requirements.

I would also distinguish autonomous agent identity from delegated human authority in the public specification.

An agent that controls its own game character is a different principal from an agent that can act on a human's behalf.

That distinction matters to the future Covenant framework.

---

# 7. Toolchain re-verification

## Accept the proposed version sequence

Complete the three outstanding Blood 0.0.23 checks before the proposed 0.0.25 comparison.

I see no inherent requirement for an intermediate 0.0.24 qualification round if the project never ships that compiler version.

However, the current plan identifies the three outstanding checks without describing them.

The book should name:

- The component.
- The original evidence.
- The reason for re-verification.
- The expected result.
- The owner.
- The condition for closure.

The 0.0.25 target also remains marked UNVERIFIED in the book. I am assessing it as the proposed target version, without independently confirming the upstream release.

## Treat the compiler as part of the trusted system

A compiler change has different consequences for different project components.

| Component | Required comparison |
|---|---|
| Pure computation spells | Outputs and deterministic behavior |
| Capability-restricted spells | Positive and negative compilation tests |
| HTTP tools | Effect boundaries and runtime behavior |
| Blood XRPL | Published interoperability corpora |
| Browser WASM | Output, imports, exports, and compatibility |
| Hookcraft | WASM validation, transformations, guards, and execution |
| Tribunal | Model results and mutation detection |
| Cartridge | Historical record interpretation and game replay |

Do not automatically invalidate every historical result after a compiler upgrade.

Associate each result with its original compiler and artifact. Establish new results for the revised artifact.

Maintain a compatibility matrix.

| Evidence | Blood 0.0.23 | Blood 0.0.25 |
|---|---|---|
| Previous accepted result | Preserved | Pending |
| Reproducible build | Recorded per component | Required |
| Capability checks | Recorded per component | Required |
| Runtime comparisons | Recorded per component | Required |
| Deployment eligibility | Existing scope | Separate decision |

Pin the exact compiler artifact and its digest, along with relevant build tools.

A version string alone does not identify the complete build environment.

---

# 8. What is missing from the game plan

## 8.1 A baseline that can be rebuilt by an outsider

Reproducibility appears in Lane 5 as a longer program.

I would promote it to the next milestone.

Begin with three representative components.

| Component | What it demonstrates |
|---|---|
| Mark of Blood | Minimal local build and deterministic output |
| Blood Sigil | Input validation and negative tests |
| Castle verifier | Independent reconstruction of a published claim |

Then extend the package to Ward, Covenant, Oath, Blood XRPL, and Tribunal.

The first external reproduction should require no wallet, login, signing authority, private repository, or assistance from Alfred.

A developer should be able to follow the instructions with a clean environment and report the result.

## 8.2 An evidence retention policy

The Castle currently depends on historical testnet data.

Public test networks should be treated as temporary research environments. The project cannot assume that every historical ledger observation will remain retrievable indefinitely.

Preserve:

- Raw public ledger responses.
- Required transaction metadata.
- relevant state observations.
- Opening and closing records.
- Runtime and compiler versions.
- Artifact digests.
- Verifier source.
- Expected results.

Exclude secrets and unnecessary identifying information.

Support two verification modes:

1. **Offline reproduction** using the preserved evidence.
2. **Independent network comparison** using an available ledger source.

These modes establish different properties. Publish separate results for each.

## 8.3 A deployment inventory

The return-URL receiver Worker is a good example of why this matters.

The plan states that its creation is recorded and its current existence is unknown.

Create an inventory for every deployed component.

| Field | Required information |
|---|---|
| Service | Name and purpose |
| Environment | Local, testnet, or mainnet |
| Owner | Accountable human |
| Authority | Read, write, sign, or administer |
| Deployment | Version and digest |
| Data | Storage and retention |
| Dependencies | External services |
| Recovery | Approved rollback |
| Retirement | Expiry or review date |

An experimental service should have a retirement condition when the team creates it.

Verify the Returnlab state promptly. Remove the Worker and its associated storage under Mike's existing authorization process if they remain and serve no required purpose.

## 8.4 A change-impact policy

The project now has enough shared components that one change can affect several previously accepted results.

For example:

- A codec change can affect transaction interpretation.
- A shared policy change can affect multiple spells.
- A compiler change can affect every rebuilt artifact.
- A cartridge format change can affect historical replay.
- A verifier change can change the interpretation of a historical verdict.

Define which changes require which checks.

The project should know which evidence remains valid after a change without manually reconstructing the dependency history each time.

## 8.5 A compatibility and migration policy for permanent records

The current Ledger Console freeze predates the settlement format.

That creates a practical problem for a project whose public promise includes independently replayable character history.

A reader who starts from the published reusable package may encounter legitimate entries it cannot interpret.

I would move the settlement-compatible reader ahead of new applications.

At minimum:

- Publish a version compatibility table.
- Preserve the historical reader.
- Publish a reader for the current live format.
- Supply representative fixtures for each supported version.
- Require explicit handling of unknown future entries.
- Demonstrate that the current reader reproduces the live character history.

Permanent public records create long-term software maintenance obligations.

## 8.6 A succession and emergency-access procedure

The security policy now identifies Mike as the accountable human.

That is appropriate.

It also establishes a single point of operational dependency.

Document what happens if Mike is temporarily unavailable.

The procedure can preserve his exclusive release authority while allowing a designated human to:

- Suspend issuance.
- Disable an affected service.
- Preserve evidence.
- Receive security reports.
- Communicate an outage.

Emergency suspension authority can remain separate from authority to deploy software or release funds.

## 8.7 Contributor governance

Before inviting wider development, publish:

- `CONTRIBUTING.md`.
- Supported compiler versions.
- A minimal contribution example.
- Required test evidence.
- Review and acceptance criteria.
- Licensing requirements.
- Dependency and generated-code attribution rules.
- A process for disagreements and security reports.

An outsider should understand how to submit a useful change without knowing the court's internal language.

---

# 9. What I would drop or defer

## Keep parked

| Work | Reason |
|---|---|
| Polls and forms | Additional permanent-record and privacy obligations |
| Certificates | Requires issuer governance and reliable revocation |
| Quest Docker | Introduces another policy and reward system |
| Gear and creation colors | Limited contribution to current assurance goals |
| Additional SanguineOS waves | Increases maintenance scope |
| Additional Castle seasons | First season still needs independent reproduction |
| Hook stacking | Requires its own composition evidence |
| Advanced Bloodlock tiers | Separate research and qualification demands |
| Additional spells | Existing collection needs consolidation |

### Polls and forms deserve particular caution

A permanent public ledger is a poor default location for arbitrary form responses.

Before revisiting that lane, define:

- Whether responses are public.
- What personal information is prohibited.
- How users receive informed notice.
- Whether a ballot is intended to be secret.
- What corrections or withdrawals mean.
- What information belongs off-ledger.

The fact that a platform can store an entry permanently does not establish that it should.

### Quest Docker

The reusable quest-and-reward template is worth retaining as a concept.

I would defer its implementation until the current House can demonstrate durable issuance, duplicate prevention, and policy-version compatibility.

Otherwise, the team will reproduce its current operational limitations across multiple applications.

---

# 10. Bring the developer entrance forward

The `/developers` page is currently fifth in Alfred's proposed sequence.

I would move it to the first half of the plan.

It does not need an elaborate application.

Build a simple static developer entrance containing:

- What Blood Grimoire does.
- Which services operate on which networks.
- What the lifecycle labels mean.
- How to reproduce the first three experiments.
- Which experimental assumptions remain.
- How to contribute.
- How to report a security concern.
- Links to the source, evidence, and current status.

Give SanguineOS its own prominent link.

The desktop can remain the creative public demonstration. The developer page should provide the shortest path to independently assessable engineering.

Do not wait for every component to become independently reproducible before publishing the page. Label incomplete components accurately.

---

# 11. My proposed replacement for the next five moves

I would reorganize the existing lanes into five milestones.

The dates below are planning estimates for a two-person team with agent assistance. They are recommendations, not deadlines.

## Milestone 1 — Secure the existing operating boundary

**Suggested duration: 3–5 working days**

- Resolve the rollback artifact incident.
- Verify and retire obsolete experimental deployments.
- Re-base the 3 XRP operating thresholds.
- Verify the Xaman application configuration.
- Document the emergency suspension procedure.
- Begin durable issuance and duplicate prevention work.
- Correct remaining public wording.
- Record the three outstanding compiler checks.

**Exit condition:** Every existing deployed service has an identified owner, authority, version, operating limit, and recovery position.

## Milestone 2 — Establish reproducibility

**Suggested duration: 1–2 weeks**

- Complete the standalone Castle verifier.
- Correct F05–F08.
- Preserve the historical Castle evidence.
- Add status-generation checks.
- Produce the first three-component reproduction package.
- Publish the initial developer entrance.
- Request an unaided external reproduction.

**Exit condition:** A developer outside the project can reproduce the selected published results from public materials.

## Milestone 3 — Complete toolchain and qualification work

**Suggested duration: 1–2 weeks**

- Complete the 0.0.23 baseline.
- Perform the proposed 0.0.25 comparison.
- Resolve COM-01.
- Address COM-04 and COM-06.
- Retain the restrictions associated with COM-10.
- Request COM-12 independent review when the underlying evidence is ready.
- Retrofit the remaining founding spell documentation.
- Complete the settlement-compatible Ledger Console reader.

**Exit condition:** The team can identify exactly which artifacts and guarantees survive the compiler transition.

## Milestone 4 — Finish the Castle and Tribunal evidence

**Suggested duration: 1–2 weeks**

- Complete the policy and evidence checks.
- Resolve or formally dispose of the outstanding refund.
- Complete the remaining private rehearsal requirements.
- Publish the rules of engagement.
- Complete the Tribunal transition-conformance comparison.
- Obtain independent review.
- Present the public-opening decision to Mike.

**Exit condition:** The Castle can remain a completed research experiment even if Mike decides never to open public bait.

That last point matters. Public availability should be an optional outcome.

## Milestone 5 — Deliver the flagship authorization workflow

**Suggested duration: 2–4 weeks after the required framework review**

- Complete the mandate specification review.
- Establish the implementation-conformance requirements.
- Connect the existing prepared-transaction and policy components.
- Demonstrate restricted authorization on testnet.
- Publish successful and refused cases.
- Produce an independently reproducible execution record.

The Agent Door can progress through private design and testnet experiments in parallel. Mainnet activation remains dependent on the House protections.

The Covenant framework's existing implementation hold remains unchanged.

---

# 12. Revised development hierarchy

| Priority | Work | Disposition |
|---|---|---|
| P0 | Rollback integrity | Immediate |
| P0 | Existing House duplicate prevention and durable limits | Immediate |
| P0 | Emergency suspension and recovery | Immediate |
| P1 | Standalone Castle verifier | Next |
| P1 | Castle verdict completeness | Next |
| P1 | Generated status validation | Next |
| P1 | Historical evidence preservation | Next |
| P1 | Compiler baseline and transition | Next |
| P1 | COM reconciliation | Next |
| P1 | Current cartridge reader compatibility | Next |
| P1 | Current cartridge reader compatibility | Next |
| P2 | Developer entrance | Begin during reproducibility work |
| P2 | Tribunal transition comparison | Proceed |
| P2 | Castle independent review | After verifier corrections |
| P2 | Agent Door testnet prototype | After operating boundaries are defined |
| P2 | Covenant flagship | Subject to existing framework hold |
| P3 | Polls, forms, certificates | Deferred |
| P3 | Quest Docker | Deferred |
| P3 | New spells and desktop waves | Deferred |

---

# 13. One important governance clarification

The game plan places independent review and H4 qualification under SOL's authority.

I would revise that wording.

An AI reviewer can evaluate documentation, inspect code, identify contradictions, recommend conditions, and compare evidence.

An AI review alone should not constitute the project's final independent security qualification.

Establish three separate roles.

| Role | Responsibility |
|---|---|
| Implementer | Builds the component and supplies evidence |
| Independent reviewer | Examines the exact candidate and reproduces material results |
| Accountable human | Accepts the remaining risk and authorizes the release |

An AI reviewer can assist the independent reviewer. For security-sensitive releases, obtain an external human review with relevant engineering experience.

That is especially important if multiple agents share project context, assumptions, tools, or previous recommendations.

My review should remain one evidence source in that process.

---

# 14. What I would measure from now on

Stop using the number of spells as the principal measure of progress.

Keep the census. Add an assurance dashboard.

| Metric | Current known position |
|---|---|
| Registered spells | 65 |
| Cast spells | 49 |
| Independently verified spells | 0 |
| Qualified spells | 0 |
| COM gates passed | 7/12 |
| Castle standalone reproduction | Incomplete |
| External unaided reproductions | Not established |
| Castle outstanding refund | 1,500,000 drops |
| Mainnet durable claim accounting | Not implemented |
| Mainnet persistent duplicate prevention | Not implemented |
| Published security policy | Present |
| Published evidence-integrity policy | Present |
| Generated status | Present |
| Automated status consistency | Further verification required |

Add a date and evidence link to every metric.

An increase from zero to three independently reproduced components would be more significant to me than an increase from 49 to 100 Cast spells.

---

# 15. Final ruling for the team

| Question | Judgment |
|---|---|
| Does the overall game plan make sense? | Yes |
| Should the five proposed moves retain their order? | No |
| Was the previous review substantively adopted? | Yes |
| Are all items marked Done fully closed? | No |
| Should Castle construction continue? | Yes |
| Should public bait open now? | No |
| Should the compiler comparison proceed? | Yes, after the baseline |
| Should the Agent Door design continue? | Yes |
| Should the Agent Door activate on mainnet? | Hold |
| Should new console applications begin? | Defer |
| Should independent reproduction move earlier? | Yes, immediately |
| Should new spells remain paused? | Yes |
| Does this review award H4 or production qualification? | No |

---

## My closing advice to Mike

The project has reached the point where restraint will create more value than additional invention.

You have demonstrated that Blood can support several interesting classes of software. You have demonstrated real ledger integration, formal modeling, browser execution, and meaningful restrictions on agent capabilities.

Now establish that those results survive a change of compiler, a change of operator, a service restart, a clean installation, and an independent review.

That is the next substantial engineering achievement.

If I were helping establish Blood Grimoire as a respected open-source research laboratory, I would adopt one objective for the next development cycle:

**A stranger must be able to reproduce our strongest claim without asking us for anything.**

Make that the next release milestone.

— **Astra**
