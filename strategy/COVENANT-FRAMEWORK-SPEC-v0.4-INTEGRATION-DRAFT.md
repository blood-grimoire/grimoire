# Blood Covenant — Framework Specification v0.4, INTEGRATION-CORRECTED DRAFT

**Status:** INTEGRATION-CORRECTED DRAFT — **NOT
ACCEPTED, NOT ADOPTED.** This document corrects the
v0.4 corrected draft on the five residual findings of
Astra's corrected-draft review; it has not been
accepted by Mike under G0-15 or any successor
acceptance, and it has not been adopted by the court.
It is a drafting artifact, prepared for Astra's
integration-correction review and Mike's later
decision, and it changes no standing authority.
**Nothing in this document authorizes implementation
of anything.** In particular it does not authorize:
implementing the real authentication mechanism;
building or operating an execution-capable signing
component; live signing authority on any network,
testnet included; any transaction on any network; any
change to the Phase 1 implementation
(`blood-grimoire/covenant-framework` @ `80eb806`); or
any MCP authorization. Under the staged ladder of
COV-SGN-13, stage 1 (adoption) remains NOT AUTHORIZED
until Mike accepts exact bytes, and stages 2–5 stand
exactly as the corrected review recorded them.

**Authority and basis:** drafted under Mike's
authorization of 2026-12-28 ("gl", 17:02 PT), given
against Alfred's filing report on Astra's corrected
review, which named this integration correction —
confined to the five residual findings — as the next
submission. The basis chain stands: specification
v0.3 ([COVENANT-FRAMEWORK-SPEC-v0.3.md](COVENANT-FRAMEWORK-SPEC-v0.3.md)
@ book `4e0019a`, 107,947 bytes, sha256
`67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f`),
accepted by Mike and closed at GATE-0 (15 of 15);
the v0.4 draft
([COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md)
@ book `1f9ae3e`), unaccepted, reviewed REVISE with
seven deltas closed and eight findings; the v0.4
corrected draft
([COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md)
@ book `f353e9b`), unaccepted; and Astra's review of
that corrected draft
([ASTRA-COVENANT-V04-CORRECTED-REVIEW-2026-12-28.md](ASTRA-COVENANT-V04-CORRECTED-REVIEW-2026-12-28.md)):
**REVISE — narrow residual corrections. Three findings
closed (COV-V04-02, COV-V04-03, COV-V04-08); five
residual (COV-V04-01, COV-V04-04, COV-V04-05,
COV-V04-06, COV-V04-07). Both flagged points ruled:
the Blood Oath token mapping ACCEPTED as drafted; the
interpretation-revision identifier ACCEPTED WITH
CORRECTION (`covspec-0.4.1`, with an authenticated
mapping to the exact governing artifacts). GATE-0
under v0.3 remains CLOSED.** Every earlier revision
and fixture file stands byte-identical and unedited,
preserved as historical evidence per the review's
§12; this correction is new files, in the house
pattern.

**Document form — an integration-correction delta.**
This document specifies only what the five residual
findings require. It is a delta against v0.3 as
amended by the v0.4 draft as corrected by the v0.4
corrected draft. The findings Astra closed —
COV-V04-02 (credential authority and lifecycle),
COV-V04-03 (the actual Blood Oath construction,
including the accepted token mapping), COV-V04-08
(staged authorization) — and the deltas closed before
them (D1, D5, D9, D10, D11, D12, D16) **carry forward
verbatim in substance and are not reopened here.**
Where this document and an earlier delta conflict,
this document's text governs. If the corrected
revision is ever accepted, the governing specification
is v0.3 as amended by the v0.4 draft as corrected by
the corrected draft as corrected by this document; a
consolidated restatement remains a later editorial
act.

**Scope discipline — the review's §12 exclusions are
binding on this round.** This correction contains: no
new authentication mechanism; no different
cryptographic algorithm; no additional malformed-input
families; no different Blood Oath construction; no
custody vendor decision; no Tribunal model or
model-checking work; no implementation and no live
signing demonstration; no new independent verification
architecture. The first profile is not expanded.

