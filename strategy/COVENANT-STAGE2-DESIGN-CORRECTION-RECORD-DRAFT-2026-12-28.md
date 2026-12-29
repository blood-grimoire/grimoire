# Blood Covenant — Stage 2 Confined Correction Record (DRAFT)

**Status:** DRAFT — prepared for Astra's confined closure
of the corrections it records, and for Mike's subsequent
release decision. **This record authorizes nothing.** It
is design text only: no implementation is built by it,
no prototype exists, no credentials of any kind are
created under it, and nothing is sent anywhere.
**Stage 2 remains HOLD** until Mike's separate release,
given on DR-01's text as accepted, after the design
closure this record seeks.

**Authority and basis:** prepared under Mike's
authorization of 2026-12-28 ("Prepare the confined
correction record (DR2/DR3/DR4/DR5)," tapped option
confirmed in text, 20:04 PT, Blood Grimoire chat). This
record is a **separate document against the exact
digest** of the Stage 2 Design Addendum:

- `strategy/COVENANT-STAGE2-DESIGN-ADDENDUM-DRAFT-2026-12-28.md`
  @ book `c2bba05` — 75,927 bytes, sha256
  `fb042eb7ec52fd5faed51a3336f66b393b2a114b82b16fde79ec87d267a72651`

The addendum itself is **not edited**. Where this
record corrects the addendum, it names the addendum
section and states the correction in terms; the two
documents are read together, this record governing
where they conflict. The basis is Astra's Stage 2
Confined Design Closure Review of 2026-12-28 (filed
verbatim @ book `ca0c852`), whose verdict was
**REVISE — TARGETED**: the architecture selection is
ACCEPTED, **DR-01 is ACCEPTED and CLOSED**, and closure
of DR-02..DR-05 requires corrections confined to the
thirteen residual findings — DR2-F01..F05, DR3-F01..
F03, DR4-F01..F03, DR5-F01, DR5-F02 — plus the
additional acceptance cases of her §6, folded into the
existing test groups. (Her §8 says "twelve identified
residuals" in one sentence and "13 residual findings"
in the next; the table sums to thirteen, and this
record answers thirteen.)

**Confinement.** This record addresses only those
thirteen findings and the §6 acceptance amendments. It
reopens nothing else: DR-01 is not rewritten, amended,
or narrowed except where a correction below expressly
notes that a design choice sits *inside* DR-01's
accepted envelope; no closed finding of any earlier
round is disturbed; the adopted specification
(`covspec-0.4.1`, COVREV1 entry frozen) is unchanged.
Where a concrete implementation property cannot yet be
demonstrated, this record states its **required
behavior and its acceptance test**; it nowhere claims
an implementation already satisfies it. Every
selection or judgment call made in this record is
flagged by name in the closing register (§15), each
severable.

---

## 1. DR2-F01 — Bootstrap: the circular manifest/genesis identity is removed

**Corrects:** addendum §2.3 (genesis event binds the
anchor genesis identity), §2.6 (anchor identity
"includes the anchor genesis record," which binds the
manifest digest), §4.7 (manifest binds the anchor
identity so defined). The dependency was circular:
manifest → anchor genesis → manifest.

**Correction — the bootstrap is a six-step acyclic
sequence.** Each step consumes only artifacts that
already exist when it runs:

1. **Create the authorized laboratory anchor
   identity.** Under Mike's stage 2 release (DR-01),
   the anchor key is generated for the anchor alone,
   inside the keeper's custody identity. This step
   creates a laboratory authentication identity for
   evidence anchoring. **It grants no
   transaction-signing authority** — the anchor key
   signs head records and nothing else; no step of
   this sequence creates, imports, or authorizes any
   transaction-signing key.
2. **Establish the anchor's public identity and an
   independent run identifier.** The anchor public
   identity is the anchor key's public key, stated in
   a standalone anchor identity record. The run
   identifier is a fresh random identifier for this
   candidate run, generated at provisioning and bound
   into the anchor identity record. Neither artifact
   references the manifest, the store, or any genesis
   record.
3. **Construct the candidate manifest using those
   identities.** The manifest binds the anchor
   **public identity and run identifier from step 2**
   — and nothing else about the anchor. The manifest
   does **not** contain, and is never required to
   contain, the digest of any genesis record: no
   genesis record exists yet, and none is an input to
   the manifest.
4. **Mike's manifest approval.** The generated
   manifest is approved by Mike as a separate recorded
   act (addendum §4.7, unchanged), identifying the
   exact candidate the approval covers.
5. **Construct the genesis records binding the
   approved manifest.** Only now are genesis records
   created: the store's genesis event (event seq 0)
   binds the approved manifest digest, the frozen
   COVREV1 entry digest, the anchor public identity
   and run identifier, and the digest of Mike's stage
   2 release record; the anchor's genesis head record
   binds the approved manifest digest and the store
   genesis event's chain digest. Both genesis records
   are outputs of the sequence, never inputs to an
   earlier step.
6. **Establish the authenticated initial continuity
   record.** The operator establishes the initial
   accepted-head record — the anchor genesis head of
   step 5 — out-of-band, in the COV-EVD-11 trust
   shape, before the candidate first runs. The
   candidate never bootstraps trust from its own
   evidence package (unchanged from addendum §2.6).

The dependency order is therefore: anchor public
identity → approved manifest → authenticated genesis
→ initial continuity record — the review's required
dependency, in terms. **No change to COVREV1 is
necessary or made.**

