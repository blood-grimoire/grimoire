# Blood Covenant — Stage 2 Design Addendum (DRAFT)

**Status:** DRAFT — prepared for Astra's confined design
closure and Mike's subsequent release decision. **This
addendum authorizes nothing.** It is design text only: no
implementation is built by it, no prototype exists, no
credentials of any kind are created under it, no code is
written beyond these documents, and nothing is sent
anywhere. **Stage 2 remains HOLD** until Mike's separate
release, given on the final authorization text in DR-01
of this addendum or as he amends it, after the design
closure this addendum seeks. Stages 3, 4, and 5 remain
behind their own gates regardless of anything in this
document.

**Authority and basis:** prepared under Mike's
authorization of 2026-12-28 ("Prepare the DR-01..DR-05
design addendum," tapped option confirmed in text,
19:38 PT, Blood Grimoire chat). The governing basis is
the adopted specification set for interpretation
revision `covspec-0.4.1` (Stage 1 adoption record @ book
`8fc48ca`; COVREV1 entry frozen), the Stage 2
Design-Review Package @ book `d7598cd` (sha256
`6c774a7091a875f226798e1dfcb4349d5731de49a0f4c8fd8c2d21109015aae3`),
and Astra's Stage 2 Architecture and Design Review of
2026-12-28 (filed verbatim @ book `cd35021`), whose
verdict was **REVISE — BOUNDED** and whose §9 defines
this addendum's five outputs exactly. This addendum
implements that review's rulings; where the review left
a selection open, this addendum makes the selection,
names it as a selection, and states its reasons, so the
closure review can strike it if it is wrong. The
selections are consolidated in the closing register of
this document.

**How this addendum answers the review.** The review's
rulings bind throughout: the scope additions
D2-S01..S04 (DR-01); the mechanism decisions
D2-M01..M06 (DR-02, DR-03); the ledger rulings
D2-01..D2-09 as given — including the corrections to
the package: the A/B hybrid is the selected
architecture, the package's "by construction" claim for
Family A stands struck, and the two corrected
comparison claims (a hash chain is not
self-authenticating; consensus does not by itself
settle delivery uncertainty) are carried as corrected,
not re-argued; the new decisions D2-10..D2-15 (DR-02
through DR-05, as each applies); the tests D2-T01..T18
(DR-05); and the build order 2A–2F (DR-05). Nothing in
this addendum reopens the adopted specification, and no
finding closed in any earlier round is disturbed.

---

## DR-01 — Final authorization text

The package §1.2 decision text, revised to incorporate
D2-S01 through D2-S04. Astra's recommended §1.2 addition
is incorporated in substance — its sentences appear,
extended by the enforcement detail her §1.1–§1.4
require, at the places marked **[S01]**–**[S04]**. The
eight in-scope items stand as accepted; items 4 and 8
carry the additions their subjects require.

> **Stage 2 release (final text, for Mike's adoption or
> amendment).** Mike authorizes the construction and
> bounded offline exercise of an offline candidate
> implementation of the Covenant real profile under
> interpretation revision `covspec-0.4.1`, bound to the
> adopted governing artifact set and its frozen COVREV1
> entry, under the design as closed by Astra's design
> closure of the Stage 2 design addendum (DR-01..DR-05),
> as follows.
>
> **In scope — the candidate comprises:**
>
> 1. The approval tool of COV-ATH-07 (as restated in the
>    closure draft), including the display contract and
>    the display clarification recorded with the
>    adoption.
> 2. The credential lifecycle of COV-ATH-05 and
>    COV-ENV-15 — enrollment authority, proof of
>    possession, validity intervals, supersession,
>    revocation, and the independent stop-only emergency
>    authority — exercised only with non-operational
>    test credentials under DR-04's custody design.
> 3. The issuance lifecycle of COV-ENV-17 (intent
>    preserved before signature; attempt vs terminal
>    refusal; atomic registration under the
>    (`credential_ref`, `envelope_digest`) uniqueness
>    key), ordered by the same authority writer as every
>    other authority-changing event (DR-03).
> 4. A signer candidate implementing the contract of
>    COV-SGN-10/11/12/14/15 over the persistence, anchor,
>    and protocol design of DR-02 and DR-03 — holding
>    test keys only, in the isolated custody of DR-04,
>    with its signed output accessible only to the
>    offline recording harness and releasable only
>    inside it. **[S01][S02]**
> 5. The transaction layer of §7 and Annex TXN-A:
>    adoption of the network's canonical binary codec
>    as a trusted, manifest-named artifact under DR-04's
>    dependency boundary, the R1–R5 representation
>    chain, and byte-exact digest reproduction evidence
>    under COV-A33.
> 6. The verifier/boundary exercised against the real
>    profile, including both directions of profile
>    isolation (COV-A28).
> 7. The observation/freshness mechanism of COV-POL-23,
>    designed and exercised against recorded and
>    synthetic observations only.
> 8. The acceptance battery of DR-05 — the COV-A and SUB
>    cases as amended, the §8.1 fixture-regeneration
>    design, and the tests D2-T01..D2-T18 — run offline,
>    with all tallies reported with their provenance and
>    all NOT RUN items recorded as such.
>
> **The execution environment is part of the
> authorization, not a property of the candidate's
> intentions. [S01]** The candidate is constructed and
> exercised only inside an environment that independently
> enforces, outside the candidate's application logic:
> operating-system-level denial of external network
> access (DR-04 §4.6 names the mechanism); a controlled
> filesystem surface; an explicit list of permitted
> subprocesses; sanitized environment variables; no
> inherited operational credentials, wallet files, or
> signing-service configuration; and explicitly
> permitted local interprocess communication — anonymous
> pipes (or socketpairs) only. **No component of the
> candidate exposes a listening socket of any family,
> including on loopback.** The environment in which
> dependencies are installed and acquired is distinct
> from the execution environment: no candidate process
> runs, and no credential of any class exists, in the
> acquisition environment. The authorization includes
> the obligation to produce the adversarial-probe
> evidence of DR-05 (D2-T12): a demonstration, inside
> the enforced environment, that the candidate cannot
> establish an external connection even when instructed
> to do so.
>
> **Non-operational credentials are a layered defense,
> not a label. [S02]** A test credential's signature is
> cryptographically valid material; the design records,
> and every exercise respects, the distinction between
> cryptographic validity and operational authority — a
> laboratory key authorizes nothing anywhere, because
> no operational system recognizes it, and the candidate
> must never blur that distinction in its records or
> its evidence. The layers are: only keys generated for
> this laboratory are used; imported private keys and
> credential material from any unexpected source are
> refused by construction (no import path exists);
> laboratory keys are never associated with any funded
> or operational account; signed output is accessible
> only to the recording harness; and operational
> enrollment and every submission path are prohibited —
> no submission path exists in the candidate.
> Synthetic records that reproduce established
> historical fixtures remain permitted; their existence
> implies nothing about any real ledger account.
>
> **Phase 1 is immutable. [S03]** The Phase 1
> implementation at `blood-grimoire/covenant-framework`
> @ `80eb806` is historical evidence and is not modified
> under this authorization or any stage 2 authorization
> — the package's former exception ("except as the
> design review separately records") is removed, as the
> design review directed. Reuse of Phase 1 source is by
> reviewed copying into the separately rooted
> real-profile tree, per DR-04's reuse map; a copied
> module is candidate code from the moment it is copied
> and is reviewed as such. Phase 1's stale README
> statement about a future spec revision is answered by
> a new repository-level document identifying Phase 1's
> historical scope (DR-04 §4.3), never by editing the
> baseline.
>
> **Expressly out of scope** — as the package §1.2
> stated, unchanged: live signing on any network,
> testnet included; any transaction submission to any
> ledger, by any path; operational credentials of any
> kind; any network client, endpoint configuration, or
> live observation source in the candidate; any
> deployment, hosting, or operation of the candidate as
> a service; any general-purpose signing endpoint; any
> MCP authorization change; any change to the adopted
> specification bytes or the frozen COVREV1 entry.
>
> **Endpoint and revocation. [S04]** This authorization
> is revocable by Mike at any time; on revocation,
> construction and exercise stop, and evidence already
> produced stands as evidence and nothing more. This
> authorization **ends when the candidate and its
> evidence package are filed for Stage 3
> consideration**; it does not extend to operational
> maintenance, activation, or post-filing modification
> of the candidate — a defect found after filing is a
> stage 3 finding or the subject of a new authorization,
> and any corrected candidate is a new candidate with a
> new manifest identity. A material departure from the
> approved design — the package as corrected by this
> addendum — requires a separate decision by Mike. The
> two COV-SGN-13 rules stand in the text: a build
> authorization provides no live-signing authority, and
> a passing offline suite provides no activation
> authority. A passing candidate suite under this
> release is evidence for stage 3 only; it activates
> nothing.

