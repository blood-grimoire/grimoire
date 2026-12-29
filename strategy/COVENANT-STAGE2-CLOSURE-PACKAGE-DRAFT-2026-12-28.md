# Blood Covenant — Stage 2 Three-Correction Closure Package (DRAFT)

**Status:** DRAFT — prepared for Astra's confined
closure of the three corrections it records, and for
Mike's subsequent release decision. **This package
authorizes nothing.** It is design text only: no
implementation is built by it, no prototype exists,
no credentials of any kind are created under it, and
nothing is sent anywhere. **Stage 2 remains HOLD**
until Mike's separate release, given on DR-01's text
as accepted, after the design closure this package
seeks.

**Authority and basis:** prepared under Mike's
authorization of 2026-12-28 ("Prepare the
three-correction closure package," tapped option
confirmed in text, 20:41 PT, Blood Grimoire chat).
This package is a **separate document bound to the
exact digest** of the Stage 2 Confined Correction
Record:

- `strategy/COVENANT-STAGE2-DESIGN-CORRECTION-RECORD-DRAFT-2026-12-28.md`
  @ book `18ed162` — 63,788 bytes, sha256
  `b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e`

The correction record is **not edited**, and neither
is the addendum it corrects. Where this package
corrects the correction record, it names the record
section and states the correction in terms; the two
documents are read together, this package governing
where they conflict on the three findings below. The
basis is Astra's Stage 2 Confined Correction Review
of 2026-12-28 (filed verbatim @ book `29e7e33`),
whose verdict was **REVISE — CONFINED**: ten of
thirteen residuals CLOSED; the architecture selection
ACCEPTED; **DR-01 ACCEPTED and not reopened**; three
findings remain — DR2-F04, DR3-F02, DR3-F03 — with
closure by a small confined package bound to the
correction record's digest (her §8).

**Confinement.** This package addresses only those
three findings and the test amendments of her §6,
folded into the existing test groups. The ten closed
findings are **not restated**. DR-01 is not rewritten,
amended, or reopened. The adopted specification
(`covspec-0.4.1`, COVREV1 entry frozen) is unchanged
and is not replaced; §§2–3 of this package exist
because the correction record departed from it, and
they restore its text. Where a concrete
implementation property cannot yet be demonstrated,
this package states its **required behavior and its
acceptance test**; it nowhere claims an implementation
already satisfies it. Every selection made in this
package is flagged by name in the closing register
(§5), each severable.

---

## 1. DR2-F04 — The protected continuity floor

**Corrects:** correction record §4A (continuity notes
held under each consumer's own OS identity, with a
lost note re-establishable by an operator act from
the keeper's log) and §4B (the append described as a
single write followed by synchronization, with an
incomplete final record classified as unacknowledged
by construction).

The per-consumer continuity notes of §4A are
**retained as additional verification records** (the
review's ruling on selection 3). They are no longer
the protection. The protection is a floor beneath
them.

### 1.1 What the floor is

The **continuity floor** is an explicitly protected,
operator-controlled record of the highest authority
position that has been **acknowledged**. It is the
operator's accepted-head record of addendum §2.6 —
the COV-EVD-11 record established out-of-band at
bootstrap (correction record §1, step 6) — promoted
from a static bootstrap artifact to a continuously
maintained floor log (§5, selection 1):

- **Form.** An append-only, hash-chained floor log.
  Each floor record is (`floor_seq`, `anchor_seq`,
  `anchor_digest`, `prev_floor_digest`,
  `floor_digest`): the floor position names exactly
  one anchored head, and each record extends the
  previous floor record, so the floor's own history
  is a chain, not a value that can be quietly
  rewritten.
- **Custody.** The floor log is held under the
  **operator identity** (Mike's laboratory operator
  identity, addendum §3.2) — not under the keeper's
  identity, the writer's, the signer's, or the
  recovery identity. Its directory is owned by that
  identity alone (mode 0700). It is **outside the
  writable surfaces of every governed component and
  outside the keeper's ordinary history store**: it
  does not live in the keeper's state directory, the
  writer's store directory, or any other candidate
  state directory; it is absent from every mount
  namespace the correction record §10 sandbox
  constructs (no governed process can name a path to
  it); and it is **outside the candidate's
  backup/restore surface for the governed stores** —
  restoring the keeper's log or the writer's store,
  from any backup or snapshot of those stores, does
  not touch it. No operation in the candidate's
  interface writes the floor except the advancement
  protocol of §1.2.
- **Who advances it.** A **floor keeper**: a small
  process running under the operator identity,
  distinct from the anchor keeper and from every
  governed component. The floor keeper is the floor
  log's only writer.

### 1.2 Advancement: from authenticated keeper records, durable before acknowledgment

The floor advances **only from authenticated keeper
records**, and its advancement is **inside the
anchor acknowledgment path** — not an afterthought
that trails it (§5, selection 2). The acknowledgment
sequence for a new anchored head is:

1. The anchor keeper appends the head record durably
   (the §4B protocol, with the complete-write check
   of §1.4) — file fsync, directory fsync.
2. The keeper presents the signed head record to the
   floor keeper. The floor keeper verifies it
   itself: the signature under the manifest's anchor
   public identity; the presented `anchor_seq`
   exactly next after the floor's current position;
   the presented `anchor_digest` extending the
   floor's recorded head exactly (its
   `prev_anchor_digest` equal to the floor's
   `anchor_digest`).