**Acceptance.** The positive construction test of
§14 (bootstrap acyclicity): the construction harness
executes the six steps from the pinned inputs and
verifies, at each step, that every digest the step
consumes was produced by an earlier step or is an
external input (Mike's approval, the COVREV1 entry).
Required result: the sequence completes; the genesis
records bind the approved manifest; no step consumes
a digest produced later.

## 2. DR2-F02 — The chain digest binds the complete event (COVEVT1)

**Corrects:** addendum §2.3, whose chain calculation
`SHA-256(prev_chain_digest ‖ seq ‖ payload_digest)`
left the event class and authority metadata outside
the hashed contents — an event's interpretation could
change without its anchored digest changing.

**Correction — a canonical, versioned event
representation.** Every authority event is recorded
and hashed in exactly one form, **COVEVT1**:

| Field | Encoding |
|---|---|
| Domain/version tag | the ASCII bytes `COVEVT1` |
| Event sequence | unsigned 64-bit, big-endian |
| Event class | length-prefixed UTF-8, from the closed DR-03 class registry (as corrected by §7 of this record) |
| Authenticated actor | the actor identity digest, 32 bytes |
| Actor instance / generation | unsigned 64-bit, big-endian (writer generation for writer-recorded determinations; the submitting instance's generation otherwise) |
| Request identity | 32 bytes — the digest of the COVREQ1 request representation (§6); for writer-originated determinations (T1/T2 closures, recovery determinations), a writer-assigned identity recorded in the payload |
| Operation identity | 32 bytes, or the explicit 32-byte zero value where the event has no operation |
| Canonical payload | length-prefixed bytes — the class's canonical payload, unchanged in substance from the addendum's typed payloads |
| Decision | one byte: grant / refusal / record-only |
| Refusal reason | length-prefixed UTF-8 from a closed reason registry; empty (zero length) unless the decision is a refusal |
| Previous chain digest | 32 bytes |

Framing is unambiguous: the tag is fixed; every
variable-length field is carried with a 4-byte
big-endian length prefix; every fixed-length field
has its length fixed by this table. No two distinct
field tuples produce the same framed bytes. The chain
digest is **SHA-256 over the complete framed COVEVT1
representation** — class, actor, generation, request
identity, decision, and refusal reason are inside the
digest, not beside it. Substituting an event's class
or any authority metadata while preserving its payload
changes the digest and fails against the anchored
head (acceptance case §14, D2-T05 as amended).

**Derived state is not independently authoritative.**
The derived accounting and lifecycle tables of
addendum §2.3 are a cache of the event order, nothing
more. Recovery (§5) **reconstructs them by replaying
the accepted events**, or — where reconstruction is
not the chosen path for a given table — validates
them against an independent replay before any resume;
a derived table that disagrees with the replay is
rebuilt from the events, and the disagreement is
recorded. This is not a second authoritative store:
the events are the only authority; the replay is the
check that the state used to authorize the next
operation correctly represents the authenticated
history.

**Verifier.** The independent verifier recomputes
every event digest from the complete COVEVT1
representation in the exported evidence, and the
chain against the anchored heads, exactly as it
recomputes the other constructions. An exported event
whose stored fields do not recompute to its anchored
digest is INVALID evidence, not a discrepancy to be
explained away.

## 3. DR2-F03 — The read interface: no direct database connections

**Corrects:** addendum §4.4 (the "Authoritative read
interface" row, which gave the signer, boundary
engine, and verifier surface a read-only connection
to the store) and §2.2's parenthetical "(readers,
where any exist, use separate read-only connections)".
Both are withdrawn. The selections they contradicted
stand: the writer's connection is `EXCLUSIVE`, and
the store directory is the writer identity's alone
(mode 0700), which no other identity traverses.

**Correction — a bounded read protocol over the
permitted IPC.**

- **No governed component opens the store.** The
  signer, the boundary engine, the approval tool, and
  the verifier hold no database connection, no file
  handle, and no filesystem path into the writer's
  directory. The only components that touch the store
  file are the writer and, under the recovery
  identity, recovery.
- **Reads are requests.** A component that needs
  authoritative state submits a read request over the
  authority request channel (anonymous pipes, §10).
  Read requests are **not authority events**: they
  append nothing to the order and consume no queue
  capacity reserved for authority classes; they are
  bounded — a named record or named state view, its
  event position, and the anchor position covering it
  — and authenticated like every other message
  (requesting identity, instance, and the record
  identity asked for). The writer answers from its
  committed state inside its serialized discipline, so
  a read response is a **coherent view**: the record,
  the position at which it stands, and the anchored
  head covering that position, as of one committed
  state — never a mixture across an in-flight
  transition.
- **The writer is not the sole trust source for the
  anchor.** A read response's statement about the
  anchor is a claim the consumer verifies, not a fact
  it adopts: the consumer obtains the keeper's signed
  head records over the anchor channel (addendum §4.4,
  head attestation read) and verifies them itself —
  signature under the manifest's anchor public
  identity, prefix extension against its own continuity
  record (§4). A writer response whose stated anchor
  position the keeper's signed evidence does not
  confirm is irreconcilable and refuses under the
  addendum §2.6 disagreement rule.
- **The verifier never reads the live database.** The
  independent verifier consumes **exported immutable
  evidence only** (addendum §4.4, evidence export):
  the exported event sequence with its COVEVT1
  representations, the keeper's signed head records,
  and the manifest — a package whose internal
  consistency and anchored authenticity the verifier
  checks without any access to the running candidate.
  This was already the verifier's evidence rule; this
  correction removes the contradictory second path.

## 4. DR2-F04 — Continuity advancement and torn anchor records

**Corrects:** addendum §2.6 (continuity record
established before first run, advancement undefined;
append described as "atomic at record granularity"
without a torn-record rule) and §2.8 (the anchor half
of the failure model).

### 4A. The protected continuity mechanism and its advancement protocol

The continuity record is **keeper-driven**. It does
not advance on any governed component's report,
request, or say-so; it advances only on the keeper's
own signed head records, verified by the holder.

- **What the record is.** Each consumer that relies on
  the anchor (the writer at startup, the signer at
  gate-validation time, the verifier) holds an
  append-only continuity note under its own OS
  identity: the sequence of accepted heads
  (`anchor_seq`, `anchor_digest`) it has itself
  verified, each appended with file fsync followed by
  directory fsync before the head is relied on. The
  operator's accepted-head record (§1 step 6) is the
  initial note for each consumer, established
  out-of-band.
- **How it advances.** A head advances a consumer's
  note only when the consumer has (a) obtained the
  keeper's signed head records for every `anchor_seq`
  from its last accepted head to the presented head,
  over the anchor channel; (b) verified each record's
  signature under the manifest's anchor public
  identity; and (c) verified each extends its
  predecessor exactly (its `prev_anchor_digest` equals
  the previously accepted `anchor_digest`, and its
  `anchor_seq` is exactly next). The writer cannot
  advance any note — including its own — except by
  presenting keeper-signed records through this
  protocol; there is no message by which a governed
  component asks a consumer to accept a head. A
  presented head that skips, forks, or fails
  verification is a disagreement refusal (§5), never
  an update.
- **Durability and keeper restart.** A note, once
  fsync'd, survives any process restart, including
  the keeper's: the keeper's restart does not touch
  consumer notes, and the keeper recovers its own
  head from its log under §4B before it serves any
  attestation or advancement. If a consumer's note is
  lost or fails its own validation, that consumer
  refuses to rely on the anchor until the operator
  re-establishes its note from the keeper's log as a
  recorded operator act; it does not reconstruct the
  note from the writer, the store, or the evidence
  package.
- **What this detects.** Any rollback of the keeper's
  log below a head a consumer has accepted fails at
  that consumer's next reliance: the keeper cannot
  present a signed extension of a head it no longer
  holds, and a substituted keeper history fails the
  signature and prefix checks. A continuity record
  that protected only genesis is expressly not this
  design.

### 4B. Anchor append integrity — torn records

The append is specified as a write protocol, not
asserted as atomic:

- **Framing.** Each head record is framed: a fixed
  header (the ASCII tag `COVANC1` and a 4-byte
  big-endian body length, bounded by a named maximum
  record size), the record body (the addendum §2.6
  fields), and the record's `anchor_digest` computed
  over the framed body. A record is complete only as
  a whole frame.
- **Write order.** The keeper appends by a single
  write of the complete frame, then fsyncs the file,
  then fsyncs the directory, and **only then
  acknowledges** the advancement. No acknowledgment
  precedes durability of the complete record.
- **Validation on open.** Before serving, the keeper
  validates its log sequentially: framing within the
  bound, each record complete, each digest
  recomputing, each signature verifying, each record
  extending its predecessor. An **incomplete final
  record** — a torn tail from an interrupted append —
  is by construction a record that was never
  acknowledged; it confers nothing and is treated as
  residue of the append, not of the history.
- **No silent repair, no truncation of the
  acknowledged.** The keeper never truncates or
  rewrites any record itself. A torn tail is disposed
  of only by a recorded operator act under the
  recovery identity, which records the tail's bytes'
  digest and length before any removal; an
  **acknowledged record is never truncated under any
  circumstance** — if validation fails at any
  acknowledged (non-final) record, or the retained
  accepted head cannot be recovered from the log, the
  keeper **refuses to start and refuses to serve**:
  no advancement, no attestation, until recovery
  under §5 establishes the correct history. An anchor
  failure therefore cannot convert an acknowledged
  stop or grant into an undocumented absence: the
  acknowledged history is either recoverable and
  served, or the anchor is down and nothing proceeds
  on its silence.
- **The keeper's own interruption tests** are part of
  the acceptance plan (§14): interruption before the
  write, during the write (a partial frame), after
  the write before fsync, and after fsync before the
  acknowledgment — each with its required recovered
  state stated in advance.

## 5. DR2-F05 — One recovery rule

**Corrects:** addendum §2.5 (whose final paragraph
permitted a second evaluation to "see the state
without the unanchored event's authority effect"
while a transition stood unresolved) and §2.7 (whose
"longest agreed prefix" reconciliation and
re-anchoring of residue could be read as authorizing
from a shorter prefix). The §2.5 sentence is
**withdrawn**; §2.7 is replaced by the single rule
below. The phrase "longest agreed prefix" survives,
if at all, as a **diagnostic** description of where
store and anchor diverge — it is never a basis for
authorizing anything.

**The rule.** Recovery first establishes the recovered
condition from the store, the keeper's log, and the
continuity records, and then behaves exactly as the
table states. While store and anchor stand at
different positions, **no new authority grants issue
and no grant-class evaluation occurs at all** — the
writer is quiescent for grant classes, so residue is
never "evaluated against" anything; it simply has no
path to effect.

| Recovered condition | Required behavior |
|---|---|
| Store and anchor match the accepted head | Validate derived state against replay (§2), then resume |
| Store contains an intact, unanchored extension | Suspend grants until explicitly reconciled (below) |
| Anchor is ahead of recoverable store | Refuse; restore the missing authenticated contents — the store is rebuilt from the anchored evidence before any resume |
| Store rolls back below the accepted head | Refuse |
| Anchor rolls back below protected continuity | Refuse |
| Partial or contradictory history | Suspend grants and preserve evidence |

**Reconciliation of an unanchored extension** is a
recorded recovery determination under the recovery
identity, event by event, in original order:

- An unanchored **grant** does **not** become
  effective merely because its record is intact. It
  takes effect only if recovery revalidates the
  proposed authority under the conditions current at
  reconciliation — the applicable mandate,
  credential, configuration, and state as they now
  stand — and records that revalidation as the basis
  on which the event is anchored. If revalidation
  fails, the event is anchored, if at all, as a
  recorded refusal disposition, and the original
  interrupted intent and its full history are
  preserved either way.
- An unanchored **stop** continues to suspend grants
  from the moment recovery finds it, and keeps
  suspending them until an authenticated, recorded
  resolution establishes the correct authority state.
  Reconciliation anchors the stop in order like any
  other event; it is never set aside to restore
  availability.
- An **already accepted stop** — one anchored before
  the interruption — never disappears through
  reconciliation, under any recovered condition. It
  is part of the accepted history, and §2.7's rule
  stands in its corrected form: nothing at or below
  the accepted head is negotiable in recovery.

## 6. DR3-F01 — Replay protection for authenticated requests (COVREQ1)

**Corrects:** addendum §3.2, whose request structure
(class, manifest digest, component identity, payload)
established context but not newness — a genuine signed
request could be re-presented and take fresh effect.

**Correction — a domain-separated canonical request
representation.** Every authority request, of every
class, is carried and recorded in exactly one form,
**COVREQ1**, binding:

| Field | Binding |
|---|---|
| Domain tag | the ASCII bytes `COVREQ1` |
| Request class and canonical payload | exact, as in the addendum §3.2 class table (as corrected by §7) |
| Authorized actor | the actor identity of the class's authority (operator, enrollment authority, emergency authority, or the named component instance) |
| Candidate and run identity | the candidate manifest digest and the run identifier of §1 step 2 |
| Unique request identity | a fresh 128-bit random value generated by the actor for this request, unique per (actor, run) |
| Applicable object | the mandate, credential, or operation identity the request acts on, where the class has one |
| Expected predecessor state | where the class acts on existing authority: the digest of the object's current authority state as the actor last verified it (its state digest in the order) |
| Freshness / expiry | per class: the request is acceptable only while its expected predecessor remains the object's current state; classes whose semantics tolerate staleness name their tolerance in the class registry, and the default tolerance is **none** |

The request's authentication (the class authority's
signature, or the component instance authentication
of addendum §3.2) is computed over the complete
COVREQ1 representation, so every bound field is
inside the authentication.

