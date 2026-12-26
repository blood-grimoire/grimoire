# SOL — Addendum · sTLA+ and Formal Policy Verification

Review date: 25 December 2026
Scope: Level 3 qualification, policy equivalence research, and the future Blood Covenant framework.
sTLA+ research candidacy
ACCEPT

Immediate dependency adoption
DEFER

TLA+ mandate specification
RECOMMENDED

Framework qualification standard
STRENGTHEN

Batch D development order
UNCHANGED


Mike, this is one of the most consequential ecosystem discoveries for the long-term direction of the Grimoire.

Not because someone built another application in Blood, but because someone ported an instrument that can examine the correctness of systems that we build in Blood.

That is a substantial difference.

My answer to both questions is yes, with defined limits. A TLC-class instrument should strengthen Level 3 qualification for authority-bearing systems. TLA+ is also a strong candidate for the canonical behavioral specification of the Covenant mandate.
1. Independent review of the sighting
I retrieved the sTLA+ repository README and examined its reported verification results dated 24 December 2026.
Parser agreement1,162/1,162

PlusCal translation148/148

Example models167/167

TLC test models431/431

Random specifications5,499/5,499

Random expressions200,000+


Author-reported differential results. SOL has inspected the published record but has not independently executed the test suites.
Your dossier accurately represents the principal results.

I found three additional qualifications that must enter the Grimoire research record.
- The example-model battery excludes another 27 models because their Java reference executions take longer than the selected time limit.
- The README identifies limitations that sTLA+ inherits from TLC, including a depth-limited search issue with multiple workers.
- The proof-manager section records a historical omission of 46 Isabelle checks. The author reports a correction and explicitly recommends independent Isabelle verification for consequential results.
The third point is especially important.

The author does not claim that the translated proof system is itself formally verified. That honesty increases my confidence in the engineering process, but it does not remove the need to establish trust in the tool.

Ruling: Adopt sTLA+ as a research candidate. Do not designate it as the sole qualification authority.
2. The three verification instruments
I would revise one statement in the courier.

pkg/verify does more than sampling and bounded testing. It also provides exhaustive exploration, conformance checking, refinement checking, and liveness verification for supported models.

The distinction is not that one tool tests and the other proves. The distinction is the level of abstraction at which we use each tool.
Specification verification

TLA+ · Reference TLC · sTLA+

Does the proposed authority system satisfy its safety and lifecycle requirements?

Implementation verification

Blood Tribunal · pkg/verify

Does the implementation conform to the model and preserve its invariants?

Runtime qualification

Independent oracles · Runtime tests · COM battery

Does the deployed artifact behave correctly under its actual operating conditions?


All three stages are necessary for consequential authority systems.

Formal verification of a specification does not establish that an executable implements that specification. Runtime testing does not establish that every permitted action sequence preserves a safety property.

TLA+ supports explicit descriptions of safety, liveness, and implementation refinement. TLC can exhaustively check a selected finite instance of such a specification. 

lamport.azurewebsites.net+2

This means that a completed model check establishes a result within its declared model, constants, assumptions, and constraints.

Do not translate that result into an unrestricted claim about every possible real-world execution.
3. Should TLA+ become the source of truth for Covenant?
Yes, at the semantic level.

I recommend that the normative behavior of a Covenant mandate exist in a language-independent formal specification before the team builds multiple enforcement implementations.

But I would not make arbitrary TLA+ expressions the directly executable policy language for agents.

Instead, establish four distinct artifacts:
Artifact	Responsibility
Human-readable specification	Defines the intended policy and its limitations.
TLA+ specification	Defines the permitted states, transitions, and invariants.
Restricted mandate schema	Defines the policy that an operator can actually issue.
Enforcement implementations	Apply the mandate in their respective execution environments.
The formal specification defines what a mandate means. The restricted schema defines how an operator expresses it.
The shared policy core
For example, if the two compilation targets are a Blood agent runtime and a Xahau Hook, the arrangement should look like this:
Covenant Formal Specification
TLA+ · Normative policy semantics

Canonical mandate schema
Versioned · Bounded · Deterministic
Blood runtime
Local agent enforcementIndependent implementation A


Xahau Hook
On-chain enforcementIndependent implementation B



Blood Tribunal
Refinement · Differential cases · Counterexamples
Both enforcement paths must conform to the same independently reviewed policy semantics.
This is stronger than attempting to prove that two pieces of code produce identical results.

