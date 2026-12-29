# Blood Covenant — Stage 2 Design-Review Package (DRAFT)

**Status:** DRAFT — prepared for Mike's decision. **This
package authorizes nothing.** It is a scoping and design
document: it defines what a stage 2 release *would* cover,
lays out the design questions the release would have to
answer, and records the decisions as Mike's to make. No
implementation is built by this package, no code is written
under it, no credentials of any kind are created, and
nothing is sent anywhere. **Stage 2 remains HOLD** until
Mike's separate release, given on the scope text in §1 of
this package or as he amends it. Stages 3, 4, and 5 remain
behind their own gates regardless of anything in this
document.

**Authority and basis:** prepared under Mike's
authorization of 2026-12-28 ("Scope stage 2 — prepare the
design-review package," tapped option confirmed in text,
18:29 PT, Blood Grimoire chat). The governing basis is the
adopted specification set for interpretation revision
`covspec-0.4.1`, accepted by Mike 2026-12-28 (Stage 1
adoption record,
[COVENANT-V04-ADOPTION-RECORD-2026-12-28.md](COVENANT-V04-ADOPTION-RECORD-2026-12-28.md)
@ book `8fc48ca`): specification v0.3 (@ book `4e0019a`),
the v0.4 draft (@ book `1f9ae3e`), the v0.4 corrected
draft (@ book `f353e9b`), the v0.4 integration draft
(@ book `f64dede`), and the v0.4 closure draft
(@ book `edb18af`), with the closure fixtures as companion.
Astra's final closure review (@ book `7cf6ed0`) returned
technical verdict **CLEAR** — COV-V04-01..08 all CLOSED,
v0.4 technical specification clearance GRANTED — and
recorded stage 2 as **HOLD: separate authorization and
applicable design review required**. This package is the
preparation for that design review and for Mike's release
decision. It is not the design review's verdict, and it is
not the release.

**What exists today (Phase 1, for reference):** the
synthetic/offline implementation at
`blood-grimoire/covenant-framework` @ `80eb806` (local:
`~/workspace/blood-covenant/`) — a Python 3.12,
standard-library-only engine implementing the v0.3
synthetic profile: canonical serialization, COVPOL1 policy
interpretation, the COVART1 envelope codec, mandate and
observation layers, a hash-chained evidence record with an
append-only local anchor, the lifecycle/boundary engine,
and an independent verifier. Its conformance record
(RESULTS.md, 2026-12-28) is green across the 13 approval
fixtures, the 34 acceptance groups of its phase, the 12
paper scenarios, the lifecycle properties, the verifier
five-way exercise, and the offline freshness exercise. Its
recorded NOT RUN list and named limitations are the honest
starting point for §3 below: no real authentication
mechanism, no §7 binary transaction codec (`covtxsyn/1` is
a labeled-string stand-in that binds the amount only), no
live demonstration, and no live-endpoint freshness
qualification. One Phase 1 statement is superseded *as
specification* and is recorded here so it is not carried
forward by mistake: the Phase 1 README's note that a real
authentication mechanism "requires a future spec revision"
was true under v0.3; v0.4 **is** that revision (`covsig/1`,
Ed25519), and it is now adopted. What remains gated is its
*implementation*, which is exactly stage 2's subject.

---

## 1. The release definition — what stage 2 is, and the proposed scope

### 1.1 Stage 2 under COV-SGN-13

The staged ladder (COV-SGN-13, corrected draft §9) grants
authority per stage, and no stage's grant implies any later
stage's. Stage 2 is defined there as:

> **Stage 2 — Implementation release.** Precondition:
> explicit human authorization naming the phase and its
> bounded scope. Permitted scope: construct an **offline
> candidate** using **non-operational credentials** only.

Two rules from the same section bind everything proposed
below: **a build authorization (stage 2) provides no
authority to sign against any live account; and a passing
offline suite (stages 2–3) provides no authority to
activate a signing service (stage 4).** Astra's final
ladder restates stage 2 identically: HOLD, separate
authorization and applicable design review required.

So a stage 2 release, if Mike gives it, authorizes exactly
one thing: the design and construction of an offline
candidate implementation of the adopted real profile
(`covspec-0.4.1`), exercised only against non-operational
test credentials and recorded or synthetic observations,
producing evidence for a later, separate stage 3
qualification decision. It authorizes nothing else, and
the candidate it produces is not a service: it is not
deployed, not connected, and not operated.

### 1.2 The proposed bounded scope — decision text

The following is drafted as the text Mike could adopt,
amend, or refuse. It is worded so that a yes is
unambiguous about what it covers and what it does not.