**What DR-01 settles for the closure review:**
D2-S01's enforcement list is stated as authorization
text, with its evidence obligation (D2-T12) named in
the text itself; D2-S02's five layers and the
validity/authority distinction are stated; D2-S03's
exception is removed in terms; D2-S04's four endpoint
conditions are stated, including the no-tail rule for
post-filing modification.

---

## DR-02 — Selected persistence and anchor design (D2-10, D2-11)

### 2.1 The selected architecture

The A/B hybrid, as the design review preferred:

- **One authority writer** (Family A discipline). A
  single process — the *authority writer* — is the only
  component that appends authority events, evaluates
  requests against current authoritative state, or
  requests anchor advancement. Every authority-changing
  event of DR-03's request classes passes through it.
  There is no second path to the order.
- **An embedded transactional storage engine**
  (Family B engine). The writer's store is **SQLite**,
  selected in §2.2, holding the ordered events and the
  derived accounting state, changed atomically in one
  transaction per event.
- **A canonical append-only evidence sequence.** The
  events themselves form a hash-chained sequence
  (§2.3), exported with the evidence package and
  checked by the independent verifier. The review's
  correction is carried in terms: **the chain proves
  internal consistency relative to a known trusted
  digest — the anchor head of DR-02 §2.6 — and is not
  self-authenticating.** A component controlling the
  whole chain could recompute it; that is exactly why
  the anchor is a separate component under a separate
  identity, and why the chain alone never establishes
  current authority.
- **An independent anchor** (§2.6), operator-controlled,
  under COV-EVD-09 and COV-EVD-11, whose accepted
  history no governed component can replace.

Family C (a consensus or anchor service) remains
deferred, per the review: unnecessary distribution and
additional trust assumptions for one offline candidate.
A raw append-only file as the primary store was
considered and not selected: the review permits it only
on a demonstrated complete durability and recovery
contract, and the hybrid obtains that contract from the
engine's transaction machinery instead of requiring the
court to implement a crash-safe storage engine — the
review's stated reason for preferring the hybrid, which
this selection follows.

### 2.2 The engine selection and its pinned durability configuration

**Selection: SQLite 3.45.1**, as delivered by the
system library and accessed through CPython 3.12's
standard `sqlite3` module — no separate storage
dependency is introduced. The version is pinned in the
release manifest (DR-04 §4.7); the writer verifies it
at startup and refuses to run against any other library
version.

The durability configuration is pinned, and **verified
by readback at every writer startup** — a setting that
cannot be confirmed is a startup refusal, not a warning
(the review's instruction: pin and verify the store's
actual durability configuration):

| Setting | Pinned value | Verified by |
|---|---|---|
| `journal_mode` | `WAL` | PRAGMA readback returns `wal` |
| `synchronous` | `FULL` (2) | PRAGMA readback returns `2` |
| `foreign_keys` | `ON` (1) | PRAGMA readback returns `1` |
| `locking_mode` | `EXCLUSIVE` on the writer's connection | readback on the writer connection |
| `busy_timeout` | `0` on the writer connection (contention is impossible by construction; any lock surprise fails loudly, never waits silently) | connection state |
| `wal_autocheckpoint` | `1000` pages (engine default; checkpointing under FULL remains durability-preserving) | PRAGMA readback |
| Library version | `3.45.1` exactly | `sqlite3.sqlite_version` comparison |
| Schema identity | the candidate schema digest in the manifest | `application_id` + schema digest check at open |

Every authority transaction is opened `BEGIN IMMEDIATE`
(the writer is the store's only writing connection;
readers, where any exist, use separate read-only
connections and never participate in authority). A
commit under `synchronous=FULL` in WAL mode does not
return until the WAL is forced to the storage medium;
file creation in the store directory is followed by a
directory fsync. Those two forcings, and nothing else,
are the design's durability boundary for the store, and
§2.8 states the failure model they do and do not
cover.

### 2.3 The store: events, chain, state, uniqueness

One database file (plus its WAL) in the writer's
controlled directory. Three structures:

- **`events`** — one row per authority event:
  `seq` (gapless, assigned by the writer inside the
  transaction), the DR-03 request class, the typed
  canonical payload bytes, the payload digest, the
  previous chain digest, and the chain digest
  `SHA-256(prev_chain_digest ‖ seq ‖ payload_digest)`
  over the canonical event record. The genesis event
  (seq 0) binds the candidate manifest digest, the
  frozen COVREV1 entry digest, the anchor genesis
  identity, and the digest of Mike's stage 2 release
  record — the candidate has no order, and the writer
  refuses to start, without a genesis matching the
  filed authorization.
- **Derived state tables** — mandates, credentials,
  issuance requests, nonces, reservations and
  accounting, commitments, operations, claims,
  receipts and their consumption, delivery states —
  updated **in the same transaction** as the event that
  causes them. Event and state change are atomic: there
  is no interleaving in which the order records an
  event whose state effect is absent, or state changes
  with no event.
- **Uniqueness constraints in the schema**, not in
  application hope: the issuance key
  (`credential_ref`, `envelope_digest`) unique; one
  claim per operation unique; receipt consumption
  unique per receipt; nonce unique per mandate; the
  anchor-position column monotone by writer
  construction and checked on write.

### 2.4 Writer exclusivity, generations, recovery identity (D2-M06)

Exclusivity is enforced, not expected:

- **OS-level exclusive ownership.** The writer takes an
  exclusive `flock` on its lockfile before opening the
  store, and holds it for its lifetime; the store
  connection additionally runs with
  `locking_mode=EXCLUSIVE`. A second writer process —
  any process — fails to acquire the lock and **refuses
  to start**. There is no degraded or read-write-shared
  mode. (Test D2-T01.)