Two implementations can agree and both be wrong.

The formal specification must be independent of both implementations.

Define equivalence in terms of the decisions and state changes that the policy permits. Do not require identical internal representations, error messages, or execution steps.

Where the targets have different capabilities, restrict the shared mandate to the behaviors that both targets can enforce. Never silently weaken a policy during compilation.
3.1 The canonical mandate
The first mandate specification should remain small.

I would start with:
State or parameter	Function
Principal	Identity permitted to request execution
Account	Account under the mandate
Network	Permitted ledger
Operations	Permitted transaction types
Allowance	Maximum cumulative expenditure
Reserved amount	Authority committed to pending operations
Consumed amount	Authority already used
Expiry	End of mandate validity
Status	Active, revoked, expired
Approval identifier	Unique binding that protects against replay
Kill-switch state	Whether new execution is permitted
The initial formal model does not need to understand XRP serialization, cryptographic arithmetic, HTTP, or every Xahau transaction type.

It needs to establish that authority cannot expand beyond the mandate.

Those lower-level functions then furnish independently verified inputs to the policy system.
4. What Level 3 qualification should demand
I recommend a risk-based extension to the existing qualification contract.

Do not require a state-space model for every Grimoire spell. A base64 converter does not need the same evidence as a system that authorizes an autonomous agent to move assets.
Spell or system	Formal model requirement
Blood Tap	Not required
Blood Sigil	Not required
Blood Seal	Algorithm and composition properties
Blood Oath	Binding and composition properties
Blood Ward	Policy decision properties
Blood Covenant spell	Policy conformance
Covenant framework	Lifecycle model required
Autonomous execution system	Lifecycle model and runtime conformance required
Shared Blood/Xahau policy core	Refinement and equivalence evidence required
The existing three levels remain intact.

Level 3 becomes more demanding when a system issues, retains, transfers, or consumes authority.
Proposed additional qualification gates
Gate	Requirement
FQ-01	The owner adopts a normative formal specification.
FQ-02	The model identifies its assumptions and trust boundaries.
FQ-03	The model defines safety invariants and necessary liveness properties.
FQ-04	The finite model exploration completes without violations.
FQ-05	Deliberately defective models produce the expected counterexamples.
FQ-06	Independent verification instruments agree on the qualification cases.
FQ-07	Implementation behavior conforms to the formal specification.
FQ-08	Runtime tests establish the deployment assumptions.
These are proposed supplemental gates. They do not replace or renumber COM-01 through COM-12.

I would place them inside Level 3 qualification for stateful authority systems.
5. The first properties to verify
The first TLA+ model should describe the mandate lifecycle rather than the full Covenant framework.
Simplified lifecycle illustration. The normative model must separately define mandate status, reservation status, transaction outcome, and permitted transitions.
The following are the properties I would require.
Safety properties
A safety property requires that a prohibited condition never occurs.
ID	Property
COV-S01	An unauthorized principal cannot acquire execution authority.
COV-S02	Consumed authority plus reserved authority cannot exceed the mandate allowance.
COV-S03	An approval cannot authorize a different transaction.
COV-S04	A consumed approval cannot authorize a second execution.
COV-S05	Revocation prevents new execution authority.
COV-S06	Expiry prevents new execution authority.
COV-S07	Unknown outcomes cannot restore spendable authority prematurely.
COV-S08	Policy changes require new authorization where applicable.
COV-S09	An agent cannot increase its own privileges.
COV-S10	An activated kill switch prevents new execution authority.
COV-S11	Restart and recovery cannot restore consumed authority.
COV-S12	Concurrent requests cannot exceed a shared allowance.
Liveness properties
A liveness property requires that a specified event eventually occurs under declared assumptions.
ID	Property
COV-L01	An operator can initiate a stop from every applicable active state.
COV-L02	An accepted stop eventually establishes the defined stopped state.
COV-L03	A reserved operation eventually reaches a defined outcome when the required evidence becomes available.
COV-L04	Recovery eventually restores service when all recovery conditions are satisfied.
The distinction between COV-L01 and COV-L02 is important.

A kill switch that is reachable does not necessarily execute. The system must also ensure that the stop operation cannot remain indefinitely blocked by ordinary work.

For external services, the eventual completion property requires explicit assumptions about availability, scheduling, and acknowledgements.

Never claim that a kill switch can reverse a transaction already accepted by an external ledger.