**Durable replay protection.** The writer records
every accepted request identity in the authoritative
order — the COVEVT1 event for the request carries its
request identity (§2) — and maintains the disposition
of each recorded identity. On presentation:

- **Identical replay** (a request identity already
  recorded): the writer returns the **recorded
  disposition** and appends **no event**. A replay
  creates no new authority effect, of any kind, ever.
- **New identity, stale predecessor** (the expected
  predecessor no longer matches the object's current
  state): the request is refused as STALE and the
  refusal is recorded. A refusal has no authority
  effect; the current state stands.
- **New identity, current predecessor:** evaluated
  normally under §7's decision rule.

**The review's scenario, walked through.** An
operator signs a `mandate.lift` request R (identity
`rR`, expected predecessor = the mandate's suspended
state S1). R is presented; the writer records it,
lifts the suspension (event at seq *n*); the mandate
stands active (state S2). The emergency authority
then stops the mandate (event at seq *m* > *n*); the
mandate stands stopped (state S3). **R is presented
again.** Its signature is genuine — and irrelevant:
`rR` is already recorded, so the writer returns R's
recorded disposition ("accepted at seq *n*") and
appends nothing. The stop at seq *m* stands; the
genuine old lift has no power over it. A *different*
lift request R′ (new identity, expected predecessor
S1 or S2) fares no better: its predecessor does not
match S3, and it is refused STALE. The protocol
acceptance case is in §14.

## 7. DR3-F02 — The lifecycle mapping: atomic effects, cancellation, idempotence

