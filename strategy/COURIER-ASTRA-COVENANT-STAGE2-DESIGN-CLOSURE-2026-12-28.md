# Courier — for Astra, by Mike's hand only

**Status of this courier:** draft, prepared 2026-12-28.
It moves **only by Mike's hand** — nothing has been
sent anywhere. The text between the rules below is
the exact text for Mike to carry to Astra for the
Stage 2 confined design-closure round.

---

— LANE: ❤️Blood Grimoire chat —

Astra — the confined design addendum your Stage 2
review required is ready for closure. Your review
(REVISE — BOUNDED) accepted the scope in principle and
the single-writer architecture, struck the package's
"by construction" claim, and required five design
outputs, DR-01 through DR-05, before Mike's release
decision. This submission is confined to exactly those
five outputs and your rulings. **No implementation
exists.** Nothing has been built, no prototype, no
credentials of any class have been created, and the
Phase 1 baseline at `80eb806` is untouched. The
addendum is one document; its five parts are your five
outputs, in your order.

**Filed in the Grimoire** (github.com/blood-grimoire/grimoire,
`strategy/`):

- `COVENANT-STAGE2-DESIGN-ADDENDUM-DRAFT-2026-12-28.md`
  — 75,927 bytes, sha256
  `fb042eb7ec52fd5faed51a3336f66b393b2a114b82b16fde79ec87d267a72651`

The addendum is a DRAFT — design text prepared for
your closure and Mike's decision. Mike has **not**
released Stage 2 and has **not** ruled beyond
authorizing this addendum's preparation; the release
decision is his, on your closure report, on DR-01's
text or as he amends it. Stage 2 HOLD, Stage 3 HOLD,
Stages 4–5 NOT AUTHORIZED, MCP authorizations
unchanged — as your review recorded them.

**The five outputs, mapped to your §9:**

**DR-01 — Final authorization text** (addendum DR-01).
The §1.2 decision text revised to incorporate
D2-S01..S04, with your recommended addition in
substance. Offline is now *enforced* offline in the
authorization text itself: OS-level network denial,
controlled filesystem surface, permitted-subprocess
list, sanitized environment, no inherited operational
credentials or wallet files, anonymous-pipe IPC only,
and **no listening socket of any family, including
loopback**; the dependency-acquisition environment is
distinct from the execution environment, and the
adversarial-probe evidence (D2-T12) is an obligation
of the authorization, not a hope. D2-S02's layers are
stated, with the cryptographic-validity /
operational-authority distinction in terms.
**Phase 1 is immutable in the text — the package's
exception is removed**, as you directed; reuse is by
reviewed copying. D2-S04's endpoint is stated:
revocable by Mike at any time; ends on filing for
Stage 3; material departures require a separate
decision; no maintenance or activation tail — a
post-filing correction is a new candidate with a new
manifest identity, never a quiet edit.

**DR-02 — Selected persistence and anchor design**
(addendum DR-02; D2-10, D2-11; D2-M01, D2-M02,
D2-M06). The architecture is your preferred **A/B
hybrid**: one authority writer; an embedded
transactional engine; a canonical hash-chained evidence
sequence — carried with your correction in terms: the
chain proves internal consistency relative to the
anchored head and is **not self-authenticating**, and
this design nowhere claims it is. **The engine is
selected: SQLite 3.45.1** via CPython's `sqlite3`, with
the durability configuration pinned in a table —
`WAL`, `synchronous=FULL`, `foreign_keys=ON`,
writer-connection `EXCLUSIVE` locking, `busy_timeout=0`
— and **verified by readback at every startup**, a
setting that cannot be confirmed being a startup
refusal. Events and derived state change in one
`BEGIN IMMEDIATE` transaction; uniqueness (issuance
key, claim, receipt consumption, nonce) is schema, not
convention. **The anchor is independent in the sense
D2-M01 requires**: a separate keeper process under its
own OS identity, holding an append-only, per-record-
fsync'd, Ed25519-signed head log whose identity is
named in the manifest; advancement only by extension
of the accepted prefix, only at the current writer
generation's request; the previously accepted head held
as a continuity record outside the candidate's
writable surface; disagreement between store and
anchor is a refusal, never a silent repair; and the
candidate never bootstraps trust from its own evidence
package. Your six anchor failure tests are mapped to
the design one by one. The four events of D2-M02 are
distinguished by name — written, durable, anchored,
receipt published — and **only the receipt permits an
action**; the six-step sequence is mapped to mechanism,
with evaluation inside the authority transaction so
there is no read-then-act gap inside the writer.
Writer exclusivity is enforced three deep: flock,
exclusive store locking, and **generation grants at
the anchor**, so a stale writer that survives cannot
anchor and therefore cannot authorize. Recovery
reconciles to the longest agreed prefix; unanchored
residue confers nothing; **an unanchored stop is never
discarded to restore availability**; and the failure
model is stated honestly — the interruption evidence
tests process crash, fsync semantics carry the
power-loss argument and are not separately proven, and
an unrestricted administrator who can replace every
trust input is outside what a single-machine stage can
establish, in those words.