**Reading rules.** As v0.3: "must" and "must not" are
normative. New requirements in this correction:
`COV-MAN-05`, `COV-ATH-07`, `COV-SGN-14`. Amended in
this correction: `COV-ENV-17` (refusal classes,
uniqueness, atomicity), `COV-SGN-10` (one table row
added), `COV-TXN-05` (the signing-fields row,
expressly amended), acceptance groups `COV-A25`,
`COV-A26`, `COV-A33`, `COV-A37`, `COV-A38`, `COV-A39`,
`COV-A40` (cases added or outcomes extended), and
register entries `OQ-41`, `OQ-42`, `OQ-43` (updated).
No earlier identifier is reused with a different
meaning.

---

## 1. Correction table — the five residual findings

| # | Finding (Astra) | Residual | Where |
|---|---|---|---|
| IC1 | COV-V04-01 — canonical mandate | Two fixture field values violate the COV-ENV-01 identifier grammar; the interpretation revision is not bound to the governing artifacts | §2 (COV-MAN-05; identifier values corrected) |
| IC2 | COV-V04-04 — pinned Ed25519 rule and human authorization | Cryptographic rule accepted; the approver's tool lacks an input contract that supplies and authenticates R1 | §3 (COV-ATH-07; COV-A25/A26 cases) |
| IC3 | COV-V04-05 — immutable issuance intent | Refusal of a completion attempt is not distinguished from terminal refusal of the request; no uniqueness key or atomicity rule | §4 (COV-ENV-17 amended; COV-A37 extended) |
| IC4 | COV-V04-06 — authenticated commitment and controlled release | Stop/revocation ordering across production and release is not pinned; release checks currency only on the recovery path; the signing configuration digest is not an express commitment content | §5 (COV-SGN-14; COV-SGN-10 amended; COV-A38/A39/A40 extended) |
| IC5 | COV-V04-07 — transaction representation chain | The inherited COV-TXN-05 row contradicts Annex TXN-A by precedence only; Fixture 1's `tx_id` is a retired labeled-string device, so the positive fixture does not agree with itself | §6 (COV-TXN-05 amended; COV-A33 extended; companion Fixture 1 rebuilt) |

---

## 2. COV-V04-01 — Grammar-compatible identifiers and the revision mapping

The corrected draft's COVMAN2 architecture was
accepted; its arithmetic was verified. The defect was
smaller and more basic: two values in the fixture
mandate — `interpretation_revision=covspec/0.4.1` and
`signing_identity_ref=signing-boundary-1/regular-key`
— contain a slash and therefore violate the inherited
identifier grammar of COV-ENV-01 (an identifier is
lowercase ASCII `[a-z0-9._-]`, 1–64 characters), which
COV-MAN-04 expressly adopts. A digest computed
correctly over a malformed block is a correct digest
of a mandate no conforming implementation may accept.
The review's recommended approach is taken: the
values are corrected to the grammar; no alternative
grammar is defined.

**Corrected values (normative for the fixtures'
mandate, and exemplary of the rule).**
`interpretation_revision` is **`covspec-0.4.1`** — the
identifier the review ruled. `signing_identity_ref`
is **`signing-boundary-1.regular-key`** — the review's
recommended form. Both conform to COV-ENV-01. The
general rule, stated once for every mandate: **every
identifier-typed value in a `COVMAN2` block must
satisfy COV-ENV-01's identifier grammar; a block
carrying a value outside the grammar is malformed,
its digest binds nothing, and a boundary presented
with it refuses the mandate** — the grammar is part of
the canonical form, not a presentation preference.
The companion fixtures regenerate the mandate block
with the corrected values and recompute every
dependent digest and signature from them.

**The signing reference grants nothing.** A
`signing_identity_ref` is a reference to the
authoritative signing configuration held in the
trusted release manifest (§14). Its text — corrected
or otherwise — does not independently grant,
identify-for-authority, or widen anything: authority
flows from the manifest record the reference names,
bound by the `signing_authority_digest` the envelope
and the policy carry, and a reference that resolves
to no manifest record, or to a record whose digest
disagrees, refuses under the existing rules
(COV-A23). The correction of the reference's spelling
changes its form, never its force.

