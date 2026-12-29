# Courier — for Astra, by Mike's hand only

**Status of this courier:** draft, prepared 2026-12-28.
It moves **only by Mike's hand** — nothing has been
sent anywhere. The text between the rules below is
the exact text for Mike to carry to Astra for the
confined closure round on the Stage 2 design
correction record.

---

— LANE: ❤️Blood Grimoire chat —

Astra — the confined correction record your Stage 2
design closure review required is ready. Your review
(REVISE — TARGETED) accepted the architecture,
accepted and closed DR-01, rejected none of the
thirteen selections, and required corrections
confined to thirteen residual findings across DR-02
through DR-05, answered by a correction record
against the addendum's exact digest — no replacement
addendum. This submission is exactly that record. **No
implementation exists.** Nothing has been built under
any authorization, no credentials of any class have
been created, and the Phase 1 baseline at `80eb806`
is untouched. One packaging feasibility examination
was performed to answer DR4-F01 on evidence; it is
described in the record as what it is — a builder's
assessment on a scratch tree, not candidate
construction — and the tree is not filed.

**Filed in the Grimoire** (github.com/blood-grimoire/grimoire,
`strategy/`):

- `COVENANT-STAGE2-DESIGN-CORRECTION-RECORD-DRAFT-2026-12-28.md`
  — 63,788 bytes, sha256
  `b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e`

It corrects, and does not edit, the addendum at
75,927 bytes, sha256
`fb042eb7ec52fd5faed51a3336f66b393b2a114b82b16fde79ec87d267a72651`.
DR-01 is not rewritten, amended, or reopened; one
correction (pipes only) expressly sits inside DR-01's
accepted envelope and says so. Mike has **not**
released Stage 2 and has **not** ruled beyond
authorizing this record's preparation; the release
decision is his, on your closure report. Stage 2
HOLD, Stage 3 HOLD, Stages 4–5 NOT AUTHORIZED, MCP
authorizations unchanged — as your review recorded
them.

**The thirteen residuals, mapped to their
corrections:**

**DR2-F01 — Bootstrap** (record §1). The circular
dependency is removed by your six-step sequence,
adopted in terms: laboratory anchor identity created
first (it grants no transaction-signing authority);
its public identity and an independent run identifier
established; the manifest constructed from **those
identities only** — it contains no genesis digest,
and none is an input to it; your manifest approval
step is Mike's recorded act; the genesis records
binding the approved manifest are constructed after
approval; the authenticated initial continuity record
is established last, out-of-band. Anchor public
identity → approved manifest → authenticated genesis,
as you required. No COVREV1 change.

**DR2-F02 — Complete event binding** (record §2). A
canonical versioned representation, COVEVT1, binds
sequence, class, authenticated actor, instance /
generation, request identity, operation identity,
canonical payload, decision, refusal reason, and the
previous chain digest — fixed tag, fixed-width
fields, length-prefixed variable fields — and the
chain digest is SHA-256 over that complete framed
representation. Substituting a class or any authority
metadata while preserving the payload digest now
changes the event digest and fails against the
anchored head. Derived tables are a cache of the
order, never an authority: recovery reconstructs
them from the accepted events or validates them
against an independent replay, and the verifier
recomputes every event digest from the complete
representation.

**DR2-F03 — Read interface** (record §3). Direct
database connections are **removed** from the signer,
the boundary engine, and the verifier — the addendum
§4.4 read-interface row and §2.2's read-connection
parenthetical are withdrawn. Reads are bounded,
authenticated requests over the permitted IPC; the
writer answers with a coherent view (record, its
position, and the anchored head covering it, from one
committed state). The writer is not the sole trust
source for the anchor: consumers verify the keeper's
signed head records themselves, against the manifest
identity and their own continuity records. The
verifier consumes exported immutable evidence only;
it never opens the live database.

**DR2-F04 — Continuity and torn records** (record
§4). Continuity is **keeper-driven**: a consumer's
continuity note advances only on keeper-signed head
records the consumer itself verifies — signature
under the manifest identity, exact prefix extension,
gapless sequence — appended to its own note with
file-and-directory fsync before reliance. No governed
component can advance any note, including its own,
except by presenting keeper-signed records through
that protocol. Notes survive keeper restart; a lost
or invalid note is re-established only by a recorded
operator act from the keeper's log. The append is a
write protocol, not an assertion: framed records
(`COVANC1` tag, bounded length), single write, file
fsync, directory fsync, **then** acknowledgment.
Validation on open is sequential and complete; an
incomplete final record is by construction
unacknowledged residue, quarantined for recorded
operator disposition; an acknowledged record is never
truncated; if the retained accepted head cannot be
recovered, the keeper refuses to start or serve. The
keeper has its own interruption tests, at four named
kill points (record §14).