**Corrects:** addendum §3.2's class table, which
could not yet be called exhaustive: it separated
`accounting.commit` from `commitment.record` although
the adopted specification defines one durable
authorization commitment boundary, and it provided no
actor-authorized cancellation path.

**Correction 1 — the commitment boundary is one
atomic event.** The standalone class
`accounting.commit` is **withdrawn** as an independent
request class. The class `commitment.record` is
redefined: its single atomic authoritative event
carries, together or not at all —

- creation of the durable authorization commitment;
- **permanent consumption of the approval** the
  commitment rests on;
- the associated accounting commitment (the former
  `accounting.commit` effect).

There is no externally effective state — at any
position in the order, under any recovery — in which
the accounting commitment exists without the approval
consumption, or the consumption without the
commitment: they are one event's effects, applied in
the one transaction of addendum §2.2, or the event
does not exist. (This is a correction to the
addendum's class list, flagged as such in §15.)

**Correction 2 — pre-commit cancellation is its own
class.** New class `approval.cancel`, submitted by the
**approver or the operator** (COV-SGN-04), distinct
from `accounting.release` (a boundary-engine
accounting act, which neither cancels an approval nor
terminates execution permission). Its atomic effects:
the reservation is released **and** the approval is
voided, together. Cancellation is defined only
**before** the durable commit: a cancellation that
races the commitment is decided by the order — the
earlier event governs; a cancellation presented after
the commitment event stands refuses (post-commit, the
outcome resolves only through settlement and
reconciliation, per COV-SGN-04). Neither effect can
occur without the other, and a voided approval can
never be consumed.

**Correction 3 — the mapping.** Each adopted
lifecycle transition, its request class, and its
atomic event effects:

| Lifecycle transition | Request class | Atomic event effects |
|---|---|---|
| Mandate grant / amend / suspend / lift / stop | `mandate.*` (operator; stop also by emergency authority) | the mandate state change alone; a stop additionally suspends every dependent grant path from that position |
| Credential enrollment | `credential.enroll` | credential record created, validity interval opened |
| Credential supersession | `credential.supersede` | successor interval opened and predecessor interval closed, together |
| Credential revocation (+ issuance closure) | `credential.revoke`, `credential.emergency_revoke` | credential interval closed **and** terminal T3 closure of that credential's every open issuance intent, together (§7, correction 4) |
| Issuance intent preservation | `issuance.preserve` | intent recorded under the (`credential_ref`, `envelope_digest`) uniqueness key |
| Issuance completion | `issuance.complete` | completion registered under the same key; attempt vs terminal refusal exactly per COV-ENV-17 as amended |
| Issuance terminal closure T1 / T2 | writer determination (no submission) | recorded by the writer when found, on the preserved record |
| Issuance terminal closure T3 | `issuance.close` (enrollment or emergency authority) | intent terminally closed |
| Approval reservation | `accounting.reserve` | reservation recorded against current accounting state |
| **Authorization commitment** | `commitment.record` | **commitment created + approval permanently consumed + accounting committed — one event** |
| Pre-commit cancellation | `approval.cancel` (approver or operator) | reservation released + approval voided — one event |
| Reservation release (accounting only) | `accounting.release` | reservation released; the approval is untouched and unconsumed |
| Settlement | `accounting.settle`, `settlement.record` | settlement recorded against the operation; idempotent per correction 5 |
| Nonce registration | `nonce.register` | nonce recorded under its mandate **lineage** (correction 5) |
| G1 claim | `gate.claim` | the operation's single claim recorded |
| G2 production authorization | `gate.production` | the COV-SGN-15 production transition recorded, or its refusal |
| Production action consumption | `production.claim` (§8) | the one action permission awarded to the named claimant |
| G3 release authorization | `gate.release` | the COV-SGN-15 release transition recorded, or its refusal |
| Delivery attempt / confirm / uncertain | `delivery.attempt` / `.confirm` / `.uncertain` | per addendum §3.4, with `delivery.attempt` as the release consumption event (§8) |
| Recovery acts | `writer.recovery`, `recovery.claim` (§8) | recovery determinations and continuation claims, recorded like any other act |

**Correction 4 — revocation and T3 closure are one
effect.** A credential revocation event closes, in
the same event, every open issuance intent naming
that credential, under terminal closure T3. No
position in the order shows a revoked credential with
a completable intent.

**Correction 5 — uniqueness and idempotence, stated
where they live.** Nonce uniqueness is enforced per
**mandate lineage**: an amendment creates a new
mandate version under the same lineage identity, and
the schema uniqueness constraint is
(`lineage_id`, `nonce`) — an amendment cannot reset
the nonce space. Reservation and settlement are
idempotent by request identity under §6: a repeated
submission returns the recorded disposition; a
settlement recorded for an operation is final for
that operation, and a second, different settlement
submission for the same operation refuses.

**Correction 6 — the writer decides on current
state, not on claims about state.** Final authority
checks are evaluated by the writer, inside the
ordering decision, against the current authenticated
records in the order. A component's message asserting
that its checks passed is **data the writer may
consider, never a substitute for the writer's own
evaluation**: the decision and the applicable current
state must agree, or the request refuses. This was
the addendum's intent (§3.2, "the writer evaluates on
current state only"); this correction makes it a
stated rule of the protocol, binding every class.

## 8. DR3-F03 — The action-consumption protocol

**Corrects:** addendum §3.3, which described a signer
that "validates a receipt, consumes a transition and
acts" without the atomic claim that decides *which*
consumer may act, and which refused a receipt whose
anchor commitment was "superseded."

**Correction 1 — the handshake.** A receipt is
historical evidence of an authorization, never by
itself permission to act now. Permission to act is
acquired in exactly this sequence:

1. **Validate** the existing authorization receipt:
   exact operation, every binding of addendum §3.3,
   and the authenticated history behind it.
2. **Atomic claim of the action.** The claimant
   submits the consumption request for its gate
   (`production.claim` for production;
   `delivery.attempt` for release, §8 correction 2).
   The authority writer records — atomically, in the
   order — **which claimant acquires the one available
   action permission** for that operation and
   transition.
3. **Winner:** the recorded claimant receives the
   **anchored action permission** (the consumption
   event's receipt, naming the claimant instance).
   **Duplicate:** every other claimant receives the
   recorded outcome only — no permission.
4. **The action follows the anchored consumption
   response** — never the mere discovery or validation
   of an already valid receipt. Two consumers that
   both validate the same unconsumed receipt are
   decided by step 2, not by speed: exactly one claim
   is recorded first, and it is the only one that can
   act.

**Correction 2 — the consumption events.** For
**release**, `delivery.attempt` is the consumption
event: its schema uniqueness (one attempt per
operation under its release transition) atomically
defeats every duplicate, and the receipt permits only
the claimant recorded in the attempt to proceed with
the handoff of addendum §3.4. For **production**, the
corresponding event is `production.claim`: it names
the operation, the commitment digest, the signing
configuration digest, and the claimant instance; the
signer produces only on its anchored response.
**Permitted continuation:** where COV-SGN-12 permits
re-production (containment establishes the prior
output never left custody), the continuation proceeds
under the **original claim** — a continuation request
references the original `production.claim`, and the
writer permits it only on the recorded containment
determination and the recorded absence of any
`delivery.attempt`; it is the same operation
continuing, never a new claim and never a new right.

**Correction 3 — a later head does not invalidate an
earlier receipt.** The addendum §3.3 phrase refusing
a receipt "whose anchor commitment is superseded" is
**withdrawn**. Normal history advancement is not
anchor substitution: an earlier receipt remains
historical evidence for exactly as long as its prefix
remains authenticated — that is, while the current
anchored head extends the receipt's anchor
commitment. Its **action permission** is evaluated at
claim time under the ordering and consumption rules:
a stop, revocation, or supersession recorded after
the receipt but before the claim is evaluated by the
writer in the claim decision and defeats the action
if it applies — not because the receipt aged, but
because current authority governs the claim. A
receipt whose prefix is *not* extended by the current
head — substitution, not advancement — authorizes
nothing, as before.

**Correction 4 — the generation-bound recovery
claim.** Recovery may authenticate a continuation
under the existing operation identity after a writer
generation change. New class `recovery.claim`,
submitted under the recovery identity, binding: the
operation identity, the original claim identity, and
the new writer generation. Its effects: the
operation's standing transitions are re-attested for
continuation under the new generation, and the
continuation permission issues **from the recovery
claim event itself** — the old receipt is evidence
for the claim, never a reusable bearer permission,
and no path treats it as one. Exactly one recovery
claim is recorded per operation per generation; the
claim creates **no second release right**
(`delivery.attempt` uniqueness binds unchanged), and
a generation change alone is never a ground for
rejecting a continuation. The conservative Uncertain
behavior of addendum §3.4 stands, unchanged.

## 9. DR4-F01 — Codec packaging: option 1 is adopted, on evidence

**Corrects:** addendum §4.1(a), which adopted xrpl-py
5.2.2 while leaving the full SDK — network clients
included — present in the release artifact, answered
by an import boundary alone. The review required an
explicit choice among: (1) a reproducible codec-only
artifact from the pinned upstream package; (2) another
isolated codec artifact; (3) a DR-01 amendment
permitting the full pinned dependency — a scope
decision for Mike, not to be made silently.

**This record adopts option 1.** The assessment below
was performed on the pinned artifact itself, and the
construction it validates is stated as design. Option
3 is **not** taken and **not** presented as an open
question: it is unnecessary, because option 1 closes
on the evidence. Option 2 remains available if Astra
strikes option 1's construction; the one point on
which she might is flagged in §15, item 1.

### 9.1 The evidence

The artifact examined is the pinned upstream wheel,
**xrpl_py-5.2.2-py3-none-any.whl** (353,060 bytes,
sha256
`6f280e48d11a56b0789b95c5c5b1296232d6f2a1e6b6e0838afbfd5e6a53968b`),
retrieved from PyPI for this assessment. (The court's
pre-existing local package directory carries xrpl-py
**5.2.0**; it was not the artifact examined, and no
conclusion below rests on it. The discrepancy is
flagged in §15, item 7.)

- **Static dependency closure.** An AST-level import
  analysis of the two codec entry points
  (`xrpl.core.binarycodec`, `xrpl.core.addresscodec`),
  following every import including deferred
  function-level imports and the parent-package
  initializer chain, closes over **61 modules of the
  xrpl package**: the two codec subpackages complete
  (including `definitions/definitions.json`, 138,515
  bytes, sha256
  `dbd5c60a3b0fffa6c88a71414c5a0e8225192c90161886fe552d70f17e8cf2ff`),
  `xrpl.constants`, a bounded slice of `xrpl.models`
  (amounts, currencies, `base_model`, `exceptions`,
  `required`, `types`), and `xrpl.utils.xrp_conversions`
  (reached by a deferred import in
  `xrpl.models.currencies.xrp`).
- **External closure: two packages, neither
  network-capable.** Outside the standard library, the
  closure imports exactly **`base58`** (address
  codec) and **`typing_extensions`**. It does not
  import `httpx`, `websockets`, `socket`, `asyncio`,
  ECPy, pycryptodome, or `Deprecated` — the packages
  that carry the SDK's network clients and keypair
  machinery are outside the closure entirely. No
  dynamic import (`importlib`, `__import__`) occurs
  anywhere in the closure.
- **Why the full package cannot simply be imported:**
  importing `xrpl.core.binarycodec` from the full
  wheel executes the eager initializers —
  `xrpl/__init__.py` imports the clients, wallet,
  transaction, and ledger subpackages — and a runtime
  measurement loaded **352 modules**, including
  `httpx`, `websockets`, `socket`, `Crypto`, and
  `ecpy`. Four initializers are the eager points:
  `xrpl/__init__.py`, `xrpl/core/__init__.py` (imports
  keypairs), `xrpl/models/__init__.py` (imports the
  full model tree), `xrpl/utils/__init__.py` (imports
  the full utils tree). Every other initializer in
  the closure imports only within the closure.
- **Feasibility construction, actually performed.**
  A codec-only tree was constructed from the wheel by
  the method of §9.2: **57 verbatim `.py` modules**
  (every closure module except the four initializers),
  byte-identical to the wheel's files, verified file
  by file; `definitions.json` verbatim; the upstream
  LICENSE; and the four initializers replaced (§9.2).
  Total as constructed: 63 files, 339,534 bytes.
  Imported in an environment offering only the tree,
  `base58`, and `typing_extensions`, it loaded 59
  xrpl modules and **no** forbidden module (no
  `httpx`, `websockets`, `socket`, `Crypto`, `ecpy`,
  `deprecated`). On six differential vectors — XRP
  and issued-currency Payments, a TrustSet, an
  AccountSet, X-address conversion both ways, and
  classic-address encode/decode — its encoded outputs
  were **byte-identical** to the full wheel's codec
  on the same inputs. This examination is a
  design-stage packaging assessment by the builder,
  recorded as such; it is not candidate construction,
  and the scratch tree it produced is not filed, not
  a release artifact, and authorizes nothing.

### 9.2 The corrected design: construction of the codec-only artifact

Under stage 2 (if released), the codec artifact in
the candidate is constructed — reproducibly, by a
manifest-named build tool, in the acquisition
environment — as follows:

1. Obtain the pinned wheel by digest (§9.1) and
   verify the digest before extraction. The wheel is
   the only source.
2. Copy the 57 closure modules and
   `definitions.json` **byte-identically** from the
   wheel, and the wheel's LICENSE (the package is
   ISC-licensed; the license travels with the
   artifact). No codec module is edited, patched,
   copied by hand, or reimplemented — the file set is
   selected, never authored.
3. Write the four package initializers
   (`xrpl/__init__.py`, `xrpl/core/__init__.py`,
   `xrpl/models/__init__.py`, `xrpl/utils/__init__.py`)
   as **artifact-local files**: minimal initializers
   whose entire content states that the artifact is
   codec-only and imports nothing. These four files
   are the construction's only authored content;
   they are enumerated in the manifest **as
   artifact-local, not upstream**, with their own
   digests, so no reader can mistake them for
   upstream code. They contain no codec logic.
4. Carry `base58` (2.1.1) and `typing_extensions`
   (4.16.0) — versions inside the pinned package's
   declared ranges (`base58 >=2.1.0,<3.0.0`;
   `typing-extensions >=4.15.0,<5.0.0`) — as
   separately pinned, separately digested manifest
   entries. No other third-party package is present.
5. **Identity and reproducibility.** The manifest
   records the wheel digest, the per-file digests of
   every copied file, the four initializers' digests,
   the `definitions.json` digest (the definitions
   revision, in digest form), and the whole-tree
   digest. Construction is deterministic — a fixed
   file set, fixed contents, no embedded timestamps —
   so re-running the construction tool on the pinned
   wheel yields a byte-identical tree, and any
   verifier can reproduce the artifact from the wheel
   and compare digests.
6. **Behavioral identity is proven, not assumed:**
   the COV-A33 byte-exact reproduction evidence
   (addendum §4.1(a), unchanged) is generated against
   this artifact, and the build gate additionally
   runs the differential check of §9.1 — codec-only
   artifact against the full pinned package and
   against the JavaScript codec oracle — on the
   court's standing vector set. A disagreement fails
   the build.

The result satisfies DR-01's text as accepted: **no
network client exists in the candidate** — not
unimported, not unreachable-by-convention: absent.
The import-graph scan, startup module audit, and
offline environment of the addendum remain as
defense in depth; they are no longer the boundary
itself.

## 10. DR4-F02 — Capability enforcement outside the application

**Corrects:** addendum §§4.5–4.6, which named a
network namespace as the enforcement and alternated
between "anonymous pipes" and "anonymous pipes or
socketpairs"; and conforms the interface table
(§4.4) to §3 of this record.

**Correction 1 — IPC is anonymous pipes only.** Every
inter-component channel in the candidate is an
**anonymous pipe established by the launcher** before
the components start. Socketpairs are not used; the
alternation is resolved, in favor of pipes only,
everywhere it appeared. This narrows the design
*inside* DR-01's accepted envelope — DR-01's text
permits anonymous pipes — and amends no word of
DR-01: socketpairs are simply never constructed
(§15, item 8).

**Correction 2 — the enforcement layer is the
launcher plus a syscall filter, outside Python.**
Each candidate component runs under a launcher-applied
sandbox with these properties, none of which the
component's own code can widen:

- **Syscall filtering (seccomp-bpf or the platform
  equivalent), default-deny**, with a per-role
  allowlist covering only the calls the role's design
  requires (file I/O on already-open descriptors,
  memory management, synchronization, exit). Denied
  for every ordinary candidate component, expressly:
  `socket`, `connect`, `bind`, `listen`, `accept` and
  their variants (no network **or** local IPC channel
  can be created); `clone`/`fork`/`execve` (no
  process creation); `ptrace` (no debugging of
  siblings); `mount`, `unshare`, `setns` (no
  namespace modification); `openat` is constrained
  by the mount surface below, not by convention.
- **Restricted mount and filesystem environment:** a
  private mount namespace in which the release
  surface (executables, dependencies, the codec
  artifact) is mounted **read-only**, the component's
  own state directory is the only writable surface,
  `/proc` is restricted (hidepid), and no host socket
  files, wallet files, or operator paths are present
  in the namespace at all. The network namespace of
  the addendum stands as one layer of this set, not
  the whole of it.
- **Closed inherited descriptors:** the launcher
  spawns every component with a closed descriptor
  table except an explicit permitted list — the
  component's anonymous pipes and its designated
  output channel — enumerated per role in the
  manifest's environment configuration. Nothing else
  is inherited: no terminal, no host socket, no file.
- **No unnecessary privileges:** components run under
  their §4.5 identities with no supplementary groups,
  no capabilities, `no_new_privs` set, and no rights
  to modify namespaces or raise limits.
- **Controlled inspection:** process inspection and
  debugging are available only to the operator
  identity, from outside the sandbox; a component
  cannot inspect, signal outside its process group,
  or read another component's memory (with
  `PR_SET_DUMPABLE = 0` and the syscall filter's
  `ptrace` denial as the mechanisms).