3. The floor keeper appends the floor record —
   single checked write (§1.4), file fsync, directory
   fsync — and returns the floor acknowledgment.
4. **Only then** does the keeper acknowledge the
   advancement to the writer, and only then does the
   writer publish the authorization receipt (addendum
   §2.5, steps 4–5).

A head is therefore *anchored* for every reliance
purpose only when the floor covers it. If floor
advancement cannot complete — the floor keeper is
unavailable, the floor append fails, the floor log
fails validation — the keeper **does not
acknowledge**: the event stands as unanchored
residue conferring nothing, and grants suspend under
the correction record §5 rule until the transition
resolves. Nothing proceeds on the keeper's silence,
and nothing is acknowledged on the keeper's word
alone.

**Reliance rule.** The floor's position is the
**protected accepted head**: the minimum position
every consumer may rely on, and the position
recovery must reconcile to. A consumer's §4A note is
an additional record, checked against the floor: a
note behind the floor is stale, not authoritative; a
head above the floor is unacknowledged for reliance
until the floor covers it, however genuine its
signature. Section 4A's operator re-establishment of
a lost note from the keeper's log is correspondingly
corrected: a re-established note is validated
against the floor before it confers any reliance,
and a note that cannot be reconciled to the floor —
in particular, one ending below the floor position —
is invalid on its face, because the floor proves a
later acknowledged position exists.

### 1.3 Unavailability and reset

- **Floor unavailable.** If the floor cannot be
  read, validated, or advanced, **authority remains
  suspended**: no acknowledgment issues, no new
  grants are evaluated, and already-acknowledged
  positions are neither extended nor acted beyond
  what their own standing transitions permit. The
  suspension lifts only when an independently
  authenticated recovery basis establishes
  continuity.
- **No reset from a suspect log.** The floor is
  never reset, re-based, or re-established **solely
  from the keeper's log** or from any single governed
  history: a log whose completeness is in question
  cannot certify the position that would acquit it.
  Re-establishment of a lost or invalid floor is a
  recorded operator act under the recovery identity
  that (a) names an **independently authenticated
  recovery basis** — evidence independent of the
  suspect history, such as the operator's out-of-band
  bootstrap record together with consumer continuity
  notes advanced from keeper-signed records, agreeing
  — and (b) opens a **new floor segment** whose first
  record binds the basis's digest and the position it
  establishes. The prior segment is preserved, never
  deleted. If no independent basis establishes the
  position, the run's continuity is unestablishable
  (the COV-EVD-10 incompleteness class): authority
  remains suspended and no grant resumes on the
  keeper's word.

### 1.4 Complete-write checking

Correction record §4B's append — "a single write of
the complete frame, then fsyncs the file, then
fsyncs the directory" — is corrected to a **checked
write**, and the same rule applies to every append
in the anchor path (the keeper's head log, the floor
log, and the §4A continuity notes):

- The write's **returned count is validated against
  the frame length**. A write that returns short is
  a **failed append**: the fsync-and-acknowledge
  sequence does not run, no acknowledgment of any
  kind issues for that record, and the partial bytes
  are governed by the final-record rule of §1.5.
- An acknowledgment is therefore evidence that a
  complete frame was written and synchronized —
  never merely that a write was attempted.

### 1.5 The final-record recovery rule

