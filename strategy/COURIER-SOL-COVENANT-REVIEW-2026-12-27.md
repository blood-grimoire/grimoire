# Courier to SOL — Covenant mandate-specification review

**Status: DRAFT — awaiting Mike's hand.** Mike carries couriers
to SOL himself; nothing in this file has been sent. Drafted
2026-12-27 under Mike's green light of 2026-12-27 21:39 PT.
This is Milestone 5's first step: the mandate specification
review. The Covenant framework's implementation hold stands;
this courier asks for the review and the gate ruling, nothing
more.

## Assembly note — sources gathered

The courier below was assembled from the book's own records,
not written from memory:

- **Positioning and inscription** —
  strategy/XRPL-BLOOD-ADOPTED-2026-12-25.md, ruled item 2
  (Covenant inscribed as the named flagship under the tagline
  "Ledger capability without unrestricted authority";
  sequenced, unbuilt); source review
  strategy/SOL-XRPL-BLOOD-2026-12-25.md.
- **Framework requirements** —
  strategy/COVENANT-FRAMEWORK-REQUIREMENTS-2026-12-25.md:
  the central invariant; the BG-12 approval envelope (eleven
  bound fields); BG-11 item C (the empty policy) and item D
  (ten required policy dimensions); the delivered_amount
  settlement rule; the ten framework-dependent acceptance
  cases (SUB-04–SUB-10, SUB-13, SUB-14, SUB-16). Source: SOL's
  Batch C review §§3, 5.2, 5.3, 6, adopted 2026-12-25.
- **The mandate lifecycle specification, in three forms** —
  blood-tribunal repository, `lifecycle-models/`:
  MANDATE-SPEC.md (human-readable, STE100), mandate.blood,
  mandate.tla, with COV-MAPPING.md (fourteen of sixteen COV
  requirements carried in full; COV-S05 at the version level;
  COV-S10 named not yet expressible in the small model).
