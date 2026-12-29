# Blood Covenant — Framework Specification v0.4, CLOSURE DRAFT

**Status:** CLOSURE DRAFT — **NOT ACCEPTED, NOT
ADOPTED.** This document corrects the v0.4 integration
draft on the four residual findings of Astra's
integration-correction review; it has not been
accepted by Mike under G0-15 or any successor
acceptance, and it has not been adopted by the court.
It is a drafting artifact, prepared for Astra's
closure-package review and Mike's later decision, and
it changes no standing authority. **Nothing in this
document authorizes implementation of anything.** In
particular it does not authorize: implementing the
real authentication mechanism; building or operating
an execution-capable signing component; live signing
authority on any network, testnet included; any
transaction on any network; any change to the Phase 1
implementation (`blood-grimoire/covenant-framework` @
`80eb806`); or any MCP authorization. Under the staged
ladder of COV-SGN-13, stage 1 (adoption) remains NOT
AUTHORIZED until Mike accepts exact bytes, and stages
2–5 stand exactly as the integration review recorded
them.

**Authority and basis:** drafted under Mike's
authorization of 2026-12-28 ("gl", 17:41 PT), given
against Alfred's filing report on Astra's
integration-correction review, which named this
closure package — confined to the four residual items
of that review's §10 — as the next submission. The
basis chain stands: specification v0.3
([COVENANT-FRAMEWORK-SPEC-v0.3.md](COVENANT-FRAMEWORK-SPEC-v0.3.md)
@ book `4e0019a`, 107,947 bytes, sha256
`67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f`),
accepted by Mike and closed at GATE-0 (15 of 15);
the v0.4 draft ([COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md)
@ book `1f9ae3e`), unaccepted; the v0.4 corrected draft
([COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md)
@ book `f353e9b`), unaccepted; the v0.4 integration
draft
([COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md)
@ book `f64dede`), unaccepted; and Astra's review of
that integration draft
([ASTRA-COVENANT-V04-INTEGRATION-REVIEW-2026-12-28.md](ASTRA-COVENANT-V04-INTEGRATION-REVIEW-2026-12-28.md)
@ book `55e4a6e`): **REVISE — COV-V04-05 CLOSED; four
of eight findings closed in total (COV-V04-02,
COV-V04-03, COV-V04-05, COV-V04-08); four residuals
remain (COV-V04-01, COV-V04-04, COV-V04-06,
COV-V04-07); GATE-0 under v0.3 remains CLOSED; v0.4
technical clearance HOLD.** Every earlier revision
and fixture file stands byte-identical and unedited,
preserved as historical evidence; this correction is
new files, in the house pattern.

**Document form — a closure delta.** This document
specifies only what the four residual findings
require. It is a delta against v0.3 as amended by the
v0.4 draft as corrected by the v0.4 corrected draft as
corrected by the v0.4 integration draft. The findings
Astra closed — COV-V04-02 (credential authority and
lifecycle), COV-V04-03 (the actual Blood Oath
construction, including the accepted token mapping),
COV-V04-05 (attempt and terminal refusal), COV-V04-08
(staged authorization) — and the deltas closed before
them (D1, D5, D9, D10, D11, D12, D16) **carry forward
verbatim in substance and are not reopened here.**
Where this document and an earlier delta conflict,
this document's text governs. If the corrected
revision is ever accepted, the governing specification
is v0.3 as amended by the v0.4 draft as corrected by
the corrected draft as corrected by the integration
draft as corrected by this document; a consolidated
restatement remains a later editorial act.

**Scope discipline — the review's §10 prohibitions
are binding on this round.** This correction does not
reopen any closed finding; does not extend the mandate
model; does not develop a new authorization provider;
and does not build the signer, or anything else, to
demonstrate a correction. It contains no new
authentication mechanism, no different cryptographic
algorithm, no additional malformed-input families, no
different Blood Oath construction, no custody vendor
decision, no Tribunal model or model-checking work, no
implementation, and no new independent verification
architecture. The first profile is not expanded.
`COVSIG-VERIFY-1` is untouched. The accepted Oath
construction and token mapping are untouched.