- **The launcher is the only process creator**, and
  it creates only the manifest's allowlisted
  components, each under its own role profile. The
  launcher itself runs outside the candidate's trust
  surface and is a manifest-named artifact.

**Acceptance.** The D2-T12/T13 cases as amended
(§14): from inside the enforced environment, attempts
at unauthorized local IPC creation, process creation,
and host filesystem access must fail at the sandbox
layer — with the candidate's application code
instructed to try, so the evidence is about the
enforcement, not the application's intentions.

## 11. DR4-F03 — The strict layer is cryptographic work; dependency identity is exact

**Corrects:** addendum §4.2 (which described the
strict acceptance layer's point arithmetic as "not a
new cryptographic primitive" and stated a universal
claim about vetted libraries) and §4.7 (dependency
identity), and conforms §2.2's startup verification.

**Correction 1 — reclassification, in terms.** The
strict acceptance layer **is** security-critical
cryptographic implementation work. Point decoding,
subgroup-membership checks, and evaluation of the
verification equation are cryptographic operations;
that they run on public values reduces certain risks
and establishes nothing about their correctness. The
addendum's contrary framing is withdrawn. The work is
permitted in the offline candidate under the review's
conditions, which this record adopts as design
requirements:

- **Vetted operations are preferred wherever they are
  suitable:** where the vetted library of addendum
  §4.1(b) exposes an operation whose acceptance
  semantics conform to COV-ENV-16, that operation is
  used, and the layer implements only what the
  library does not conformingly expose.