**COV-MAN-05 (new; §5) — The interpretation-revision
mapping.** An `interpretation_revision` identifier
names a revision of this specification; an identifier
alone must never let two implementations select
different governing documents under one name. The
revision a mandate binds is therefore identified
**only** through an authenticated **revision-mapping
entry**: an entry in the trusted release manifest
(§14), or in a revision registry authenticated under
the same authority as the manifest (COV-EVD-11),
stating the revision's complete governing artifact
set. The entry's canonical form is `COVREV1`:

- Line 1 exactly `COVREV1`; then, in fixed order:
  `interpretation_revision=<identifier>`;
  `artifact_count=<integer>`; then, for each governing
  artifact in governing order (base first, then each
  amending delta in the order it was applied),
  `artifact_<n>=<artifact name>` and
  `artifact_<n>_digest=<digest>` — the artifact's
  file identity and the SHA-256 of its exact bytes;
  LF-joined, no trailing LF, no other lines.
- The entry's digest is the SHA-256 of the block's
  canonical bytes; a manifest or registry names an
  entry by that digest, as it names every artifact it
  authenticates.

Rules:

1. A boundary, a signer, and a verifier resolve a
   mandate's `interpretation_revision` **only**
   through an entry authenticated as above. A revision
   with no entry, an entry that is not authenticated,
   or an entry whose enumerated digests do not equal
   — artifact for artifact, in order — the digests of
   the governing artifacts the implementation is
   actually applying, leaves the mandate
   **uninterpretable**: it refuses, and no field of it
   is read under any other revision's rules.
2. The governing set for `covspec-0.4.1` is, in
   governing order: the v0.3 base specification; the
   v0.4 draft; the v0.4 corrected draft; and this
   integration correction. The companion fixtures
   state the `COVREV1` entry for `covspec-0.4.1` with
   the four artifacts' digests computed from the filed
   bytes, so the mapping is checkable against the
   repository, not merely asserted.
3. Adding a further correction document to a
   revision's governing set is a change to the entry
   and therefore to the manifest or registry that
   authenticates it — a recorded act under §14, never
   a silent re-pointing of the identifier. An
   identifier whose governing set needs to change
   beyond a correction of this confined kind takes a
   new identifier, under COV-MAN-04's lineage rules.

*Fixture consequence.* The companion fixtures print
the corrected `COVMAN2` block (584 bytes) and the
`COVREV1` entry for `covspec-0.4.1`, and recompute
the mandate digest and every value that depends on
it. The malformed values of the corrected draft's
fixtures stand in that file as historical evidence of
the defect, unedited.

---

## 3. COV-V04-04 — The approval tool's input contract

The Ed25519 verification rule `COVSIG-VERIFY-1` is
**accepted in full** by the corrected review and is
not touched by this correction — no word of it
changes. The residual is the human authorization
around it: COV-ATH-06 requires the approver's tool to
display transaction contents obtained by decoding the
finalized transaction representation, but the
eighteen-field envelope does not carry that
representation, so a tool holding only the envelope
has nothing authentic to decode. The envelope is
**retained at eighteen fields** — no nineteenth field
is added and no new mechanism is created. What was
missing is the input contract, now stated.

**COV-ATH-07 (new; §7) — The approval tool's input
and display contract.** The approval tool is the
component that assembles the `COVSIG1-SIGN` payload
and applies the approver's signature after the
approver's authenticated decision (COV-ATH-05,
COV-ATH-06). Its input is a **pair**:

1. the canonical approval envelope — the complete
   `COVART1` artifact, carrying the eighteen-field
   body; and
2. the finalized transaction representation `R1`
   corresponding to that envelope — the exact bytes
   whose digest the envelope's `tx_id` names.

The tool trusts neither half of the pair on arrival.
Before any signature exists, the tool performs, in
order, and refuses the signing act if any step fails:

1. **Parse and validate `R1`.** `R1` parses under the
   network profile's codec, is a member of the closed
   transaction class of COV-TXN-05 as amended (§6 of
   this correction), and is final-form: `SigningPubKey`
   present and `TxnSignature` absent.
2. **Recompute `R2`.** The tool independently computes
   `R2` = SHA-512Half over the TXN prefix concatenated
   with `R1`, exactly as Annex TXN-A defines.