**Reading rules.** As v0.3: "must" and "must not" are
normative. New in this correction: requirement
`COV-SGN-15` and the canonical format `COVCFG1`.
Amended in this correction: `COV-MAN-05` (rule 3
replaced), `COV-ATH-07` (restated), acceptance groups
`COV-A25`, `COV-A26` (cases restated against the
corrected construction), `COV-A38`, `COV-A39`,
`COV-A40` (cases added), and register entries `OQ-42`,
`OQ-43` (completion notes). Annex C gains one worked
example, `P-EX-3`. No earlier identifier is reused
with a different meaning.

---

## 1. Correction table — the four residual items

| # | Finding (Astra) | Residual | Where |
|---|---|---|---|
| CP1 | COV-V04-01 — revision binding | COV-MAN-05 rule 3 permits the authenticated revision mapping to change after acceptance under the same identifier, so an accepted approval could be reinterpreted under different governing documents without the approver's consent | §2 (COV-MAN-05 rule 3 replaced) |
| CP2 | COV-V04-04 — approval tool input and display | COV-ATH-07 defines the tool's input as the complete COVART1 artifact, which already contains the signature the tool exists to produce (circular construction, repeated in Case S12); and step 6 displays mandate and policy information from the envelope body, which carries only identifiers and digests | §3 (COV-ATH-07 restated; COV-A25/A26 cases restated; Case S12 corrected in the companion fixtures) |
| CP3 | COV-V04-06 — signer ordering | COV-SGN-14's G2 and G3 are fresh observations of current authority; a stop landing between the observation and the action defeats the guarantee while every read was correct — no authoritative ordering point is specified | §4 (COV-SGN-15; COV-A39/A40 cases S13/S14) |
| CP4 | COV-V04-07 — configuration identity | Fixture 1's `signing_authority_digest` is the SHA-256 of a historical label string, not of the concrete signing configuration the fixture describes; a label digest does not bind the configuration's contents. Plus a minor editorial defect: the fixture's reservation text conflates the approval-age check with the envelope expiry check | §5 (COVCFG1; Annex C example P-EX-3; companion Fixture 1 regenerated; Fixture 24 added) |

---

## 2. COV-V04-01 — The accepted revision mapping is immutable

The integration correction established the
authenticated revision mapping (COV-MAN-05): a
mandate's `interpretation_revision` resolves only
through an authenticated `COVREV1` entry enumerating
the revision's governing artifacts by digest. Rules 1
and 2 of COV-MAN-05 stand as written. Rule 3, however,
permitted the governing set to be extended by a
further correction under the same identifier, as a
recorded act under §14. The review's sequence shows
what that permits after acceptance: a mandate is
granted under `covspec-0.4.1`; an approver signs an
envelope binding that mandate; the operator replaces
the authenticated mapping with an amended one; the
mandate and its digest are unchanged; and the boundary
now interprets the existing approval under different
governing documents. The operator's authentication of
the replacement establishes that the operator made it.
It does not establish the approver's consent to the
changed interpretation — and consent to the
interpretation is what the revision binding exists to
fix. Rule 3 is therefore replaced.

**COV-MAN-05 rule 3 (replaced) — Immutability after
acceptance.**

> 3. **Before acceptance, a draft revision's governing
> artifact set may change.** Each change is a change
> to the revision's `COVREV1` entry and therefore to
> the manifest or registry that authenticates it — a
> recorded act under §14, never a silent re-pointing
> of the identifier. **After acceptance, the revision's
> authenticated `COVREV1` entry is immutable.** Any
> change to the governing artifact set — adding,
> removing, or replacing an artifact — requires a
> **new interpretation revision identifier** and the
> applicable mandate amendment procedure
> (COV-MAN-03): the change takes effect only under the
> new identifier, in a new mandate version whose
> approvals are granted under it. **An existing
> approval must not acquire a different interpretation
> through registry replacement**: an approval granted
> under a revision is interpreted, at every later
> decision, under the governing artifact set its
> revision's entry enumerated **as accepted**, and a
> registry or manifest state that enumerates a
> different set for an accepted revision is a defective
> record — the boundary refuses the mandate as
> uninterpretable under COV-MAN-05 rule 1 rather than
> reinterpret the approval.