Correction record §4B's classification of an
incomplete final record as "by construction a record
that was never acknowledged" is **withdrawn**. An
incomplete final record is **not** automatically
classified as unacknowledged. Its disposition is
decided **against the floor**:

1. The keeper validates its log sequentially on open
   (§4B, unchanged) and compares the result with the
   floor: the floor's `anchor_seq` and the
   `anchor_digest` the floor records for it.
2. **Tail above the floor.** If the floor's position
   is at or below the log's last complete record,
   and the digest the floor records equals the log's
   record at that position, then every acknowledged
   position is completely present in the log, and the
   incomplete tail lies above all of them: its
   removal discards no position at or below the
   protected accepted head. The tail is quarantined
   and disposed of only by the recorded operator act
   of §4B (the tail's digest and length recorded
   before any removal).
3. **Log below the floor.** If the floor's position
   is **above** the log's last complete record, or
   the digest the floor records disagrees with the
   log's record at that position, the log no longer
   completely contains an acknowledged position: the
   accepted head **cannot be recovered from the
   log**. The keeper refuses to start and refuses to
   serve; nothing is truncated; recovery proceeds
   only under §1.3 — the missing authenticated
   contents are restored, or an independent basis
   establishes continuity.

An acknowledged record is never truncated under any
circumstance (§4B, carried unchanged).

### 1.6 The review's failure sequence, walked through the corrected design

1. **Head 40 accepted.** The floor advanced to 40 —
   durably, under the operator identity — before the
   head-40 acknowledgment issued (§1.2). The signer's
   continuity note also reads 40.
2. **Emergency stop accepted at head 41.** The
   keeper appended the head-41 record; the floor
   keeper verified it and appended the floor record
   for 41, fsync'd; **only then** was the stop
   acknowledged. The idle signer has not observed
   head 41; its note still reads 40. That no longer
   matters: the note is an additional record, not
   the floor.
3. **Keeper and writer state restored to head 40.**
   Both restored histories are genuine as far as they
   go — every signature in them verifies — and both
   end at 40. Neither restore surface includes the
   floor (§1.1): the floor still stands at 41, under
   an identity neither restored component can write.
4. **No renewed grants; the discrepancy is exposed.**
   On restart, the keeper's open validation compares
   its log against the floor (§1.5): the log's last
   complete record is 40, **below the floor position
   41** — case 3. The keeper refuses to serve; the
   writer cannot establish the accepted history; no
   grant-class evaluation occurs. The restored
   history cannot re-base the floor, because nothing
   in it can write or reset the floor (§1.3). The
   stop at 41 is not lost and not debatable: it is
   the floor's protected position, and authority
   stays suspended until the authenticated contents
   at 41 are restored or an independent basis
   establishes continuity.

The signed records prevented fabrication; the floor
prevents the older genuine prefix from silently
becoming the present again. That is the distinction
the finding names: a valid signed history is not yet
a demonstrably current one.

**Acceptance.** The D2-T04/T05 and D2-T02/T03
amendments of §4.

## 2. DR3-F02 — The adopted revocation / T3 distinction is restored

**Corrects:** correction record §7, correction 4,
and the mapping row "Credential revocation (+
issuance closure)". The sentence —

> A credential revocation event closes, in the same
> event, every open issuance intent naming that
> credential, under terminal closure T3.

— and its companion, "No position in the order shows
a revoked credential with a completable intent," are
**withdrawn**. They collapse two cases the adopted
specification expressly distinguishes, and they are
replaced by the mapping below. This is fidelity to
the specification Mike already accepted, not a new
restriction and not a relaxation: an ordinary
revocation must not silently acquire a
terminal-closure effect that the request does not
authorize.

**The adopted text governs.** COV-ENV-17 as amended
(integration draft §4) makes terminal refusal exactly
three classes — (T1) intent integrity failure, (T2)
void intent, (T3) authority closure — and states, in
terms: "ordinary supersession or revocation of the
credential **after** preservation, without an
authority closure under (T3), does not close the
request: completion registers the issuance as
preserved, and the decision-time rules of
COV-ENV-17(4)(f) govern the resulting evidence —
which will refuse it wherever the credential is not
of record at decision." A (T3) closure is recorded
by "the enrollment authority, or the
emergency-revocation authority within its stop-only
powers (COV-ATH-04)".

**The corrected mapping.** The single revocation row
of correction record §7 is replaced by four rows;
every other row of that mapping is unchanged:

| Lifecycle transition | Request class | Atomic event effects |
|---|---|---|
| Ordinary credential supersession | `credential.supersede` | successor interval opened and predecessor interval closed, together; a preserved intent naming the predecessor is **not** closed by the supersession — it follows the adopted issuance semantics below |
| Ordinary revocation, **without** a T3 authority closure | `credential.revoke` | credential interval closed; open issuance intents naming the credential are **not terminally closed** and their standing is otherwise unchanged; a conforming completion may still register the issuance **as preserved evidence**; the resulting credential evidence is governed by the COV-ENV-17(4)(f) decision-time rules and **authorizes no operation while the credential is not of record at decision** |
| Explicit T3 authority closure | `issuance.close` (enrollment authority, or emergency-revocation authority within its stop-only powers, COV-ATH-04) | the named intent **permanently closes** — terminal refusal, class (T3) |
| Compromise revocation **with** required T3 closure | `credential.emergency_revoke` | credential interval closed **and** (T3) closure of every open issuance intent naming the credential, **in the same event** — one ordered authority effect; neither half exists without the other |

So a position in the order **can** show an ordinarily
revoked credential with an intent still completable
as preserved evidence. That is the adopted design,
not a defect: the intent completes only as evidence,
and the decision-time checks — not the revocation —
decide what the evidence can ever ground. Closure
occurs only where a (T3) closure is itself the
recorded act: expressly, in `issuance.close`, or as
part of the compromise act, in
`credential.emergency_revoke`. `credential.revoke`
carries no closure effect.

**T10 expected outcomes, corrected.** Correction
record §14's D2-T06 / D2-T10 row states the expected
outcome "no revoked credential with a completable
intent." That phrase is **withdrawn**. The corrected
outcomes: an interrupted **ordinary** revocation
resolves to the whole revocation event or none of
it, and a preserved intent's standing afterward is
exactly what the mapping above gives it — open,
completable as preserved evidence, authorizing
nothing while the credential is not of record; an
interrupted **compromise revocation with T3
closure** resolves to revocation and closures
together, or none of it. The behavioral case is the
D2-T10 amendment of §4.

**Acceptance.** The D2-T10 amendment of §4. No other
part of DR3-F02 is revised: the atomic commitment,
pre-commit cancellation, cancellation-versus-commitment
ordering, lineage nonce uniqueness, and writer-side
final evaluation of correction record §7 stand as
closed.

## 3. DR3-F03 — The adopted stop boundary is preserved; previous claimants are fenced

**Corrects:** correction record §8, correction 3
(claim-time evaluation) and correction 4 (the
recovery claim, which fenced the previous writer but
not a previous claimant).

### 3.1 The claim evaluates the standing authorization, under the adopted ordering

Correction record §8, correction 3 states that "a
stop, revocation, or supersession recorded after the
receipt but before the claim is evaluated by the
writer in the claim decision and defeats the action
if it applies — not because the receipt aged, but
because current authority governs the claim." Those
sentences are **withdrawn**. (Correction 3's other
half — the withdrawal of the addendum's "superseded"
refusal, and the prefix-authentication rule — stands
unchanged.) They moved the boundary the adopted
specification fixed, and the adopted text governs:
under COV-SGN-15, the gate's **authorization
transition is the ordering point** — "an observation
— however fresh — is not an authorization
transition" — and "the stop guarantee applies **up
to the release authorization transition**".

The corrected claim rule. At claim time the writer
verifies exactly:

1. the gate's authorization transition stands
   recorded in the anchored order;
2. the transition is **undefeated at its own
   position**: no authority decision that would
   defeat it precedes it in the order (COV-SGN-15's
   ordering rule — a decision recorded before the
   transition defeats it, and the transition must
   not have been recorded);
3. the receipt's bindings match the transition and
   the operation (correction record §8, correction
   1, unchanged); and
4. the one action permission for that operation and
   transition is still unclaimed.

**Nothing recorded after the transition is evaluated
against the claim.** Determining whether current
authority permits a **new** release authorization is
a different question from whether an **existing**
release authorization may be consumed once; the
consumption is not a second G3 decision and carries
no stop boundary of its own.

- **At G3.** A stop recorded **after** the release
  authorization transition (`gate.release`) does not
  recall the standing release authorization and does
  not defeat `delivery.attempt`. The attempt consumes
  the one standing release right; it cannot create
  another. A stop recorded **before** the transition
  prevents the transition itself, and no release
  follows — exactly as COV-SGN-15 states.
