# Batch Airdrop in Blood — Spec — 2026-12-27

Status: SPEC ONLY.
No code written. No build ordered.
This record specs a Blood rewrite of an outside
tool, at feasibility depth, and parks it.
Mike's ask, main chat, 2026-12-27: he found
AceCapitalGroup/xrpl-batch-airdrop and asked
whether we can rewrite it in Blood.
The main chat's feasibility read, verified
firsthand from the repo's README, is YES —
with one bounded codec extension and one
design question. This spec settles the
definitions question by reading, maps the
feasibility onto blood-xrpl as it stands,
answers the design question, and outlines
what a proof build would look like in stages.

## The tool

`xrpl-batch-airdrop` (AceCapitalGroup, MIT,
repo created 2026-12-27, early release) is a
Python tool for large token airdrops on XRPL.
Its moving parts:

- **Batch (XLS-56)** — up to 8 payments under
  one signature, carried as inner transactions
  in the Batch transaction's `RawTransactions`
  array.
- **Tickets** — reserved sequence numbers,
  usable in any order, so many Batches from one
  wallet can land in the same ledger.
- **One shared signer** — several sending
  wallets share a single signer via
  SetRegularKey; the secret is typed once and
  held in-process.
- **Resumable run state** — a run folder with
  `send_log.csv`, forced to disk before the
  tool offers the next step. A payment is
  re-sent only after at least two servers prove
  it never applied: PENDING settles first, and
  "not found" from one server is never enough.
- **Pre-flight discipline** — a trustline scan
  that leaves out full and frozen lines;
  transfer-fee tokens refused; fee caps enforced
  regardless of what a server quotes; a dry run
  before anything goes live.
- **Scope fences** — tokens only, no XRP
  drops, no partial payments.

The author's claims, labelled as his and
unverified by us: a private version ran a real
mainnet drop (72,012 payments, 9 tokens,
1h55m, ~6.5 XRP in fees); the public version
is testnet-tested only.

## Why it interests the court

Two reasons, stated plainly.

First, the shape: bulk issuance under
mandate-shaped constraints — hard fee caps,
named refusal classes, a dry run before the
live run, one signature covering a bounded
set of payments. That is the court's own
subject: ledger capability without
unrestricted authority, applied to
distribution instead of custody.

Second, the evidence culture. The tool's
resumability discipline — state forced to
disk before the next step is offered, and a
payment re-sent only on multi-server proof
that it never applied — is the same culture
this book runs on: the record is written
before the act, and an uncertain outcome is
never resolved by guessing. A Blood version
would not have to invent that discipline;
it would inherit it.

## The definitions finding — settled by reading

**The XLS-56 Batch transaction type and its
fields are already present in blood-xrpl's
generated definitions. No definitions delta
is needed.**

Evidence, read 2026-12-27 in
`blood-xrpl/fields.blood` — the generated
tables (`crosscheck/gen_fields.py`, from the
xrpl-py definitions; header, lines 1–9):

- Transaction type table: `tx_type_name`
  maps code 71 to `"Batch"` (line 566);
  `tx_type_code_of` maps `"Batch"` to 71
  (line 1409). The type sits in sequence
  among the other current types (Vault family
  at 65–70, Loan family at 74+), i.e. the
  pinned oracle's definitions are recent
  enough to carry XLS-56.
- Field-name table: `ParentBatchID`
  (key 1316, line 160), `RawTransaction`
  (key 3618, line 307), `BatchSigner`
  (key 3619, line 308), `RawTransactions`
  (key 3870, line 333), `BatchSigners`
  (key 3871, line 334).
- Reverse field tables: `RawTransactions`
  resolves to type 15 (STArray), field 30
  (line 1237); `RawTransaction` to type 14
  (STObject), field 34 (line 1236);
  `BatchSigners` to 15/31 (line 1027),
  `BatchSigner` to 14/35 (line 1026),
  `ParentBatchID` to 5/36 (line 1210).

Two cautions ride with the finding:

- **A naming collision.** blood-xrpl's own
  build programme also uses the word "Batch"
  — Batches A, B, C, D are work batches of the
  package build (DESIGN.md: "Design notes —
  Batch B and Batch C"), unrelated to XLS-56.
  Most of the string matches in the tree are
  those. The finding above rests on the
  type-code and field-code lines, not on the
  string.
- **Presence is not exercise.** The tables
  name the type and its fields; nothing in
  the package yet builds or tests a Batch
  shape. Definitions presence removes the
  delta item from the work list. It does not
  shorten the extension below by one line.

Also settled by the same reading: the two
supporting transaction types are ordinary
entries in the same table — `SetRegularKey`
is type code 5 (line 509) and `TicketCreate`
is type code 10 (line 512), with reverse
lookups at lines 1352 and 1355. Both are
therefore ordinary prepare-layer transaction
types, buildable through the same TxBag path
as every other type.

One absence, recorded rather than assumed
away: the generated table carries **no
dedicated BatchFlags field**. XLS-56 carries
its mode flags in the transaction's ordinary
Flags field. The exact flag values and their
semantics are a fixture question (below),
not something this spec asserts from memory.

## Feasibility mapping — what already stands

Against blood-xrpl as it stands today:

- **Definitions-driven codec** — `fields.blood`
  generates the field, type, and wire tables
  from the one definitions source; `codec.blood`
  serializes and parses against them. Batch
  rides the same machinery as every other type.
- **IOU amounts** — `amounts.blood` (Batch A
  of the build) covers the STAmount forms,
  IOU included. The tool is tokens-only; the
  amount form it needs is the one already
  proven.
- **STArray and nested objects** — `types.blood`
  and the codec handle STArray and nested
  STObject shapes (PathSet among them).
  `RawTransactions` is exactly that shape:
  an STArray of STObjects.
- **Prepare with autofill** — `prepare.blood`'s
  TxBag builds a transaction by type name and
  field, validates it against the wire tables,
  and autofills fee, sequence, and last-ledger
  from node reads. Batch, TicketCreate, and
  SetRegularKey all enter through this door.
- **Multisign assembly** — prepare assembles
  per-signer signing payloads (the SMT prefix,
  `0x534D5400`) and the Signers array; the
  shared-signer arrangement the tool builds
  with SetRegularKey is a prepare-layer fact,
  not new machinery.
- **Both signing curves, byte-verified** —
  `sign.blood` covers Ed25519 and secp256k1,
  cross-verified byte-for-byte against the
  Python stack, with ledger-accepted capstone
  signatures on record. (Signing's *place* in
  the design is the design question below;
  the capability itself stands.)
- **Submit** — the signed-blob submit path is
  proven (the crypto spike and both capstones
  ran through it), and submit-and-wait polling
  shapes stand in the read layer.
- **The read layer, including pagination** —
  `readframe.blood` carries the marker
  pagination walker as a pure state machine
  (lines 15–21, `walk_step` at line 116): a
  page with no marker ends the walk; a marker
  equal to the previous page's stops the walk
  as stuck. The trustline scan walks
  `account_lines` — the Blood Ties shape —
  through this walker.

## The one bounded extension

**Batch inner-transaction serialization.**

In XLS-56, the inner transactions inside
`RawTransactions` are not ordinary signed
transactions. Each inner payment carries no
individual signature and serializes in a
canonical inner form inside its
`RawTransaction` object; the outer Batch
transaction signs once, over the whole set.
blood-xrpl's codec serializes ordinary
transactions — signed or unsigned — but the
canonical inner form (which fields are
present, which are excluded, and how the
inner object is framed) is a distinct
serialization rule the codec does not yet
implement.

The extension is bounded in the usual way:

- One new serialization path in the codec,
  beside the ordinary one — not a change to
  it.
- Fixture cross-checks against xrpl.js /
  rippled vectors at the codec's standing
  standard: the same differential discipline
  (oracle-generated vectors, byte comparison)
  that Batches A–D of the build ran under.
  The fixture set must cover, at minimum:
  a single inner payment; a full 8-payment
  Batch; the Batch mode flag values (see the
  absence noted above); an inner payment
  carrying a memo; and the refusal side —
  an inner transaction bearing a signature
  field must not serialize into the inner
  form.
- Decode symmetry: the Batch shape must
  round-trip through `decode.blood` like
  every other type, so a submitted Batch can
  be read back and reconciled against the
  run log.

Nothing else in the tool asks the codec for
anything new. Tickets are sequence management
at the prepare layer; the shared signer is
SetRegularKey plus the existing multisign
shapes; the run log is application state,
not codec state.

## Open checks the spec carries (not results)

1. **XLS-56 amendment status, per network.**
   This spec asserts nothing about whether
   Batch is enabled on mainnet, testnet, or
   devnet today. The original tool's own dry
   run checks the feature server-side before
   a live run; the spec adopts the same
   check, at the same place: a Batch build's
   dry-run stage queries the target server's
   feature state and refuses to proceed on a
   network where the amendment is not
   enabled. Amendment status is a runtime
   fact, re-checked per run — never a
   constant baked into the spell.
2. **Trustline-scan classification.** The
   pagination walker stands (above). What
   does not yet stand is the scan's
   classification layer: reading
   `account_lines` results and deciding, per
   line, whether it is full, frozen, or
   payable — the pre-flight's refusal
   classes. That logic is application work
   on top of the walker, and its edge cases
   (a line frozen on one side, a line at its
   limit, an issuer-side freeze) are settled
   by testnet fixtures at the proof stage,
   not by this spec.
   Citation, stated precisely: the
   exsanguination map
   (`research/exsanguination-map-2026-12-25.md`)
   carries pagination as a named item in its
   client-and-watchers table — "Pagination
   walking — PORTABLE NEXT — Six commands
   paginate by marker. One walker serves all
   six" (line 192) — and as the "Marker
   pagination walker" in its read-family
   build table (line 438), with Blood Ties
   (`account_lines`) listed as "Marker
   walking" (line 388). The feasibility read
   that commissioned this spec called the
   item "gap #3"; the map itself carries it
   unnumbered, and its current state is
   *built* (the walker in `readframe.blood`),
   which is why this check is about the
   classification layer and not the walker.
3. **Batch flag values and inner-form edge
   cases** — settled by the fixture stage
   against the oracle, per the extension
   section. Not asserted here.

## The design question — how a Blood version signs

The original holds the signer's secret
in-process: typed once, kept in memory, and
every Batch in the run is signed by the tool
itself. That is the one part of the design
the court cannot adopt as-is, and the reason
is the court's standing law, not taste:
*ledger capability without unrestricted
authority*. A spell that holds a live secret
in its own memory is an unrestricted signing
authority for the length of the run — any
bug, any malformed input, any compromised
run folder turns it into a signing oracle
for whatever it is handed. The court's
signing law runs the other way, and the
record states it flatly: keys enter signing
functions as arguments, no signing function
reads OS randomness, and signing stays a
separate step from preparation (exsanguination
map addendum, 2026-12-25; the package's own
design notes carry the same ruling).

**Recommendation — the signing shape is
specced as follows:**

- **Default: prepare-unsigned, external
  signer.** The Blood tool prepares Batch
  transactions (and TicketCreate and
  SetRegularKey setup transactions) as
  unsigned blobs and hands them out; an
  external signer — a human's wallet, a
  separate signing process, the court's
  existing signing path — signs and returns
  them; the tool submits and tracks. This is
  the court's existing pattern, unchanged:
  the spell's authority is exactly the
  authority to *prepare*, and preparation is
  inspectable before anything is signed.
- **Named alternative, for unattended runs
  only: cage-gated signing, in the Bloodlock
  shape.** Where a run genuinely cannot pause
  for an external signer, signing capability
  is released per-mandate by a judge: the
  mandate names the token, the recipient set
  or its hash, the per-Batch and total caps,
  and the fee ceiling; the cage releases
  signing for exactly the transactions the
  mandate covers and nothing else. The seed
  never sits in the spell's memory — the
  capability is granted per use, by a
  component whose whole job is refusal.
  This alternative is named, not built:
  it inherits every Bloodlock gate, and it
  is a separate ruling if it is ever built.
- **Rejected: the in-process secret.** The
  original's arrangement — secret typed
  once, held by the tool — is explicitly
  rejected as the design, for the reason
  above. A Blood version that signs this
  way would contradict the positioning the
  whole book is published under.

**Floor for any proof build: testnet and
throwaway accounts only.** No stage of the
proof outline below touches a funded wallet
or a mainnet signer, under either signing
shape.

## The proof build, in stages — NOT ORDERED

Nothing below is authorized by this spec.
The stages are written so that, if Mike ever
orders the build, each stage's evidence bar
is already stated.

1. **Definitions confirmation.** *Done by
   this spec's reading* — the Batch type and
   its fields stand in the generated tables
   (evidence above). Remaining at build time:
   confirm the pinned oracle has not moved
   under the finding (regenerate and diff
   `fields.blood`; a moved oracle re-opens
   the finding).
2. **Batch codec fixtures.** The inner-
   transaction serialization path, proven by
   differential fixtures against xrpl.js /
   rippled vectors at the codec's standard,
   including the refusal case. Evidence bar:
   byte-identical serialization on the full
   fixture set, decode round-trip green,
   `blood check` and `blood test` green.
3. **Prepare-layer support.** TxBag assembly
   of Batch (with its RawTransactions built
   through the new path), TicketCreate
   reservation flows, and the SetRegularKey
   setup shape for the shared-signer
   arrangement. Evidence bar: prepare-layer
   tests green, including malformed-Batch
   refusals (over 8 inners, signed inner,
   missing array).
4. **Dry run and pre-flight.** The feature
   check (open check 1), the trustline scan
   with its classification layer (open
   check 2), fee-cap enforcement against
   server quotes, and the resumable run
   state — written to disk before each step
   is offered, with the two-server
   non-application rule before any re-send.
   Evidence bar: a full dry run against
   testnet state, with the run log
   reproducing every decision.
5. **Testnet proof.** A small end-to-end
   drop on testnet, throwaway accounts,
   external-signer shape only: several
   Batches, tickets interleaved, one
   deliberately interrupted run resumed from
   its log. Evidence bar: every payment
   reconciled on-ledger against the run log,
   the interruption-and-resume case landing
   each payment exactly once, and the record
   filed in this book like every other proof.

Mainnet is not a stage. If the tool were
ever proposed for mainnet use, it would sit
behind the same class of controls the House
sits behind (the BG-R08 controls, as
reclassified in the Astra follow-up
disposition) plus a mandate ruling of its
own — a separate decision, on a separate
day, by Mike's word.

## Honest edges

- **The Astra pause applies.** New spells
  stand deferred (Astra review §11, adopted;
  GAME-PLAN Lane 5 and the sequence). This
  spec is paper only, which is exactly how
  the pause is honored: the thinking is
  recorded while it is fresh, and nothing is
  built, queued, or promised. The item parks
  in the game plan rather than queueing.
- **The author's mainnet claim is his.** The
  72,012-payment run is reported by the
  tool's author about a private version we
  cannot inspect. This spec repeats it only
  as his claim, and no stage above relies
  on it.
- **The tool is young.** The repo was
  created the day this spec was written;
  XLS-56's own amendment state is a runtime
  check (above), not a premise. If the
  amendment's shape changes, the fixture
  stage is where this design finds out.
- **Licence.** The original is MIT. A Blood
  version would be new work in the court's
  own repos under the court's MIT, studying
  the original's design the way this spec
  does — not a port of its code line by line.

— *Spec filed 2026-12-27. Parked in
GAME-PLAN.md, Lane 6. Build not ordered;
Mike's word required to open it.*