Acceptance, for this rule, is the act that fixes a
revision's bytes as governing: for this specification,
Mike's acceptance of the exact governing artifacts
under G0-15 or its successor (stage 1 of COV-SGN-13).
A revision that has not been accepted is a draft
revision under the first sentence, however many
correction rounds it has accumulated.

*Application to `covspec-0.4.1`.* The revision remains
unaccepted. Its governing set therefore lawfully gains
this closure document as a fifth artifact, and the
companion fixtures state the updated `COVREV1` entry
(artifact_count 5) with all five digests computed from
the filed bytes. On acceptance, that entry freezes
exactly as stated; any later correction document
would require a new identifier. No mandate model
extension is made: the mandate block, its grammar, and
its lineage rules are unchanged, and no envelope field
or cryptographic mechanism is added.

---

## 3. COV-V04-04 — The approval construction is not circular

The integration correction's agreement checks were
accepted in principle. Its construction was not: it
defined the approval tool's input as the complete
`COVART1` artifact together with `R1` — but a complete
`COVART1` already contains the authentication evidence
and the signature, and the approval tool is the
component that produces that signature. A tool that
creates an approval cannot require the completed
approval as its initial input; a verifier, which
creates nothing, is the component that receives
complete artifacts. Case S12 repeated the contradiction
in its positive case. Separately, step 6 of the
integration text displayed mandate profiles and policy
restrictions "from the envelope body" — but the
eighteen-field body carries mandate and policy
*identifiers and digests*, not their contents; a name
and a digest tell an approver nothing about what the
restrictions are. COV-ATH-07 is restated in full. The
eighteen-field envelope is retained; no nineteenth
field is added; `COVSIG-VERIFY-1` is untouched.

**COV-ATH-07 (restated; §7) — The approval tool's
construction contract.**

*Inputs.* The tool's pre-signature input is exactly:

1. the **canonical unsigned envelope body** — the
   `COVAP1` body bytes, exactly as they will appear in
   the completed artifact. The body is unsigned by
   construction: the approval signature is computed
   over the `COVSIG1-SIGN` payload naming the body's
   digest, never over a container that contains it.
   The unsigned body is the pre-signature form, and it
   already exists — **no unsigned `COVART1` variant is
   defined or permitted**, and the complete `COVART1`
   artifact is **not** an input to the tool under any
   circumstances;
2. the **finalized transaction representation `R1`**
   corresponding to that body — the exact bytes whose
   digest the body's `tx_id` names; and
3. the **authenticated context**: the mandate record,
   the policy record, the signing configuration
   record, and the credential-of-record record for the
   approver — each resolved from its authenticated
   source (the trusted release manifest, the evidence
   anchor, the credential-of-record history) and each
   **verified by digest against the body's digests
   before any use**: the mandate record's digest must
   equal the body's `mandate_digest`; the policy
   record's digest must equal the body's
   `policy_digest`; the signing configuration record's
   digest must equal the body's
   `signing_authority_digest`; the credential record
   must be the credential of record for the body's
   `approver` at the issuance observation. A record
   that cannot be resolved, or whose digest disagrees,
   refuses the signing act before anything is
   displayed: the tool displays only what it has
   authenticated.

*Sequence.* The tool performs, in order, and refuses
the signing act if any step fails:

1. **Parse and validate `R1`** under the network
   profile's codec: a member of the closed transaction
   class of COV-TXN-05 as amended, final-form
   (`SigningPubKey` present, `TxnSignature` absent).
2. **Recompute `R2`** from `R1` exactly as Annex TXN-A
   defines.
3. **Compare**: `R2` equals the body's `tx_id`. A pair
   whose transaction does not hash to the digest the
   body binds is not one approval; the tool proceeds
   no further and no signature exists.
4. **Check duplicated-fact agreement**: every fact
   stated in both the body and `R1` agrees — `Amount`
   equals `amount`; `Account` equals `source`;
   `SigningPubKey` equals the authorized public key of
   the **resolved** signing configuration (input 3),
   not of any presented configuration; `Fee` does not
   exceed `fee_cap`; `LastLedgerSequence` does not
   exceed `expiry`. Any disagreement refuses the
   signing act.