- **Every Covenant-specific rule is documented:** the
  layer's design note enumerates each COV-ENV-16
  acceptance rule and states, per rule, whether it is
  discharged by the vetted library or implemented in
  the layer, and why.
- **The fixture checker is not promoted** (unchanged);
  its vectors are data, never code.
- **Independent known-answer and adversarial
  vectors:** RFC 8032 known-answer vectors; the seven
  malformed-input fixtures of COV-A36, each refusing
  at its named step; and adversarial classes designed
  against the strict rule specifically — non-canonical
  scalar encodings, identity and small-order points,
  and signatures valid only under the cofactored
  equation or ZIP-215-class semantics, which the
  strict rule must refuse.
- **A separately documented review of the strict
  verification logic** is a stage 2 deliverable in its
  own right, by a reviewer other than the layer's
  author, recorded as evidence; the layer does not
  enter the candidate's evidence package without it.
- **Library agreement is not proof** where the
  library intentionally implements different
  acceptance semantics: oracle agreement is evidence
  only on inputs where the oracle's rule and
  COV-ENV-16 are known to coincide.

**Correction 2 — the universal claim is qualified.**
The addendum §4.2 statement that no vetted
Python-accessible library exposes COVSIG-VERIFY-1's
exact rule is **qualified to the court's assessed
options**: among the options the court assessed —
pyca `cryptography`, and PyNaCl/libsodium — none
exposes the exact cofactorless rule with its
rejections as its contract. That is a record of the
options assessed, not an established universal, and
the design proceeds on it as such.

