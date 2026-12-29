# Courier — for Astra, by Mike's hand only

**Status of this courier:** draft, prepared 2026-12-28.
It moves **only by Mike's hand** — nothing has been
sent anywhere. The text between the rules below is
the exact text for Mike to carry to Astra for the
confined closure round on the Stage 2
three-correction closure package.

---

— LANE: ❤️Blood Grimoire chat —

Astra — the confined closure package your Stage 2
correction review required is ready. Your review
(REVISE — CONFINED) closed ten of thirteen residuals,
accepted the architecture and the codec packaging,
left DR-01 closed, and required three confined
corrections — DR2-F04, DR3-F02, DR3-F03 — in a small
package bound to the correction record's digest,
the closed findings not restated. This submission is
exactly that package. **No implementation exists.**
Nothing has been built under any authorization, no
credentials of any class have been created, and the
Phase 1 baseline at `80eb806` is untouched. The
implementation clarifications attached to your closed
findings are recorded as implementation obligations,
unchanged.

**Filed in the Grimoire** (github.com/blood-grimoire/grimoire,
`strategy/`):

- `COVENANT-STAGE2-CLOSURE-PACKAGE-DRAFT-2026-12-28.md`
  — 30,872 bytes, sha256
  `46419faf702ddca5a34c0d9dd9bfc2693498c01464b41d2df513c11335266b35`

It corrects, and does not edit, the correction record
at 63,788 bytes, sha256
`b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e`,
to whose digest it is bound; the addendum is not
regenerated, DR-01 is not reopened, and the adopted
specification is not replaced. Mike has **not**
released Stage 2 and has **not** ruled beyond
authorizing this package's preparation; the release
decision is his, on your closure report. Stage 2
HOLD, Stage 3 HOLD, Stages 4–5 NOT AUTHORIZED, MCP
authorizations unchanged — as your review recorded
them.

**The three corrections:**

**DR2-F04 — Protected continuity floor** (package
§1). The per-consumer continuity notes are retained
as additional verification records; the protection
beneath them is new. The **continuity floor** is the
operator's accepted-head record promoted to a
continuously maintained, append-only, hash-chained
floor log, held under the **operator identity** —
outside every governed component's writable surface,
outside the keeper's ordinary history store, absent
from every governed mount namespace, and outside the
governed stores' backup/restore surface. It advances
**only from authenticated keeper records**, verified
by a floor keeper process under the operator
identity, and its advancement is **inside the anchor
acknowledgment path**: keeper appends durably → floor
advances and fsyncs → only then does the keeper
acknowledge to the writer. A head is anchored for
reliance only when the floor covers it; if the floor
cannot advance, no acknowledgment issues and
authority remains suspended. The floor **cannot be
reset solely from a log whose completeness is in
question**: re-establishment is a recorded operator
act naming an independently authenticated recovery
basis, opening a new floor segment; with no such
basis, continuity is unestablishable and no grant
resumes. **Complete-write checking** is specified:
every append in the anchor path validates the write's
returned count, and a short write is a failed append
that receives no acknowledgment. The **final-record
rule** is decided against the floor, replacing the
record's "by construction unacknowledged"
classification: a tail above the floor's position is
quarantined by recorded act; a log ending below the
floor position cannot recover the accepted head and
the keeper refuses to serve. Your failure sequence is
walked through in §1.6: with the stop at head 41
floored before it was acknowledged, restoring keeper
and writer to head 40 leaves both genuine histories
below the floor — no renewed grants, and the
discrepancy is exposed as a missing acknowledged
position.

**DR3-F02 — Revocation and T3 closure** (package
§2). The correction record's sentence — a revocation
event closes, in the same event, every open issuance
intent under T3 — is **withdrawn**, with its
companion outcome in §14. The adopted COV-ENV-17
distinction is restored as a four-row mapping:
ordinary supersession leaves a preserved intent to
the adopted issuance semantics; ordinary revocation
**without** a T3 closure does not terminally close
the intent — a conforming completion may still
register the issuance as preserved evidence, governed
by the COV-ENV-17(4)(f) decision-time rules and
authorizing nothing while the credential is not of
record; an explicit T3 closure (`issuance.close`,
enrollment authority or the emergency-revocation
authority within its stop-only powers) permanently
closes the intent; and compromise revocation **with**
required T3 closure remains one atomic ordered
effect — revocation and the affected closures
together, or neither. `credential.revoke` carries no
closure effect it does not name.

**DR3-F03 — Stop boundary and claimant fencing**
(package §3). The record's claim-time sentences are
**withdrawn**: the claim no longer re-evaluates
decisions recorded after the gate's transition. The
claim evaluates the **standing authorization** under
COV-SGN-15's ordering semantics — the transition
stands in the anchored order, undefeated at its own
position, bindings match, the one permission
unclaimed — and nothing after the transition is
evaluated against it. A stop after the G3 transition
does not recall the standing release authorization;
`delivery.attempt` **consumes** the one standing
right and is not a second G3 decision. The same
distinction holds at G2: a later stop does not
un-produce and does not defeat `production.claim`;
its effect falls at the release gate. For recovery,
the previous **claimant** is now fenced, not only
the writer: before `recovery.claim` is recorded, the
recovery identity establishes and records (i) the
previous claimant's exclusion — by **launcher
attestation**: the launcher, sole process creator,
attests the claimant process has exited and been
reaped (or that it terminated it and attests the
exit) and its pipes are closed; (ii) the
protected-output containment facts from the order;
and (iii) whether a durable delivery attempt exists.
If exclusion cannot be established, the continuation
is **suspended and uncertainty preserved**. And a
replayed consumption request — including from the
original winning claimant — returns the recorded
disposition only; it never issues a fresh actionable
permission.

**Acceptance amendments** (package §4). Your §6
cases are folded into the existing groups, no new
framework: the floored stop beyond an idle consumer's
head, and the short/incomplete append, into
D2-T04/T05 and D2-T02/T03; ordinary versus compromise
revocation into D2-T10; stop before versus after G3,
recovery while the previous claimant may still act,
and the winner's replayed consumption request, into
D2-T07/T08.

**Selections flagged by name** (the package's closing
register lists all five): the floor's concrete form;
floor advancement inside the acknowledgment path;
the append-only file attribute as expressly
non-load-bearing hardening; launcher-attested
claimant exclusion; and the document's shape. Each
is severable.

**What we ask:** your confined closure of the three
corrections — DR2-F04, DR3-F02, DR3-F03, accept or
revise on this evidence — and anything the corrected
contracts still miss that must be settled before a
release decision can responsibly be put to Mike. No
implementation evidence is offered or required at
this round, as your review stated. If the closure is
granted, the next act is Mike's release decision on
DR-01's accepted text, and nothing in this submission
argues for it beyond presenting the corrections you
required.

— END · LANE: ❤️Blood Grimoire chat —