5. **Display the transaction contents from `R1`** —
   the destination, the amount, the fee, the account
   sequence, the last-ledger bound, and the signing
   key — decoded from `R1` itself and from no other
   source.
6. **Display the restrictions from the resolved
   records** — the mandate (identity, profiles,
   principal, approver, allowances, expiry) from the
   resolved mandate record; the policy (identity and
   its restriction contents: bounds, destination set,
   tag mode, maximum approval age, required signature
   mode) from the resolved policy record; the network,
   purpose, and nonce from the body. The display
   distinguishes, expressly and in separate figures:
   the **actual transaction fee** (from `R1`) from the
   **approved fee cap** (the body's `fee_cap` and the
   policy's per-operation fee bound); the **transaction
   expiry** (the body's `expiry`, equal to `R1`'s
   last-ledger bound) from the **mandate expiry** and
   from the **policy's maximum approval age**; and the
   **transaction's signing key** (from `R1`) from the
   **authorized signing configuration** (the resolved
   record whose authorized key it must equal).
7. **Obtain the authenticated approval decision**
   (COV-ATH-05, COV-ATH-06) over exactly what steps 5
   and 6 displayed. Any change to the body or to `R1`
   after display voids the decision; the sequence
   restarts at step 1.
8. **Preserve the issuance intent** (COV-ENV-17): the
   intent naming the exact `COVSIG1-SIGN` payload —
   its bytes, their hash, the envelope digest, the
   credential identity, and the issuance observation —
   is durably preserved **before** the signature is
   produced. No signature is requested or produced
   against an unpreserved intent.
9. **Produce the signature** over the `COVSIG1-SIGN`
   payload, under `COVSIG-VERIFY-1`'s rule, by the
   credential of record.
10. **Register the completion** atomically under the
    (`credential_ref`, `envelope_digest`) uniqueness
    key (COV-ENV-17 as amended), and assemble the
    **complete `COVART1` artifact** — body, binding,
    credential reference, authentication evidence.
    The complete artifact is the tool's **output**. It
    did not exist before this step, and nothing in
    steps 1–9 required it.

Independent boundary verification follows on the
complete artifact, unchanged (COV-TXN-03 re-derivation,
COV-ENV-07 validity, and the decision rules of §11): a
verifier receives the complete artifact because a
verifier produces nothing. A signature produced
without this sequence is not evidence under the real
profile, exactly as the integration text provided.

**Acceptance updates (carried in §6).** `COV-A25`'s
added case and `COV-A26`'s added case are restated
against the corrected construction: both are now
exercised on pre-signature inputs (an unsigned body
paired with a transaction that does not hash to its
`tx_id`; an unsigned body whose stated facts disagree
with its paired `R1`). The companion fixtures correct
all three parts of Case S12 to the pre-signature
input: the positive case begins from the unsigned body
and produces, as its output, exactly the complete
artifact of the regenerated Fixture 1.

---

## 4. COV-V04-06 — Authoritative ordering: the transition, not the read

The integration correction's three gates were accepted,
and so were its consequences: a refusal restores
nothing, duplicate work creates no second production
right, uncertain delivery causes no automatic second
release, and unavailable or stale history refuses. What
was not specified is the ordering point. COV-SGN-14
defines G2 and G3 as fresh observations of current
authority, and a fresh observation does not order
anything: a stop can be anchored after the G3
observation and before the release, every read the
signer made was correct, and the release still defeats
the stop. The same interval exists between the G2
observation and the authorization of private
production. This section specifies the ordering point
the review requires. The implementation mechanism is
expressly **not** specified: it is left to a later
design review, and what is specified here is the
ordering guarantee that mechanism must enforce.

**COV-SGN-15 (new; §9) — Authorization transitions.**

*Definitions.* An **authority decision** is any anchored
record that grants, stops, suspends, revokes,
supersedes, or settles completion authority affecting
an operation — whether it attaches to the operation,
its mandate, its credential, or its signing identity.
An **authorization transition** is a durable anchored
record made by the signing component at a gate,
claiming the gate's authorization for one operation.
The anchored evidence history is **one total order**
for the operation: every authority decision and every
authorization transition affecting it has exactly one
position in that order, and the positions are what
decide.

*The ordering rule.* A gate observation informs the
decision to record a transition; **the transition is
the ordering point, and an observation — however fresh
— is not an authorization transition and establishes
no ordering.** An authorization transition is effective
only if, in the anchored order, it **precedes** every
authority decision that would defeat it:

- an authority decision recorded **before** the
  transition defeats it: the transition must not be
  recorded, the gate refuses, and the refusal is
  recorded — the check-to-action interval contains no
  gap, because the action's authority is the
  transition's position, not the observation's time;
- an authority decision recorded **after** the
  transition does not defeat it: the gate's
  authorization stands as recorded, and the later
  decision's effect falls at the next gate or under
  §11, exactly as COV-SGN-14's timing table provides.

The transitions are **serialized against** the
authority decisions they order against: a transition
and an applicable stop, revocation, or supersession
decision cannot both claim the earlier position, and
no interleaving produces a state in which the signer
acted on an authorization the order does not support.
A mechanism that cannot serialize the transitions
against the authority decisions in one order does not
conform to this requirement, whatever its other
properties.

*The production transition (G2).* Before any signature
production for an operation, the signer records the
**production authorization transition**: an anchored
record naming the operation identity, the commitment
digest, and the signing configuration digest, made
after the G2 observation of COV-SGN-14 and effective
under the ordering rule. Production without a standing
production authorization transition is unauthorized
production and is prohibited absolutely; a stop,
revocation, or supersession recorded before the
transition prevents the transition and therefore
prevents production. A stop recorded after the
transition does not un-produce: production stood
authorized when it occurred, and the stop's effect is
at the release gate.

*The release transition (G3) and the delivery states.*
Before any external release of a signed output, the
signer records the **release authorization
transition**: an anchored record naming the operation
identity and the signed-output identity (`R5`), made
after anchoring and after the G3 observation of
COV-SGN-14, and effective under the ordering rule.
After the transition, the release occupies exactly one
of four states, and the state is part of the record:

| State | Meaning |
|---|---|
| **Authorized** | The release authorization transition stands recorded and undefeated; no delivery has been attempted |
| **Attempted** | External delivery of the exact recorded bytes has begun under the standing authorization |
| **Confirmed** | Delivery is established by evidence (the output identity is observed as delivered/validated, per §11's evidence rules) |
| **Uncertain** | Delivery was attempted and its outcome cannot be established; COV-SGN-12 governs — the uncertainty is preserved, no second release occurs, and the operation waits for §11 reconciliation |

**The stop guarantee's exact boundary.** The stop
guarantee applies **up to the release authorization
transition**: a stop recorded before the transition
prevents it, and where the transition is prevented no
release may follow — the output is withheld, however
correct every earlier observation was. A stop recorded
**after** the transition does not recall the
authorization: delivery proceeds under it through the
states above, or resolves under them. And stated
plainly, because the framework claims nothing it
cannot keep: **after an irreversible external handoff,
recall of the released bytes is not guaranteed and is
not claimed** — the guarantee the framework makes is
the one it can enforce, that a stop which precedes the
authoritative release decision prevents that decision.

*Preservation.* Nothing in this section weakens
COV-SGN-14: a refusal at either transition restores no
approval permission, releases no reserved exposure, and
returns no committed approval to *issued*; duplicate
release remains a once-only transition over the
recorded output; and unavailable or stale history
refuses at the gate under COV-SGN-07(d) — a signer
that cannot establish the current anchored order
cannot record a transition in it, and does not act.

**Acceptance updates (carried in §6).** `COV-A39` and
`COV-A40` each gain the two confined ordering cases the
review requires, stated in the companion fixtures as
Cases S13 and S14, each with a deterministic result
that depends only on the anchored order:

- **S13** — an authority change (a stop) is anchored
  after the G2 observation but before the production
  authorization transition: the change precedes the
  transition, the transition must not be recorded, and
  **no production occurs**.
- **S14** — an authority change is anchored after the
  G3 observation but before the release authorization
  transition: the change precedes the transition, the
  transition must not be recorded, and **no release
  occurs** — the output is withheld in the *Authorized*
  state's absence, never attempted.

Each case also states its complementary half: had the
transition been recorded first, the later change would
not defeat it. No Tribunal expansion is made or
required; these are paper cases against the stated
rule, and the mechanism that enforces the rule is a
later design review's subject, not this correction's.

---

## 5. COV-V04-07 — The configuration digest binds the configuration

The integration Fixture 1 described the signing
configuration concretely — the reference
`signing-boundary-1.regular-key`, source account
`r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59`, mode
`regular-key`, and the authorized public key — and
then carried, as its `signing_authority_digest`, the
value `6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6`.
The review traced that value to its origin: it is the
SHA-256 of the v0.3 fixtures' label string
"COV-FIXTURE synthetic signing configuration
regular-key boundary-1". The recomputation is correct
and the digest is genuine — of a *label*. A digest of
a label does not bind the contents the label describes:
the key, the account, or the mode could each be
different under the same label digest, and no verifier
recomputing it learns anything about the configuration
in use. This is the defect the court itself corrected
when it replaced the labeled-string `tx_id` with a real
`R2`; the same standard applies here. The review's
preferred solution is taken: a concrete canonical
configuration artifact whose digest is computed over
its contents. The alternative — an explicitly specified
immutable reference mechanism — is not taken, for the
review's stated reason: the content digest gives an
independent verifier the simpler contract.

**COVCFG1 (new canonical format; §14).** A signing
configuration is stated in one versioned, closed
format, identifier `COVCFG1`, under the construction
rules of COV-ENV-01: line 1 exactly `COVCFG1`; one
`<field-id>=<value>` line per field in the fixed order
of the table below; LF line joins; no trailing LF;
printable ASCII values only; duplicate, unknown, or
out-of-order fields refuse. The field set is closed:

| # | Field | Content |
|---|---|---|
| 1 | `signing_identity_ref` | the reference this configuration answers to (COV-ENV-01 identifier) |
| 2 | `boundary` | the signing boundary component the configuration belongs to |
| 3 | `source` | the source account the configuration serves (classic address) |
| 4 | `network_profile` | the network profile the configuration is valid in |
| 5 | `auth_profile` | the authentication profile the configuration belongs to |
| 6 | `signature_mode` | the signing mode (`regular-key` in the first profile) |
| 7 | `authorized_public_key` | the exact public key authorized to sign for the source under this configuration, in its network encoding |

The **signing configuration digest** — the value a
policy's `signing_authority_digest` field (Annex C,
field 18), an envelope's `signing_authority_digest`,
and a commitment's signing configuration content
(COV-SGN-10 as amended) all carry — is the SHA-256 of
the `COVCFG1` block's canonical bytes, and of nothing
else. The trusted release manifest records a
configuration **by that digest over its stated
block**, so a verifier resolves the digest to the
block, recomputes it, and reads the configuration's
contents from the block itself — no label, and no
indirection the digest does not cover. A configuration
whose block cannot be produced, or whose produced
block's digest differs from the digest in force, is
not the authorized configuration, and work presented
under it refuses under COV-SGN-07(b).

The field set is drawn from what the existing
specification already requires a configuration to
establish — COV-SGN-10's commitment contents (signing
identity and mode; network and execution profile) and
the integration fixture's stated configuration (the
reference, the boundary, the source account, the
authorized key) — and from nothing else; it is flagged
here as this correction's choice within the finding's
scope, so it can be struck without disturbing the
digest rule it serves.