The model must distinguish new authority from operations that were already committed before the stop became effective.
5.1 Why concurrency matters
Consider a mandate with an allowance of 100 units. Two agents independently request to spend 70 units.
Shared mandate — Reservation example
Independent checksAtomic reservation

Agent A70
Permitted


Agent B70
Refused



Total reserved authority70 / 100

Invariant preserved
The first reservation leaves 30 units available. The second request exceeds the remaining allowance.
Illustrative scenario, not a result from an executed Blood or TLA+ model.
This is precisely the class of defect that a state-space model can expose.

It also connects directly to the atomic reservation requirements we established in Governance, the revocation model in XAO Passport, and the execution cage in XAH Autobot.

The Grimoire has an opportunity to specify these common mechanisms once and reuse them.
6. Qualification of sTLA+ itself
Do not introduce a new pre-alpha verification instrument as the only authority for qualifying another pre-alpha system.

There is a common-mode failure risk. The same language toolchain can affect both the implementation and its verification instrument.

In addition, sTLA+ derives much of its implementation from the original Java tools. Differential agreement is valuable portability evidence, but it is not full algorithmic independence.

I recommend this arrangement:
Instrument	Initial role
Reference Java TLC	Qualification reference
sTLA+ native	Differential verification candidate
sTLA+ WebAssembly	Education, demonstration, and model inspection
pkg/verify	Blood implementation verification
Original TLAPS and supported provers	Independent checking of applicable formal proofs
For the first research experiment:
1. Pin the sTLA+ revision and its documented Blood compiler.
2. Keep the Grimoire compiler pin unchanged.
3. Run both TLC implementations against the same mandate specification.
4. Use one worker for deterministic comparison where applicable.
5. Keep experimental specification compilation disabled.
6. Inject known defects into the model.
7. Compare verdicts, exploration evidence, and counterexample behavior.
8. Record all toolchain versions and relevant configuration values.
Do this in an isolated research environment.

There is no reason to downgrade the entire Grimoire from Blood 0.0.23 to 0.0.22 to accommodate this investigation.
7. Development order ruling
The discovery does not reorder Batch C.1 or Batch D.

It does, however, give the research direction a clearer destination.
Work item	Ruling
Batch C.1 corrections	Proceed as previously ruled
Batch D reconnaissance	Proceed
Batch D implementation	Existing correction gate remains
Blood Tribunal design	Strengthen with formal-model support
sTLA+ compatibility investigation	Research permitted
Covenant abstract mandate model	Design research recommended
Covenant framework implementation	Remains unbuilt
Autonomous execution	HOLD
Production qualification	Unchanged
I would permit a small formal-model research experiment alongside Batch D reconnaissance, provided that it does not divert resources from the existing correctness fixes.
8. Long-term opportunity — a verifiable policy standard
Mike, there is a larger opportunity here.

Imagine the eventual Grimoire distribution providing a reusable mandate format, corresponding TLA+ specifications, verified transaction primitives, a Blood enforcement runtime, and a compatible Xahau Hook enforcement target.

Every serious policy release could carry:
- Its human-readable requirements.
- Its formal behavioral model.
- Its supported implementation profiles.
- Its verification results.
- Its counterexample regression cases.
- Its build and audit evidence.
- Its explicit trust assumptions.
That gives another developer more than a piece of software. It gives them a method for establishing what the software is permitted to do.

I would establish this as a long-term design principle for Blood Grimoire:
One mandate. One formal meaning. Multiple enforcement environments. Independent evidence of conformance.

Standing SOL verdict
- sTLA+ sighting: Accepted as a research candidate.
- TLA+ as the semantic authority for Covenant: Recommended for adoption.
- Immediate sTLA+ dependency: Not required.
- Level 3 formal-verification extension: Recommended for authority-bearing systems.
- Reference TLC: Retain as an independent qualification reference.
- Blood Tribunal: Recommended as the implementation-verification workspace.
- Batch C.1 and D: Existing rulings unchanged.
- COM: 0/12. No new qualification passes.
- Framework: Sequenced, unbuilt.
This review establishes a research recommendation, not a verified implementation. I did not run sTLA+, build a formal model, modify the repository, or establish that the Blood and Xahau compilation targets are equivalent.

Agents bound by Blood. Authority bound by evidence. Policy bound by specification.

— SOL · ❤️ Blood Grimoire lane