> **Proposed stage 2 release (for Mike's adoption or
> amendment).** Mike authorizes the construction of an
> offline candidate implementation of the Covenant real
> profile under interpretation revision `covspec-0.4.1`,
> bound to the adopted governing artifact set and its
> frozen COVREV1 entry, as follows.
>
> **In scope — the candidate comprises:**
>
> 1. The approval tool of COV-ATH-07 (as restated in the
>    closure draft), including the display contract and
>    the display clarification recorded with the adoption
>    (§3.1 of this package).
> 2. The credential lifecycle of COV-ATH-05 and
>    COV-ENV-15 — enrollment authority, proof of
>    possession, validity intervals, supersession,
>    revocation, and the independent stop-only emergency
>    authority — exercised only with non-operational test
>    credentials generated under §3.2's custody shape.
> 3. The issuance lifecycle of COV-ENV-17 (intent
>    preserved before signature; attempt vs terminal
>    refusal; atomic registration under the
>    (`credential_ref`, `envelope_digest`) uniqueness
>    key).
> 4. A signer candidate implementing the contract of
>    COV-SGN-10/11/12/14/15 — authenticated commitment,
>    production/release separation, the recovery table,
>    and the COV-SGN-15 ordering mechanism selected under
>    §2 of this package — holding test keys only, in
>    isolated custody inside the candidate, with its
>    output releasable only inside the offline harness.
> 5. The transaction layer of §7 and Annex TXN-A:
>    adoption of the network's canonical binary codec as
>    a trusted, manifest-named artifact (§3.5), the
>    R1–R5 representation chain, and byte-exact digest
>    reproduction evidence under COV-A33.
> 6. The verifier/boundary exercised against the real
>    profile, including both directions of profile
>    isolation (COV-A28).
> 7. The observation/freshness mechanism of COV-POL-23,
>    designed and exercised against recorded and synthetic
>    observations only (§3.7).
> 8. The acceptance battery of §4 of this package, run
>    offline, with all tallies reported with their
>    provenance and all NOT RUN items recorded as such.
>
> **Expressly out of scope — the release does NOT
> authorize:**
>
> - Live signing on any network, testnet included; any
>   transaction submission to any ledger, by any path.
> - Operational credentials of any kind: no real approver
>   keys, no enrollment of any credential as operational,
>   no key material belonging to any person or any live
>   account. Test credentials are synthetic, labeled, and
>   never enrollable as operational (COV-ATH-05).
> - Any network client, endpoint configuration, or live
>   observation source in the candidate. (Live-endpoint
>   freshness *evidence* is a stage 4 precondition under
>   COV-SGN-13, not a stage 2 activity.)
> - Any deployment, hosting, or operation of the candidate
>   as a service; any general-purpose signing endpoint
>   (prohibited by COV-SGN-10 in any case).
> - Any MCP authorization change (standing authorizations
>   remain exactly the two spells already authorized:
>   Mark of Blood and Blood Tap).
> - Any change to the adopted specification bytes, the
>   frozen COVREV1 entry, or the Phase 1 implementation
>   except as the design review separately records.
>
> The release takes effect only when Mike gives it, on
> this text or as amended, after the design review in §5
> (decision D2-06) has reported. A passing candidate suite
> under this release is evidence for stage 3 only; it
> activates nothing.

### 1.3 What the design review must do before the release is ripe

The release text above presupposes three things this
package exists to settle: the ordering mechanism (§2),
the component design questions (§3), and the decisions
ledger (§5). The design review's job is to test those —
in particular Alfred's leans, which are marked as leans
throughout — and to report to Mike. The release decision
is Mike's, on the review's report.

---

## 2. The central design question — the COV-SGN-15 enforcement mechanism

### 2.1 The guarantee the mechanism must enforce

COV-SGN-15 (closure draft §4) specifies an ordering
guarantee and expressly does **not** specify its
mechanism: *"The implementation mechanism is expressly not
specified: it is left to a later design review, and what
is specified here is the ordering guarantee that mechanism
must enforce."* This section is that design review's
central question.

The guarantee, in the specification's own terms:

- The anchored evidence history is **one total order** for
  an operation. Every **authority decision** (any anchored
  record that grants, stops, suspends, revokes,
  supersedes, or settles completion authority — whether it
  attaches to the operation, its mandate, its credential,
  or its signing identity) and every **authorization
  transition** (a durable anchored record made by the
  signing component at a gate, claiming that gate's
  authorization for one operation) has exactly one
  position in that order, and the positions decide.
- The **transition is the ordering point**. An observation
  — however fresh — is not a transition and establishes no
  ordering. A transition is effective only if, in the
  anchored order, it precedes every authority decision
  that would defeat it. A decision recorded before the
  transition defeats it (the transition must not be
  recorded; the gate refuses; the refusal is recorded). A
  decision recorded after it does not defeat it.
- The **production authorization transition** (G2) precedes
  any signature production and names the operation
  identity, the commitment digest, and the signing
  configuration digest. Production without a standing
  production transition is prohibited absolutely.
- The **release authorization transition** (G3) precedes
  any external release and names the operation identity
  and the signed-output identity (R5). After it, the
  release occupies exactly one of four states —
  **Authorized, Attempted, Confirmed, Uncertain** — and
  the state is part of the record. The stop guarantee
  applies exactly up to the release transition; recall
  after an irreversible external handoff is expressly not
  claimed.
- Transitions are **serialized against** the authority
  decisions they order against: a transition and an
  applicable stop, revocation, or supersession cannot both
  claim the earlier position. *"A mechanism that cannot
  serialize the transitions against the authority
  decisions in one order does not conform to this
  requirement, whatever its other properties."*
- Unavailable or stale history refuses at the gate
  (COV-SGN-07(d)): a signer that cannot establish the
  current anchored order cannot record a transition in it,
  and does not act.

### 2.2 The test criteria — Astra's five implementation requirements

Astra's final closure review (§5, "Implementation
requirements carried forward") states the five properties
the future mechanism must establish. They are the design
review's acceptance criteria for any candidate mechanism,
and §2.3 scores each family against them:

- **R1 — No early acknowledgment.** The stop interface
  must not acknowledge authoritative acceptance before the
  stop has the required durable position.
- **R2 — Total serialization.** Authorization transitions
  must serialize against **all** applicable authority
  records, including mandate-wide records.
- **R3 — No retro-authorization.** A lifted suspension
  permits a new gate evaluation; it does not
  retroactively authorize an earlier refused transition.
- **R4 — Crash distinction.** Crash recovery must
  distinguish authorization-without-delivery from
  delivery-with-uncertain-outcome.
- **R5 — No second release right.** No recovery path may
  silently create a second release right.

And her summary sentence, which disqualifies an entire
class of designs in advance: *"A journal which records
decisions after actions occur will not satisfy this
contract. The durable transition must precede and
authorize the action."*

### 2.3 Candidate mechanism families