**Annex C example P-EX-3 (new).** The regenerated
positive fixture binds a policy whose
`signing_authority_digest` is the digest of the
concrete `COVCFG1` block above. Because Annex C's
P-EX-1 binds the historical label digest, and
historical evidence is never rewritten to retain or to
discard a value, the new policy is a **new worked
example with a distinct identity**: **P-EX-3**, policy
`policy-2` version 1, identical to P-EX-1 in every
restriction and differing only in its identity and its
`signing_authority_digest`. Its canonical block and
digest are stated in the companion fixtures, computed
from the filed bytes. P-EX-1, the v0.3 fixtures, and
the integration fixtures stand untouched.

**Regeneration.** The companion fixtures regenerate
the integrated positive fixture against the new
binding: the `COVCFG1` block and its digest; P-EX-3;
a mandate (`mandate-2`) naming policy-2 and its
digest; the finalized `R1` under the configuration's
authorized key, in the fixture's own context; `R2`;
the envelope binding `R2`, the new mandate and policy
digests, and the configuration digest; the Oath
binding under the accepted construction; the approval
signature; the preserved issuance record; the
reservation and commitment decisions — the commitment
carrying the configuration digest as its express
signing-configuration content; and the signed output
with its `R5` and settlement correlation. **Fixture
24** demonstrates the refusal the binding exists to
produce: a configuration identical in every field
except the authorized public key has a different
digest, and a signer presented with that configuration
against a commitment binding the original digest
refuses at the production gate
(commitment-mismatch, COV-SGN-07(b)) — as does the
approval tool presented with an `R1` carrying the
substituted key (COV-ATH-07 step 4).