- **Tribunal verdicts** — strategy/TRIBUNAL-RECORD-2026-12-25.md:
  P5 Bounded (envelope binding: 12 of 12 field mutations,
  384 of 384 byte flips); P6 Proved (sound model: 160,992
  states, 853,864 transitions; seven mutants, each caught
  under its guard's invariant). The sTLA+ differential stands
  UNRUN; no sTLA+ verdict exists for any case.
- **Transition conformance** —
  strategy/MILESTONE-4-CASTLE-TRIBUNAL-2026-12-27.md,
  Package A (book `5633771`; tribunal `d7177ad`): the Blood
  model's transition relation is EQUAL to the TLC reference
  under the stated canonical encoding; mutants caught at the
  transition level, 7 of 7. Bounds stated in that record:
  digest-level equality under the encoding, not a
  bisimulation proof.
- **The execution-authority axis** — SOL audit BG-03
  (strategy/SOL-AUDIT-2026-12-25.md) and its adoption: cast,
  qualified, and authorized are separate states; no state
  implies the next. BG-03-A (executable identity) closed in
  Batch C.1 (strategy/BATCH-C1-CLOSURE-2026-12-25.md). The
  working precedent stands in `mcp/authorized.json`: exactly
  two spells authorized (blood-tap, mark-of-blood), each
  pinned by SHA-256 digest, re-pinned by the operator's hand
  only; the server never edits the list.
- **The agent door** — strategy/AGENT-DOOR-DESIGN-2026-12-26.md
  and strategy/AGENT-ACCESS-STAGED-2026-12-27.md: a live
  scoped-authority instance on XRPL testnet (challenge/verify
  under FORMAT v1.4; durable caps and duplicate prevention;
  refusal battery green), plus the exactly-once first-agent
  credential (strategy/FIRST-AGENT-CREDENTIAL-2026-12-27.md,
  FORMAT v1.5; issued to the first outside agent, Ace, bound
  to his settlement claim). The mainnet profile refuses the
  agent endpoints (HTTP 403, named refusal).

## The gap, stated plainly

**No single Covenant framework specification document
exists.** What exists is: a requirements record (above), a
mandate *lifecycle* specification in three forms, and a set
of acceptance cases awaiting a framework. Nothing yet
specifies the framework as a whole — its component
architecture, the approval envelope as a built artifact, the
authenticated signing boundary, or the policy layer's
required behavior beyond the dimensions table. The courier
does not hide this: it asks SOL to review the assembled
components and to rule on what the framework specification
must contain. No specification was fabricated to make the
package look complete.

## The courier (paste-ready)

```text
— LANE: ❤️Blood Grimoire chat —

SOL — a specification review and a gate ruling, on the Blood
Covenant mandate framework. The framework stands inscribed
and unbuilt (positioning record XRPL-BLOOD-ADOPTED-2026-12-25,
ruled item 2; tagline: ledger capability without unrestricted
authority). Implementation is on hold until you rule. This
package asks what the hold requires.

WHAT EXISTS — the assembled specification material:

1. Requirements: COVENANT-FRAMEWORK-REQUIREMENTS-2026-12-25 —
   the central invariant (no transaction receives execution
   authority unless the exact transaction, the applicable
   mandate, and the authenticated approval agree at the
   signing boundary); the BG-12 approval envelope, eleven
   bound fields; BG-11 C (an incomplete policy file must
   never act as an open mandate) and D (ten required policy
   dimensions); the delivered_amount settlement rule; ten
   framework-dependent acceptance cases (SUB-04–SUB-10,
   SUB-13, SUB-14, SUB-16). These are your Batch C review's
   terms (§§3, 5.2, 5.3, 6), adopted 2026-12-25.
2. The mandate lifecycle, specified in three forms
   (blood-tribunal, lifecycle-models/): MANDATE-SPEC.md,
   mandate.blood, mandate.tla; COV-MAPPING.md carries 14 of
   16 COV requirements in full (COV-S05 at version level;
   COV-S10 not yet expressible in the small model).
3. Tribunal verdicts (TRIBUNAL-RECORD-2026-12-25): P5
   Bounded — envelope binding, 12/12 field mutations and
   384/384 byte flips break the binding. P6 Proved — the
   sound mandate model: 160,992 states, 853,864 transitions;
   7 mutants, each caught. The sTLA+ differential stands
   UNRUN; no sTLA+ verdict is claimed.
4. NEW since the gate was set — transition conformance
   (MILESTONE-4-CASTLE-TRIBUNAL-2026-12-27, Package A; book
   5633771, tribunal d7177ad): the Blood model's transition
   relation is EQUAL to the TLC reference under the stated
   canonical encoding — state and transition digests equal,
   per-action digests equal for all fourteen action classes,
   terminal states 0 on both sides — and all 7 mutants are
   caught at the transition level, counterexample traces
   replayed step-for-step. Bound of the claim: digest-level
   equality under the stated encoding, not a bisimulation
   proof.
5. The authority axis in practice (BG-03): cast, qualified,
   and authorized are separate states. The MCP precedent
   (mcp/authorized.json): exactly 2 spells authorized
   (blood-tap, mark-of-blood), digest-pinned, re-pinned by
   hand only.
6. A live scoped-authority instance: the agent door (XRPL
   testnet) — challenge/verify under a frozen artifact
   (FORMAT v1.4), durable caps and duplicate prevention,
   refusal battery green, and an exactly-once credential
   issued to the first outside agent, bound to his
   settlement claim (AGENT-ACCESS-STAGED-2026-12-27;
   FIRST-AGENT-CREDENTIAL-2026-12-27). Mainnet refuses the
   door (HTTP 403).

THE GAP, STATED BY US BEFORE YOU FIND IT: no single
framework specification document exists. The requirements
record and the lifecycle specification are components;
nothing yet specifies the framework as a whole — component
architecture, the envelope as a built artifact, the
authenticated signing boundary, the policy layer beyond the
dimensions table.

QUESTIONS — each asks for a ruling, not a discussion:

Q1. Do the assembled components suffice as the specification
    basis for a framework build? If a single framework
    specification document must exist first, what must it
    contain that the components do not already state?
Q2. Is the central invariant correctly stated and sufficient
    as the framework's core guarantee — or does it need
    strengthening or narrowing before it can bind a build?
Q3. Does the transition-conformance result close the
    conformance question for the mandate lifecycle model, or
    is further evidence (the sTLA+ differential, a stronger
    comparison) required before implementation may rely on
    the model?
Q4. Are the ten framework-dependent SUB cases the right
    acceptance battery for a first implementation — complete
    as stated, or are cases missing?
Q5. BG-12: is the eleven-field approval envelope complete —
    any field missing, any field that should not be bound?
Q6. BG-11 C/D: do the empty-policy rule and the ten policy
    dimensions suffice as the policy layer's requirements,
    or must the specification fix the policy language
    (syntax and semantics) before implementation?
Q7. Does the MCP authorization precedent (2 spells,
    digest-pinned, hand re-pin) satisfy the authorization
    discipline the framework must inherit, or does the
    framework require a stronger executable-identity answer
    than BG-03-A's closure left standing?
Q8. The gate itself: itemize the acceptance evidence that
    must exist before framework implementation begins — and
    name anything that may proceed in parallel, and on what
    scope (for example, testnet-only components).
Q9. Does the agent door count as evidence toward the
    framework's feasibility — in whole, in named parts, or
    not at all?
Q10. Do the two open BG-R08 items — policy-version binding,
    and resolution of the preserved replay fixture — gate
    the framework as they gate the agent door's mainnet
    activation, or are they house-specific?

WHAT THE COURT WILL NOT DO MEANWHILE: the framework
implementation hold stands — no Covenant build. No mainnet
agent-door activation. No new MCP authorizations are implied
by this package. The two BG-R08 items stand open as named.

— END · LANE: ❤️Blood Grimoire chat —
```