**Family A — Single-writer append-only journal,
durable-write-before-act.** One writer process owns the
anchored order. Every authority decision and every
authorization transition is appended to a single
append-only, hash-chained journal; the writer assigns
each record its position, forces the record durable
(fsync-class semantics) **before** acknowledging it and
before any action the record authorizes may proceed. The
signer does not act on its own read of history: it
submits a proposed transition to the writer, and the
writer either records it — at a position that already
reflects every previously recorded authority decision —
or refuses it, recording the refusal. Gate evaluation is
therefore a single serialized decision at the writer, not
a read-then-act pair at the signer. Stop submission goes
through the same writer and is not acknowledged until
its position is durable (R1). Because there is one
writer and one order, serialization against all
applicable records, mandate-wide included, is structural
rather than negotiated (R2). A refused transition is a
record; a later lifted suspension is a later record, and
nothing rewrites the earlier refusal's position (R3).
Crash recovery replays the journal: a recorded transition
with no subsequent delivery record is
authorization-without-delivery; an Attempted record with
no Confirmed record is exactly the Uncertain state, and
recovery resumes the recorded state rather than minting a
new right (R4, R5). This family is also the direct
descendant of what Phase 1 already built and proved in
synthetic form: `covenant/evidence.py`'s hash-chained
evidence record with an append-only anchor, whose
tamper-and-rechain case the independent verifier already
catches (SUB-16). Costs and risks: the single writer is a
throughput ceiling and a single point of failure — both
acceptable for an offline, single-operator candidate, and
both must be stated rather than discovered. The design
must still settle the durability boundary precisely
(what "durable" means on the candidate's storage, and
what a torn final record does at recovery), and the
writer itself becomes part of the trusted manifest.

**Family B — Embedded transactional store under
serializable isolation.** Authority records and
transitions live as rows in an embedded database (an
SQLite-class store is the realistic candidate on this
stack); each gate is one serializable transaction that
checks for defeating authority records and inserts the
transition, committing before the action proceeds.
Isolation does real work here: a stop transaction and a
transition transaction cannot both commit in an order
that hides the stop from the transition (R2), and commit
ordering gives the total order. The stop interface
acknowledges only after commit (R1). Recovery is the
store's own: committed records survive; an uncommitted
gate transaction leaves no transition, which is the
correct refusal-side default (R4, partially). Costs and
risks: serializable isolation is a property of the
storage engine's configuration, not of the schema — the
design must pin the exact engine, journal mode, and
synchronous settings, and prove them under concurrent
load and kill-testing, because a silently weaker mode
(e.g. a deferred transaction or a relaxed durability
setting) degrades the guarantee without changing any
application code. The "transition precedes the action"
property also needs care at the process boundary: the
database can order records, but ensuring the *signer's
action* never precedes the commit requires the same
discipline as Family A at the call site. The evidentiary
shape is weaker for independent verification: the
anchored order is a database state, exportable but not
self-authenticating the way a hash-chained journal is —
the verifier would need the export plus its provenance,
where Family A's journal carries its chain in itself.