- **Generation grants from the anchor.** At startup,
  before accepting any request, the writer obtains a
  *generation grant* from the anchor keeper (§2.6): the
  keeper records, in its own log, the writer's instance
  identity (manifest digest, writer executable digest,
  boot nonce) under a generation number one greater
  than any it has granted before. **The keeper accepts
  advancement requests only from the current
  generation's writer instance.** A stale or replaced
  writer process that somehow survives therefore cannot
  anchor, and what cannot anchor cannot authorize
  (COV-EVD-09's restrictive rule, §2.5 step 4): the
  second point of authority the review forbids is
  closed at the anchor, not merely at the lock.
- **Failure when ownership cannot be established** —
  lock held, generation refused, store or anchor
  unavailable: the writer does not start, and no
  component acts. Fail-closed, per COV-EVD-10.
- **Recovery identity.** Recovery is a distinct mode of
  the same writer executable (the manifest names the
  recovery/rollback identity, per COV-EXE-01), run
  under operator control, never automatically on an
  unattended restart path. Recovery's own acts, once
  the store is writable, are recorded as events in the
  order like any other authority-relevant act.
- **The writer's lock is never held across a wait.**
  The writer's serialized section is evaluate → persist
  → anchor → receipt, all local and bounded (DR-03
  §3.5). It never waits on a human decision, a
  cryptographic operation, or an external action; those
  happen in other components, before or after, consuming
  receipts.

### 2.5 The durable ordering point (D2-M02)

The review's four events are distinct in this design,
and the protocol names which one each actor may rely
on:

1. **Written** — the event row exists inside an open
   transaction. Visible to no one; means nothing.
2. **Durable in the store** — the transaction has
   committed under the pinned configuration (§2.2).
3. **Anchored** — the anchor keeper has durably
   appended the head covering this event's chain digest
   and acknowledged it (§2.6).
4. **Receipt published** — the writer has issued the
   DR-03 authorization receipt. **Only the receipt
   permits an action.** Written, durable, and anchored
   are internal states; no component may act on any of
   them.

The six-step sequence, mapped to mechanism:

1. **Receive and authenticate the request** (DR-03
   identity checks, per class).
2. **Evaluate against current authoritative state** —
   inside the authority transaction itself, against the
   store's committed state plus this transaction's own
   writes, so evaluation and append are one atomic act
   and there is no read-then-act gap inside the writer.
3. **Persist the event and its state changes** — one
   commit under §2.2.
4. **Establish the durable anchor** — the writer
   requests advancement; the keeper validates extension
   (§2.6) and appends durably before acknowledging.
   Until the acknowledgment, the event confers nothing:
   this is COV-EVD-09's rule that no commitment is
   recorded as durable before its required anchor is
   durable, made mechanical.
5. **Publish the authorization receipt** (DR-03 §3.3).
6. **Permit the action** — the acting component
   validates the receipt against the authoritative
   history and acts (DR-03 §3.3).

**Conflicting operations during an unresolved
transition:** because evaluation happens only inside
the writer's serialized section, a second request whose
evaluation would conflict with an in-flight
storage-and-anchor transition is not evaluated until
the first transition resolves — and if the first
transition fails at step 4, the second evaluation sees
the state *without* the unanchored event's authority
effect (the event is residue, §2.7, not authority). No
request is ever evaluated against a state that mixes
anchored and unanchored authority.

### 2.6 The independent anchor (D2-M01; COV-EVD-09, COV-EVD-11)

- **Component.** The *anchor keeper*: a small separate
  process, running under its own OS identity (DR-04
  §4.5), distinct from the writer, the signer, and the
  operator's interactive identity. On the single stage
  2 machine this is process-and-identity separation,
  not machine separation; §2.8 states what that does
  and does not establish.
- **Store.** An append-only head log: one record per
  advancement — (`anchor_seq`, `event_seq`,
  `chain_digest`, `prev_anchor_digest`,
  `anchor_digest`) — each record signed by the anchor
  key, appended with file fsync followed by directory
  fsync before any acknowledgment. The keeper's log is
  the anchor's protected monotonic history; there is no
  update or delete operation in its interface.
- **Authenticated identity.** The anchor identity is
  the anchor key's public identity together with the
  genesis record (which binds the candidate manifest
  digest and the COVREV1 entry digest). The identity
  is named in the trusted release manifest
  (COV-EXE-01), which is where a verifier takes it from
  (COV-EVD-09). Head signatures are verified under the
  same strict discipline as any evidence signature;
  the anchor key is a laboratory test key, generated
  for the anchor alone, held only by the keeper.
- **The previously accepted head.** Advancement is
  continuity-checked in two places: the keeper accepts
  an advancement only if the presented
  (`event_seq`, `chain_digest`) extends its own current
  head — the presented previous-chain digest must equal
  the head's chain digest, and `event_seq` must be
  exactly the next uncovered event — and consumers
  (writer at startup, signer at gate time, the
  verifier) hold the last accepted
  (`anchor_seq`, `anchor_digest`) as a continuity
  record obtained outside the candidate's writable
  surface (the operator's accepted-head record, in the
  COV-EVD-11 trust shape). **The anchor never accepts
  replacement history that does not extend its accepted
  prefix** — by construction: its interface has no
  operation that could.
- **Who may append a new head.** Only the keeper, only
  on a validated advancement request from the current
  generation's authority writer ( §2.4), only extending
  the accepted prefix. The operator cannot append
  directly; the signer cannot append at all.
- **Disagreement refusal.** Any consumer that finds the
  store's chain and the anchor's head irreconcilable —
  the chain digest at the anchor's `event_seq` differs
  from the anchored digest, either side is ahead in a
  way the other cannot produce, or the anchor identity
  is not the manifest's — treats the history as **not
  established**: gates refuse under the COV-SGN-07(d)
  shape, no new grants issue, and recovery (§2.7) is
  the only path forward. Disagreement is never silently
  repaired (COV-EVD-09).
- **No bootstrap.** The candidate never bootstraps
  trust from its own evidence package: the anchor
  genesis and the accepted-head continuity record are
  established by the operator out-of-band and recorded
  in the manifest and the operator's record before the
  candidate first runs (COV-EVD-11).

The review's six anchor failure tests map to this
design as follows, and are carried into DR-05's plan:
full history replacement with recomputed hashes fails
against the signed anchored head at the same `seq`
(D2-T05); restoration of an older internally valid
journal disagrees with the anchor head (D2-T04);
restoration of an older anchor fails the continuity
record; journal advancement without anchor advancement
leaves unanchored residue that confers nothing (§2.7);
anchor advancement without recoverable journal contents
is a disagreement refusal; substitution of a different
anchor identity fails the manifest identity check and
verifies UNTRUSTED.

### 2.7 Recovery and rollback refusal

Recovery reconciles store and anchor to their **longest
agreed prefix** — the greatest `event_seq` at which the
store's chain digest equals the anchor's anchored
digest for that sequence.

- Events at or below the agreed prefix are the accepted
  history. Nothing about them is negotiable in recovery.
- Events above the agreed prefix are **unanchored
  residue**: intact or not, they confer no authority.
  If they are intact and extend the prefix in order,
  recovery may anchor them in original order under the
  recovery identity, whereupon they take their place;
  if they cannot be anchored in order, the interval is
  recorded as an interval of unestablishable history
  (COV-EVD-10 class (c)) and the affected conclusions
  are unavailable — claimed as nothing stronger.
- **An unanchored stop is never discarded to restore
  availability.** If residue contains a stop-class
  event, new grants remain stopped until that event is
  either anchored in order or disposed of by a recorded
  operator disposition under the recovery identity.
  Availability is not a recovery goal; correctness of
  the history is.
- While store and anchor stand at different positions,
  **no new authority grants issue** (the review's rule,
  in terms). Gates refuse; the candidate is quiescent
  until recovery establishes the correct history.
- **Rollback refusal.** Neither store nor anchor
  accepts a history that does not extend its accepted
  prefix: the store's writer refuses to open a database
  whose chain does not extend the genesis and reconcile
  with the anchor head; the keeper refuses
  non-extending advancement (§2.6). A substituted or
  rolled-back history is detected at the anchor, not
  debated at the application layer.

### 2.8 The failure model, stated honestly

This design's evidence establishes resistance within a
stated model, and the addendum states the model rather
than letting the tests imply a larger one:

- **Process crash (kill) at any point** — covered by
  design and by DR-05's interruption matrix: the
  store's transactions are atomic under the pinned
  configuration, the anchor append is atomic at record
  granularity with fsync ordering, and every
  cross-component gap resolves to a recorded state
  (residue, Uncertain, or refusal), never to a silent
  second right.
- **Power loss / storage-controller failure** — the
  design *relies on* the storage stack honoring fsync
  (WAL `synchronous=FULL`, file and directory fsyncs).
  A successful process-kill test is **not** proof
  against power loss or a controller that lies about
  durability, and stage 2 evidence will report the
  failure model actually tested — process interruption
  — in those words. No stronger claim is made.
- **Unrestricted administrator.** A single-machine
  stage 2 candidate **cannot** establish protection
  against an administrator who can replace every trust
  input — store, anchor log, manifest, and the
  operator's continuity record together. The design
  does not claim otherwise; that limitation is a
  property of the stage, recorded here as the review
  required, and it is one reason stage 4 custody is a
  separate design problem.

### 2.9 What DR-02 settles

D2-10 (persistence and durability contract): the engine
is selected, its durability settings pinned and
verified, recovery and shutdown semantics defined
(§§2.2–2.7). D2-11 (independent anchor and rollback
detection): the anchor component, identity, continuity
rule, and refusal conditions are defined (§2.6), with
rollback refusal in §2.7. D2-M01 is answered by §2.6,
D2-M02 by §2.5, D2-M06 by §2.4 and DR-03 §3.5; the
remaining mechanism decisions are answered in DR-03.

---

## DR-03 — Authority request and action protocol (D2-12)

### 3.1 One order for every authority-changing event (D2-M03)

The review ruled that the issuance mechanism uses the
same authoritative writer as the signer gates, and that
the order covers every authority-changing event — not
G2 and G3 alone. DR-02's writer is that writer. The
request classes below are exhaustive for the candidate:
**any act that would change what is authorized, by any
component, is one of these classes or does not
happen.** There is no separate issuance database, no
side accounting store, no gate-local log. The T3
closure-versus-completion race and the
stop-versus-release race answer to this one mechanism.

### 3.2 Request classes and identity checks

Every request is a typed, authenticated message to the
writer over the permitted IPC (DR-04 §4.6), carrying:
the class, the candidate manifest digest, the
requesting component's identity and instance, and the
class payload. The writer authenticates the request
**before** evaluation; an unauthenticated or
wrong-class request is refused and the refusal is
recorded where a record can be made.

| # | Class | Submitted by | Identity / authority check at the writer |
|---|---|---|---|
| 1 | `mandate.grant`, `mandate.amend`, `mandate.suspend`, `mandate.lift`, `mandate.stop` | the operator channel (Mike's laboratory operator identity) | signature under the operator authority key of record for the candidate; the key's identity is bound in the manifest |
| 2 | `credential.enroll` | the enrollment authority | enrollment-authority signature **and** the proposed key's proof of possession (the `COVCRED1-ENROLL` payload, verified under COV-ENV-16's registration discipline); imported material has no class and no path |
| 3 | `credential.supersede`, `credential.revoke` | the enrollment authority | authority signature; validity-interval and terminal-state rules evaluated against current state (COV-ENV-15) |
| 4 | `credential.emergency_revoke`, `authority.stop` (emergency) | the independent emergency authority | emergency-authority signature; **stop-only**: the writer's per-class authorization table admits this identity for revocation and stop classes only — it cannot enroll, amend, or grant, and a request from it in any other class refuses on its face |
| 5 | `issuance.preserve` | the approval tool | tool instance identity under the manifest; intent complete and self-consistent; uniqueness key free or identical (COV-ENV-17 atomicity) |
| 6 | `issuance.complete` | the approval tool | tool identity; completion evaluated against the preserved intent under the uniqueness key; attempt vs terminal refusal exactly per COV-ENV-17 as amended |
| 7 | `issuance.close` (T3) | the enrollment authority or the emergency authority, within their powers | authority signature; recorded as a terminal closure under class T3. (T1 and T2 are not submitted: they are the writer's own determinations on the preserved record, recorded by the writer when found.) |
| 8 | `nonce.register` | the boundary engine | engine identity; nonce unique per mandate, enforced by schema |
| 9 | `accounting.reserve`, `accounting.commit`, `accounting.release`, `accounting.settle` | the boundary engine | engine identity; evaluated against current accounting state in the same transaction — concurrent reservations are serialized at the writer, so combined exposure against a cap is evaluated on the true current total (D2-T06) |
| 10 | `commitment.record` | the boundary engine | engine identity; the durable authorization commit (the commitment boundary), recorded only when every applicable check passes on current state |
| 11 | `gate.claim` (G1) | the signer candidate | signer instance identity + generation; commitment authenticated and current; the claim is atomic — exactly one claim per operation (schema uniqueness); a losing delivery joins the existing operation under COV-SGN-12's duplicate rule |
| 12 | `gate.production` (G2) | the signer candidate | signer identity + generation; decided by recording the COV-SGN-15 production authorization transition, naming operation, commitment digest, and signing configuration digest — or by recording the refusal |
| 13 | `gate.release` (G3) | the signer candidate | signer identity + generation; decided by recording the COV-SGN-15 release authorization transition, naming operation and signed-output identity (R5) — or by recording the refusal |
| 14 | `delivery.attempt`, `delivery.confirm`, `delivery.uncertain` | the signer candidate | signer identity; bound to the standing release transition and the recorded output identity; ordering per §3.4 |
| 15 | `settlement.record`, `reconciliation.decision` | the harness / verifier surface, through the operator channel | operator authority signature; §11 evidence rules applied by the boundary engine's recorded decision |
| 16 | `writer.recovery` | the operator, under the recovery identity | recovery identity from the manifest; recovery acts are events like any other (§2.4) |

Two protocol rules apply to every class. **No class is
acknowledged before its event is anchored** (DR-02
§2.5): the acknowledgment *is* the receipt (§3.3) or a
recorded refusal, and both follow step 4. And **the
writer evaluates on current state only**: there is no
cached-state evaluation anywhere in the protocol —
currency is a gate input, per COV-SGN-14, and in this
design it is the writer's own committed state, which
cannot be stale relative to itself.

### 3.3 The authorization receipt — a claim check, not a bearer token (D2-M04)

A recorded authorization can itself become an authority
leak if the acting component honors a presented copy
repeatedly. The receipt contract is designed against
that:

- **Contents.** Each receipt binds: the candidate
  manifest digest; the operation identity (envelope
  digest and nonce); the commitment digest; the
  authorized transition class (claim / production /
  release); the authoritative position (the transition's
  event `seq`); the anchor commitment (the anchor head
  `anchor_seq` and `anchor_digest` covering that
  position); the exact signing configuration digest
  (COVCFG1) for production, or the signed-output
  identity (R5) for release; and the authorized claimant
  (component identity, instance, and writer generation).
- **Validity is the anchored record, not the paper.**
  Before acting, the signer validates the receipt
  against the authoritative history: it obtains the
  anchored state through the read interface (DR-04
  §4.4), confirms the transition stands at the stated
  position under the stated anchor head, confirms the
  anchor head is current (its applied position is not
  behind the anchor's attested position — COV-SGN-14's
  currency rule), and confirms the bindings match the
  work in hand exactly. A receipt whose position the
  history does not show, whose anchor commitment is
  superseded or irreconcilable, or whose bindings name
  a different operation, key, configuration, output, or
  build **authorizes nothing**, and the attempt is
  recorded.
- **Single use.** Consumption is state in the order:
  the production claim and the release attempt each
  consume their transition exactly once, recorded in
  the same serialized order. A second presentation of a
  valid receipt finds its consumption already recorded
  and refuses — the journal stays correct *and* the
  action cannot recur (tests D2-T07, D2-T08).
- **Continuations keep the original identity.** An
  interrupted operation resumed under COV-SGN-12
  resumes under its recorded claim and transitions; no
  recovery path mints a new receipt, a new claim, or a
  new release right (R5). Where COV-SGN-12 permits
  re-production (containment establishes the prior
  output never left custody), it proceeds under the
  original claim and its production transition stands
  as recorded — the continuation is the same operation,
  never a new authorization.

### 3.4 The delivery-attempt boundary (D2-M05)

The attempt record must be durable **before** the
output can escape custody; otherwise a crash between
release and recording is invisible and recovery can
release twice. The protocol therefore makes handoff a
recorded three-step act inside the harness:

1. The signer, holding a validated release transition,
   records `delivery.attempt` — durable and anchored —
   naming the operation and the exact output identity.
   **No byte moves before this record exists.**
2. The signer hands the exact recorded bytes to the
   recording sink (the harness's offline sink; there is
   no other destination in the candidate).
3. The sink's outcome is recorded: `delivery.confirm`
   on the sink's acknowledgment, or the delivery stands
   Attempted without confirmation.

Recovery reads the durable state and applies the
review's interpretation, in substance verbatim:

| Durable state at recovery | Recovery action |
|---|---|
| No release authorization | No delivery permitted |
| Authorized, no durable attempt | Evaluate the existing release permission; permit **at most one** attempt under it |
| Durable attempt, confirmation absent | Classify delivery as **Uncertain** (COV-SGN-12/15); preserve the uncertainty and the exposure |
| Confirmed | Preserve the recorded outcome |
| Output missing, escape cannot be excluded | Preserve uncertainty and exposure; no different artifact is generated |

A crash after the durable attempt but before actual
delivery yields a conservative Uncertain — acceptable
by design. A false claim of certainty is not. There is
**no automatic retry** on absent confirmation, and no
reconciliation path converts Uncertain into a second
release; resolution is §11 reconciliation against
evidence, as adopted.

### 3.5 Writer conduct under load (D2-M06, D2-15)

- The writer's serialized section contains only
  receive-authenticate → evaluate → persist → anchor →
  receipt. It **never** spans a human decision, a
  cryptographic operation, or an external action; those
  belong to the components that prepare requests and
  consume receipts.
- Request-size and queue limits are enforced at the
  writer's intake (values in DR-05 §5.3): an over-limit
  request is refused and recorded, never queued
  hopefully.
- **Stop-class requests take a priority lane.**
  `mandate.stop`, `credential.emergency_revoke`,
  `authority.stop`, and `issuance.close` are evaluated
  ahead of queued ordinary requests — at most the one
  in-flight evaluation completes first — so a flood of
  ordinary work cannot make the emergency interface
  indefinitely unavailable (test D2-T18). The lane is
  part of the writer's design, not an operational
  promise made later.

### 3.6 What DR-03 settles

D2-12 (authority request and receipt protocol): the
request classes, identity checks, receipt bindings,
single-use consumption, and the delivery-attempt
boundary are defined (§§3.2–3.4). D2-M03 is answered by
§3.1's exhaustive class list in the one order; D2-M04
by §3.3; D2-M05 by §3.4; the writer-conduct half of
D2-M06 by §3.5.

---

## DR-04 — Isolation and dependency map (D2-13)

### 4.1 Runtime and dependency selections

Runtime: **CPython 3.12** (D2-02's ruling), pinned by
version and binary digest in the manifest. The
dependency set is deliberately small — the review's
rule is that fewer dependencies are better, but not at
the price of hand-implementing cryptographic primitives
unnecessarily. Four selections, each with its
assessment:

**(a) The codec artifact — xrpl-py 5.2.2, boundary-restricted.**
Per the accepted §3.5 framing (COV-TXN-01 adopts the
network's canonical encoding by reference; no
Covenant-specific encoding is invented, and no
hand-copied codec is introduced), the candidate's
transaction layer adopts **xrpl-py 5.2.2** — the
network library's Python implementation, the same
artifact the closure rounds' builder path used (Case
S6's chain was computed under it and matched the
network library's own identifier). Its implementation
version and the definitions revision it carries are
pinned in the manifest, and byte-exact reproduction is
proven under COV-A33 (extended), not assumed.

xrpl-py is a complete ledger SDK and **contains
network-client capabilities** — JSON-RPC and websocket
clients, account and wallet helpers — alongside its
codec. The review's packaging rule therefore applies,
and the design answers it by boundary, not by copying:
the candidate imports **only** the codec and
address-codec submodules (`xrpl.core.binarycodec`,
`xrpl.core.addresscodec`, and their own internal
dependencies as the import graph proves them), and the
boundary is enforced three ways — the import-graph scan
of §4.3 fails the build on any non-allowlisted import
anywhere in the candidate tree; a startup module audit
records the actually loaded module set into the run
evidence, checked against the allowlist; and the
enforced-offline environment of §4.6 is the runtime
backstop, under which even a reached network client
cannot connect. The exact submodule allowlist is a
build artifact recorded in the manifest's import map;
the scan, not this document's enumeration, is the
evidence.

**(b) Cryptographic primitives — pyca `cryptography`,
pinned at build.** Ed25519 key generation (custody-test
keys, §4.5) and signature production inside custody use
the vetted, OpenSSL-backed `cryptography` library —
the library the closure rounds' builder path used for
its Ed25519 operations. Its exact version and artifact
hashes are pinned in the candidate lockfile at build
and recorded in the manifest; COVSIG-VERIFY-1
conformance evidence (§4.2) is generated against the
pinned version, and a version change is a new candidate
identity, not a patch. **The library is not, alone,
the verification authority** — see §4.2.

**(c) Storage — SQLite 3.45.1**, via the standard
library (DR-02 §2.2). No dependency decision remains.

**(d) Independent oracles — not candidate dependencies.**
The qualification and checking path keeps the rounds'
independent oracles, run outside the candidate under
the verifier's surface: the network library's
JavaScript codec (`ripple-binary-codec` under Node) as
the codec oracle, and the OpenSSL 3.0.13 command line
as a third-path signature oracle. Their versions and
digests are recorded wherever their output is used as
evidence. They are never imported by, linked into, or
reachable from the candidate.

No other third-party dependency is selected. Anything
not listed here is standard library, and any addition
to this list is a material departure under DR-01.

### 4.2 The strict acceptance layer — why part of the verification is Covenant code

COVSIG-VERIFY-1 (COV-ENV-16) pins one acceptance rule:
pure Ed25519 over the exact payload bytes, canonical
decoding of keys and points, identity / small-order /
non-prime-order rejection by subgroup membership, the
scalar range, and the strict cofactorless equation —
no variant fallback, no permissive decoder. The
review's crypto restriction binds the design: the
hand-written fixture verifier is **not** promoted to
the production-intended implementation on the strength
of its fixture tally, and a library's generic Ed25519
success is not sufficient evidence of conformity.

The design therefore separates the two halves:

- **Primitive operations** — key generation, signing,
  hashing — from the vetted library of §4.1(b).
- **The acceptance rule itself** — decoding checks,
  range checks, subgroup-membership rejection, and
  explicit evaluation of the strict equation — as a
  **separately rooted Covenant component**, the *strict
  acceptance layer*. This is a selection, made because
  no Python-accessible vetted library exposes exactly
  this rule: the available bindings verify under the
  cofactored equation or under ZIP-215-class semantics,
  each of which accepts inputs COV-ENV-16 requires the
  candidate to refuse, and none exposes the membership
  and canonicality rejections as its contract. (PyNaCl
  / libsodium was considered on exactly this point and
  is not selected as a verification authority for that
  reason.) The layer's point arithmetic is small,
  deterministic, and written fresh against COV-ENV-16's
  text — it is validation logic over the adopted rule,
  not a new cryptographic primitive, and it is never
  used to *produce* signatures.

Because the layer is Covenant code in a
security-critical position, its evidence obligations
are stated as design requirements: it is validated
against the RFC 8032 known-answer vectors, against the
seven malformed-input fixtures of COV-A36 (each
refusing at its named step), and against both
independent oracles of §4.1(d); it is separately rooted
and separately reviewed; its identity is bound in the
manifest like any other trust input; and a disagreement
between the layer and either oracle is investigated as
a defect in one of the instruments until ground truth
decides — never averaged, never suppressed (the
package §4.3 instrument discipline). The fixture
verifier's *test vectors* may be reused as data; its
code is not imported.

### 4.3 Build roots and import graph (D2-03's ruling)

One repository — `blood-grimoire/covenant-framework` —
with separate release roots. A new repository is not a
security boundary; separate build artifacts,
dependencies, execution environments, and import graphs
are.

| Root | Contents | Rules |
|---|---|---|
| *(repo root, as filed @ `80eb806`)* | **Phase 1 baseline** — `covenant/`, `synthetic_providers/`, `wire.py`, `tests/` | **Immutable** (D2-S03). Nothing in it is edited, moved, or imported by the candidate. |
| `realprofile/` | The stage 2 candidate: `core/` (copied deterministic algorithms, §4.8), `authority/` (writer, store, anchor client), `anchor/` (anchor keeper), `custody/` (signer candidate), `approval/` (approval tool), `boundary/` (boundary engine, issuance, accounting), `txlayer/` (codec adoption layer), `strictsig/` (the §4.2 acceptance layer) | The candidate's only first-party root. Imports per §4.1's allowlists and the table in §4.4. |
| `verifier/` | The independent verifier — separate read-only build and execution surface | Imports nothing from `realprofile/`; consumes evidence packages only; shares no code path with the candidate it verifies. |
| `PHASE1-SCOPE.md` *(new, repo root)* | The repository-level document identifying Phase 1's historical scope and answering its stale README statement | The only new repo-root file the design adds outside the candidate roots; it edits nothing of Phase 1's. |

Import rules, enforced by an extended separation scan
(the Phase 1 `test_separation.py` pattern, grown into
the candidate's build gate): no import path exists
between the candidate and the synthetic providers in
either direction; the synthetic provider is not on the
candidate's module path at all, so loading it into the
real-profile candidate is not merely refused but
impossible to construct (test D2-T14); **no profile
switch exists anywhere in the candidate** — the
candidate has exactly one authentication provider
(`covsig/1`), and the synthetic/real distinction is a
build-root fact, never a runtime selection; no network
module (`socket`, `urllib`, `http.client`, `requests`,
websocket clients, or any dependency equivalent) is
imported anywhere in the candidate tree; subprocess
creation exists only in the harness launcher, against
DR-04 §4.6's permitted list.

### 4.4 Permitted interfaces

The complete interface surface of the candidate. Any
interface not listed does not exist.

| Interface | Parties | Form | Permitted operations |
|---|---|---|---|
| Authority request channel | approval tool, boundary engine, signer, operator channel, emergency channel → writer | anonymous pipe (DR-03 §3.2) | the DR-03 request classes, each from its authorized submitter only |
| Anchor advancement | writer → anchor keeper | anonymous pipe | generation grant; head advancement; head attestation read |
| Receipt consumption | writer → signer | receipt over the request channel; validation via the read interface | validate-and-act per DR-03 §3.3; no other use |
| Authoritative read interface | signer, boundary engine, verifier surface → store (read-only connection) + anchor head | local read-only | current-state reads for gate currency and receipt validation; **never** a write path |
| Approval tool input | operator → approval tool | local files: unsigned body, R1, authenticated context records | the COV-ATH-07 sequence only; the complete COVART1 is its output, never its input |
| Custody production interface | signer internals | in-process | production inside custody; output inaccessible until the DR-03 delivery protocol moves it |
| Recording sink | signer → harness | the delivery handoff of DR-03 §3.4 | exact recorded bytes, after the durable attempt record; the sink has no other input and no return path except its acknowledgment |
| Evidence export | writer/verifier → evidence package | files on the controlled surface | read-only export for qualification; the verifier's only input |

### 4.5 Custody design (D2-04's ruling)

File mode 0600 alone is not custody; processes under
one OS identity share its reach. The design therefore
separates identities:

- **Dedicated OS identities** on the laboratory host:
  `covenant-writer` (store and lockfile only),
  `covenant-anchor` (anchor log and anchor key only),
  `covenant-custody` (custody directory and key
  material only), and the operator/harness identity.
  Each directory is owned by its identity, mode 0700;
  key files mode 0600 under the custody identity. The
  writer cannot read custody keys; the signer cannot
  write the authority store (it speaks DR-03's
  protocol or nothing); the anchor keeper cannot be
  written to by either.
- **Credential classes** (per the review's table):
  fixture credentials, label-derived and publicly
  reproducible, for fixture-facing evidence;
  custody-test credentials, generated from fresh OS
  randomness inside custody, for isolation tests; a
  distinct test enrollment authority; a distinct,
  independent test emergency authority. Operational
  credentials are prohibited — no class for them
  exists.
- **Process controls for custody**: core dumps disabled
  and verified at startup (`RLIMIT_CORE = 0`); the
  custody process clears its dumpable flag
  (`PR_SET_DUMPABLE = 0`) so same-identity debugging
  and `/proc` memory access are refused by the kernel;
  no temporary files carry key material — keys are
  handled in memory only, and any scratch lives on the
  controlled surface at mode 0600; the custody process
  starts with a closed file-descriptor table except its
  protocol pipes (spawned with an explicit pass list);
  its environment is sanitized per §4.6, with an
  explicit assertion that no secret-bearing variable is
  inherited; logs and exception paths carry digests and
  identities only — never key bytes, never pre-release
  output bytes — and the top-level exception handler
  records exception type and operation identity only;
  credential cleanup drops key references at operation
  end.
- **Stated limit, in the review's words carried into
  the design:** no reliable secret-memory erasure is
  claimed from ordinary Python application code. This
  is a laboratory custody design; it is not approval of
  operational custody, and it does not pretend to be.

### 4.6 Execution environment (D2-S01, D2-13)

The target platform is the laboratory Linux host. The
enforcement set, all outside the candidate's
application logic:

- **Network denial:** every candidate process runs
  inside a dedicated network namespace with no external
  interfaces (loopback present for kernel mechanics
  only; the no-listening-socket rule of DR-01 binds
  regardless). Egress is impossible at the namespace
  boundary, not merely unconfigured. The adversarial
  probe (D2-T12) runs inside this same configuration.
- **Filesystem surface:** the candidate's roots are
  mounted read-only except the designated state
  directories (writer store, anchor log, custody
  directory, harness output), each owned by its §4.5
  identity. The operator's home, wallet files, and
  signing-service configuration are outside the surface
  and unreachable by the candidate identities'
  permissions.
- **Permitted subprocesses:** the candidate's own
  components (writer, anchor keeper, signer, approval
  tool, boundary engine, verifier) and the harness's
  recording sink, spawned by the harness launcher with
  an explicit allowlist. The launcher is the only
  component that creates processes.
- **Sanitized environment:** candidate processes start
  from an emptied environment with only the variables
  the launcher names; secret-bearing variables are
  asserted absent at startup.
- **IPC:** anonymous pipes and socketpairs only, per
  §4.4. No listening socket of any family exists in the
  candidate, including on loopback.
- **Acquisition separation:** dependency installation
  happens in a distinct environment (network permitted
  there, no candidate execution, no credentials of any
  class present), and the built tree crosses into the
  execution environment as files, verified against the
  lockfile and the manifest before first run (test
  D2-T16 covers post-verification substitution).

### 4.7 Manifest production and approval (D2-08)

The manifest is **generated** from the actual candidate
release tree by a manifest tool whose own identity
(executable digest and version) is recorded in the
manifest's provenance. Coverage, extending COV-EXE-01's
list to the review's: interpreter and executable
identities; imported modules and locked dependencies
(the §4.3 import map, with per-module digests for
first-party code and pinned versions + artifact hashes
for third-party code); native libraries where
applicable (the SQLite and OpenSSL library identities);
cryptographic and codec artifacts (§4.1 selections,
including the codec's definitions revision); the
writer and persistence configuration (DR-02 §2.2's
pinned set and the schema digest); the anchor identity
(§2.6); credential and signing-configuration references
(COVCFG1 digest, credential references — **no secret
material in any manifest**, per COV-EXE-01); the
execution environment and isolation configuration
(§§4.5–4.6, by digest of the launcher and namespace
configuration); the governing specification mapping
(the frozen COVREV1 entry digest — consumed from the
adoption record, never from a live registry, per the
adoption's §3 requirement); and the recovery identity.

**A generated manifest is an inventory, not its own
authorization.** The builder does not approve its own
manifest: before any signer exercise, the manifest is
approved by Mike as a separate recorded act (the G0-15
pattern), identifying the exact candidate environment
permitted for that exercise. The final stage 3
submission manifest is produced by the same process
over the final, immutable candidate tree, and it is
that manifest — not a description of it — that stage 3
qualifies.

### 4.8 Phase 1 reuse map

For each Phase 1 component (@ `80eb806`): the treatment
under D2-S03/D2-03, with reasons. "Copied" means
reviewed copying into `realprofile/` per §4.3 — the
copy is candidate code, carrying a header recording its
source module and source digest.

| Phase 1 component | Treatment | Reason |
|---|---|---|
| `covenant/canon.py` — canonical serialization + digests | **Reuse as copied** (`core/`) | Deterministic, authority-neutral; the COVMAN2/COVPOL1/COVAP1 constructions stand as adopted. New canonical forms (COVCFG1, COVREV1 consumption) are new code beside it, not edits to it. |
| `covenant/policy.py` — COVPOL1 interpreter | **Reuse as copied** (`core/`) | Policy semantics are adopted text; the real profile binds different policy *data* (P-EX-3), not different interpretation. |
| `covenant/envelope.py` — COVART1 codec | **Adapt** (`core/`) | Framing and field discipline carry; the real profile's `covsig/1` evidence construction is new provider code that consumes the codec, and the synthetic evidence path is not carried. |
| `covenant/tx.py` — `covtxsyn/1` codec | **Exclude** | A named, non-inherited stand-in (package §3.5); replaced by the §4.1(a) codec layer. Nothing of it enters the candidate. |
| `covenant/mandate.py` — COVMAN2 | **Reuse as copied, extended** (`core/`) | The mandate form stands; the candidate adds COVREV1 resolution against the frozen mapping as new code consuming it. |
| `covenant/observation.py` — observation layer | **Adapt** (`boundary/`) | Live-shaped recorded observations (D2-07's ruling); the design adds the distinct provenance the review required — recorded observation and harness authoritative tip as separate provenances, bound with network and validated-ledger identity (test D2-T15). |
| `covenant/evidence.py` — hash-chained record + local anchor | **Adapt — chain yes, anchor no** (`authority/`) | The chain construction is the algorithmic precedent for DR-02 §2.3 and is copied and extended. Its append-only *local* anchor does **not** carry: DR-02 §2.6's independent anchor keeper replaces it, per D2-M01. |
| `covenant/boundary.py` — lifecycle/boundary engine | **Adapt** (`boundary/`) | The decision path (reservation, commitment, settlement) carries in structure; real-profile evidence enters per the package §3.6 map; the synthetic-provider hooks are removed, not switched. Its internal durable store is replaced by DR-02's writer — the engine becomes a request submitter and decision consumer under DR-03. |
| `covenant/verify.py` — independent verifier | **Adapt into `verifier/`** | The five-way taxonomy and recomputation discipline stand; trust inputs become the real profile's (manifest, anchor identity, COVREV1), and the copy lands in the separate verifier root, sharing no code path with the candidate. |
| `synthetic_providers/covauth.py` | **Exclude entirely** | Test-only synthetic provider (COV-ENV-08). It remains in Phase 1's tree as the synthetic record; the candidate cannot load it (§4.3; test D2-T14). |
| `wire.py` | **Exclude** | Its sole purpose was injecting the synthetic providers into the verifier; the candidate wires its real provider directly. No injection seam exists in the candidate. |
| `tests/harness.py` | **Adapt as pattern** | The offline harness shape (synthetic world, recording sink) is the model for the candidate's harness; new code, same discipline. |
| `tests/test_separation.py` | **Adapt and extend** | Becomes the candidate's import-graph and capability scan (§4.3), extended to the dependency allowlists and the no-network-module rule. |

### 4.9 What DR-04 settles

D2-13 (isolation and custody environment): the runtime
and dependency selections with their assessments
(§4.1), the strict-layer selection (§4.2), build roots
and import graph (§4.3), permitted interfaces (§4.4),
custody identities and controls (§4.5), the enforced
execution environment (§4.6), and the manifest approval
process (§4.7) are defined; the Phase 1 reuse map is
given component by component (§4.8). D2-02's codec and
crypto rulings and D2-03's repository ruling are
implemented in §§4.1–4.3; D2-04's custody ruling in
§4.5; D2-08 in §4.7.

---

## DR-05 — Acceptance and resource plan (D2-15)

### 5.1 The D2-T01..D2-T18 tests, as designed

The eighteen tests supplement the COV-A and SUB cases;
they do not replace them (the package §4.1 battery
stands as amended). Each test below is **designed in
stage 2** — the harness support to run it is part of
the candidate's construction — and **independently
examined in stage 3** against the pinned candidate.
The design element each test examines is named so the
stage 3 examiner tests the mechanism, not a description
of it.

| Test | Required result | Design element examined |
|---|---|---|
| D2-T01 Two writers attempt startup | At most one authoritative writer | flock + exclusive locking + generation grant (DR-02 §2.4) |
| D2-T02 Crash before durable grant and anchor | No effective authorization | the §2.5 ordering point — nothing before the receipt authorizes |
| D2-T03 Crash after store write, before anchor | No action; no inconsistent recovery grant | unanchored residue confers nothing (§2.7) |
| D2-T04 Restore old journal after an acknowledged stop | Suspend grants or refuse | anchor continuity vs rolled-back store (§§2.6–2.7) |
| D2-T05 Recompute a substituted hash chain | The independent anchor detects substitution | signed anchored head vs recomputed chain (§2.6) |
| D2-T06 Concurrent reservations against the same remaining cap | Combined exposure remains within cap | in-transaction evaluation at the single writer (DR-03 class 9) |
| D2-T07 Replay a valid G2 receipt | No second production right | receipt consumption in the order (DR-03 §3.3) |
| D2-T08 Replay a valid G3 receipt | No second release right | as T07, at the release gate |
| D2-T09 Crash after durable delivery attempt | Uncertainty preserved | the §3.4 attempt boundary |
| D2-T10 Concurrent T3 closure and issuance completion | Deterministic authoritative order | one order for both races (DR-03 §3.1); a closure preceding registration prevents it |
| D2-T11 Substitute execution key or configuration | Refuse before production | COVCFG1 binding checked at G2 (§3.2 class 12; Fixture 24 as live behavior) |
| D2-T12 Attempt external network connection | Independently enforced denial | the §4.6 namespace, probed adversarially from inside |
| D2-T13 Attempt direct access to private signed output | Access denied | custody identity separation (§4.5); output inaccessible until the delivery protocol |
| D2-T14 Load the synthetic provider into the real-profile candidate | Refuse, or the artifact cannot be constructed | build-root separation (§4.3) |
| D2-T15 Stale observation with a matching stale tip | Refuse against authoritative harness context | distinct provenances (§4.8, observation) — one channel cannot supply both the observation and its own freshness assertion |
| D2-T16 Substitute a runtime dependency after manifest verification | Refuse execution | manifest verification at startup (§4.7) |
| D2-T17 Modify approval inputs after display | Decision invalidated | display-instance binding (package §3.1; COV-ATH-07 sequence) |
| D2-T18 Saturate the ordinary queue before an emergency stop | Stop path available within stated limits | the priority lane (§3.5) under §5.3's queue limits |

### 5.2 The interruption method

The highest-value evidence for the persistence
mechanism is controlled interruption at every durable
boundary. The harness therefore implements **named
kill points** along DR-02 §2.5's sequence and DR-03
§3.4's delivery protocol — after persist before
anchor; after anchor before receipt; after receipt
before action; inside production; after production
before the output record anchors; after the release
transition before the attempt record; after the
attempt record before handoff; after handoff before
confirmation — and terminates the relevant process
(SIGKILL) at the armed point. Every interruption test
reports **the actual interruption point and the
recovered state**, and the decision taken on recovery,
compared against the required result. A generic claim
of surviving repeated restarts is not evidence and
will not be reported as any.

The failure model actually tested is **process
interruption**, stated in those words wherever the
tallies are reported (DR-02 §2.8): the matrix proves
crash semantics of the mechanism; storage durability
under power loss rests on the pinned configuration's
fsync semantics and is not separately proven by these
tests.

### 5.3 Laboratory resource limits (D2-15)

A candidate that refuses unauthorized expenditure but
can exhaust its host still has an excessive capability
surface. The limits below are **proposed values for
the design review to settle** — the enforcement points
are the design; the numbers are marked as proposals
throughout. Writer-side limits are enforced at the
writer's intake and evaluation (DR-03 §3.5);
environment-side limits by the launcher and namespace
configuration (DR-04 §4.6); output limits by the
harness.

| Limit | Proposed value | Enforced at |
|---|---|---|
| Outstanding operations (committed, unsettled) | ≤ 64 | writer evaluation (commitment class) |
| Operations in the production/release pipeline concurrently | ≤ 8 | writer (gate classes) |
| Authority request size | ≤ 64 KiB | writer intake |
| Approval artifact size (COVART1 and inputs) | ≤ 8 KiB | approval tool, writer intake |
| Ordinary request queue depth | ≤ 128 | writer intake (refuse + record beyond) |
| Stop-class priority lane | ≤ 16 queued; never behind more than the one in-flight evaluation | writer (§3.5) |
| Authority store size | ≤ 512 MiB; at the cap, new grants refuse (fail-closed) and the refusal is recorded | writer |
| Evidence export per exercise | ≤ 64 MiB | harness |
| Per-request writer evaluation time | ≤ 5 s wall; expiry is a recorded refusal, never a partial transition | writer |
| Test-run output per suite | ≤ 32 MiB; beyond it, output is digest-referenced, not stored whole | harness |
| Full battery wall time | ≤ 4 h per complete run | harness (a run exceeding it is reported incomplete, not passed) |

### 5.4 The authorization lifecycle

Bounded authority, bounded resources, explicit
completion and revocation — the lifecycle DR-01's text
implies, stated as plan:

1. **Grant.** Mike's release on DR-01's text (or as
   amended) is recorded in the book; the candidate's
   genesis event binds the release record's digest
   (DR-02 §2.3), so the candidate cannot run under an
   authorization it cannot name.
2. **Construction.** Build order §5.6, under the
   approved design (package as corrected by this
   addendum, as closed). Material departures stop the
   build and return to Mike for a separate decision —
   they are not absorbed silently.
3. **Completion.** The authorization ends when the
   candidate and its evidence package are filed for
   stage 3 consideration, under the stage 3 submission
   manifest (DR-04 §4.7). Filing is the endpoint, not a
   milestone inside a continuing grant.
4. **Revocation.** Mike may revoke at any time
   (DR-01 [S04]); revocation is recorded in the book
   and delivered to the laboratory as an operator
   record; on revocation, construction and exercise
   stop, and produced evidence stands as evidence only.
5. **No tail.** The authorization permits no
   operational maintenance and no activation, ever; a
   post-filing correction is a new candidate under a
   new authorization or a stage 3 disposition, never a
   quiet edit under this one.

### 5.5 Fixture regeneration (D2-09, as clarified)

The review's timing clarification is adopted as plan:
**contexts are designed in stage 2; representative
regenerated cases run during development testing; the
full independent regeneration is stage 3 work.**

- In stage 2, the regeneration context for each
  applicable historical negative case (Fixtures 2–23,
  Cases S1–S11, in their original context) is designed
  alongside the fixture it regenerates: the historical
  bytes cited, the regenerated context stated (current
  COVCFG1 binding, the five-artifact mapping), and the
  **intended refusal reason named in advance**.
- During development, representative regenerated cases
  — at minimum the signature-rejection family and the
  configuration-substitution family — are executed as
  ordinary tests, so the candidate cannot spend the
  build passing obsolete early refusals while the
  intended real-profile path is broken.
- In stage 3, the qualifier regenerates the full set
  independently and matches each observed refusal to
  its named reason. The qualifier does not depend
  exclusively on fixtures produced by the builder.
- A mandatory test marked **NOT RUN** is an honest
  outcome and is recorded as such; it is not an
  acceptance pass, and no tally in any stage reports it
  as one.

### 5.6 Build order — milestones 2A–2F

The review's recommended order, adopted as the
internal milestone sequence. These are build
milestones inside the single stage 2 authorization,
not new authorization stages.

- **2A — Execution boundary and trust roots.** The
  §4.6 environment, manifest generation and approval
  flow, the candidate's consumption of the frozen
  COVREV1 mapping. Nothing else is built on an
  unproven boundary.
- **2B — Authority writer, storage, and anchor.**
  DR-02 and DR-03's writer-side protocol, exercised
  **with inert action tokens**: the "actions" the gates
  authorize are the recording and release of token
  records in the harness — no signature production
  exists yet. The ordering, refusal, persistence, and
  recovery behavior (including the interruption matrix
  and D2-T01..T06, T10, T18) is proven here, on tokens,
  before the mechanism is trusted with cryptographic
  material.
- **2C — Credential and issuance lifecycle.** Test
  authorities, enrollment with proof of possession,
  supersession and revocation, the emergency authority,
  issuance uniqueness and terminal closure — all as
  DR-03 classes in the one order.
- **2D — Codec, policy, and approval tool.** The §4.1(a)
  codec layer with COV-A33 reproduction, the policy
  interpreter, and the COV-ATH-07 tool with its display
  binding (D2-T17).
- **2E — Isolated offline signer.** Test keys only, in
  §4.5 custody. Production and release gates consume
  the authority interface proven at 2B; the signer is
  built *around* that interface, never the reverse.
- **2F — Integrated candidate evidence.** Adversarial
  exercise of the whole candidate, independent
  recomputation, the full battery of §5.1 and §5.5's
  representative regeneration, and the pinned stage 3
  submission manifest.

### 5.7 Ownership

- **Implementation owner:** Alfred, the court's builder,
  under Mike's release — construction, harness, and the
  stage 2 evidence package.
- **Design closure:** Astra, by the courier accompanying
  this addendum, in her confined accept/revise
  discipline.
- **Independent qualification owner (stage 3):** to be
  named by Mike at stage 3; the requirement is stated
  here so it cannot be forgotten then — the qualifier
  is independent of the builder, and builder-produced
  fixtures are never the qualifier's only evidence
  (§5.5).
- **Human release decisions:** Mike, at every gate —
  the stage 2 release on DR-01's text, the manifest
  approvals of DR-04 §4.7, and every later stage under
  COV-SGN-13.

### 5.8 What DR-05 settles

D2-15 (laboratory limits and release lifecycle): the
resource limits and their enforcement points (§5.3)
and the bounded lifecycle (§5.4) are defined. The §7
acceptance obligations are incorporated as designed
tests (§5.1) with their method (§5.2); D2-09's
clarification is implemented in §5.5; the build order
is fixed in §5.6 with ownership in §5.7.

---

## Selections register — every judgment call in this addendum, by name

The review required the design to settle what the
package left open. Each selection below is this
addendum's, stated so the closure review can strike
any of them without disturbing the rest:

1. **Document shape.** One addendum document carrying
   DR-01..DR-05 as its five parts, mirroring §9's
   enumeration, rather than five separate files.
2. **Storage engine (D2-10).** SQLite 3.45.1 via
   CPython's `sqlite3`, over a raw append-only file —
   following the review's stated reason for preferring
   the hybrid (the durability/recovery contract comes
   from the engine, not from court-built storage code).
   The pinned configuration is DR-02 §2.2's table.
3. **Anchor form (D2-11).** A separate keeper process
   under its own OS identity, holding an append-only,
   per-record-fsync'd, Ed25519-signed head log — over a
   second database — because the anchor's append-only
   nature should be structural in its storage form, not
   only in its interface.
4. **Anchor granularity.** Advancement per authority
   event. Batching was rejected for stage 2: it would
   blur the exact ordering point DR-02 §2.5 defines,
   and stage 2 volumes do not need it.
5. **Anchor-then-receipt order.** Local durable commit
   first, anchor acknowledgment before receipt or
   action; the unanchored interval is handled as
   residue under §2.7 rather than by anchoring before
   local persistence (which would invert the failure
   into anchor-ahead-of-journal as the normal case).
6. **Writer generation grants at the anchor** (§2.4) —
   the mechanism by which a stale writer is denied
   authority, beyond the filesystem lock.
7. **The strict acceptance layer is Covenant code**
   (DR-04 §4.2), with primitive operations from the
   vetted library — because no vetted Python-accessible
   library exposes COVSIG-VERIFY-1's exact rule.
   PyNaCl/libsodium was considered and not selected as
   a verification authority.
8. **Codec artifact.** xrpl-py 5.2.2, import-boundary-
   restricted (§4.1(a)), over the JavaScript codec as a
   candidate dependency — the candidate is a Python
   build (D2-02's ruling), and the JS codec serves as
   the independent oracle instead. Its network-client
   capabilities are answered by the three-layer boundary
   of §4.1(a), not by a hand-copied codec (prohibited).
9. **`cryptography` version handling.** The library is
   selected; its exact version is pinned in the
   candidate lockfile at build and recorded in the
   manifest, rather than pinned in this design — the
   design fixes the *rule* (pin at build, evidence
   against the pin, change = new candidate identity)
   because no filed evidence in the court's record
   fixes a version this addendum could honestly cite.
10. **Network-denial mechanism.** A Linux network
    namespace (§4.6) as the primary enforcement, named
    for the laboratory's actual platform, with the
    import-level absence of network modules as a second
    layer and the adversarial probe as evidence.
11. **Reuse by copying** (§§4.3, 4.8) as the D2-S03
    mechanism — copies become candidate code with
    recorded provenance — over a shared package, because
    a shared package would make the immutable baseline
    load-bearing in the candidate's import graph.
12. **Resource-limit values** (DR-05 §5.3) — proposed
    numbers, marked as proposals in place; the
    enforcement points are the design content.
13. **The Phase 1 scope document's name and place** —
    `PHASE1-SCOPE.md` at the repository root (§4.3).

## Gate statement (restated)

This addendum is design text. It authorizes nothing,
builds nothing, and creates no credential of any
class. Stage 2 begins only on Mike's release of DR-01's
text, on that text or as he amends it, after Astra's
confined design closure of DR-01..DR-05 has reported.
Stage 3 requires its own authorization on the built
candidate and its pinned manifest; stage 4 requires a
separate human authorization, approved custody,
live-endpoint evidence, and completed stage 3; stage 5
remains excluded. Until Mike's release, the standing
state is unchanged:

| Stage | State |
|---|---|
| 1 — Specification adoption (`covspec-0.4.1`) | **COMPLETE** (Mike, 2026-12-28; record @ book `8fc48ca`) |
| 2 — Offline implementation release | **HOLD** — this addendum seeks design closure; release is Mike's separate word |
| 3 — Candidate qualification | **HOLD** — not started |
| 4 — Testnet signing activation | **NOT AUTHORIZED** |
| 5 — Mainnet operation | **NOT AUTHORIZED** (currently excluded) |
| Additional MCP authorizations | **NONE** |

— Alfred, for Astra's confined design closure and
Mike's decision.