**Editorial correction.** The regenerated fixture
states the two checks the integration text conflated
as the separate checks they are: the **approval-age
check at commitment** — decision ledger minus issuance
ledger against the policy's maximum approval age —
and the **envelope expiry check** — the decision
precedes the expiry, and the transaction's
last-ledger bound does not exceed it. In the fixture's
numbers the age at commitment is 500 of a permitted
1,000 ledgers, and the expiry stands 1,500 ledgers
after issuance; the first figure is an age, the second
is a bound, and the fixture now says so.

---

## 6. Acceptance updates (summary)

The groups below are amended as stated; every other
group stands as corrected by the integration draft.
These are specification changes to the acceptance
profile, not results.

| Group | Update |
|---|---|
| COV-A25 | Added case restated: the approval tool's pre-signature input pair whose `R1` recomputes to an `R2` different from the unsigned body's `tx_id` — the tool must refuse at the compare step, before display and before any signature exists; a signature presented over such an envelope anyway refuses at the boundary (COV-ATH-07 as restated). Exercised in Case S12(b) as corrected. |
| COV-A26 | Added case restated: duplicated-fact disagreement on the pre-signature input — an unsigned body whose stated amount, source, signing key, fee, or ledger bound disagrees with the `R1` that hashes to its `tx_id` — the tool refuses at step 4; the pair is not one approval (COV-ATH-07 as restated). Exercised in Case S12(c) as corrected. |
| COV-A38 | Added case: key substitution against the configuration digest — a configuration identical except for the authorized public key digests differently, and a signer presented with it against a commitment binding the original `COVCFG1` digest refuses as commitment-mismatch (COVCFG1; COV-SGN-07(b)). Exercised in Fixture 24. |
| COV-A39 | Added case S13: an authority change anchored after the G2 observation but before the production authorization transition — the transition must not be recorded and no production occurs; the complementary ordering (transition first) stated with its result (COV-SGN-15). |
| COV-A40 | Added case S14: an authority change anchored after the G3 observation but before the release authorization transition — the transition must not be recorded and no release occurs; the complementary ordering stated with its result, through the delivery states (COV-SGN-15). |