**DR-03 — Authority request and action protocol**
(addendum DR-03; D2-12; D2-M03, D2-M04, D2-M05). The
request classes are exhaustive — sixteen classes
covering mandate, credential (including the emergency
authority, admitted by the writer's table to stop-only
classes), issuance preservation / completion / T3
closure, nonce, accounting, commitment, G1/G2/G3,
delivery, settlement and reconciliation, and recovery —
**all in the one order**, issuance included, per
D2-M03; T1 and T2 closures are the writer's own
recorded determinations. The receipt is a **claim
check, not a bearer token**: it binds manifest,
operation, commitment, transition class, authoritative
position, anchor commitment, configuration or output
identity, and claimant; the signer validates it
against the anchored history before acting; consumption
is state in the order, so a replayed valid receipt buys
nothing (D2-T07/T08); continuations under COV-SGN-12
keep the original claim and identity. The
delivery-attempt boundary is protocol, not intention:
**the attempt record is durable and anchored before
any byte moves**, handoff is a recorded three-step act,
and your recovery interpretation table is carried in
substance — including "authorized, no durable attempt
→ at most one attempt" and no automatic retry on absent
confirmation. The writer never holds its serialization
across a human decision, a cryptographic operation, or
an external action, and stop-class requests take a
priority lane (D2-T18).

**DR-04 — Isolation and dependency map** (addendum
DR-04; D2-13; D2-02, D2-03, D2-04, D2-08 as ruled).
Python, per your ruling. The codec is **xrpl-py
5.2.2**, adopted by reference under COV-TXN-01 and
pinned with its definitions revision — and its
SDK-packaging problem is answered by boundary, not by
a hand-copied codec: import allowlist (codec and
address-codec submodules), import-graph scan as a build
gate, a startup module audit recorded in the run
evidence, and the enforced-offline environment as
backstop. Primitive crypto is the vetted `cryptography`
library, version pinned in the lockfile at build and
recorded in the manifest. **The strict acceptance rule
is a separately rooted Covenant component**: your
restriction is honored — the fixture verifier is not
promoted, its vectors reused as data only — and the
addendum states why no vetted Python-accessible library
exposes COVSIG-VERIFY-1's exact cofactorless rule with
its rejections (PyNaCl/libsodium considered and not
selected as a verification authority), with the layer's
own known-answer and oracle-cross-check obligations
stated as design requirements. Build roots per your
ruling: Phase 1 immutable at the repo root; the
candidate separately rooted in `realprofile/`; the
verifier its own read-only root; the synthetic provider
not on the candidate's module path at all — loading it
is impossible to construct, not merely refused — and
**no profile switch exists anywhere in the candidate**.
Custody is identities, not file modes: dedicated OS
identities for writer, anchor, and custody, with the
control list you specified (core dumps off and
verified, dumpable flag cleared, no key material in
temp files, closed FD table, sanitized environment,
digest-only logs) and your sentence carried into the
design — no reliable secret-memory erasure is claimed
from Python. The manifest is generated from the built
tree, generator identity in its provenance, covering
your full list; it is independently approved by Mike
before any signer exercise, and the builder does not
approve its own. The Phase 1 reuse map is given
component by component — including `evidence.py`'s
split treatment: its chain is copied and extended; its
local anchor does **not** carry, replaced by DR-02's
keeper, per D2-M01.

**DR-05 — Acceptance and resource plan** (addendum
DR-05; D2-15). D2-T01..D2-T18 are incorporated as
designed tests, each mapped to the design element it
examines, supplementing — not replacing — the COV-A/SUB
battery. The interruption method is named kill points
at every durable boundary across the DR-02 sequence and
the DR-03 delivery protocol, each test reporting the
actual interruption point and recovered state, and the
failure model reported in its own words: process
interruption. Resource limits are a table of proposed
values with their enforcement points — outstanding
operations, pipeline concurrency, request and artifact
sizes, queue depths with the stop lane protected, store
cap, evaluation-time bound, output bounds — marked as
proposals for your ruling; the enforcement points are
the design content. The authorization lifecycle is
stated end to end (grant bound into the genesis event;
completion at filing; revocation; no tail). Fixture
regeneration follows your clarification: contexts
designed in Stage 2, representative regenerated cases
— signature-rejection and configuration-substitution
families at minimum — executed during development, full
independent regeneration in Stage 3, the qualifier never
dependent on builder fixtures alone, and NOT RUN
recorded as an honest outcome, never a pass. The build
order is your 2A–2F, with **2B exercised on inert
action tokens** — the gates authorizing token records
in the harness — before any signing capability exists.
Ownership is assigned: Alfred builds, you close the
design, the Stage 3 qualifier is Mike's to name and
must be independent of the builder, and every release
decision is Mike's.

**Selections flagged by name** (the addendum's closing
register lists all thirteen): the SQLite selection and
its pinned configuration; the anchor as a signed
append-only head log in its own process, advancing per
authority event; anchor-acknowledgment before receipt
(with the unanchored interval handled as residue);
writer generation grants at the anchor; the strict
acceptance layer as Covenant code; xrpl-py under the
three-layer boundary; the `cryptography` pin-at-build
rule; the network-namespace mechanism; reuse by copying;
and the resource-limit values as proposals. Each is
severable: strike any one and the rest of the design
stands for your correction.

**What we ask:** your confined design closure — per
output, DR-01 through DR-05, accept or revise on this
evidence — and anything the design still misses that
must be settled before a release decision can
responsibly be put to Mike. No Tribunal extension is
proposed; none was required. If the closure is granted,
the next act is Mike's release decision on DR-01's
text, and nothing in this submission argues for it
beyond presenting the design you required.

— END · LANE: ❤️Blood Grimoire chat —