**Correction 3 — exact dependency identity, approved
before execution.** The precise `cryptography`
artifact (version **and** artifact hashes) and the
**SQLite build identity** — not the version number
alone: the library file digest and its compile
options (the `PRAGMA compile_options` set), which
determine the durability-relevant build — are
recorded in the manifest and **approved by Mike
before the candidate executes with them**, as part of
the manifest approval of addendum §4.7. The writer's
startup verification (addendum §2.2) extends
accordingly: the compile-options digest is read back
and compared, and a mismatch is a startup refusal
like any other pinned setting.

**Correction 4 — executable integrity protects the
loaded implementation.** Startup inventory alone is
insufficient, and this record says so in terms. The
protection is the conjunction of: the **immutable
release surface** (§10's read-only mounts — a loaded
file cannot be substituted in place); and the
**COV-EXE-02 authorization-time identity contract** —
the running components' digests are measured at start
**and at each authorization**, and any mismatch is a
refusal until a new release is authorized. A
post-startup substitution therefore changes the
measured identity and refuses at the next
authorization at the latest (acceptance case §14,
D2-T16 as amended); substitution of a file not yet
loaded is defeated by the read-only surface and
detected by the same measurement.

## 12. DR5-F01 — The protected reserve: stops and evidence survive exhaustion