3. **Compare.** `R2` equals the body's `tx_id`. A pair
   whose transaction does not hash to the digest the
   envelope binds is not one approval: the tool signs
   nothing and records the refusal.
4. **Check duplicated-fact agreement.** Every fact
   stated in both halves agrees: `Amount` in `R1`
   equals the body's `amount`; `Account` equals the
   body's `source`; `SigningPubKey` equals the public
   key of the signing configuration identified by the
   body's `signing_authority_digest` in the trusted
   release manifest; `Fee` does not exceed the body's
   `fee_cap`; `LastLedgerSequence` does not exceed the
   body's `expiry`. Any disagreement refuses the
   signing act: the envelope and the transaction are
   not the same approval, however genuine either half
   looks alone.
5. **Display the transaction contents from `R1`.**
   The tool displays, decoded from `R1` itself and
   from no other source: the destination, the amount,
   the fee, the account sequence, the last-ledger
   bound, and the identity of the signing key
   (`SigningPubKey`, identified as the authorized
   regular key of the named signing configuration).
6. **Display the restrictions.** The tool displays the
   applicable mandate (identity, profiles, principal,
   approver), the policy (identity and digest), the
   network, the purpose, the expiry, and the nonce —
   from the envelope body, each value shown as the
   value the signature will bind.
7. **Sign only after the decision.** Only after steps
   1–6 have succeeded and the approver has made the
   authenticated approval decision over exactly what
   was displayed does the tool sign — and it signs the
   `COVSIG1-SIGN` payload for the exact envelope
   digest of the artifact it displayed. Any change to
   either half of the pair after display voids the
   decision and requires the full contract again from
   step 1.

A signature produced without this contract is not
evidence under the real profile: a boundary presented
with an approval whose paired `R1` fails step 2 or
step 4 refuses at transaction re-derivation
(COV-TXN-03), exactly as it refuses a forged or
mis-bound attestation. The contract binds the tool;
it does not change what the boundary verifies, and it
creates no new artifact type — the pair is an input,
not a nineteenth field.

**Acceptance updates (carried in §7).** `COV-A25`
gains the tool-input forgery case (a pair whose `R1`
does not hash to `tx_id`: no signature may exist; one
presented anyway refuses). `COV-A26` gains the
duplicated-fact disagreement case (an envelope whose
stated facts disagree with the `R1` that hashes to
its `tx_id`: the tool refuses; a signature over such
an envelope binds no transaction). The companion
fixtures add Scenario S12 exercising the contract's
accept and refusal paths.

---

## 4. COV-V04-05 — Attempt refusal, terminal refusal, and atomic registration

COV-ENV-17 as corrected made the issuance intent
immutable and its observation non-substitutable, and
the corrected Fixture 21 pinned the behavior the
review rules must be preserved: a conflicting
completion refuses, the intent stands uncompleted, and
the correct signature can still complete it. What the
text did not say is *which kind* of refusal that is —
and a system that cannot distinguish a failed attempt
from a dead request will either resurrect requests
that must stay closed or bury requests that are still
live. The amendment below draws the line, names the
request's uniqueness key, and makes registration
atomic under it.

**COV-ENV-17 (amended; §6) — Refusal classes for
issuance completion.** Every evaluation of a
completion against a preserved issuance request ends
in registration, in an **attempt refusal**, or in a
**terminal refusal**:

1. **Attempt refusal.** The presented completion
   fails; the failure is **recorded against the
   request** (the payload hash presented, the refusal
   reason, and the ledger of the attempt); the
   request, its intent, and its preserved observation
   are **unchanged**; and a later conforming completion
   may still register the issuance. Attempt refusals
   include: a signature that does not verify against
   the preserved payload; a presented payload that
   differs from the preserved payload (the Fixture 21
   case — the conflicting completion refuses as an
   attempt, never as a closure); and a completion
   evaluated while the credential's record is
   temporarily unreadable, where no terminal class
   applies.
