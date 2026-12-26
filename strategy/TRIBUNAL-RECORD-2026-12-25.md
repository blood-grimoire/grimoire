# The Blood Tribunal — the record

Date: 2026-12-25.
Phase: the Tribunal phase of the Batch C follow-on order.
Authorization: Mike green-lit the phase in the lane chat.
The record states what stands built, what each check returned, and what stands open.
Failures stand in the open.
No claim in this record stands stronger than its evidence.

## The workspace

The Tribunal is one Blood package.
The repository is `blood-grimoire/blood-tribunal`.
The Tribunal is infrastructure.
The Tribunal is not a spell.
The Tribunal does not enter the spell census.
The census stands unchanged at 49 of 65 cast.

The package holds five sections.
The codec section holds the codec properties.
The prepare section holds the prepare properties.
The policy section holds the policy properties and the approval envelope as data.
The lifecycle section holds the mandate model in Blood and in TLA+, the human-readable specification, and the COV mapping.
The witnesses section holds three named regression witnesses.

The dependency law is one-way.
The Tribunal depends on the production packages by path: `blood-xrpl`, `blood-covenant`, and `blood-oath`.
No production package depends on the Tribunal.
The shipped dependency surface of `blood-xrpl` does not change.
The signing boundary does not move.
No spell gains a signer in this phase.
No MCP authorization changes in this phase.
The Covenant framework stands unbuilt.
This phase is specification and judgment only.

The verdict vocabulary is Proved, Bounded, Sampled, Violated, and Unknown.
A property test does not become exhaustive by using `pkg/verify`.
Sampled is evidence, never proof, and stands labeled so wherever it appears.

## The six properties

**Property 1 — field insertion order does not change canonical bytes. Verdict: Proved.**
All 5,040 insertion orders of the seven-field menu Payment produce one serialization, one field encoding, and one signing payload.
A sampled layer stands beside the proof: 300 accepted, 0 rejected, 0 masked.
The sampled layer is evidence only.

**Property 2 — a duplicate field cannot produce a valid bag. Verdict: Proved.**
A duplicate add refuses for every held field, on the typed path and on the raw path: 15 of 15 refusals.
Hand-built bags that bypass the adders and carry one field twice refuse at validation and never serialize: 112 of 112 cases.

**Property 3 — a stricter policy cannot authorize more. Verdict: Proved.**
The enumerated transaction space holds 576 cases.
Within-counts match the hand computation from the rule semantics exactly: base 9, added directive 6, lowered limit 6, redundant directive 9.
Subset violations across the three stricter pairs: 0.
A malformed policy returns the parse-refusal code, so the harness cannot pass on a policy that never parsed.

**Property 4 — equivalent signer sets assemble identically. Verdict: Proved.**
A four-signer universe holds 15 non-empty subsets and 64 ordered assemblies.
Each subset yields exactly one serialization across all its orders.
Per-signer blobs combined in all 24 orders equal the direct assembly.
A sampled layer stands beside the proof: 200 accepted, 0 rejected.
The sampled layer is evidence only.

**Property 5 — a changed approval artifact cannot satisfy the original binding. Verdict: Bounded.**
The property stands at the Oath primitive level, over the BG-12 envelope shape as data.
The envelope is a record, not a built framework.
Each of the 11 envelope fields mutated alone breaks the binding: 12 of 12 cases, counting the approver identity.
Every single-byte flip of the 192-byte binding artifact, under two masks, breaks the binding: 384 of 384.
A sampled layer stands beside the bound: 200 accepted, 0 rejected.
The bound rests on the collision resistance of the underlying hash.
The verdict kind says so: Bounded, not Proved.

**Property 6 — a revoked, expired, or consumed mandate cannot authorize execution. Verdict: Proved.**
The sound mandate model explores clean: 160,992 states, 853,864 transitions, depth 18.
Seven mutant models each remove one guard or add one forbidden action.
The breaks gate catches all seven, each under the invariant the guard exists to hold.
The directed scenario stands: an allowance of 3, two approvals of 2, the first reservation stands, the second refuses.
The liveness audits walk the full explored space.
Stop initiation stands enabled in all 26,832 active states.
A pending stop completes in all 53,664 pending states.
Both outcome resolutions stand enabled at all 47,232 reserved approvals with an unknown outcome.
Recovery stands enabled in all 40,248 down and recoverable states.
Audit failures: 0.

## The mandate model and the COV requirements

The mandate model stands in three forms.
The human-readable specification stands in STE100 at `lifecycle-models/MANDATE-SPEC.md` in the tribunal repository.
The Blood form stands at `lifecycle-models/mandate.blood`.
The TLA+ form stands at `lifecycle-models/mandate.tla`, with its TLC configuration beside it.
Equivalence means the same permitted decisions and the same state changes.
The equivalence stands verified numerically in the experiment section of this record.

Fourteen of the sixteen COV requirements stand carried in full.
COV-S05 stands carried at the version level.
The digest level of COV-S05 belongs to the approval envelope, and property 5 binds the digest there.
COV-S10 stands named not yet expressible in the small model.
The model holds one network by construction, and the network is a constant of the instance, not a variable.
The mapping document in the tribunal repository is the authority for the detail.

## The differential experiment

The addendum protocol governs this experiment.
The reference checker is the Java TLC.
The candidate checker is sTLA+, the TLA+ tools ported to Blood.
Both checkers run the same TLA+ specification of the mandate model.
One worker.
Spec compilation disabled.
The reference TLC is the qualification reference.

Versions on record:

| Part | Version |
|---|---|
| sTLA+ | `vjeux/stlaplus` at commit `98d121b732dc31886097a9f4876be57a1455ae36` (2026-12-25) |
| sTLA+ reference point | tlaplus commit `7c00e6c4f` (TLC 2026.12.16), per the sTLA+ README |
| Blood for the sTLA+ build | 0.0.22, build `#22a8a91f`, confined to the isolated research folder |
| Reference tools | `tla2tools.jar` from tlaplus release v1.8.0 (2026-12-24) |
| Java runtime | Temurin OpenJDK 21.0.13.1+2 LTS, confined to the isolated research folder |
| Court Blood | 0.0.23, untouched by this experiment |

The court's Blood stays 0.0.23.
No court package stands rebuilt with any other compiler.
The Java runtime and the 0.0.22 compiler stand confined under `research/isolated/` in the tribunal tree.
That folder stands excluded from version control.
No system-wide install took place.

### The reference side ran in full

The reference TLC checks the sound specification clean.
All nine invariants hold.
All three temporal properties hold.
The run finds 163,584 distinct states at depth 18.

The specification carries one history variable, `executed`, that the Blood model does not carry.
A history variable refines the state space and constrains no decision.
With the history variable held constant, the reference TLC finds 160,992 distinct states.
The Blood model explores 160,992 states.
The counts match exactly.
The depths match exactly: 18 and 18.
States generated by the reference: 853,865.
Transitions in the Blood exploration: 853,864.
The difference of one is the initial state, which the reference counts as generated and the Blood count does not.
The two models are the same machine, verified numerically.

### The defect-injection table

Seven mutants of the specification each remove one guard.
The mutants mirror the seven defects of the Blood model.
The reference TLC catches all seven.

| Mutant | Reference TLC verdict |
|---|---|
| m1 — no expiry guard | Invariant `NoBadGrant` violated |
| m2 — no allowance guard | Invariant `AllowanceBound` violated |
| m3 — commit on any outcome | Invariant `ConsumeNeedsSuccess` violated |
| m4 — grant while revoked | Invariant `NoBadGrant` violated |
| m5 — agent raises the allowance | Invariant `AllowanceFixed` violated |
| m6 — grant while killed | Invariant `NoBadGrant` violated |
| m7 — a stranger grants | Invariant `NoBadGrant` violated |

The Blood breaks gate catches the same seven defects under the corresponding invariant names.
The two checkers agree on the reference side of every comparison that could run.

### The wall

The sTLA+ side of the experiment did not run.
The sTLA+ build does not stand up on this virtual machine.
Three build attempts stand on record.
The documented build, with thin LTO and profile-guided optimization, died by the kernel out-of-memory killer at 2 minutes 12 seconds.
A plain build died the same way at 2 minutes 25 seconds.
A development build at optimization level 0 died the same way at 35 seconds.
The machine envelope is the cause.
The virtual machine gives a process group about 6.4 gigabytes of memory, and the build exceeds it in the compiler front end.
No swap change, no system install, and no toolchain change stands inside the bounds of this phase, so no fourth attempt stands made.

The consequence stands stated at full weight.
No sTLA+ verdict exists for the sound specification.
No sTLA+ verdict exists for any mutant.
The differential comparison stands unrun, not passed.
Any case where sTLA+ accepts what the reference refuses stands unknown, because the run never happened.
Nothing in this record fakes that run.
The isolated research folder keeps the pinned clone, the confined toolchains, the run directories, and the mutant generator, so the experiment can complete on a machine with more memory without new setup.
The natural home for that run is the Santa Box when it arrives.

## First-attempt failures, stated plainly

The first reference run refused the specification.
The fairness conjunction bound the same variable name twice at one level, and SANY reported a multiply-defined symbol.
The fix binds both fairness clauses under one quantifier.
The corrected specification is the one that stands checked.

The first mutant run harness used wrong relative paths and produced empty output for all seven mutants.
The emptiness was the tell.
The harness ran again with correct paths, and the table above comes from the second run only.

The first allowance mutant tripped the type invariant before the allowance invariant.
The typing bounds of that mutant now stand widened, so the allowance invariant names the catch, as the table shows.

A lint configuration written to silence the one standing lint advice did not take effect.
The configuration stands removed, not left in place as decoration.
The advice stands named in the tribunal verdicts file instead: the mandate state is a 72-byte `Copy` struct against a 64-byte advisory limit, and `Copy` is the model checker's own requirement.

The sTLA+ build wall stands recorded in its own section above.

## Standing gaps

COV-S10 stands open.
A two-network instance of the mandate model is future work.
The differential experiment stands half-run.
The reference side stands complete, and the sTLA+ side stands blocked at the build, on memory.
FQ-01 to FQ-08 stand untouched.
Those gates belong to a framework qualification, and no framework stands built.
The SUB battery stands as framework acceptance requirements, as the framework record already states.
The `blood-ward` finding from Batch D stands open and untouched.
This phase does not touch `blood-ward`, by its own boundary.

## Commits

Errata, appended after filing: the isolated research folder moved after this record first stood filed.
The folder stood under `research/isolated/` in the tribunal tree.
The Blood loader reads a package's own files, and the Java runtime's symbolic links broke `blood check` at the package root.
The environment now stands at `~/workspace/blood-deep-dive/tribunal-experiment/`, outside the package tree, and the package checks clean again.
A pointer stands in the tribunal repository at `research/README.md`.
No version, result, or verdict in this record changes.

The tribunal repository stands at head `07271b7` at the filing of this record.
The book record stands in this file.
The registry checker stands run after this filing.
Its verdict: No drift.
Every checked count agrees with the registry, and the census stands unchanged at 49 of 65 cast.