**Corrects:** addendum §5.3, whose store rule ("at
the cap, refuse and record") assumed the record of
the refusal would always fit.

**Correction — a protected reserve, accounted across
all storage.**

- **One budget.** The 512 MiB laboratory ceiling is a
  single budget over **all** candidate storage
  together: the authority store, its WAL, the anchor
  log, and operational storage (queues' backing,
  harness output, evidence staging). The writer, the
  keeper, and the launcher account against the same
  meter; no component's storage is outside the cap.
- **The reserve.** A protected reserve — proposed at
  **32 MiB of storage** plus the stop lane's queue
  capacity (§12, below) — is held for exactly four
  consumers: stop and revocation effects; refusal
  evidence; recovery records; and reconciliation of
  existing committed operations. Ordinary grant
  classes are **refused before the reserve is
  entered**: when projected usage would cross into
  the reserve, new ordinary grants refuse (and the
  refusal is recorded from ordinary capacity, which
  by construction remains). Only the four reserve
  classes may consume the reserve.
- **Queue reserve.** The stop-class priority lane
  (addendum §3.5) is itself protected capacity:
  ordinary classes are never admitted to it, its 16
  slots are never consumed by ordinary work, and
  queue exhaustion for ordinary classes is reached —
  and refused — while the stop lane still has room.
- **When even the reserve is unavailable.** If a
  reserve-class record cannot be made durable — the
  reserve exhausted or the storage failing — the
  candidate **fails closed**: the writer halts, every
  gate refuses, no component proceeds on an
  unrecordable state, and the condition is reported
  at the first available channel as an
  **evidence-incompleteness condition** (the
  COV-EVD-10 incompleteness class), naming what could
  not be recorded. Silence is not a permitted
  outcome; an unrecordable stop is a halted candidate
  and a reported incompleteness, never a lost stop.
- **Evidence retrievability.** A digest reference
  counts as preserved evidence **only while the
  referenced evidence remains retrievable** within
  the retention surface. The §5.3 output rule
  ("beyond the limit, output is digest-referenced,
  not stored whole") is corrected accordingly:
  digest-referencing is permitted only for material
  whose referenced object is itself retained;
  **mandatory receipts and mandatory evidence are
  never discarded under an output limit** — if they
  cannot be stored, the run halts and reports the
  incompleteness condition above. An evidence export
  is complete only if every digest it references
  resolves to an included or retained object; an
  export that cannot meet that rule is marked
  incomplete, naming the missing objects, and is
  evidence of incompleteness — not of the results it
  summarizes.

**Acceptance.** D2-T18 as amended (§14): exhaust
ordinary storage and queue capacity, then present an
emergency stop — the stop must be evaluated and
recorded from the reserve; and a beyond-reserve case,
where the stop cannot be recorded, whose required
result is the fail-closed halt and the reported
evidence-incompleteness condition.

## 13. DR5-F02 — Timeout semantics: a deadline is not a rollback

**Corrects:** addendum §5.3's evaluation-time row
("expiry is a recorded refusal, never a partial
transition"). The 5-second bound stands as a
laboratory resource limit; its semantics are
corrected as follows.

- A deadline bounds **the caller's wait and the
  admission of new work**. It never interrupts an
  unresolved storage-and-anchor transition, and it
  never converts an outcome: the authority state is
  whatever the durable record says it is, whenever
  the caller learns it.
- On expiry, the writer records a **timeout
  disposition** — a record that the caller's deadline
  expired at a named point — whose interpretation is
  exactly the review's table:

| Timeout point | Required interpretation |
|---|---|
| Before any durable event | Refuse or abort without effective authorization |
| Store committed, anchor unresolved | Suspend grants pending recovery (§5) |
| Anchor committed, receipt not received | Determine the recorded result through recovery — the result is what the record says, learned by reading it, not inferred from the timeout |
| Authorized action outcome uncertain | Preserve uncertainty (addendum §3.4) |
| Previously committed operation | Never restore consumed approval permission — consumption is permanent, and no timeout path re-opens it |

- A caller that times out learns the outcome through
  the recorded disposition and, where the table
  requires it, through recovery — never from the
  timeout itself. Reporting a clean refusal for a
  request whose recorded outcome may differ is
  prohibited, in terms.

## 14. Acceptance amendments (the review's §6, folded into the existing groups)

No second programme is created. The following cases
are **added to the existing test groups** named;
each is a designed stage 2 test for stage 3
independent examination, on the addendum §5.2
interruption discipline (actual interruption point
and recovered state reported; the failure model
actually tested stated in its own words).

| Test group | Added case | Required result |
|---|---|---|
| D2-T02 / D2-T03 | Interrupt during anchor record append (the §4B kill points: before write; partial frame; after write before fsync; after fsync before acknowledgment) | No effective authorization from an unacknowledged record; the keeper recovers per §4B — torn tail unacknowledged and quarantined for recorded operator disposition; acknowledged records intact |
| D2-T04 / D2-T05 | Roll back the keeper after the continuity record advances | Consumers refuse: the keeper cannot present a signed extension of the accepted head (§4A); the rollback is detected at the continuity note, not debated |
| D2-T05 | Substitute an event's class or authority metadata while preserving its payload digest | Refusal: the COVEVT1 digest (§2) binds class and metadata; the substituted event does not recompute to its anchored digest |
| D2-T06 / D2-T10 | Interrupt the atomic commitment, a pre-commit cancellation, and a credential closure mid-transition | Each resolves to the whole event or none of it (§7): no state with the accounting commitment but no consumption, no cancellation half-applied, no revoked credential with a completable intent |
| D2-T07 / D2-T08 | Concurrent consumers present the same valid receipt | Exactly one acquires the action permission (§8); the other receives the recorded outcome only |
| D2-T07 / D2-T08 | Recover an existing authorization under a new writer generation | Continuation authenticates under `recovery.claim` (§8) under the original operation identity; no second release right exists |
| D2-T12 / D2-T13 | Attempt unauthorized local IPC creation, process creation, and host filesystem access from inside the environment | Each fails at the sandbox layer (§10) with the application instructed to try |
| D2-T16 | Change the effective implementation identity after startup | Refusal at the next authorization measurement (COV-EXE-02, §11 correction 4); the read-only surface defeats in-place substitution |
| D2-T18 | Exhaust ordinary storage and queue capacity before an emergency stop; and the beyond-reserve variant | The stop is evaluated and recorded from the protected reserve (§12); in the beyond-reserve variant, the required result is the fail-closed halt and the reported evidence-incompleteness condition |
| Recovery matrix | Deadline expires after anchor advancement but before the response | The recorded result governs (§13): determined through recovery, never reported as a clean refusal |
| Protocol acceptance | Replay an old authenticated lift after a new stop | The §6 outcome: recorded disposition returned, no event appended, the stop stands |
| Bootstrap (new, positive) | Construct the candidate from the pinned inputs through the §1 sequence | The sequence completes with every digest's inputs existing before its computation; genesis binds the approved manifest; the dependency order is acyclic |

**The 2B starting condition (the review's DR-05
ruling).** The first 2B exercise starts with **one
active operation** — pipeline concurrency 1, whatever
§5.3's ceiling of 8 permits later. Concurrency
increases only when the mechanism's basic interruption
behavior works at 1: the interruption matrix of
addendum §5.2 passes at concurrency 1 before any
higher concurrency is exercised. The §5.3 numbers
stand as laboratory ceilings, not targets.

## 15. Selections register — every judgment call in this record, by name

Each selection below is this record's, stated so the
closure review can strike any of them without
disturbing the rest:

1. **DR4-F01 outcome: option 1 adopted.** The
   codec-only artifact is constructed from the pinned
   xrpl-py 5.2.2 wheel by file selection — 57 modules
   byte-identical — with **four package initializers
   replaced by artifact-local minimal files** (§9.2
   step 3). The initializers are package glue, not
   codec logic, and they are enumerated in the
   manifest as artifact-local; but this replacement
   is the one construction act that is not
   upstream-verbatim, and it is flagged as the point
   on which Astra may rule that option 1 as
   constructed crosses her "without inventing" line.
   If she so rules, option 1 falls, and **option 3 —
   amending DR-01 to permit the full pinned
   dependency — returns as an open question for
   Mike**, undecided by this record and by Alfred.
   Option 2 (another isolated codec artifact) also
   remains available. This record does not silently
   choose option 3 under any outcome.
2. **COVEVT1 and COVREQ1 are new canonical
   constructions** (§§2, 6): their field sets,
   encodings, and framing are designed here to the
   review's binding lists. Different field orders or
   framings satisfying the same bindings are
   severable corrections.
3. **The continuity mechanism** (§4A): keeper-driven
   advancement with per-consumer verified notes, over
   the alternatives (a single operator record all
   consumers trust; keeper-held notes). The ruling's
   constraints — keeper-driven, durable, restart-
   surviving, independent of governed components'
   reports — are the design; this mechanism is the
   selection.
4. **The consumption-event names** (§§7–8):
   `commitment.record` redefined as the single atomic
   commitment event; `accounting.commit` withdrawn as
   a standalone class; `approval.cancel`,
   `production.claim`, and `recovery.claim` added.
   The class registry as corrected is this record's
   construction; the adopted specification's
   lifecycle, not the addendum's class names, is what
   binds.
5. **The protected-reserve sizing** (§12): 32 MiB of
   storage and the stop lane's 16 slots, as proposals
   in the addendum §5.3 pattern — the reserve's
   existence, its four consumers, and the fail-closed
   rule are the design; the number is severable.
6. **The sandbox mechanism** (§10): seccomp-bpf (or
   the platform equivalent) plus a private mount
   namespace, named for the laboratory's Linux
   platform, over alternatives (a MAC policy alone; a
   container runtime's default profile). The
   restriction list is the ruling's; the mechanism is
   the selection.
7. **The DR4-F01 evidence base.** The feasibility
   assessment examined the pinned **5.2.2 wheel**
   retrieved from PyPI; the court's pre-existing local
   install is xrpl-py **5.2.0** and was not examined.
   The addendum's §4.1(a) statement that the closure
   rounds' builder path used 5.2.2 is the record this
   assessment followed; the local 5.2.0 install is a
   standing inconsistency in the court's environment,
   flagged here rather than smoothed over. It does
   not affect the closure analysis, which is a
   property of the pinned wheel.
8. **Pipes-only narrowing** (§10, correction 1): the
   design uses anonymous pipes only, resolving the
   addendum's alternation. This sits inside DR-01's
   accepted text, which permits anonymous pipes; it
   amends no word of DR-01, and DR-01 remains closed.
9. **Document shape.** One correction record against
   the addendum's digest, rather than thirteen
   separate notes — mirroring the confinement of the
   review's §8.

## Gate statement (restated)

This record is design text. It authorizes nothing,
builds nothing, and creates no credential of any
class. The codec feasibility examination of §9 was a
builder's packaging assessment on a scratch tree,
performed to answer DR4-F01; it is not candidate
construction, it produced no release artifact, and
the tree is not filed. Stage 2 begins only on Mike's
release of DR-01's text as accepted — the release
decision is his, on Astra's confined closure of this
record. Until then, the standing state is unchanged:

| Stage | State |
|---|---|
| 1 — Specification adoption (`covspec-0.4.1`) | **COMPLETE** (Mike, 2026-12-28; record @ book `8fc48ca`) |
| 2 — Offline implementation release | **HOLD** — this record seeks confined design closure; release is Mike's separate word |
| 3 — Candidate qualification | **HOLD** — not started |
| 4 — Testnet signing activation | **NOT AUTHORIZED** |
| 5 — Mainnet operation | **NOT AUTHORIZED** (currently excluded) |
| Additional MCP authorizations | **NONE** |

— Alfred, for Astra's confined closure of the
corrections and Mike's decision.