2. **Terminal refusal.** The request is **permanently
   closed**: no completion — conforming or otherwise —
   can ever register under it, and the closure and its
   class are recorded against the request. The
   terminal classes are exactly:
   - **(T1) Intent integrity failure** — the preserved
     record fails its own integrity check: the payload
     hash or the recorded fields disagree with the
     record as preserved. A record that cannot prove
     it is the record that was made cannot ground an
     issuance, now or later.
   - **(T2) Void intent** — the credential named in the
     intent was not of record at the issuance
     observation the intent names. The intent never
     had a valid basis; there is nothing for a later
     completion to cure.
   - **(T3) Authority closure** — the enrollment
     authority, or the emergency-revocation authority
     within its stop-only powers (COV-ATH-04), records
     the request's closure before completion — the
     case that matters being compromise: where the
     named credential is revoked for compromise while
     a request under it stands pending, the pending
     request closes terminally, so a compromised key's
     issuance can never be completed into the record
     after the fact.
   No other event is a terminal refusal. In
   particular, ordinary supersession or revocation of
   the credential **after** preservation, without an
   authority closure under (T3), does not close the
   request: completion registers the issuance as
   preserved, and the decision-time rules of
   COV-ENV-17(4)(f) govern the resulting evidence —
   which will refuse it wherever the credential is
   not of record at decision.
3. The distinction is part of the record: an observer
   of the issuance history can tell, for every
   request, whether it stands open, registered, or
   terminally closed, and under which class.

**Uniqueness and atomicity (amended into COV-ENV-17).**
An issuance request is uniquely keyed by the pair
(**`credential_ref`, `envelope_digest`**) — the
association COV-ENV-17 already required to be
recorded; credential references are immutable and an
envelope digest names exactly one envelope, so the
pair names exactly one request. Preservation and
completion are **atomic under that key**:

- exactly one intent may exist per key; a second
  preservation attempt under an existing key whose
  intent content differs in any field is refused at
  preservation — it is a different issuance and
  requires a different envelope;
- concurrent completions under one key serialize: the
  first conforming completion registers; a later
  completion presenting the identical preserved
  payload and signature is an idempotent no-op, not a
  second registration; and no interleaving produces
  two registrations, a replaced observation, or a
  registration under a payload other than the one
  preserved.

**Acceptance update (carried in §7).** `COV-A37`
gains the classification cases: a failed attempt
leaves the request completable; each terminal class
closes its request against even a conforming later
completion; concurrent completions under one key
yield exactly one registration. The companion fixtures
add Fixture 23 (a terminal refusal under (T3), with a
later conforming completion still refusing) alongside
Fixture 21's preserved attempt-refusal behavior.

---

## 5. COV-V04-06 — One ordering contract for production and release

COV-SGN-11 and COV-SGN-12, as corrected, ordered the
signer's work and preserved its uncertainties, but
three things were left unpinned: stop and revocation
effects were stated for the commitment stage and for
the recovery path, not as one contract across
production and release; the ordinary release path
released on anchoring success alone, where the
recovery path demanded current authority; and the
commitment's minimum contents did not name the
signing configuration digest, so the signer had no
express anchor for proving the key it used was the
key the commitment authorized. This section pins all
three. No Tribunal expansion is made or needed: the
contract is stated as requirements and acceptance
cases, in the existing form.

**COV-SGN-10 (amended; §9) — One row added to the
minimum commitment contents:**

| Content | Why it binds |
|---|---|
| The **signing configuration digest** — the digest of the authorized signing configuration, as recorded in the trusted release manifest (§14) | It fixes *which key and configuration* the commitment authorizes. The signer must independently verify that the key and configuration it will actually use are the ones this digest identifies. A configuration substituted after commitment — a different key, a different mode, a different boundary build — however plausible, is a commitment-mismatch refusal under COV-SGN-07(b), at production and at release alike. |

**COV-SGN-14 (new; §9) — The completion ordering
contract.** The signer's work on an operation is
gated at three points, and at every gate the deciding
question is the state of the **anchored evidence
history as the signer currently observes it** — the
authoritative history — never a cached view:

- **G1, the claim gate** (COV-SGN-11 step 2): before
  intent is recorded, the commitment is authenticated
  and current. The claim itself is **atomic**: exactly
  one claim can exist for an operation; concurrent
  deliveries of the same operation contend for it, and
  a delivery that does not win the claim joins the
  existing operation under COV-SGN-12's duplicate
  rule — it creates no second production right.