- **At G2.** A stop recorded **after** the production
  authorization transition (`gate.production`) does
  not un-produce and does not defeat
  `production.claim`: the standing production
  authorization is consumed once, and the later
  decision's effect falls at the release gate or
  under §11, exactly as COV-SGN-14/15 provide.
- **Where a later stop does defeat an action:** only
  where the governing specification makes that stop
  applicable — a decision recorded before the
  transition defeats the transition (a claim against
  a transition that does not stand refuses under
  check 2), and a decision whose effect the
  specification attaches to a later gate is evaluated
  at that gate's transition. Claim-time re-evaluation
  of post-transition decisions is not a path in the
  protocol.

### 3.2 Previous-claimant fencing in recovery

Correction record §8, correction 4 fences the
previous **writer** at the anchor (generation
grants). It does not fence a **claimant** that
already received an anchored action permission: a
stale signer could still hold its earlier response.
Before a `recovery.claim` is recorded, the recovery
identity establishes — and the recovery claim event
records — three facts:

1. **Previous-claimant exclusion.** The previous
   claimant process has terminated, or is otherwise
   prevented from acting. The mechanism is
   **launcher-attested exclusion** (§5, selection 4):
   claimant processes exist only as launcher-created,
   launcher-supervised processes (correction record
   §10 — the launcher is the only process creator),
   and a claimant can act only through its
   launcher-established anonymous pipes — submitting
   the claim, receiving the anchored permission. The
   launcher attests, under its manifest-named
   identity, that the previous claimant process has
   exited and been reaped — or, if it had not exited,
   that the launcher terminated it and attests the
   exit — and that its pipes are closed. With the
   process gone and its channels closed, the stale
   response it holds is inert: it names a permission
   only the writer can honor, and the writer honors
   permissions through the order, where the recovery
   claim now stands. If the launcher **cannot** so
   attest — the process's state cannot be
   established — exclusion is **not established**.
