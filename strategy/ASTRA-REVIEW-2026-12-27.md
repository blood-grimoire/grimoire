[Filing note, Alfred, 2026-12-27: Astra's independent review of the Blood Grimoire, pasted verbatim by Mike. Astra is Mike's ChatGPT reviewer; the review was commissioned via a pointer drafted in the Blood Grimoire chat (2026-12-27 13:03 PT) and reviewed the book at commit f9f4143. Filed as evidence only — no finding in it is adopted, and no work is authorized, by this filing.]

# Blood Grimoire — Independent project review

**Date:** December 27, 2026  
**Book reviewed:** [grimoire @ f9f4143](https://github.com/blood-grimoire/grimoire/tree/f9f4143)  
**Scope:** Project direction, engineering maturity, public claims, governance, documentation, and safety.

Mike and team,

My honest assessment is that Blood Grimoire is a credible experimental engineering project with a coherent technical purpose. Its strongest contribution is the combination of restricted agent capabilities, ledger-based enforcement, and reproducible evidence.

Its greatest weakness is that the project is expanding faster than its assurance process can keep up.

There is also one material discrepancy between your description of the project and what I found in the repositories and live website. I would address that immediately.

I reviewed the public records, selected source files, registry data, the live SanguineOS desktop, and the Cloudflare deployment information. I did not execute the complete test suites, independently replay the ledger history, inspect private credentials, or perform penetration testing.

This is an outside engineering review. It does not constitute independent security qualification.

---

# 1. Executive assessment

These are my judgment scores. They are not measured qualification scores.

| Area | Assessment | Score |
|---|---|---:|
| Technical direction | Strong | 9/10 |
| Originality | Strong | 9/10 |
| Engineering discipline | Good | 8/10 |
| Experimental evidence | Good | 8/10 |
| Architecture | Promising | 8/10 |
| Documentation depth | Strong | 9/10 |
| Documentation consistency | Needs improvement | 5/10 |
| Independent reproducibility | Developing | 6/10 |
| Governance | Developing | 5/10 |
| External developer accessibility | Developing | 6/10 |
| Production readiness | Early experimental | 3/10 |

**Overall, I would take this project seriously as an open-source research laboratory.**

I would be comfortable recommending it to experienced developers interested in experimental programming languages, agent restrictions, and ledger applications.

I would not yet recommend using it to protect assets of material value.

Those assessments are compatible. A research project can produce valuable engineering work long before it becomes suitable for production.

---

# 2. The most important finding

## BG-R01 — The project is already operating beyond its stated laboratory boundary

**Severity — High**

Your introduction says that all ledger work takes place on public test networks and that no production funds are involved anywhere.

The public records contradict that statement.

### What I found

| Source | Published or observed position |
|---|---|
| [Organization README](https://github.com/blood-grimoire/.github/blob/main/profile/README.md) | Testnet only, throwaway keys only, no production |
| [Grimoire README](https://github.com/blood-grimoire/grimoire/blob/f9f4143/README.md) | Testnet-only badge and laboratory restrictions |
| [agents.json](https://github.com/blood-grimoire/grimoire/blob/f9f4143/agents.json) | No keys, payments, production, or real secrets |
| [Ledger Console](https://github.com/blood-grimoire/ledger-console) | Records successful XRPL mainnet activity |
| [House Worker source](https://github.com/blood-grimoire/ledger-console/blob/main/house-worker/src/worker.js#L8-L26) | Mainnet as the primary network, with a stated 25 XRP house float |
| [Live SanguineOS](https://bloodgrimoire.com) | Cartridge Loader explicitly displays MAINNET |

I also confirmed through Cloudflare that the public domain and `house.bloodgrimoire.com` have separate Worker assignments.

The distinction between the Grimoire laboratory and the Cartridge House appears intentional. The public organization documentation does not communicate it consistently.

The Ledger Console README is relatively candid about the custody arrangement. It describes a house signing credential stored as a Worker secret and operational limits maintained in memory.

That is consequential mainnet infrastructure, even if the game rewards have no intended market value.

I did not independently confirm the current house balance or inspect its signing credentials.

### Required correction

Separate the public project into explicit operating categories.

| Category | Network | Authority |
|---|---|---|
| Grimoire developer tools | Local and laboratory | Declared capabilities |
| Blood XRPL qualification | Testnet | Disposable test keys |
| Hookcraft and Castle | Xahau testnet | Experimental account authority |
| Ledger Console and Cartridge House | XRPL mainnet and testnet | House-controlled issuance |
| SanguineOS | Mixed | Application-specific |

Put this distinction in the organization README, the book README, and the website.

Remove organization-wide statements that prohibit activities a published project already performs.

This is the first correction I would make because it affects the credibility of every subsequent safety claim.

---

# 3. What the project does particularly well

## 3.1 The central architectural thesis

**Ledger capability without unrestricted authority** is a worthwhile engineering objective.

The ecosystem needs tools that let agents perform useful work without giving them unrestricted access to wallets, signing credentials, files, or networks.

The most interesting parts of your architecture fit together naturally.

| Component | Engineering purpose |
|---|---|
| Blood | Express and restrict program capabilities |
| Blood XRPL | Provide ledger-specific representations and operations |
| Ward | Inspect transactions |
| Covenant | Evaluate delegated authority |
| Oath | Bind approvals to specific representations |
| Tribunal | Check policy properties and state transitions |
| Hookcraft | Apply restrictions at the ledger |
| Castle | Exercise the combined system |

This is coherent.

The relationship between these components is more valuable than the total number of components.

I would make this architecture the primary explanation of the project.

## 3.2 Publishing engineering failures

The Castle emergency-stop incident is the strongest individual engineering record I reviewed.

[Castle KILL correction and verification record](https://github.com/blood-grimoire/grimoire/blob/f9f4143/strategy/CASTLE-KILL-FIX-2026-12-27.md)

The original implementation expected a one-byte parameter. The installation process supplied eight bytes. The discrepancy left the intended safeguard inactive.

The team subsequently:

- Identified the configuration mismatch.
- Recorded the original failure.
- Corrected the parameter contract.
- Changed malformed configuration behavior to fail closed.
- Extended the test suite.
- Repeated the operational demonstration.
- Preserved the previous findings.

That is useful engineering evidence.

More importantly, the incident establishes why successful compilation, a successful installation, and a successful transaction do not establish that a safeguard is active.

I would turn that incident into a permanent acceptance test for every future safety-critical Hook.

## 3.3 The Tribunal

[Blood Tribunal](https://github.com/blood-grimoire/blood-tribunal) is one of the project's most promising repositories.

The [Tribunal record](https://github.com/blood-grimoire/grimoire/blob/f9f4143/strategy/TRIBUNAL-RECORD-2026-12-25.md) distinguishes between several forms of evidence.

The original mandate model reports:

- 160,992 distinct states.
- 853,864 transitions.
- Maximum exploration depth of 18.
- Seven deliberately defective models detected.
- Fourteen of sixteen mandate requirements represented in full.
- Explicit limitations on the remaining requirements.

The use of deliberately defective models is particularly valuable. A model checker that successfully completes every run provides limited confidence unless the team also demonstrates that it detects meaningful errors.

The subsequent Castle model extends that work into twelve integration properties.

This is an unusually ambitious direction for a project of this size. Continue it.

## 3.4 The distinction between construction and qualification

I independently counted the entries in `agents.json`.

| Registry measure | Confirmed |
|---|---:|
| Unique spell names | 65 |
| Cast | 49 |
| Remaining proposals | 16 |
| Cast proportion | 75.4% |

The count is internally consistent.

The more important fact is that the project retains a separate qualification process. The published Coverage record also acknowledges five failed COM gates from the first twelve-gate run.

That is considerably more informative than a generic test-passing badge.

---

# 4. Where the claims outrun the evidence

## BG-R02 — The compiler guarantee is too broad

**Severity — High**

The opening README states:

> A tool in this book can only touch what it declares. Nothing else flows.

I would remove that sentence.

It makes an unconditional security claim about a pre-alpha compiler, its runtime, its dependencies, its host environment, and potentially its deployment process.

The project's own documentation acknowledges:

- Ownership-checker limitations.
- Unqualified cryptographic components.
- Unqualified TLS.
- Host interoperability.
- Build transformations.
- Separate runtime authorization decisions.

The effect system can provide meaningful restrictions without establishing every aspect of that broader claim.

### Recommended replacement

> Blood checks declared effects during compilation. Each tool documents its permitted capabilities, runtime dependencies, host assumptions, and remaining restrictions. The project is experimental and has not completed independent security qualification.

That wording preserves your technical contribution and gives external reviewers a claim they can evaluate.

## BG-R03 — The meaning of Verified is inconsistent

**Severity — Medium**

The [Grimoire specification](https://github.com/blood-grimoire/grimoire/blob/f9f4143/GRIMOIRE.md) correctly reserves Verified as a separate lifecycle state.

The opening README still describes all fourteen founding tools as verified.

I understand the intended distinction between successful internal checks and independent verification. A new visitor cannot reasonably be expected to infer it.

Use one vocabulary everywhere.

| Status | Meaning |
|---|---|
| Proposed | Concept recorded |
| Written | Specification complete |
| Cast | Implementation and required internal tests complete |
| Independently reviewed | Separate review completed for a named version |
| Qualified | All applicable qualification gates passed |
| Authorized | Operator explicitly permits execution |
| Retired | No longer supported for active use |

Authorization should remain independent of maturity.

A qualified tool does not automatically receive permission to act.

## BG-R04 — The strategy document is substantially behind the implementation

**Severity — Medium**

The [strategy document](https://github.com/blood-grimoire/grimoire/blob/f9f4143/STRATEGY.md) still describes:

- Twelve proposed Ledger spells.
- An absent MCP server.
- Future Hookcraft cookbook development.
- Agent integration as unstarted.

Other public records show:

- Twenty-eight Ledger spells marked Cast.
- An existing [MCP implementation](https://github.com/blood-grimoire/grimoire/tree/f9f4143/mcp).
- A completed initial Hookcraft collection.
- Multiple Castle build and hardening records.

The [Hookcraft README](https://github.com/blood-grimoire/grimoire/blob/f9f4143/hookcraft/README.md) still describes the Castle as an unauthorized design while the latest commit contains its subsequent verification results.

This is a significant problem for an outside reviewer.

The historical records are useful. The navigation documents must accurately describe the current state.

I would introduce a generated `STATUS.md` that every entry point references.

---

# 5. Castle assessment

The Castle is an effective integration experiment. It connects several parts of the project that would otherwise remain isolated demonstrations.

I reviewed the latest published [machine-readable verdict](https://github.com/blood-grimoire/grimoire/blob/f9f4143/hookcraft/cookbook/castle/verdict-rev2.json).

| Observation | Published result |
|---|---:|
| Ledger headers expected | 12,340 |
| Ledger headers recorded | 12,340 |
| Reported header-chain discontinuities | 0 |
| Unique transactions | 107 |
| Accounts reconciled | 9 |
| PORTCULLIS authorization outstanding | 0 |
| Outstanding Gatehouse refund | 1,500,000 drops |

I independently recalculated the balance arithmetic from the nine reconciliation entries. All nine matched the reported closing balances.

That confirms the arithmetic consistency of the supplied artifact. Independent ledger reconstruction remains outstanding in this review.

## BG-R05 — WALL HELD requires a prominent scope statement

**Severity — Medium**

The verification record uses a single ledger node. The additional transport checks do not provide an independent ledger source.

The record also identifies:

- Incomplete visibility into some effective Hook configuration.
- An outstanding refund liability.
- Remaining policy-control limitations.
- Incomplete red-team coverage.
- Exclusion of custody-compromise resistance.

These qualifications are important.

I recommend a public result that reads as follows.

> **No unauthorized external payout detected during the recorded testnet interval.**
>
> Nine account balances reconciled. One refund liability remains outstanding. The review used one ledger source. Custody compromise and unrestricted governance authority remain outside the tested guarantee.

You can retain **WALL HELD** as the visual headline if that explanation remains immediately visible.

### What would strengthen the Castle

Publish a complete, independently executable verification package containing:

1. The frozen opening manifest.
2. The closing manifest.
3. The recorded ledger interval.
4. The classification rules.
5. The exact verifier source.
6. The dependency versions.
7. The expected result.
8. The outstanding obligations.
9. Instructions for verification against an independent ledger source.

The current record references a verifier in the laboratory environment. An external reader should be able to reproduce the result without access to that environment.

That would make the Castle considerably more valuable to other developers.

---

# 6. Formal verification assessment

## BG-R06 — Agreement in state counts is supporting evidence

**Severity — Medium**

The Blood model and reference TLC model reportedly reach the same number of states.

That is useful corroboration. Equal state counts alone do not establish semantic equivalence.

Two transition systems can have matching state counts while permitting different transitions, different unauthorized actions, or different terminal behavior.

For the next Tribunal increment, I recommend comparing:

- Initial state definitions.
- Reachable state projections.
- Permitted transitions.
- Rejected transitions.
- Terminal states.
- Counterexamples from deliberately defective models.
- Safety and liveness properties.

The two-network mandate requirement also deserves explicit attention before any cross-network authorization framework receives qualification.

### Keep these evidence classes separate

| Evidence | Establishes |
|---|---|
| Unit tests | Behavior for individual examples |
| Differential tests | Agreement with a reference for tested inputs |
| Property tests | Behavior across generated or enumerated inputs |
| Model checking | Properties of a specified model within its search bounds |
| Implementation conformance | Agreement between executable behavior and the specification |
| Independent review | Separate assessment of the claims and evidence |

The project is developing strength in the first four categories.

The next substantial engineering improvement lies in the final two.

I would prioritize implementation conformance over another large increase in the number of model states.

---

# 7. Ledger Console and the character system

## BG-R07 — Public recomputability needs a precise definition

**Severity — Medium**

The [Ledger Console repository](https://github.com/blood-grimoire/ledger-console) describes an interesting character-record system.

An outside observer can potentially:

- Read the public event history.
- Reconstruct the character's statistics.
- Apply the recorded progression rules.
- Check whether the resulting character matches the displayed character.

That is a useful property.

It does not automatically establish that every original gameplay event was legitimate.

The house retains issuance authority. Its replay and authorization system determines which events receive ledger records.

Separate the following claims explicitly.

| Claim | Required evidence |
|---|---|
| Character state is publicly recomputable | Public trail and deterministic reader |
| Character history has a recognized issuer | Issuer identity and event verification |
| Gameplay was valid | Replay evidence and game-version binding |
| Issuance was fair | Issuance policy and enforcement evidence |
| Issuer cannot exceed its authority | Independently enforced restrictions |

I would describe Ledger Console as a **publicly replayable character history with house-controlled issuance**.

That description is useful and defensible.

## BG-R08 — Mainnet issuance governance needs improvement

**Severity — High**

The published House Worker source describes its operational limits as in-memory and specific to an execution isolate. It acknowledges that a restart resets those limits.

The README also records an unresolved production replay discrepancy.

The current arrangement is unsuitable for rewards that acquire financial value or transferable economic significance.

Before expanding the mainnet system, I would require:

- Durable issuance accounting.
- Atomic enforcement of issuance limits.
- Persistent duplicate prevention.
- Explicit policy-version binding.
- An independently controlled emergency suspension.
- A documented signing-key recovery and rotation procedure.
- A permanent regression case for the known replay discrepancy.

There is no need to discard the character experiment. Keep the rewards nonfinancial while the team resolves these issues.

---

# 8. Website and first-time visitor experience

I visited [bloodgrimoire.com](https://bloodgrimoire.com), entered SanguineOS, inspected the registry, and opened the Cartridge Loader.

The retro desktop gives the project a recognizable identity. It also provides a practical demonstration environment for software that would otherwise require a local build.

However, the desktop currently asks a first-time visitor to understand too many project-specific concepts.

## What works

- The project has a distinct visual identity.
- The desktop exposes working application entry points.
- The registry displays the 49/65 distinction.
- The Cartridge Loader identifies mainnet use.
- Character viewing is separated from ownership proof.
- The project openly identifies its experimental status.

## What I would change

### A. Resolve the network presentation

During my visit, the Cartridge Loader displayed MAINNET while the desktop status area displayed XRPL TESTNET.

That creates unnecessary ambiguity even if the two labels describe different applications.

Give every ledger-connected window its own persistent network indicator.

Use a neutral desktop status when multiple networks are available.

### B. Remove absolute wallet assurances

The Cartridge Loader says that nothing there can take the user's XRP.

Replace that broad statement with a precise description of the expected wallet request.

For example:

> This sign-in request proves account ownership. It does not request a payment. Check the request in your wallet before you approve it.

### C. Provide a conventional developer entrance

Keep SanguineOS.

Add a conventional page at `/developers` with immediate access to:

- Architecture.
- Installation.
- Three recommended tools.
- Capability explanations.
- Test instructions.
- Current project maturity.
- Known limitations.
- Contribution instructions.
- Security reporting.

A developer should be able to evaluate Blood Grimoire without learning its fictional terminology or navigating a simulated operating system.

---

# 9. Governance and team safety

This is the area where I would invest the most organizational effort.

A two-person project with multiple agents can generate code and documentation much faster than two people can meaningfully inspect it.

The bottleneck becomes accountable review.

## BG-R09 — Establish human ownership of security decisions

Every security-sensitive component should identify:

- Its accountable human maintainer.
- Its implementation author.
- Its reviewer.
- Its approved version.
- Its permitted deployment environment.
- Its outstanding limitations.
- Its rollback procedure.

An agent may implement, test, document, or review a change.

The final authorization for custody, signing, deployment, or mainnet use should belong to a named human.

Multiple agents operating under one shared set of assumptions do not automatically provide independent assurance.

## BG-R10 — Establish release governance

I would apply a common repository standard to all active components.

| Control | Recommended requirement |
|---|---|
| Default branch | Protected |
| Security-sensitive changes | Human review |
| Releases | Immutable version references and artifact digests |
| Dependencies | Locked and recorded |
| CI | Reproducible checks with retained results |
| Credentials | Separate by project and environment |
| Deployment | Explicit authorization and rollback |
| Security reporting | Published responsible disclosure process |
| Failed tests | Retained with the affected version |
| Status changes | Evidence-linked approval |

I did not inspect every repository's branch protection, CI configuration, or organization permissions. These are governance requirements I would verify before granting a higher maturity rating.

## BG-R11 — Preserve the integrity of the evidence process

Your earlier disclosure concerning manually completed transaction-hash digits deserves continued attention.

The [H1 record](https://github.com/blood-grimoire/grimoire/blob/f9f4143/strategy/HOOKCRAFT-HARDENING-H1-2026-12-26.md) records corrective work, a consumer search, receipt reconciliation, and the creation of an automated checker.

That response is appropriate.

Make the rule permanent across all projects.

**An agent must be permitted to return an incomplete result.**

A missing receipt is an acceptable engineering outcome. An invented receipt is an integrity failure.

Design the automation so that `PENDING`, `UNKNOWN`, and `NOT RUN` are valid terminal outputs for an individual work assignment.

---

# 10. What I would prioritize next

I would impose a temporary freeze on the creation of additional spells.

You already have enough material to establish whether this architecture works.

## First priority — Establish a trustworthy public record

**Suggested duration — One week**

- Correct the mainnet and testnet descriptions.
- Remove inconsistent verification terminology.
- Update the strategy and Hookcraft entry points.
- Generate a common status page.
- Reconcile the outstanding COM qualification failures.
- Publish a clear security policy.
- Document the outstanding Castle refund.

## Second priority — Make the evidence independently reproducible

**Suggested duration — Two weeks**

Select a representative subset of the project.

| Component | Reason |
|---|---|
| Mark of Blood | Minimal capability example |
| Blood Sigil | Input validation example |
| Blood Ward | Transaction policy example |
| Blood Covenant | Mandate evaluation |
| Blood Oath | Approval binding |
| Blood XRPL | Shared protocol dependency |
| Blood Tribunal | Formal verification |
| Castle verifier | Ledger-level integration |

Provide one documented path from a clean environment to the expected verification results.

Ask an external developer to follow those instructions without assistance.

Record every missing dependency, undocumented assumption, confusing term, and failed step.

That exercise will teach you more about external readiness than another hundred internally successful tests.

## Third priority — Complete one end-to-end reference workflow

**Suggested duration — Two to four weeks**

My preferred flagship demonstration is a restricted agent authorization workflow.

1. A human defines a small mandate.
2. An agent prepares a proposed transaction.
3. Ward evaluates the transaction.
4. Covenant evaluates the mandate.
5. Oath binds the approved representation.
6. An isolated testnet authority handles the permitted action.
7. A ledger control applies the corresponding restrictions where supported.
8. An independent verifier produces the evidence record.

The demonstration should include:

- Successful authorization.
- Refusal.
- Expiry.
- Revocation.
- Duplicate processing.
- Restart recovery.
- Policy changes.
- Unavailable evidence.
- Failure after authorization.

This would demonstrate the actual value of Blood Grimoire to developers who have never heard of Blood.

The existing Covenant framework hold should remain until its specification and acceptance evidence receive the required review.

---

# 11. What I would drop or defer

| Work | Recommendation |
|---|---|
| Expanding from 65 to 100 spells | Pause |
| Additional experimental desktop applications | Defer |
| Large-scale same-account Hook stacking | Defer |
| General-purpose autonomous signing | Hold |
| Financially valuable game rewards | Hold |
| Developing additional cryptographic primitives | Avoid unless essential |
| Supporting additional ledger ecosystems | Defer |
| Replacing established verification tools solely to make everything Blood-native | Defer |
| Adding new terminology for existing engineering concepts | Reduce |
| Additional Castle seasons | Wait for independent reproduction of season one |

I would retain the game, desktop, Tribunal, and Castle.

Each has a distinct purpose. The challenge is to stop them from becoming four independent products that require four separate development teams.

---

# 12. The largest opportunity

I think the most valuable eventual deliverable is a **verifiable authorization framework for agents**.

A developer building an agent should be able to answer six questions.

| Question | Expected answer |
|---|---|
| What can the agent do? | Its declared capabilities |
| What may the agent do? | Its active mandate |
| Who approved the action? | The authorization record |
| What exactly was approved? | The bound transaction representation |
| What actually happened? | The execution and ledger evidence |
| Can someone else verify it? | The independent verifier |

You already have experimental components that address each question.

The opportunity is to make them work together under one documented contract.

That would be useful beyond XRP Ledger software. The ledger ecosystem simply gives you an unusually good environment in which to demonstrate it.

---

# Final verdict

| Question | Judgment |
|---|---|
| Is the work coherent? | Yes |
| Is the technical direction worthwhile? | Yes |
| Is the documentation substantial? | Yes |
| Is the documentation consistently accurate? | No |
| Are the experimental results meaningful? | Yes, within their recorded scope |
| Are all results independently reproducible? | Not established |
| Is the project entirely testnet-only? | No |
| Is the governance mature enough for material custody? | No |
| Should development continue? | Yes |
| Should the project expand its scope immediately? | No |
| Should independent qualification begin? | Yes, on a small representative subset |

**My recommendation is to spend the next development cycle making the existing work easier for strangers to verify.**

For a two-person open-source project, the volume of experimental work is substantial. The next milestone should measure whether another engineering team can reproduce it, understand its restrictions, and trust its published conclusions without knowing either of you.

That is the transition from an interesting laboratory to a dependable open-source project.

— **Astra**