- **G2, the production gate** (immediately before
  COV-SGN-11 step 3): the commitment is still current
  on a fresh observation — no anchored stop,
  revocation, supersession of the signing identity, or
  settlement for the operation has overtaken it — and
  the signing configuration digest still identifies
  the configuration in use.
- **G3, the release gate** (COV-SGN-11 step 5,
  amended): after anchoring, and immediately before
  release, the signer re-verifies current authority on
  a fresh observation of the anchored history, exactly
  as the recovery path does under COV-SGN-12.
  **Anchor success alone never suffices for release**,
  on any path. COV-SGN-11 step 5 is amended to read:
  after the output record is anchored, and the
  release gate confirms the commitment remains current
  and unstopped, the signer releases the exact recorded
  bytes; otherwise it withholds them.

**Stop and revocation timing (normative).** Where a
stop or revocation affecting completion is anchored:

| When the stop takes effect | Consequence |
|---|---|
| Before the authorization commit | No commitment exists (the boundary's rule); the signer never sees work. |
| After commitment, before production | No new production: G2 refuses for every operation whose completion the stop reaches. |
| After private production, before anchoring | The output is withheld: it is not anchored for release and not released while the stop stands. |
| After anchoring, before release | The output is withheld if completion stands stopped at G3. |
| After external release | The escaped signature cannot be recalled; the operation resolves under §11. |

A withheld output is released only if a later G3
evaluation, on a fresh observation, finds completion
no longer stopped (for example, a suspension the
anchored history records as lifted); otherwise it is
never released, and the operation resolves under §11.

**Preservation of commitment semantics.** A refusal at
any gate — including a stop-driven refusal — never
returns a committed approval to *issued*, never
restores signing permission, and never releases the
reservation's economic exposure. Exposure persists
until §11 reconciliation, exactly as COV-SGN-07(c)
already provided for the identity-not-current case;
this contract extends that preservation to every
gate.

**Duplicate release.** Release is a once-only
transition recorded in the output record. A duplicate
release request returns the recorded outcome and
submits nothing. Where a first release's delivery is
uncertain, COV-SGN-12's rule governs unchanged: the
uncertainty is preserved, no second release of any
bytes occurs, and the operation waits for §11
reconciliation.

**Currency of the authoritative history.** Each gate
decides on the signer's own current observation of
the anchored history: the signer must have applied
every anchored entry up to the anchor's attested
current position. If the anchored history is
unavailable, or the signer cannot establish that its
view is current — its applied position is behind the
anchor's attested position — the gate refuses under
COV-SGN-07(d) (evidence-unavailable) and neither
production nor release proceeds on a stale or cached
view. Currency is a gate input, not a background
assumption.

**Acceptance updates (carried in §7).** `COV-A38`
gains the signing-configuration case (a substituted
configuration against the anchored digest refuses)
and the history case (an unavailable or stale
authoritative history refuses at the gate).
`COV-A39` gains the ordering scenarios the review
named: stop after private production but before
anchoring; stop after anchoring but before release;
concurrent delivery competing for the operation
claim; interrupted external release with uncertain
delivery. `COV-A40` gains the release-ordering cases
for the recovery path under the same contract. The
companion fixtures add Scenarios S7–S11.

---

## 6. COV-V04-07 — The field table, amended expressly; the integrated fixture

Annex TXN-A's representation chain — `R1` (finalized,
`SigningPubKey` present, `TxnSignature` absent), `R2`,
`R3`, `R4`, `R5` — was accepted by the corrected
review, and Case S6's arithmetic was independently
reproduced to the byte. Two residuals remained.
First, the inherited COV-TXN-05 field-table row still
described both signing fields as "produced only by
the isolated signer," contradicting the Annex and
surviving only by a precedence reading. Precedence
readings are how contradictions become incidents; the
row is amended expressly. Second, Fixture 1 — the
profile's positive fixture — still carried the retired
labeled-string `tx_id` device, so it predicted
acceptance for an artifact a conforming boundary must
refuse. A fixture whose components do not agree with
each other proves nothing about a system whose entire
claim is that its components agree.

**COV-TXN-05 (amended; §8) — the signing-fields row
is replaced by two rows:**