**Family C — A small consensus / anchor service.**
Transitions and authority decisions are submitted to a
separate service that totally orders them — a Raft-class
replicated log, or an external anchoring service that
returns signed positions. This is the strongest form of
the guarantee and the only family that survives the loss
or corruption of any single local store; serialization
(R2) and durable position before acknowledgment (R1) are
the service's native properties, and recovery semantics
(R4, R5) reduce to reading back the service's order.
Costs and risks: it is, for an offline single-operator
candidate, a large amount of machinery pointed at a
problem the candidate does not yet have — there is one
signer, one operator, one machine class, and no network
in stage 2 at all. A consensus service introduces its own
trust and liveness questions (quorum configuration, the
service's own manifest identity, what the signer does
when the service is unreachable — COV-SGN-07(d) already
answers: refuse, but then the candidate's availability is
the service's), and an *external* anchor service would
contradict the offline scope in §1.2 outright. This
family is the natural stage 4+ conversation, where a
deployed signer may genuinely be distributed; adopting it
now would spend the design budget on distribution before
the single-node semantics are proven.

### 2.4 Comparison against the five requirements

| Criterion | A — single-writer journal | B — serializable store | C — consensus/anchor service |
|---|---|---|---|
| R1 stop ack only after durable position | Structural: one writer, ack after durable append | Commit-before-ack, if durability settings pinned and proven | Native to the service |
| R2 serialize vs all authority records | Structural: single order, writer checks at append | Engine isolation, configuration-dependent | Native |
| R3 no retro-authorization | Positional: refusals are records; later records do not rewrite positions | Positional, via commit order | Positional |
| R4 crash distinction (auth-no-delivery vs uncertain) | Journal replay yields the recorded state directly, incl. Attempted-without-Confirmed = Uncertain | Committed state survives; the Uncertain distinction must be modeled in schema and recovery code | Read back from the service order |
| R5 no second release right | Recovery resumes recorded state; release is a once-only transition over the recorded output (COV-SGN-14/15) | Achievable; depends on recovery code paths being exhaustive | Achievable via the service order |
| Evidence shape for stage 3 / independent verifier | Self-authenticating hash chain; Phase 1 precedent (SUB-16) | Export + provenance; chain must be added if wanted | Service-signed positions; strongest, heaviest |
| Fit to stage 2 (offline, single operator, no network) | Direct | Direct | Poor: machinery exceeds the problem; external variant contradicts the offline scope |
| Principal risk | Single writer = ceiling + single point of failure (acceptable offline; must be stated) | Silent configuration drift weakening isolation/durability | Complexity, liveness coupling, premature distribution |

### 2.5 Alfred's lean — for the design review to test

**Lean: Family A** — a single-writer, append-only,
hash-chained journal with durable-write-before-act
semantics, in which the signer proposes transitions and
the writer's append (or recorded refusal) is the ordering
point. Reasons: it makes the specification's central
distinction — *the transition, not the read* — a
structural property of the architecture rather than a
discipline every call site must remember; it satisfies
R1–R5 by construction in the places where Family B
satisfies them by configuration; its evidence artifact is
the self-authenticating chain the independent verifier
already knows how to check, extending a Phase 1 component
whose tamper behavior is already demonstrated rather than
starting a new evidence shape; and it is sized to the
actual stage 2 problem — one operator, one signer
candidate, offline — leaving Family C available, honestly
and without rework of the *guarantee*, if a later stage
ever deploys a distributed signer. The lean comes with
its obligations stated: the writer joins the trusted
release manifest by identity; the durability boundary
(exactly which write is forced, to what medium, and how a
torn tail record is treated at recovery) must be
specified and kill-tested, not assumed; and the
single-writer ceiling must be recorded as a known
limitation of the candidate, not discovered in
qualification. **This is a lean, offered for the design
review to test — it is not a decision, and the review may
land on B or a hybrid (A's writer discipline over B's
storage engine) if the evidence argues for it.**

---

## 3. Component design scope — what the design must settle before code

For each component of the real profile: the governing
requirements, the questions the design must answer before
any code is written under a release, and the boundary of
what stage 2 does not do with it. Nothing in this section
is a design; it is the design's table of contents, with
the traps named.

### 3.1 The approval tool (COV-ATH-07, as restated; adoption §4 clarification)

*Governing text.* COV-ATH-07 as restated in the closure
draft §3: the tool's pre-signature input is exactly (1)
the canonical unsigned envelope body, (2) the finalized
R1, and (3) the authenticated context — mandate, policy,
configuration, and credential records resolved from their
authenticated sources and verified by digest against the
body's digests **before any use**. The complete COVART1
artifact is the tool's **output**, never its input; no
unsigned COVART1 variant exists. The normative sequence:
parse and validate R1 → recompute R2 → compare against
`tx_id` → duplicated-fact agreement (the signing key
checked against the *resolved* configuration) → display
the transaction from R1 → display the restrictions from
the *resolved records* → authenticated decision over
exactly what was displayed → preserve the issuance intent
(COV-ENV-17, inside the sequence) → produce the signature
→ register the completion atomically → assemble COVART1.
The approval signature itself is `covsig/1`: Ed25519
under the pinned acceptance rule COVSIG-VERIFY-1
(COV-ENV-16), with the oath/1 binding under the actual
Blood Oath construction and the accepted token mapping.

*Recorded with the adoption (§4 clarification, governing
interpretation):* display the actual R1 last-ledger
bound; display the envelope expiry separately when it
differs; display the applicable mandate expiry and
maximum approval age; display the actual DestinationTag,
or its absence, wherever the transaction profile permits
that field. Display-contract clarifications only — not
new envelope fields, not new authorization dimensions.

*The design must settle:* the tool's form factor and
display surface (decision D2-05) such that "display" is a
real, evidence-producing act — what exactly is rendered,
from which resolved records, and how the displayed
content is bound to the decision (any change to the body
or to R1 after display voids the decision; the design
must make that structural, not procedural); how
authenticated context resolution works offline — which
authenticated sources, anchored where, and what the tool
does when a record cannot be resolved or a digest
disagrees (refuse, and the refusal is the record); how
the authenticated approval decision itself is captured
(the human's act, bound to the displayed content, before
any signature exists); and how the tool's own identity
enters the release manifest.

*Stage 2 boundary:* the tool operates only inside the
offline harness, on fixtures and test operations. It
never sees a live account, a live endpoint, or an
operational credential.

### 3.2 Credential lifecycle (COV-ATH-05, COV-ENV-15; COV-ENV-11/16 at registration)

*Governing text.* The credential-authority record
(bootstrap basis in-record; enrollment authority; an
independent, stop-only emergency-revocation authority);
enrollment requires that authority **and** proof of
possession (the `COVCRED1-ENROLL` payload the proposed
key itself signs); a `credential_ref` permanently
identifies one canonical COVCRED1 block; validity is
half-open, non-overlapping intervals; superseded and
revoked are terminal and never reactivate; a defective
history makes all of that approver's evidence refuse;
compromise response runs through the independent
emergency authority and never requires the compromised
key. Register state: OQ-29 open for operational custody;
OQ-30 resolved as a rule (purpose-specific credentials;
XRPL account keypair reuse prohibited in the first
profile).

*The design must settle:* the test-credential generation
and custody shape (decision D2-04) — generation is an
offline ceremony under the release: synthetic keys
derived from stated labels in the fixture pattern or
generated fresh, either way labeled non-operational in
the credential record itself, held only in mode-600 lab
files or the candidate's isolated test custody, never in
any repository, never in chat or reports; how the
enrollment authority and the emergency authority are
themselves instantiated for the candidate (test
authorities, held by whom, in what form — they are part
of the design, not an afterthought, because COV-A34/A41
exercise them); the registration-time checks of
COV-ENV-11/16 (canonical key acceptance, small-order and
prohibited-subgroup rejection) as implemented behavior,
with the malformed-input family (COV-A36) as its
evidence; and the documented authority-and-recovery
model, in candidate form — COV-ATH-05 requires the model
documented before any *operational* credential exists,
and the candidate is where that documentation is first
drafted and tested, with test material only.

*Stage 2 boundary:* no operational credential is created,
enrolled, or simulated into existence. Test credentials
are expressly non-operational and never enrollable as
operational.

### 3.3 Issuance (COV-ENV-17, as amended)

*Governing text.* The issuance state machine —
intent-preserved → signature-received → registered (or
refused) — with intent (payload bytes and their SHA-256,
the envelope digest, the credential identity, the issuance
observation) durably preserved **before** the signature is
received; the seven properties (first authoritative
observation irreplaceable; duplicate completion
idempotent; a different payload cannot complete an
existing request; a crash cannot mint a fresh observation;
delayed completion does not reset the age clock; validity
checked at issuance **and** decision contexts; the
verifier can reconstruct the original request and its
conclusion); and, from the integration correction, the
distinction between refusal of a completion *attempt*
(recorded; the request and its intent survive) and
*terminal* refusal of the request, under exactly the
three classes T1 (intent integrity failure), T2 (void
intent), T3 (authority closure before completion). The
uniqueness key is (`credential_ref`, `envelope_digest`),
with preservation and completion atomic under it
(COV-A37).

*The design must settle:* the atomic-registration
mechanism under the uniqueness key — note that this is
the same ordering problem as §2 in miniature, and the
design should say whether issuance registration rides the
§2 mechanism or stands alone, and why; the durable
intent store's shape and its crash behavior at each point
of the sequence (the COV-A37 cases — concurrent
registration of one request, delayed completion, crash
between preservation and completion, conflicting
completion — are stated cases the design must map to
mechanism behavior, not rediscover); and, expressly,
**the concurrent-ordering test Astra required** in her
integration-correction review (§5, recorded as a required
test of the stated semantics, not a specification
blocker): concurrent T3 authority closure and issuance
completion under the same uniqueness key must establish
an unambiguous order — a closure that precedes
registration must prevent that registration. The design
must state the order the mechanism guarantees so the
test has something definite to prove.

*Stage 2 boundary:* issuance is exercised against the
harness's recorded observations only; no issuance record
in the candidate attests to any live event.

### 3.4 The signer candidate (COV-SGN-10/11/12/14/15)

*Governing text.* COV-SGN-10: the authenticated
commitment — the eight minimum contents plus the express
signing-configuration-digest row — authenticated against
the evidence anchor, never trusted by origin. COV-SGN-11:
production/release separation — authenticate the
commitment → record signing intent and claim the
operation → produce inside isolated custody, output
inaccessible → persist and anchor the signed-output
identity → release the exact bytes only on anchor
success; anchor failure withholds, retains committed
state, and creates no second consumption event.
COV-SGN-12: the six-row interruption/recovery table, with
uncertainty preserved and no automatically generated
different artifact. COV-SGN-14: the three gates (G1 atomic
claim, G2 production gate, G3 release gate) on current
authority, with the ordinary path held to the same
current-authority requirement as recovery. COV-SGN-15:
§2 of this package. No general-purpose signing endpoint
exists, in any profile, at any stage.

*The design must settle:* the custody shape for test keys
inside the candidate (what "isolated" means concretely on
one offline machine: process separation, key material
never present in the component that talks to the harness,
output inaccessibility enforced by construction rather
than by convention); the claim mechanism at G1 and its
behavior under concurrent delivery (Case S11's competing
claims); how the signer's anchored-history reads are
obtained and what makes them *current* for COV-SGN-14/15
purposes (this is §2's mechanism, consumed here); the
recovery table as implemented state transitions, each row
mapped to a restart behavior the design states in
advance; and the signer's manifest identity — the
configuration it runs is the configuration the commitment
binds (COVCFG1), and the design must show the signer
independently verifying that the key and configuration in
use are the ones the commitment authorized, including
the Fixture 24 substitution refusal as live behavior.

*Stage 2 boundary:* the signer candidate signs only
fixture transactions under test keys, inside the harness,
and its "release" delivers bytes to the harness's
recording sink — never to any network, socket, or
external system. There is no submission path in the
candidate to exercise, by design and by the release text.

### 3.5 The §7 binary transaction codec (COV-TXN-01..07; Annex TXN-A)

*Governing text — and a framing correction the design
must not lose.* The framework does **not** define its own
encoding: COV-TXN-01 adopts the network's canonical
binary encoding by reference ("exactly one canonical
form"), and the v0.4 draft §6 expressly deferred a
byte-level annex *inside* the specification because a
copied definition can silently diverge from its source
and an invented one is forbidden. Annex TXN-A (corrected
draft §8) supplies the normative bridge instead: the five
representations (R1 approved finalized transaction; R2
approval digest = SHA-512Half(TXN prefix ‖ R1); R3
signing payload = STX prefix ‖ R1; R4 final signed
representation; R5 network transaction ID), the
deterministic chain among them (COV-TXN-06), settlement
correlation by the recorded (R2, R5) pair (COV-TXN-07),
and the signing-input rule the rounds established the
hard way (an Ed25519 account key signs the payload
itself; the payload's SHA-512Half is the ECDSA input and
a record digest, never an Ed25519 signing input). The
COV-TXN-05 field table stands as amended (SigningPubKey
required in R1 and equal to the authorized key;
TxnSignature prohibited in R1). Phase 1's `covtxsyn/1`
is a named, non-inherited stand-in: no execution-capable
profile inherits it, and an approval carrying a
`covtxsyn/1` digest fails COV-TXN-03 re-derivation the
first time a real codec is applied.

*The design must settle:* which concrete codec artifact
the candidate adopts as its trusted codec — the network
library's own implementation, in whichever runtime
decision D2-02 selects — and how that artifact is bound:
the codec and the definitions revision it implements are
named in the release manifest (§4.4), and the candidate
must reproduce byte-exact digests for published
transaction fixtures under it (COV-A33, extended to test
the TXN-A relationships, not byte-exact output alone —
with the closure fixtures' S6 worked chain, computed
under the network codec and checked against the network
library's own identifier, as the standing example). Also:
the internal naming discipline (R2 is
`approved_tx_digest` internally; the wire field remains
`tx_id`), and the field-preservation confirmation (R4
minus `TxnSignature` re-serializes to exactly R1) as an
implemented check, not a paper one.

*Stage 2 boundary:* the codec is exercised on fixture
transactions only. Nothing the candidate encodes is
submitted anywhere; there is no submission code path.

### 3.6 The verifier / boundary against the real profile

*Governing text.* The boundary engine's decision path
stands from v0.3 (§§11–13: reservation, commitment,
settlement correlation, the five-way evidence taxonomy of
COV-EVD-12 — VERIFIED / INVALID / INCOMPLETE / UNTRUSTED
/ STALE — with verification always independence relative
to a declared trust identity, never "trustless"). The
v0.4 rounds add the real profile's evidence: `covsig/1`
under COVSIG-VERIFY-1, the credential history of
COV-ENV-15, the COVCFG1 configuration binding, and the
COVREV1 revision mapping — a mandate whose revision has
no entry, an unauthenticated entry, or an entry whose
digests differ from the artifacts actually applied is
uninterpretable and refuses.

*The design must settle:* what carries over from Phase
1's `boundary.py` / `verify.py` and what is new (decision
D2-03) — the v0.3 core was built profile-aware but only
ever exercised against the synthetic profile, and the
design must map, component by component, where the real
profile's evidence enters the same decision path and
where the synthetic providers' physical separation
(COV-ENV-14 / COV-ARC-05 / COV-EXE-05, three layers) is
preserved so real-profile evidence can never be satisfied
by synthetic constructions and vice versa (COV-A28, both
directions, with a wrong-profile decision verifying
INVALID under COV-EVD-13); how the verifier obtains its
trust inputs for the real profile (the accepted operator
trust digest out-of-band, as in Phase 1 — the shape
stands; the values are the candidate's own); and the
verifier's independence story for stage 3 (it must be
runnable by a party who did not operate the candidate,
from the exported evidence package alone).

*Stage 2 boundary:* the verifier verifies candidate
evidence packages only. It contacts nothing.

### 3.7 Observation and freshness (COV-POL-23)

*Governing text.* COV-POL-23: for the first profile, the
decision observation carries **zero ledger-index lag**
against a validated tip the boundary obtains itself,
freshly, for the decision at hand; lag > 0, an
unobtainable tip, or an inconsistent observation refuses.
Approval age is measured from the attested issuance
observation (COV-ENV-08) against the policy's
`max_approval_age_ledgers`, inclusive. Phase 1 discharged
the offline half of the freshness obligation (a replaying
channel cannot produce a grant, even as sole source); the
live-endpoint half is **NOT RUN — still owed**, and under
COV-SGN-13 it is a **stage 4** precondition ("live-endpoint
evidence, including the freshness-qualification obligation
carried from GATE-0 closure"), not a stage 2 deliverable.

*The design must settle:* the mechanism design only —
how a decision observation would be obtained, validated,
and bound into the authentication evidence such that a
replaying or stale channel structurally cannot satisfy
it, and how the candidate represents observations so the
stage 4 evidence, when its stage comes, is produced by
the same code path the candidate was qualified on rather
than a bolted-on one. The design must also state the
candidate's observation inputs for stage 2 (recorded and
synthetic observations, in the harness, including the
adversarial replay cases Phase 1 already exercises) so
no one mistakes a stage 2 freshness pass for the owed
live-endpoint qualification.

*Stage 2 boundary:* no live endpoint is configured,
contacted, or simulated into a pass. The live-endpoint
freshness qualification remains NOT RUN after stage 2,
and the candidate's results must say so.

---

## 4. Evidence and qualification plan — the stage 3 lookahead

Stage 3 (candidate qualification) is **not** authorized
by a stage 2 release and is not designed here. But a
stage 2 design that does not know what evidence it will
be qualified on will produce the wrong candidate, so the
design review must fix the evidence plan now. This
section states it, from the adopted text and Astra's
carried-forward obligations (adoption record, "Carried
forward to the qualification stage").

### 4.1 The acceptance groups, as amended

The qualification battery is COV-A25..A41 as amended
across the v0.4 rounds, plus the standing v0.3 groups and
SUB cases the real profile inherits. The v0.4 groups, in
their final amended form:

| Group | Subject (as amended) |
|---|---|
| COV-A25 | Approval-tool input pair — an R1 that recomputes to an R2 different from the body's `tx_id` refuses at the compare step, before display and before any signature exists; a signature presented over such an envelope anyway refuses at the boundary (closure restatement; Case S12(b)) |
| COV-A26 | Duplicated-fact disagreement on the pre-signature input refuses at step 4; the pair is not one approval (closure restatement; Case S12(c)) |
| COV-A27–A32 | The v0.4 draft's mechanism-family groups, standing as adopted (provider construction and separation families) |
| COV-A33 (extended) | Codec and transformation: byte-exact reproduction under the manifest-named real codec **and** the Annex TXN-A relationships — the R1–R5 chain, field preservation, settlement correlation (worked example: Case S6) |
| COV-A34 | Credential enrollment — missing recognized authorization; proof of possession not verifying under the proposed key; a key failing COV-ENV-11 as amended: refuse at registration, the credential never becomes of record |
| COV-A35 | Credential replacement — reused retired reference; overlapping successor interval; reactivation of a superseded or revoked identity: refuse; a history containing such an entry is defective and all evidence under the approver refuses |
| COV-A36 | Cryptographic encoding — the seven malformed inputs of COV-ENV-16 (noncanonical scalar, invalid encoded public key, small-order public key, noncanonical signature point, prohibited subgroup input, wrong payload domain, wrong Ed25519 variant): refuse in every case, at the ordered step, no fallback tried |
| COV-A37 | Issuance lifecycle — concurrent registration of one request; delayed completion; crash between preservation and completion; conflicting completion: one registration from the preserved intent, age from the preserved observation. **Plus** the concurrent T3-closure-vs-completion ordering test of §3.3 |
| COV-A38 | Commitment provenance — fabricated record; stale record; signing configuration substituted against its anchored digest (incl. the closure-added key-substitution case, Fixture 24): refuse; the signer never proceeds on origin, familiarity, or a digest it did not re-derive |
| COV-A39 | Signer recovery — duplicate delivery and interruption at each durable boundary of COV-SGN-11, per COV-SGN-12's table; **plus** Case S13 (stop anchored after the G2 observation, before the production transition: no production; complementary ordering stated) |
| COV-A40 | Output containment — anchor failure after private production; loss of the retained output with escape indeterminate: output withheld, uncertainty preserved, no different artifact generated; **plus** Case S14 (stop anchored after the G3 observation, before the release transition: no release; complementary ordering stated, through the delivery states) |
| COV-A41 | Emergency authority — revocation by the independent emergency authority during compromise, without the compromised key; the compromised key's own attempt to enroll a successor or block the revocation authorizes nothing |

### 4.2 Astra §8.1 — historical fixtures are not automatically qualification fixtures

The obligation, recorded with the adoption: historical
fixture bytes are **retained as filed**, and applicable
negative cases are **regenerated against valid current
context** at qualification, so that each test proves its
*intended refusal reason* and not merely a refusal. The
reason is concrete: the new specification requires
COVCFG1 and the five-artifact revision mapping, and some
historical negative fixtures (Fixtures 2–23, Cases
S1–S11, in their original context) carry the retired
configuration digest or the older mapping. A test that
formerly demonstrated signature rejection proves nothing
about signatures if the candidate rejects it earlier
because its configuration record is obsolete. The
evidence plan therefore requires, per regenerated case:
the historical bytes cited, the regenerated context
stated, the intended refusal reason named in advance,
and the observed refusal matched to that reason.
Unreachable or unsupported cases are recorded honestly
as such — PENDING / NOT RUN are valid terminal states
under this court's evidence discipline; an invented pass
is an integrity failure.

### 4.3 Instrument integrity (Astra §8.3)

Every checker used to produce qualification evidence
carries known-answer tests of its own, run and reported
with the battery: the closure round's instrument record
is the standing lesson (a base-point sign choice caught
against the RFC 8032 vector; a seed-checksum hashing
error; a hand-rolled base58 defect, replaced by the
network library's address codec — all in the *checker*,
none in the filed values). Rules for stage 2/3 evidence:
tallies are never reported without their provenance (the
64/64 closure tally stands *with* its instrument-
correction record, and candidate tallies will stand with
theirs); independent verification runs on a different
implementation path from the builder's, parsing the
filed artifacts, as in every round so far; and a checker
disagreement is investigated as a defect in *either*
instrument until ground truth decides — never averaged,
never suppressed.

### 4.4 The pinned release manifest, and the accepted mapping

Stage 3's object is "the exact implementation the
manifest names" (COV-SGN-13): the trusted release
manifest of COV-EXE-01/COV-EXE-05 and §14 — executable
identity, dependencies, and the other environmental trust
inputs, including the anchor identity and the trusted
codec artifact of §3.5. Astra's closure ruling is
express: **COVCFG1 does not replace that release
manifest** — the configuration digest binds the signing
configuration; the manifest binds the implementation.
The stage 2 design must therefore include the manifest's
production and verification shape: how the candidate's
manifest is assembled, what it enumerates, how it is
pinned, and how a qualifier re-derives it. Separately,
the §3 adoption requirement carries into implementation:
an independently authenticated record of the accepted
COVREV1 mapping must be preserved, and a mutable registry
must not be treated as the sole evidence of what Mike
accepted — the adoption record in the book is the court's
record of it, and the design must state how the candidate
consumes that frozen mapping (by digest, against the
record) rather than any live registry state.

### 4.5 Named evidence items the design must make producible

- The S13/S14 ordering cases as *executed* behavior of
  the §2 mechanism, in both orderings each (stop-first
  refuses; transition-first stands), not as paper restatement.
- The concurrent T3 test of §3.3, with its unambiguous
  order demonstrated under concurrency, not sequentially.
- The Fixture 24 substitution refusal as live signer
  behavior (§3.4), and the S12 refusal steps as live
  approval-tool behavior (§3.1).
- COV-A33 byte-exact reproduction under the manifest-
  named codec, against published fixtures, with the
  codec artifact's own identity in evidence.
- The NOT RUN list, maintained with the same discipline
  as Phase 1's: after stage 2, the live demonstration and
  the live-endpoint freshness qualification remain NOT
  RUN, and the results document must say so in terms.

---

## 5. Decisions ledger — what the design review must settle

Each decision is Mike's (or the design review's, where
marked), with options stated honestly and Alfred's lean
marked as a lean where one exists. Nothing in this ledger
is decided by this package.

**D2-01 — The COV-SGN-15 ordering mechanism.**
Options: Family A (single-writer append-only journal,
durable-write-before-act); Family B (embedded
transactional store, serializable isolation); Family C
(consensus/anchor service); or a hybrid (A's writer
discipline over B's storage engine). *Alfred's lean:
Family A*, for the reasons in §2.5. Decided by: the
design review's report; Mike's release adopts the result.

**D2-02 — Implementation language and runtime for the
candidate, including codec provenance.** Considerations,
stated without pretending the answer is forced: Phase 1
is Python 3.12 standard-library-only, chosen for
determinism and reproducibility, and its core (canon,
policy, envelope, mandate, boundary, verifier) is a
working, conformance-proven asset in that stack. The
real profile adds three implementation-shaping needs:
strict Ed25519 verification under COVSIG-VERIFY-1 (pure
Python can implement it — the closure cross-check's
hand-rolled verifier did — but the candidate's verifier
must itself pass known-answer and malformed-input
evidence, and a vetted library implementation is a
different risk shape than a hand-rolled one); the §7
codec (the network's reference codec is the JavaScript
`ripple-binary-codec`; the Python ecosystem carries
`xrpl-py` with its own codec port — the fixture rounds
already used both, on opposite sides of the cross-check,
which is evidence both can be made to agree byte-exactly,
and COV-A33 is precisely the test that would prove the
chosen one); and the anchored-order mechanism of D2-01
(no constraint — all three families are implementable in
either stack). *Alfred's lean: continue in Python*, reusing
the Phase 1 core where D2-03's mapping allows, with the
codec artifact chosen by COV-A33 evidence rather than by
ecosystem loyalty — and with the standard-library-only
discipline revisited expressly (a vetted Ed25519/codec
dependency, pinned in the manifest, may be the more
honest choice for the real profile than Phase 1's
stdlib-only rule; the review should decide that as its
own question, not inherit it silently).

**D2-03 — Repository home, and reuse of the Phase 1
core.** Options: (a) the candidate lives in
`blood-grimoire/covenant-framework` beside Phase 1, in a
separately rooted real-profile tree, with the three-layer
separation (COV-ENV-14 / COV-ARC-05 / COV-EXE-05)
extended so synthetic and real share no import path in
either direction; (b) a new repository for the real
profile, with Phase 1 remaining the synthetic record.
Either way, the design must produce a component-by-
component reuse map for the Phase 1 core: which modules
carry over unchanged (the v0.3 decision path is
profile-aware by design), which are replaced (providers,
codec), and which are new (credential history, COVCFG1
binding, revision mapping). *Alfred's lean: option (a)* —
one repository keeps the synthetic/real separation
auditable in a single manifest history and keeps Phase
1's separation scan extensible to the new boundary;
option (b) is the cleaner break if the review judges the
shared tree a contamination risk. Decided by: Mike, on
the review's report.

**D2-04 — Test-credential generation and custody shape.**
Options for generation: label-derived synthetic keys in
the fixture pattern (deterministic, reproducible,
self-evidently non-operational) vs freshly generated
random test keys (closer to operational shape, but then
custody is a real obligation from the first day).
Custody, either way: mode-600 lab files or the
candidate's isolated test custody only; never in a
repository; values never in chat, reports, or fixtures
(fixtures carry labels and public material only, as they
do now). *Alfred's lean: label-derived for fixture-facing
credentials* (the evidence stays reproducible by any
qualifier), *fresh random keys for the signer-candidate
custody tests* (so custody behavior is exercised against
material that is not publicly derivable) — with both
classes recorded as non-operational in the credential
record itself. Decided by: the design review; custody
mechanics are Alfred's to execute under the release, on
the review's shape.

**D2-05 — Approval-tool form factor.** Options: a local
command-line tool whose display is a canonical rendered
transcript (the transcript itself becoming evidence), vs
a local graphical surface. The display contract is
normative either way; the question is which surface
makes "the approver saw exactly this, and the decision
binds exactly this" most provable in stage 3 evidence.
*Alfred's lean: the CLI transcript first* — it is
diffable, hashable, and reproducible by a qualifier,
which a rendered GUI is not without additional capture
machinery. Decided by: Mike, on the review's report (the
approver of record is Mike; his tool preference is a
design input, not an implementation detail).

**D2-06 — Who conducts the design review.** Astra is the
standing reviewer of this framework — four v0.4 review
rounds, the GATE-0 closure, and the carried-forward
requirements this package is built from are hers.
*Proposal (Alfred's lean): route this package to Astra
by courier for the design review*, in the established
pattern (Mike carries it; nothing is sent by Alfred).
Alternatives: SOL, in the arcade/RPG courier pattern; or
an internal Alfred review reported to Mike without an
external round. Decided by: Mike. This package is drafted
so it can be carried as-is; if Mike routes it elsewhere
or nowhere, the ledger still stands as the work list.

**D2-07 — The candidate's observation inputs.** Settled
in substance by the release text (§1.2): recorded and
synthetic observations only, no live endpoint configured
or contacted. The remaining design question is narrower:
the observation *representation* — whether the candidate
consumes recorded observations in the same structures a
live source would produce (so stage 4's evidence runs on
the qualified code path) or in a harness-native form
(cheaper now, a translation layer to qualify later).
*Alfred's lean: the live-shaped representation*, for the
reason in §3.7. Decided by: the design review.

**D2-08 — Manifest production.** How the pinned release
manifest (§4.4) is assembled and verified: generated from
the built tree by a manifest tool whose own identity is
in the manifest's provenance, vs hand-maintained.
*Alfred's lean: generated, with the generator's identity
recorded* — a hand-maintained manifest drifts from the
tree it names, which is the failure the manifest exists
to prevent. Decided by: the design review.

**D2-09 — Qualification-fixture regeneration ownership
and timing.** The §8.1 regeneration (§4.2) is stage 3
evidence work, but the regenerated contexts must be
*designed* with the fixtures they regenerate — a stage 2
design output — or stage 3 begins by reopening design
questions. Options: regeneration contexts designed in
stage 2, executed in stage 3 (Alfred's lean), vs the
whole regeneration deferred to stage 3. Decided by: the
design review.

---

## 6. Non-goals and gate statement

**Non-goals of this package.** This package does not:
design the mechanism (it frames the choice and states a
lean); write or prototype any code; create, generate, or
handle any credential, test or otherwise; contact any
endpoint or any person; route itself to any reviewer; or
commit Mike to any option in §5. It is preparation for a
decision, and its only product is that the decision, when
Mike makes it, is made on stated terms.

**Gate statement.** Stage 2 begins only on Mike's
release of the scope in §1.2, on that text or as he
amends it, after the design review has reported.
Adoption (stage 1) is complete and grants nothing
further; this package grants nothing further. Stage 3
(candidate qualification) requires its own authorization
on the built candidate and its pinned manifest; stage 4
(testnet signing activation) requires a separate human
authorization, approved custody, live-endpoint evidence,
and completed stage 3; stage 5 (mainnet) is currently
excluded. No stage's completion argues for the next
stage's grant. Until Mike's release, the standing state
is unchanged:

| Stage | State |
|---|---|
| 1 — Specification adoption (`covspec-0.4.1`) | **COMPLETE** (Mike, 2026-12-28; record @ book `8fc48ca`) |
| 2 — Offline implementation release | **HOLD** — this package prepares its design review; release is Mike's separate word |
| 3 — Candidate qualification | **HOLD** — not started |
| 4 — Testnet signing activation | **NOT AUTHORIZED** |
| 5 — Mainnet operation | **NOT AUTHORIZED** (currently excluded) |
| Additional MCP authorizations | **NONE** |

— Alfred, for Mike's decision.