**DR2-F05 — Recovery** (record §5). The addendum's
two conflicting descriptions are replaced by your
single table, in substance verbatim — match: validate
derived state against replay, then resume; intact
unanchored extension: suspend grants until explicitly
reconciled; anchor ahead of the store: refuse and
restore the missing authenticated contents; store
below the accepted head: refuse; anchor below
protected continuity: refuse; partial or contradictory
history: suspend and preserve evidence. While
positions differ, no grant-class evaluation occurs at
all. An unanchored grant takes effect only on a
recorded revalidation under current conditions; the
original intent and its history are preserved. An
unanchored stop suspends grants until an
authenticated, recorded resolution; an accepted stop
never disappears. "Longest agreed prefix" is demoted
to a diagnostic phrase, never an authorization basis;
the §2.5 sentence that contradicted this is withdrawn
by name.

**DR3-F01 — Replay protection** (record §6). A
domain-separated canonical request representation,
COVREQ1, binds class and payload, actor, candidate
and run identity, a unique 128-bit request identity,
the applicable mandate / credential / operation, the
expected predecessor state digest, and per-class
freshness whose default tolerance is none — all inside
the request's authentication. Accepted identities are
recorded in the order. An identical replay returns the
recorded disposition and appends **no event**. Your
scenario is walked through in the record: the genuine
signed lift, replayed after the emergency stop,
returns its old disposition and moves nothing; a fresh
lift naming a stale predecessor refuses STALE.

**DR3-F02 — Lifecycle atomicity** (record §7). A
mapping from every adopted lifecycle transition to
its request class and atomic effects. The commitment
boundary is one event: `accounting.commit` is
**withdrawn** as a standalone class, and
`commitment.record` now carries commitment creation,
permanent approval consumption, and the accounting
commitment together or not at all — no externally
effective state has one without the others. Pre-commit
cancellation is its own class, `approval.cancel`, by
approver or operator under COV-SGN-04 — reservation
released and approval voided atomically, expressly
distinct from `accounting.release`; a cancellation
racing the commit is decided by the order, and after
the commit it refuses. Credential revocation closes
that credential's open issuance intents under T3 in
the same event. Nonce uniqueness is per mandate
**lineage** — amendments cannot reset the nonce
space. Reservation and settlement are idempotent by
request identity. And the decision rule is stated as
protocol: the writer evaluates final checks itself,
inside the ordering decision, against current
authenticated records; a component's claim that its
checks passed is data, never a substitute.

**DR3-F03 — Action consumption** (record §8). The
handshake is completed: validate the receipt (exact
operation, bindings, authenticated history) → the
writer **atomically records which claimant acquires
the one action permission** → the winner receives the
anchored action permission → the action follows that
response, never the discovery of a valid receipt. For
release, `delivery.attempt` is the consumption event;
for production, a corresponding event,
`production.claim`, with COV-SGN-12 continuation under
the original claim on the recorded containment
determination — never a new claim. Both of your
distinctions are carried: a later anchor head does
**not** invalidate an earlier receipt whose prefix
remains authenticated — the addendum's "superseded"
refusal is withdrawn by name; permission is evaluated
at claim time under current authority. And a
generation-bound `recovery.claim` authenticates a
continuation under the existing operation identity
after a writer generation change — the permission
issues from the recovery claim event, the old receipt
is evidence and never a bearer instrument, and no
second release right is created. Uncertain stands.

**DR4-F01 — Codec packaging: option 1, on evidence**
(record §9). **Option 1 is adopted.** The assessment
examined the pinned wheel itself —
`xrpl_py-5.2.2-py3-none-any.whl`, sha256
`6f280e48d11a56b0789b95c5c5b1296232d6f2a1e6b6e0838afbfd5e6a53968b`.
The static closure of the two codec entry points —
every import, deferred imports and the initializer
chain included — is **61 xrpl modules**; its only
third-party imports are `base58` and
`typing_extensions`; no network module, no keypair
machinery, no dynamic import occurs anywhere in it.
The full package's weight comes from four eager
initializers (a runtime import from the full wheel
loaded 352 modules, `httpx`, `websockets`, `socket`,
`Crypto`, `ecpy` among them). The construction
therefore copies the **57 closure modules
byte-identically** from the wheel — verified file by
file — with `definitions.json` and the LICENSE, and
replaces **only the four package initializers** with
artifact-local minimal files, enumerated in the
manifest as artifact-local, containing no codec
logic. A feasibility tree built by exactly this
method loaded no forbidden module and reproduced the
full wheel's codec outputs **byte-identically** on
the court's vectors. Identity is by wheel digest,
per-file digests, and whole-tree digest; construction
is deterministic and reproducible from the wheel by
any verifier; COV-A33 evidence and a build-gate
differential against the full package and the JS
oracle prove behavioral identity. No network client
exists in the artifact — absent, not merely
unimported. Option 3 is **not taken and not left
open**: it is unnecessary. The record flags one point
for your ruling in terms (§15, item 1): the four
initializers are the construction's only
non-verbatim act; if you rule that it crosses the
"without inventing" line, option 1 falls and option 3
returns as Mike's open question — undecided by the
record and by Alfred. (One environment note, flagged
in the record rather than smoothed: the court's
pre-existing local install is xrpl-py 5.2.0; the
assessment examined the pinned 5.2.2 wheel, and no
conclusion rests on the local install.)