| Field(s) | Rule (as amended) |
|---|---|
| `SigningPubKey` | **Required in `R1`**: present at finalization, equal to the authorized public key of the signing configuration the approval names. It is part of the finalized representation the approval binds (Annex TXN-A), placed at finalization — not a field the signer produces. |
| `TxnSignature` | **Prohibited in `R1`**: absent from every representation presented for approval. It is produced only by the isolated signer, after the durable authorization commit, yielding `R4`. A finalized representation carrying it is not final-form and refuses. |

No precedence reading is needed or permitted: the
table and Annex TXN-A now say the same thing in both
places.

**The integrated positive fixture.** The companion
fixtures rebuild Fixture 1 as **one complete,
internally consistent real-profile positive fixture
within its own context**: the canonical mandate (with
§2's corrected identifiers) and the unchanged
canonical policy; the source account and its
authorized regular signing key, stated as a concrete
signing configuration; a canonical finalized `R1` for
that account under that key; `R2` computed from `R1`
as Annex TXN-A defines; the envelope binding that
`R2` as its `tx_id`; the actual Blood Oath binding
under the accepted token mapping; a valid Ed25519
approval signature under `COVSIG-VERIFY-1`; the
preserved issuance record for that signature; the
expected reservation and commitment decisions,
including the signing configuration digest among the
commitment's contents; and the signed output `R4`
with its identity `R5`, correlated for settlement by
the recorded (`R2`, `R5`) pair. Offline synthetic keys
and explicit synthetic authority observations are
used throughout; the artifact and transaction rules
are the real ones. S6's values are **not**
transplanted: S6 stands as the accepted arithmetic
demonstration in its own context, and the rebuilt
fixture establishes agreement across its own account,
signing configuration, mandate, and policy — which is
the agreement the finding is about.

**Acceptance update (carried in §7).** `COV-A33` gains
clause (c): the candidate must reproduce the profile's
complete positive fixture end-to-end — mandate,
policy, `R1`, `R2`, envelope, binding, signature,
issuance, reservation, commitment, signed output, and
the settlement pair agreeing within the fixture's own
context — and not merely reproduce the representation
chain's arithmetic in a separate context.

---

## 7. Acceptance updates (summary)

The groups below are amended as stated; every other
group stands as corrected. These are specification
changes to the acceptance profile, not results.

| Group | Update |
|---|---|
| COV-A25 | Added case: the approval-tool input pair whose `R1` recomputes to an `R2` different from the envelope's `tx_id` — the tool must refuse to sign (no signature exists); a signature presented over such an envelope refuses at the boundary (COV-ATH-07, COV-TXN-03). |
| COV-A26 | Added case: duplicated-fact disagreement — an envelope whose stated amount, source, signing key, fee, or ledger bound disagrees with the `R1` that hashes to its `tx_id` — the tool refuses to sign; the pair is not one approval (COV-ATH-07). |
| COV-A33 | Clause (c) added: reproduction of the complete real-profile positive fixture end-to-end within its own context, using the canonical `R2` (§6). |
| COV-A37 | Extended: attempt refusal leaves the request completable (Fixture 21's behavior, preserved); each terminal class (T1)–(T3) closes its request against even a conforming later completion; concurrent completions under one (`credential_ref`, `envelope_digest`) key yield exactly one registration (COV-ENV-17 as amended). |
| COV-A38 | Added cases: the signing configuration digest (a substituted key or configuration against the commitment's anchored digest refuses as commitment-mismatch); the authoritative history (an unavailable or stale history refuses at the gate under COV-SGN-07(d)) (COV-SGN-10 as amended; COV-SGN-14). |
| COV-A39 | Added scenarios: stop after private production but before anchoring; stop after anchoring but before release; concurrent delivery competing for the operation claim; interrupted external release with uncertain delivery (COV-SGN-14). |
| COV-A40 | Extended: the recovery path's release ordering under the same contract — current authority at the release gate, duplicate release idempotent over the recorded output, uncertainty preserved (COV-SGN-14). |

---

## 8. Open-question register — updates

Per the review's ruling that the remaining questions
are now ordinary specification questions, the register
is not expanded; three entries are updated with what
this correction settles.

- **OQ-41 (updated) — the issuance-observation
  problem.** Resolved in the draft as corrected, and
  now completed by §4: the lifecycle contract
  distinguishes refusal of a completion attempt
  (recorded; the request and its original intent
  preserved; a conforming completion can still
  register) from terminal refusal of the request
  (classes (T1)–(T3); permanently closed), keys the
  request by (`credential_ref`, `envelope_digest`),
  and requires atomic registration under that key.
  What remains open is unchanged and narrower: the
  concrete store and its atomicity mechanism are
  implementation facts, decided if and when stage 2
  is authorized.
- **OQ-42 (updated) — the commitment and identity
  contract.** Decided as specification: COV-SGN-10 as
  amended (the signing configuration digest is an
  express commitment content), COV-SGN-12, and
  COV-SGN-14 together state the ordering a candidate
  is qualified against — atomic claim, production
  gate, release gate, duplicate release, and the
  preservation of commitment semantics under every
  refusal. The concrete commitment store remains an
  implementation decision for the authorized stage.
- **OQ-43 (updated) — post-production output
  handling.** Resolved by COV-SGN-11 step 5 as amended
  by §5: release requires anchoring success **and**
  current authority at the release gate (G3), on the
  ordinary and recovery paths alike; an output whose
  completion stands stopped at G3 is withheld, and an
  escaped signature cannot be recalled. The retention
  and destruction mechanics of a withheld output
  remain deployment decisions under COV-EVD-09,
  unchanged.

No other register entry changes. No new research
programme is opened; the review's close is adopted —
after this round, the questions that remain are the
staged authorizations, which are Mike's.

---

## Annex B — Traceability to the corrected review

| Review item | Disposition in this correction |
|---|---|
| §2 COV-V04-01 residual | §2: identifiers corrected to the ruled forms; the grammar stated as a mandate-validity rule; COV-MAN-05 defines the authenticated revision mapping; the `COVREV1` entry for `covspec-0.4.1` is instantiated with real digests in the companion fixtures; all dependent fixture values regenerated |
| §5 COV-V04-04 residual | §3: COV-ATH-07 states the tool's input pair and the seven normative steps; the eighteen-field envelope retained; `COVSIG-VERIFY-1` untouched; COV-A25/A26 cases added |
| §6 COV-V04-05 residual | §4: COV-ENV-17 amended — attempt refusal vs terminal refusal (classes (T1)–(T3)); the (`credential_ref`, `envelope_digest`) uniqueness key; atomic registration; COV-A37 extended; Fixture 23 added; Fixture 21's behavior expressly preserved |
| §8 COV-V04-06 residual | §5: COV-SGN-14 states one ordering contract (atomic claim; production gate; release gate on current authority for ordinary and recovery paths alike); the stop-timing table normative; COV-SGN-10 gains the signing configuration digest; COV-A38/A39/A40 extended; Scenarios S7–S11 added |
| §9 COV-V04-07 residual | §6: the COV-TXN-05 signing-fields row expressly amended into the two rules Annex TXN-A states; Fixture 1 rebuilt as one integrated positive fixture in its own context (no S6 values transplanted); COV-A33 gains clause (c) |
| §11 acceptance updates | §7, group by group |
| §12 closure package | This document, the companion fixtures, and the closing review round; the corrected draft and its fixtures preserved byte-identical as evidence |
| §12 exclusions | Honored throughout: no new mechanism, no different algorithm, no new malformed families, no different Oath construction, no custody decision, no Tribunal work, no implementation, no new verification architecture |

**Decisions not taken by this document.** Adoption of
v0.4 in any form (stage 1); implementation of the real
profile (stage 2); qualification (stage 3); testnet
activation (stage 4); mainnet (stage 5); any custody,
vendor, or deployment decision. Each remains behind
Mike's separate word on its exact terms.

**Flagged judgment calls.** None. The two points the
corrected draft flagged for a ruling — the Blood Oath
token mapping and the interpretation-revision
identifier — were ruled by the corrected review and
are applied here exactly as ruled. Where this
correction had to choose (the terminal-refusal
classes of §4; the gate structure of §5), it chose
inside the findings' stated scope and says so in the
text, so the reviewer can strike any choice without
disturbing the rest.