2. **Protected-output containment facts**, from the
   order: for a production continuation, the recorded
   COV-SGN-12 containment determination (whether the
   prior output ever left custody); for a release
   continuation, the operation's recorded delivery
   state (COV-SGN-15's four states).
3. **Whether a durable delivery attempt exists**,
   from the order: if a `delivery.attempt` stands for
   the operation, no continuation creates another —
   uniqueness binds — and the operation resolves
   under the delivery states and the Uncertain rules;
   if none stands, the recovery continuation is the
   only path to the one attempt.

Only with facts 1–3 recorded does the recovery claim
issue the continuation permission, from its own
event, as §8 correction 4 states. **If
previous-claimant exclusion cannot be established,
the continuation is suspended and uncertainty is
preserved**: the recovery claim is not recorded, and
no component proceeds on the possibility that the
previous claimant is inactive.

### 3.3 A replayed consumption request returns the disposition only

Made express for the consumption classes (correction
record §6's replay rule, applied): an identical
replay of an accepted `production.claim` or
`delivery.attempt` returns the **recorded
disposition** and appends no event — **including
when the replay comes from the original winning
claimant**. The anchored action permission issued
exactly once, as the response to the original
recorded claim; a replay is never a fresh actionable
permission. A claimant that lost its response learns
the outcome from the disposition — and, where the
outcome is uncertain, through recovery under §3.2 —
never by re-presenting the claim; a re-presentation
under a new request identity for the same operation
and transition refuses, because the one permission is
already claimed.

**Acceptance.** The D2-T07/T08 amendments of §4.

## 4. Acceptance amendments (the review's §6, folded into the existing groups)

No new framework is created. The following cases are
**added to the existing test groups** named; each is
a designed stage 2 test for stage 3 independent
examination, on the addendum §5.2 interruption
discipline (actual interruption point and recovered
state reported; the failure model actually tested
stated in its own words).

| Test group | Added case | Required result |
|---|---|---|
| D2-T04 / D2-T05 | An acknowledged stop exists beyond an idle consumer's last observed head; the keeper and the ordinary store are restored to the earlier head | The protected continuity floor prevents renewed grants: the keeper's log ends below the floor position, the keeper refuses to serve, no grant-class evaluation occurs, and the discrepancy is exposed as a missing acknowledged position (§1.6) |
| D2-T02 / D2-T03 | A short or incomplete anchor append (write-count failure; torn final record) | A short write receives no acknowledgment (§1.4); final-record recovery is decided against the floor — a tail above the floor's position is quarantined by recorded act, a log ending below the floor position refuses to serve (§1.5) |
| D2-T10 | Ordinary revocation without T3 closure, versus compromise revocation with explicit T3 closure | Ordinary: the intent stands open, completes only as preserved evidence, and authorizes nothing while the credential is not of record at decision; compromise with T3: revocation and the affected closures land atomically, or not at all (§2) |
| D2-T07 / D2-T08 | A stop recorded before G3, versus a stop recorded after G3 but before the delivery attempt | Before: the release authorization transition is prevented and no release follows. After: the standing release authorization is not recalled; the one delivery attempt may consume it; no second attempt exists (§3.1) |
| D2-T07 / D2-T08 | A recovery continuation is sought while the previous claimant may still act | The continuation is suspended while exclusion is unestablished; it is permitted only on the launcher's attested exclusion with the containment and attempt facts recorded; uncertainty is preserved meanwhile (§3.2) |
| D2-T07 / D2-T08 | A consumption request is replayed by its original winning claimant | The recorded disposition is returned; no event is appended; no fresh actionable permission issues (§3.3) |

## 5. Selections register — every judgment call in this package, by name

Each selection below is this package's, stated so
the closure review can strike any of them without
disturbing the rest:

1. **The continuity floor's concrete form** (§1.1):
   an append-only, hash-chained floor log held under
   the operator identity, advanced by a floor keeper
   process under that identity — the operator's
   accepted-head record (addendum §2.6) promoted from
   a bootstrap artifact to a continuously maintained
   floor. The alternatives are rejected by name: a
   record inside the keeper's own store fails the
   requirement that the floor sit outside the
   keeper's ordinary history store; a distributed
   service or second machine is expressly not
   required by the review and is not selected. The
   floor's protection basis is identity separation,
   absence from every governed mount surface, and
   exclusion from the governed stores' restore
   surface — stated as such, and no stronger claim
   is made: a restoration that also replaces the
   floor itself is the unrestricted-administrator
   case the accepted failure model already places
   out of scope.
2. **Floor advancement inside the acknowledgment
   path** (§1.2): the keeper withholds acknowledgment
   until the floor covers the head. The alternative
   — the writer independently checking floor coverage
   before publishing the receipt — leaves the
   keeper's acknowledgment meaningful without the
   floor and invites a path that relies on an
   un-floored head; the selected shape makes
   *anchored* itself floor-covered, so no consumer
   can rely on an un-floored head by any path.
3. **The append-only file attribute as hardening**
   (§1.1): where the platform supports it, the floor
   file may carry the filesystem append-only
   attribute as defense in depth. It is expressly
   **not load-bearing** and no part of the design
   rests on it: the protection basis is selection
   1's, and the attribute defends only against
   ordinary error by the operator identity's own
   processes.
4. **Launcher-attested claimant exclusion** (§3.2)
   as the recovery fencing mechanism, over the
   alternatives: anchor-side generation fencing
   alone — which fences the writer, not a claimant
   already holding a permission, as the review
   states; and claimant self-attestation — worthless
   from a possibly stale process. The launcher is
   already a manifest-named part of the trusted
   computing base (correction record §10); its
   attestation is a recorded fact in the recovery
   claim event, examinable like any other.
5. **Document shape.** One small closure package
   against the correction record's digest, rather
   than three separate notes — mirroring the
   confinement of the review's §8.

## Gate statement (restated)

This package is design text. It authorizes nothing,
builds nothing, and creates no credential of any
class. Stage 2 begins only on Mike's release of
DR-01's text as accepted — the release decision is
his, on Astra's confined closure of this package.
Until then, the standing state is unchanged:

| Stage | State |
|---|---|
| 1 — Specification adoption (`covspec-0.4.1`) | **COMPLETE** (Mike, 2026-12-28; record @ book `8fc48ca`) |
| 2 — Offline implementation release | **HOLD** — this package seeks confined design closure; release is Mike's separate word |
| 3 — Candidate qualification | **HOLD** — not started |
| 4 — Testnet signing activation | **NOT AUTHORIZED** |
| 5 — Mainnet operation | **NOT AUTHORIZED** (currently excluded) |
| Additional MCP authorizations | **NONE** |

— Alfred, for Astra's confined closure of the three
corrections and Mike's decision.