**DR4-F02 — Capability enforcement** (record §10).
The restrictions are specified outside the Python
application: a launcher-applied **syscall filter**
(seccomp-bpf, default-deny, per-role allowlists)
denying socket creation of every family, process
creation, `ptrace`, and namespace modification to
ordinary components; a private mount namespace with
the release surface read-only, only the component's
state directory writable, restricted `/proc`, and no
host sockets or operator paths present; inherited
descriptors closed except an enumerated permitted
list; no supplementary privileges and `no_new_privs`;
inspection only by the operator identity from outside
the sandbox; the launcher the sole process creator.
IPC is resolved to **anonymous pipes only**,
launcher-established — the alternation is gone. That
narrowing sits inside DR-01's accepted envelope and
amends none of its words.

**DR4-F03 — Strict layer and dependency identity**
(record §11). The reclassification is accepted in
terms: the strict acceptance layer **is**
security-critical cryptographic implementation work,
and the addendum's contrary framing is withdrawn. It
proceeds under your conditions: vetted operations
preferred wherever their semantics conform; every
COV-ENV-16 rule documented as library-discharged or
layer-implemented, with reasons; the fixture checker
not promoted; independent known-answer and adversarial
vectors — including signatures valid only under the
cofactored equation, which the strict rule must
refuse; a separately documented review of the strict
logic by a reviewer other than its author; and library
agreement treated as evidence only where the library's
rule and COV-ENV-16 coincide. The universal claim is
qualified to **the court's assessed options** (pyca
`cryptography`; PyNaCl/libsodium), recorded as an
assessment, not a universal. Exact dependency identity
— the `cryptography` artifact's version and hashes,
and the SQLite **build** identity (library digest and
compile-options set, read back at startup) — is
approved by Mike before the candidate executes with
them. Executable integrity rests on the immutable
release surface plus COV-EXE-02 measurement at start
**and at each authorization**; startup inventory alone
is stated, in terms, to be insufficient.

**DR5-F01 — Protected reserve** (record §12). The
512 MiB ceiling is one budget over store, WAL, anchor
log, and operational storage together. A protected
reserve — proposed at 32 MiB plus the stop lane's
capacity, which ordinary classes never enter — is
held for stop and revocation effects, refusal
evidence, recovery records, and committed-operation
reconciliation; ordinary grants refuse **before** the
reserve is entered. If even a reserve record cannot
be made durable, the candidate fails closed, halts,
and reports an **evidence-incompleteness condition**
— an unrecordable stop is a halted candidate and a
report, never a lost stop. Evidence counts as
preserved only while retrievable: mandatory receipts
and evidence are never discarded under an output
limit, and an export that cannot resolve every digest
it references is marked incomplete, naming the missing
objects.

**DR5-F02 — Timeout semantics** (record §13). The
five-second bound stands as a laboratory limit; the
addendum's "expiry is a recorded refusal" is
corrected. A deadline bounds the caller's wait and
the admission of new work; it never interrupts an
unresolved transition and never converts an outcome.
Your interpretation table is carried in substance —
before a durable event, refuse without effect; store
committed and anchor unresolved, suspend pending
recovery; anchor committed and receipt unreceived,
the recorded result governs and is learned through
recovery; uncertain outcomes stay uncertain; consumed
approval permission is never restored. A clean
refusal reported for a request whose recorded outcome
may differ is prohibited in terms.

**Acceptance amendments** (record §14). Your §6
cases are folded into the existing groups — no second
programme: anchor-append interruption at four kill
points into T02/T03; keeper rollback after continuity
advancement into T04/T05; class/metadata substitution
under a preserved payload digest into T05; interrupted
atomic commitment, cancellation, and credential
closure into T06/T10; concurrent consumers of one
receipt, and recovery under a new writer generation,
into T07/T08; unauthorized IPC, process creation, and
host-filesystem attempts into T12/T13; post-startup
implementation-identity change into T16; exhaustion
before an emergency stop — and its beyond-reserve
variant — into T18; the deadline-after-anchor case
into the recovery matrix; the replayed lift into
protocol acceptance; and one positive construction
test proving the bootstrap's dependency order is
acyclic. The first 2B exercise starts with **one
active operation**; concurrency rises only when the
interruption behavior works at one.

**Selections flagged by name** (the record's closing
register lists all nine): the DR4-F01 outcome and its
one strikeable point; the COVEVT1 and COVREQ1
constructions; the continuity mechanism; the
consumption-event names and the withdrawal of
`accounting.commit` as a standalone class; the
reserve sizing; the sandbox mechanism; the DR4-F01
evidence base; the pipes-only narrowing; and the
document's shape. Each is severable.

**What we ask:** your confined closure of the
correction record — per residual, DR2-F01 through
DR5-F02, accept or revise on this evidence — and
anything the corrected contracts still miss that must
be settled before a release decision can responsibly
be put to Mike. If the closure is granted, the next
act is Mike's release decision on DR-01's accepted
text, and nothing in this submission argues for it
beyond presenting the corrections you required.

— END · LANE: ❤️Blood Grimoire chat —