---

## 7. Open-question register — completion notes

No register entry is added, removed, or reopened. Two
entries are completed by this correction, recorded here
so the register's state is stated in one place:

- **OQ-42 (completed as specification) — the
  commitment and identity contract.** COV-SGN-15 now
  states the ordering guarantee the contract is
  qualified against: authorization transitions at the
  production and release gates, serialized against
  authority decisions in the one anchored order, with
  the stop guarantee's boundary stated exactly. The
  concrete mechanism that enforces the guarantee is,
  by this correction's express terms, an implementation
  decision for the authorized stage and its design
  review — the specification now defines what the
  mechanism must prove.
- **OQ-43 (completed as specification) — post-production
  output handling.** Release requires anchoring success,
  current authority at the release gate, **and** a
  standing release authorization transition under
  COV-SGN-15; the four delivery states (authorized,
  attempted, confirmed, uncertain) are the complete
  post-transition vocabulary, and recall after an
  irreversible external handoff is expressly not
  claimed.

No other register entry changes. No new research
programme is opened.

---

## Annex B — Traceability to the integration review

| Review item | Disposition in this correction |
|---|---|
| §3 COV-V04-01 residual | §2: COV-MAN-05 rule 3 replaced — the mapping is mutable only before acceptance and immutable after it; a change to an accepted revision's governing set requires a new interpretation revision identifier and the COV-MAN-03 mandate amendment procedure; an existing approval must not acquire a different interpretation through registry replacement; `covspec-0.4.1`, still unaccepted, gains this document as a fifth governing artifact in the companion fixtures' updated `COVREV1` entry |
| §4 COV-V04-04 residual A | §3: COV-ATH-07 restated — the pre-signature input is the canonical unsigned envelope body together with `R1` and the authenticated context; the complete `COVART1` is the tool's output and is never its input; no unsigned `COVART1` variant is defined; the construction sequence (validate and compare → resolve → display → decision → preserve intent → produce signature → register and assemble) is normative, with the issuance requirements of COV-ENV-17 preserved inside it at steps 8 and 10 |
| §4 COV-V04-04 residual B | §3: authenticated resolution is an input requirement — mandate, policy, configuration, and credential records are resolved from their authenticated sources and verified by digest against the body before any display; the display's contents come from the resolved records, and the fee/cap, expiry/limits, and signing-key/configuration distinctions are express display requirements (step 6) |
| §4 S12 correction | Companion fixtures: all three parts of Case S12 are corrected to the pre-signature input; the positive case produces exactly the regenerated Fixture 1's signature and complete artifact as its output |
| §6 COV-V04-06 residual | §4: COV-SGN-15 specifies the authoritative ordering points — durable authorization transitions at the production (G2) and release (G3) gates, serialized against stop, revocation, and supersession decisions in the one anchored order; a fresh observation is expressly not an authorization transition; the four release states are distinguished, and the stop guarantee is stated to apply exactly up to the release authorization transition, with recall after an irreversible external handoff expressly not claimed |
| §6 paper cases | §4 and companion fixtures: Cases S13 (authority change after the G2 read, before the production authorization) and S14 (authority change after the G3 read, before the release authorization), each deterministic on the anchored order, each with its complementary half stated; added to COV-A39 and COV-A40 respectively |
| §7 COV-V04-07 residual | §5: the `COVCFG1` canonical configuration artifact — the configuration digest is the SHA-256 of the concrete block stating the reference, boundary, source, network profile, auth profile, signature mode, and authorized public key; bound in the new Annex C example P-EX-3 (policy-2, a distinct identity; P-EX-1 untouched); the dependent mandate, envelope, and approval evidence regenerated in the companion fixtures; key substitution demonstrated to change the digest and refuse (Fixture 24) |
| §7 editorial correction | §5 and companion Fixture 1: the approval-age check at commitment (500 of 1,000 ledgers) and the envelope expiry check (expiry 1,500 ledgers after issuance) are stated as the separate checks they are |
| §10 closure package | This document, the companion fixtures, and the closing review round; the integration draft and its fixtures, and every earlier round, preserved byte-identical as evidence |
| §10 prohibitions | Honored throughout: no closed finding reopened (COV-V04-05's closure is untouched; the T3/concurrency qualification note in the review's §5 is a stage-3 test obligation, recorded by that review, and is not a specification item of this package); the mandate model is not extended; no new authorization provider is developed; the signer is not built, and nothing is implemented |

**Decisions not taken by this document.** Adoption of
v0.4 in any form (stage 1); implementation of the real
profile (stage 2); qualification (stage 3); testnet
activation (stage 4); mainnet (stage 5); any custody,
vendor, mechanism, or deployment decision — including
the concrete mechanism that enforces COV-SGN-15's
ordering guarantee, which is expressly reserved to a
later design review. Each remains behind Mike's
separate word on its exact terms.

**Flagged judgment calls.** One, named: the `COVCFG1`
field set (§5) — drawn from the existing
specification's own requirements, as the text states,
and severable from the digest rule it serves. The new
fixture identities (`policy-2` / P-EX-3 and
`mandate-2`) are not judgment calls: the review
directed a distinct policy identity rather than a
rewritten P-EX-1, and the mandate follows the policy
it names. Both points the earlier rounds flagged — the
Oath token mapping and the interpretation-revision
identifier — stand as ruled and are untouched.
