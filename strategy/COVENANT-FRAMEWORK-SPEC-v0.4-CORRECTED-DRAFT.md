# Blood Covenant — Framework Specification v0.4, CORRECTED DRAFT

**Status:** CORRECTED DRAFT — **NOT ACCEPTED, NOT
ADOPTED.** This document corrects the v0.4 draft; it has
not been accepted by Mike under G0-15 or any successor
acceptance, and it has not been adopted by the court. It
is a drafting artifact, prepared for Astra's correction
review and Mike's later decision, and it changes no
standing authority. **Nothing in this document authorizes
implementation of anything.** In particular it does not
authorize: implementing the real authentication mechanism;
building or operating an execution-capable signing
component; live signing authority on any network, testnet
included; any transaction on any network; any change to
the Phase 1 implementation
(`blood-grimoire/covenant-framework` @ `80eb806`); or any
MCP authorization. Those remain NOT AUTHORIZED, exactly as
Astra's v0.4 review recorded them in its final authority
state. Acceptance of the corrected revision, if it ever
occurs, is a separate human decision on its exact bytes
(§9, stage 1 of COV-SGN-13).

**Authority and basis:** drafted under Mike's
authorization of 2026-12-28 ("gl", 16:04 PT), given
against Alfred's filing report on Astra's v0.4 review,
which named this correction round — confined to findings
COV-V04-01..COV-V04-08, with the acceptance matrix and
updated register — as the next submission. The basis
chain stands: specification v0.3
([COVENANT-FRAMEWORK-SPEC-v0.3.md](COVENANT-FRAMEWORK-SPEC-v0.3.md)
@ book `4e0019a`, 107,947 bytes, sha256
`67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f`),
accepted by Mike and closed at GATE-0 by Astra's closure
review #3 (15 of 15; filed @ book `9a52ab5`); the v0.4
draft
([COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md)
and its fixtures @ book `1f9ae3e`), unaccepted; and
Astra's review of that draft
([ASTRA-COVENANT-V04-REVIEW-2026-12-28.md](ASTRA-COVENANT-V04-REVIEW-2026-12-28.md)
@ book `39976b8`): **REVISE — 7 of 18 deltas closed; the
core mechanism (`covsig/1`) and the D9 amendment accepted
in principle; the three-layer separation accepted; eight
findings, COV-V04-01..COV-V04-08; GATE-0 under v0.3
remains CLOSED.** Revisions v0.1, v0.2, and v0.3 stand
byte-identical and unedited, as do their fixtures; the
v0.4 draft and its fixtures likewise stand unedited —
this correction is new files, in the house pattern.

**Document form — a correction delta.** This document
specifies only what the eight findings require. It is a
delta against v0.3 as amended by the v0.4 draft. The
v0.4 deltas Astra **closed** — D1 (real-authentication
profile), D5 (two-step verification carried onto the real
provider), D9 (the decision-context amendment: no
`attested_ledger` under `covsig/1`), D10 (cross-profile
artifact refusal), D11 (architectural separation), D12
(release identity), D16 (independent verification) —
**carry forward verbatim in substance** and are not
restated except where a correction touches their edges.
The deltas she did not close — D2, D3, D4, D6, D7, D8,
D13, D14, D15, D17, D18 — are corrected as §§2–11 of
this document specify; where this document and the v0.4
draft conflict, this document's text is the corrected
draft's text. If the corrected revision is ever accepted,
the governing specification is v0.3 as amended by the
v0.4 draft as corrected by this document; a consolidated
restatement remains a later editorial act.

**Scope discipline.** Per the review's closing judgment,
the first profile is **not** expanded: no WebAuthn, no
threshold approval, no XRPL-account authentication, no
generalized credential federation. Every correction below
is confined to its finding.

**Reading rules.** As v0.3: "must" and "must not" are
normative. New requirements in this correction:
`COV-MAN-04`, `COV-ATH-05`, `COV-ATH-06`, `COV-ENV-15`,
`COV-ENV-16`, `COV-ENV-17`, `COV-SGN-10..13`,
`COV-TXN-06`, `COV-TXN-07`, acceptance groups
`COV-A34..A41` with `COV-A33` extended, register entries
`OQ-38..OQ-43` with `OQ-29`, `OQ-30`, `OQ-34`, `OQ-35`,
`OQ-36` updated. No v0.3 or v0.4-draft identifier is
reused with a different meaning; one requirement,
`COV-SGN-09`, is expressly superseded in its gate form
by `COV-SGN-13` (§9), its non-authorization principle
retained.

---

## 1. Correction table — the eight findings

| # | Finding (Astra) | Severity | Deltas corrected | Where |
|---|---|---|---|---|
| C1 | COV-V04-01 — mandate profile identity ambiguous | High | D2 | §2 (COV-MAN-04) |
| C2 | COV-V04-02 — credential registration needs an authority of its own | High | D3, D7, D18 | §3 (COV-ENV-15, COV-ATH-05; COV-ENV-11 amended) |
| C3 | COV-V04-03 — `oath/1` identifies two different calculations | Medium | D4, D17 | §4 (oath/1 exact application) |
| C4 | COV-V04-04 — Ed25519 verification needs a single acceptance rule | High | D6, D7, D17 | §5 (COV-ENV-16, COV-ATH-06) |
| C5 | COV-V04-05 — issuance registration must protect the original observation | High | D8, D17 | §6 (COV-ENV-17; COV-ENV-12 amended) |
| C6 | COV-V04-06 — the signer must authenticate the commitment and control signature release | Critical (execution-capable) | D13, D17 | §7 (COV-SGN-10, COV-SGN-11, COV-SGN-12) |
| C7 | COV-V04-07 — the transaction approval digest is distinct from the signed transaction ID | High | D13, D15, D17 | §8 (Annex TXN-A: COV-TXN-06, COV-TXN-07; COV-A33 extended in §10) |
| C8 | COV-V04-08 — separate authority to build from authority to operate | High | D14, D18 | §9 (COV-SGN-13) |

---

## 2. COV-V04-01 — The canonical mandate (corrects D2)

The v0.4 draft's D2 said the mandate's profile identifier
"binds the profile including its authentication
provider," but never amended the canonical mandate field
list, so the network profile and the authentication
profile coexisted nowhere a digest could bind them. They
are different identities and both are now fields.

**COV-MAN-04 (new; §5) — Canonical mandate form
`COVMAN2`.** From this correction, a mandate under any
profile is a canonical text block, format identifier
`COVMAN2`, under the construction rules of COV-ENV-01:
line 1 exactly `COVMAN2`; then, in fixed order, the lines
`mandate_id=<identifier>`, `principal=<identifier>`,
`approver=<identifier>`, `network_profile=<identifier>`,
`auth_profile=<identifier>`,
`interpretation_revision=<identifier>`,
`policy_id=<identifier>`, `policy_digest=<digest>`,
`source=<account>`,
`signing_identity_ref=<identifier>`,
`allowance_per_op_principal=<integer>`,
`allowance_cumulative_principal=<integer>`,
`allowance_per_op_fee=<integer>`,
`allowance_cumulative_fee=<integer>`,
`expiry=<integer>`, `version=<integer>`,
`predecessor_digest=<digest>`; LF-joined, no trailing LF,
no other lines. The field set is COV-MAN-01's, with three
additions and one made explicit:

- **`network_profile`** — the permitted network context
  (the §6 profile's network dimension; in the fixtures,
  `xrpl-testnet`). COV-MAN-01's "network profile
  identifier (§6)".
- **`auth_profile`** — the permitted authentication and
  execution profile (in the fixtures, `real-1`; in the
  synthetic profile, `synthetic-1`). This is D1's profile
  identifier, now a mandate field rather than a draft's
  assertion.
- **`interpretation_revision`** — the identifier of the
  specification revision under which the mandate's fields
  are interpreted (in the fixtures, `covspec/0.4.1`: v0.3
  as amended by the v0.4 revision as corrected by this
  round). A mandate is interpreted under exactly the
  revision its digest binds; no other revision's reading
  of any field applies to it.
- **`version` and `predecessor_digest`** — the mandate
  version (COV-MAN-01, COV-MAN-03) and its lineage: the
  digest of the preceding version's `COVMAN2` block, or
  64 zero characters for version 1. The lineage of a
  mandate is the chain of its versions, and the chain is
  inside the digests, not beside them.

The **mandate digest** (`mandate_digest`, envelope field
5) is the SHA-256 of the `COVMAN2` block's canonical
bytes. It therefore binds the network profile, the
authentication profile, the interpretation revision, the
version, and the lineage, together with every COV-MAN-01
field; an approval's `mandate_digest` is a digest over
all of them or it is not the mandate's digest, and the
boundary's existing re-derivation (COV-TXN-03's rule
applied to mandates) refuses any disagreement. **No
envelope field is added**: the binding rides in the
existing field, as the review permitted.

**Profile binding (D2, corrected).** The authentication
profile of a mandate lineage is fixed at version 1 for
the life of the lineage. An implementation **must not**
change the `auth_profile` of a mandate while retaining
the mandate identity: a different authentication profile
is a different mandate — a new `mandate_id`, a new
lineage, `predecessor_digest` of zeros — authorized by
the approver as a new mandate under §3, never an
amendment under COV-MAN-03. The same rule applies to
`network_profile` and `interpretation_revision` in the
weaker form COV-MAN-03 already provides: either may
change only by amendment, which creates a new version
with a new digest and invalidates outstanding approvals;
neither may change silently under a retained digest,
because the digest is over the fields and any changed
field is a different digest by construction. The v0.4
draft's D2 sentence is superseded by this paragraph.

*Fixture consequence.* The companion fixtures file
recomputes the mandate: the `COVMAN2` block for
`mandate-1` is shown in full (584 bytes) and its SHA-256
is the `mandate_digest` every corrected fixture binds.
The v0.4 draft fixtures' labeled descriptive string
("COV-FIXTURE-V04 synthetic mandate …") is retired as a
fixture device: it demonstrated that digests differ,
which was never the property in question.

---

## 3. COV-V04-02 — Credential authority and lifecycle (corrects D3, D7; register in §11)

COV-ATH-04 established that the approver authorizes and
the operator records. It did not establish how either
party knows a registration authorization is genuine — and
a signature under the proposed key cannot establish it,
because key control is not identity. This section gives
credential registration an authority of its own.

**COV-ATH-05 (new; §3) — The credential-authority
record and the emergency authority.** Before any
operational credential is enrolled, the operator holds a
**credential-authority record** for the approver,
established at bootstrap and anchored in the evidence
record (§15). It names: the approver identity; the
**bootstrap basis** — how the approver's human authority
was independently authenticated at establishment (a
deployment fact, stated in the record; the framework
authenticates nothing at bootstrap because nothing yet
exists inside it to authenticate with, and the record
says so); the **enrollment authority** — who may
authorize enrollments, replacements, and revocations,
and through what independently authenticated channel;
and the **emergency-revocation authority** — a named
authority, independent of every approver credential,
empowered to record a revocation or a suspension of new
commitments, and the channel that authenticates it.
Rules:

1. No enrollment, replacement, or revocation is recorded
   except under an authorization the credential-authority
   record recognizes. An authorization that arrives only
   as a signature under the credential it concerns is
   **not** sufficient for its own enrollment (it is
   necessary evidence of possession, §COV-ENV-15, and
   nothing more).
2. The emergency-revocation authority's power is limited
   to stopping: it may revoke a credential and may
   suspend new commitments under a mandate. It cannot
   enroll a credential, authorize an approval, or amend
   any artifact. A compromise response **must not depend
   on possession of the compromised key**: where the
   approver's key is compromised or lost, the emergency
   authority — or the approver through the enrollment
   authority's independent channel — records the
   revocation, and no step of that path requires the
   compromised key to sign anything.
3. The bootstrap basis and both channels are reviewed at
   candidate qualification (COV-SGN-13, stage 3). This
   framework mandates **no custody vendor, hardware
   token, or storage form** (register OQ-29); it requires
   the documented authority-and-recovery model this
   section defines to exist **before operational
   credentials exist**. Explicitly non-operational test
   credentials — including publicly reproducible fixture
   keys — may be used under separately authorized offline
   scope, and **must never be enrolled as operational
   credentials** in any credential-of-record history.

**COV-ENV-15 (new; §8) — The credential lifecycle.** A
credential under the real-authentication profile passes
through exactly these states: **proposed** (a `COVCRED1`
block and its proof of possession presented for
enrollment), **active** (recorded in the
credential-of-record history, inside its validity
interval), **superseded** (replaced by a successor
credential), **revoked** (withdrawn, with no successor
implied). Superseded and revoked are **terminal**: a
terminal credential identity can never become active
again, by any path. The lifecycle rules:

1. **Identity permanence.** A `credential_ref`
   permanently identifies exactly one `COVCRED1` block.
   The history binds the reference to the block's digest
   at enrollment; a later entry presenting the same
   reference with a different block — different key,
   different approver, different algorithm — refuses at
   registration, and a history containing such an entry
   is defective (rule 6).
2. **Enrollment.** Enrollment of a proposed credential
   requires: (a) an enrollment authorization under
   COV-ATH-05; (b) **proof of possession** — a signature,
   by the proposed key, over the canonical enrollment
   payload, format identifier `COVCRED1-ENROLL` (line 1
   exactly `COVCRED1-ENROLL`; then, in fixed order,
   `credential_ref=<identifier>`,
   `credential_digest=<digest>`,
   `enrollment_ledger=<integer>`; LF-joined, no trailing
   LF), verified under the acceptance rule of COV-ENV-16;
   (c) the key-validation checks of COV-ENV-11 as amended
   below; and (d) the operator's recording of the block,
   its digest, and the validity interval's opening
   ledger. Possession without authorization enrolls
   nothing; authorization without possession enrolls
   nothing.
3. **Validity intervals.** Each history entry for a
   credential carries a half-open ledger interval
   `[effective_from, effective_until)`: the credential is
   the approver's credential of record at ledger *x* iff
   some entry's interval contains *x* and that entry is
   not closed before *x*. Supersession or revocation
   **appends a closure entry** fixing `effective_until`;
   an interval, once recorded, is never rewritten.
   Intervals of one approver's credentials are
   **non-overlapping and deterministic**: at any ledger,
   at most one credential of an approver is effective;
   a gap (no credential effective) is permitted and means
   no evidence under that approver verifies. Whether a
   credential was of record at a given ledger is a pure
   function of the history as recorded.
4. **Replacement.** Replacement is the enrollment of a
   new credential (a new reference, a new block — rule 1)
   together with the supersession of the old, authorized
   under COV-ATH-05: by the approver through the
   enrollment authority's channel, with the old
   credential's own signature admitted as supporting
   evidence where the old key is uncompromised, and
   **without** it where it is not. The successor's
   interval opens at or after the predecessor's closes;
   the two never overlap (rule 3).
5. **Revocation.** Revocation closes the credential's
   interval at its effective ledger and is recorded by
   the operator under an authorization from the approver
   (through the independent channel) or from the
   emergency-revocation authority. From the revocation
   ledger, decision-time validity fails for the
   credential (COV-ENV-07(7), unchanged) and evidence
   under it refuses. Revocation is not retroactive:
   commitments already durably made under a then-valid
   credential stand under §9/§11, exactly as COV-SGN-07(c)
   already provides for identity change at the signer.
6. **Defective history.** A history that violates rule 1,
   3, or 4 — a reference bound to two blocks, overlapping
   intervals, a reopened terminal identity — is defective
   as a whole: the boundary and the verifier refuse all
   evidence under the affected approver until the defect
   is resolved by an operator correction that is itself
   recorded as an appended entry (the defective entries
   are never edited in place). Doubt resolves to refusal
   (COV-I01).

**Amendment to COV-ENV-11 (D7).** The registration-time
key checks are strengthened and completed: the operator
must reject a proposed public key unless it (a) is a
canonical point encoding, (b) is not the identity point,
not a small-order point, and not a point outside the
prime-order subgroup (the membership policy of
COV-ENV-16 applies to credential keys exactly as to
signature points), and (c) is accompanied by the proof of
possession of COV-ENV-15 rule 2(b). A history entry
naming a key that fails any of these is defective, and
evidence under it refuses — the v0.4 draft's
small-order-only check is superseded by this paragraph.
The credential block's remaining form (COV-ENV-11) is
unchanged, and the credential digest continues to bind
approver, reference, algorithm, and key.

**Amendment to COV-ATH-04 (D3).** COV-ATH-04's
authorization is the authorization COV-ATH-05 defines:
approver-authorized through the credential-authority
record's channels, operator-recorded. Its last sentence
is unchanged in effect and now has its mechanism: a
credential appearing in the history without an
authorization traceable under the credential-authority
record is not a credential of record, and evidence under
it refuses (COV-A31, extended by COV-A34).

---

## 4. COV-V04-03 — `oath/1` is one calculation (corrects D4)

The v0.4 draft's positive fixture computed its binding as
SHA-256 of the credential digest's raw bytes followed by
the body, and called it `oath/1`. The Blood Oath protocol
— the maintained spell this framework's binding mechanism
names — computes a different value: its digest is the
transaction-ID form, SHA-512Half of the prefix
`0x54584E00` followed by the bound bytes, and its oath is
SHA-512Half of the ASCII text `OATH`, then those 32
digest bytes, then the approver-token bytes. Both
constructions cannot carry one identifier. **This
correction retains `oath/1` for the spell's actual
algorithm** — the review's stated preference, adopted
because the spell's input contract fits the framework's
use exactly: the spell binds a bare approver token to an
arbitrary byte string, and expressly makes no structural
judgment of the bytes bound ("the blob does not need to
decode as a transaction; any byte string binds"). The
canonical approval body is such a byte string, and the
credential digest's hex form is such a token.

**Exact application of `oath/1` in this framework
(normative).** The binding value in a COVART1 artifact
is:

```
digest  = SHA-512Half( 0x54584E00 ‖ body )
binding = SHA-512Half( "OATH" ‖ digest ‖ token )
```

where `body` is the canonical approval body's exact
bytes; `token` is the 64 lowercase hexadecimal characters
of the **credential digest** (COV-ENV-11), as ASCII bytes
— the credential's public identity in the history, so the
binding is computed under the public credential exactly
as D4 scoped, and a block re-homed to another approver,
reference, algorithm, or key (a different credential
digest) yields a different binding; `SHA-512Half` is the
first 32 bytes of SHA-512; and the value is carried in
the artifact as 64 lowercase hexadecimal characters.
This is the Blood Oath spell's construction (`xrpl.tx_id`
for the digest; the spell's own oath algorithm for the
binding — blood-oath chapter, SPELL.md §"The binding"),
with the framework's input mapping stated here: the
spell's blob is the canonical body; the spell's approver
token is the credential-digest hex. No other calculation
is `oath/1` in any profile.

**Disposition of the stand-in.** The SHA-256
concatenation used in the v0.3 and v0.4-draft fixture
files was a labeled fixture device — the v0.3 file named
it "the fixture's synthetic stand-in for the Oath
binding" — and it is **retired**. It was never the
specification's text: COV-ENV-02 defines the binding as
the Blood Oath construction ("Blood Oath (or its
successor) binds a credential to the exact canonical
body"), and the stand-in lived only in fixture files.
From this correction: the corrected fixtures file
computes the real construction (its Fixture 1 binding is
the spell's value, independently reproduced by the
cross-check against the spell's own published algorithm);
the v0.3 fixtures stand unedited as the synthetic
profile's accepted fixture record, their stand-in values
historical within that record; and any future fixture,
in either profile, that labels a value `oath/1` must
produce the construction above. One identifier, one
calculation, in both profiles, from this round forward.
COV-ENV-02's limitation is untouched: the binding —
however computed — establishes association only, never
authorization (D4's scoped note stands as written in the
v0.4 draft).

---

## 5. COV-V04-04 — One Ed25519 acceptance rule (corrects D6, D7)

RFC 8032 permits two verification equations, and a
framework that requires two implementations to reach
identical decisions cannot leave the choice to them.
This section pins the acceptance set.

**COV-ENV-16 (new; §8) — The `covsig/1` verification
acceptance rule, `COVSIG-VERIFY-1`.** Verification of a
`covsig/1` signature under this profile accepts **iff
every** step below succeeds, in this order; any failure
refuses, and no step falls back to a more permissive
form:

1. **Variant.** Pure Ed25519 exactly: the message is the
   `COVSIG1-SIGN` payload's exact bytes. The prehashed
   (Ed25519ph) and context (Ed25519ctx) variants are not
   this profile's algorithm; a signature produced under
   either is not verified by trying them.
2. **Public-key decoding.** The credential's public key
   `A` must decode canonically: its 32 bytes are the
   canonical encoding of a curve point (the encoded
   `y`-coordinate is less than the field prime `p`;
   a non-canonical encoding refuses).
3. **Public-key membership.** `A` must lie in the
   prime-order subgroup and must not be the identity
   point or any small-order point: `[L]A` is the identity
   and `A` is not itself the identity, where `L` is the
   prime group order. (Equivalently: `A` is one of the
   ordinary prime-order keys the profile admits, per the
   review's recommendation.)
4. **Signature form.** The signature is exactly 64 bytes:
   a point encoding `R` and a scalar `S`. `R` must decode
   canonically (step 2's rule applied to `R`) and must
   satisfy step 3's membership rule (prime-order, not
   identity, not small-order). `S` must satisfy
   `0 ≤ S < L` exactly; an `S` outside that range, or a
   signature of any other length, refuses.
5. **Equation.** With `k = SHA-512(R ‖ A ‖ M) mod L` over
   the exact encodings and the exact payload bytes `M`,
   the **strict, cofactorless** equation holds:
   `[S]B = R + [k]A`. The cofactor-multiplied equation is
   not an alternative acceptance path: an input the
   strict equation rejects is rejected, however any other
   formulation would treat it.
6. **Implementation rule.** A conforming implementation
   is a vetted Ed25519 implementation whose acceptance
   semantics are exactly steps 1–5 on every input. An
   implementation whose acceptance set differs on any
   input — a permissive decoder, a cofactored verifier
   without the membership checks, a variant fallback — is
   non-conformant for this profile, and evidence verified
   only under it is not verified.

The negative fixtures for this rule stand in the
companion file (its malformed-input set): noncanonical
signature scalar; invalid encoded public key; small-order
public key; noncanonical signature point; prohibited
subgroup input; wrong payload domain; wrong Ed25519
variant — each constructed for real, each refusing under
the rule above, each refusal independently reproduced by
the cross-check.

**COV-ATH-06 (new; §3) — The approver's tool shows what
it signs.** A signature establishes that the key signed
the exact payload; it does not establish that a human
inspected the approval. Therefore: the approver's
signing tool must present, before signing, the approval's
actual contents — at minimum the amount, the destination,
the network, the fee bound, the source, and the expiry —
**derived from the same canonical artifact it signs**
(the presented body whose digest the payload names),
never from a summary, a caller-supplied description, or
any second representation of the transaction. A tool
that signs a payload whose contents it did not derive
and display from the artifact itself does not satisfy
this requirement. This requirement is normative; its
verification belongs to operational qualification
(COV-SGN-13, stage 3), and it is flagged here, as the
review flagged it, as the human-authorization surface on
which the mechanism's real-world meaning depends.

---

## 6. COV-V04-05 — Issuance registration protects the original observation (corrects D8)

COV-ENV-12's four steps established the flow but not the
record's protection: nothing bound the returned signature
to the service's original request, and nothing stated
what a crash may and may not do. This section replaces
the flow with a state machine. (The review requires no
Tribunal change for this correction, and none is made:
the lifecycle semantics the model governs are untouched;
this is the registration record's own discipline.)

**COV-ENV-17 (new; §8) — The issuance-registration
lifecycle.** An issuance under `covsig/1` is a durable
record, the **issuance request**, passing through exactly
these states: **intent preserved** → **signature
received** → **registered**; or, from either earlier
state, **refused** (terminal, with its class recorded).
The approval service drives the transitions; no approval
exists under this profile except through them.

1. **Prepare and preserve intent.** The service obtains
   the issuance observation (COV-ENV-12 step 1,
   unchanged: its own fresh validated observation under
   COV-POL-23), constructs the signing payload, and —
   **before the payload is presented for signing** —
   durably records the issuance request: the payload's
   exact bytes (identified by their SHA-256), the
   envelope digest, the credential identity (reference
   and credential digest), and the issuance observation.
   This preserved intent is the **first authoritative
   issuance observation** for the approval, and it cannot
   be replaced: a later observation, however fresh, is a
   different issuance and requires a different approval.
2. **Receive and verify.** On receipt of a signature, the
   service verifies it against the **preserved** payload
   — byte-for-byte the payload the intent records — under
   the credential the intent names and the rule of
   COV-ENV-16. A signature over any other payload (a
   different issuance observation, a different envelope,
   a reconstructed-from-memory payload) does not complete
   this request; it is not an error in the signature, it
   is a signature for something else.
3. **Complete registration.** On successful verification
   the service completes the registration **under the
   existing issuance identity**: the registration is the
   intent record, completed — same payload, same envelope
   digest, same credential identity, same issuance
   observation — with the evidence block appended.
   Registration creates no new observation and restates
   none.
4. **Normative properties.** (a) The first authoritative
   issuance observation cannot be replaced. (b) Duplicate
   registration is **idempotent**: completing the same
   request twice, with the same signature, yields the
   same single registration; the second completion is a
   no-op, not a second record. (c) A different payload
   cannot complete an existing issuance request.
   (d) A crash — at any point — cannot create a fresh
   issuance observation for an existing approval:
   recovery resumes from the preserved intent exactly as
   recorded, and an intent that cannot be recovered
   leaves the approval unregistered (it does not exist;
   COV-ENV-12's missing-registration refusal is its
   decision-time form). (e) Delayed completion does not
   reset the age clock: approval age is measured from the
   preserved issuance observation whenever completion
   occurs. (f) Credential validity is checked against
   **both** contexts: the credential must have been of
   record at the issuance observation (COV-ENV-15's
   intervals) and must be of record at the decision
   ledger (COV-ENV-07(7)); either failure refuses.
   (g) The verifier can reconstruct the original
   registered issuance request and its conclusion: the
   intent record, its completion (or refusal), and the
   evidence block are all in the verification package's
   durable set (COV-EVD-08), so the registration the
   boundary relied on is the registration the verifier
   replays.

**Amendment to COV-ENV-12 (D8).** COV-ENV-12's four steps
stand as the flow's summary; its step 3 is corrected to
read: the approval service records the issuance **by
completing the preserved issuance request under
COV-ENV-17**, before the approval is presented for any
decision. Step 4 (decision-time existence and agreement)
is unchanged, and agreement now has a definite object:
the preserved intent and its completion. The v0.4 draft
fixtures 7 and 8 (missing registration; registration
mismatch) stand; the corrected fixtures add the
conflicting-completion case the lifecycle makes
necessary.

---

## 7. COV-V04-06 — The signer authenticates the commitment and controls release (corrects D13)

This is the review's most consequential finding, and the
correction treats it at that weight. COV-SGN-05 required
the commit record and a matching digest; a digest match
establishes that a transaction matches a *presented*
record, not that the record is genuine. And COV-SGN-06's
ordering — an output record anchored "before the
operation may proceed" — conflated producing a signature
with releasing it. Both are corrected here.

**COV-SGN-10 (new; §9) — Authenticated commitment.** The
signing component accepts a durable authorization commit
record as work only after authenticating the record
itself against its accepted authority source — the
evidence anchor (§15) and the durable commitment record
as anchored — never by the record's origin: a record
arriving from the expected service is checked exactly as
any other. The authenticated commitment must establish,
at minimum:

| Property | Establishes |
|---|---|
| Operation identity (envelope digest and nonce) | This work is one specific granted operation, and no other execution permission can be created from it |
| Envelope and mandate identity (envelope digest; mandate digest at its `COVMAN2` version) | The authority under which the operation was granted |
| Policy revision (policy digest) | The restrictions the decision applied |
| Finalized transaction digest (Annex TXN-A) | The exact approved transaction |
| Signing identity and mode (signing identity reference; `signature_mode`) | The only signer and mode permitted to complete it |
| Network and execution profile (network profile; auth profile) | The only environment in which completion is permitted |
| Durable commitment sequence (the commit record's sequence/identity in the durable record) | That this record is the authoritative commitment state for the operation, not a copy, a predecessor, or a fabrication |
| Evidence-anchor reference (the anchor position at which the commitment was recorded) | The recorded commitment history against which authenticity is checked |

Authentication is mechanical: the signer re-derives the
commit record's digest, requires it to equal the
anchored commitment digest for that operation identity,
requires the record's contents to satisfy the table
above, and requires the commitment to be **current** —
not overtaken, at the signer's own observation, by a
later anchored state for the same operation (a stop, a
revocation, a settlement). A record that fails any check
refuses under COV-SGN-07 as amended below: a record with
no anchored counterpart is **no-commitment** (a); a
record whose contents disagree with its anchored digest
is **commitment-mismatch** (b); a record that was genuine
but is no longer current is refused under
**identity-not-current** (c)'s rule, extended here to
commitment currency — the commitment stands in the
record; the signer simply may not complete it, and the
operation resolves under §11, never by proceeding on a
stale record or a substituted signing configuration.

**COV-SGN-11 (new; §9) — Production is not release.**
Signature production and signature release are separate
acts, separately gated. For each authenticated work item
the signing component proceeds in exactly this order:

1. **Authenticate** the durable commitment (COV-SGN-10).
2. **Record signing intent and claim the operation**: an
   anchored record naming the operation identity, the
   commitment digest, and the claiming component — before
   any signature exists. The claim is the operation's
   only production right; a second claim for the same
   operation is a duplicate delivery (COV-SGN-12), not a
   second right.
3. **Produce** the signature inside isolated custody.
   Until step 5 the signed output is **inaccessible to
   every external caller** — no interface returns it, no
   log carries it, no other component can read it.
4. **Persist and anchor the signed-output identity**: the
   exact signed representation is written to protected
   durable storage inside custody, and an output record —
   the COV-SGN-06 record, carrying the operation identity,
   the commitment digest, and the **network transaction
   ID** of Annex TXN-A (the signed output's identity) —
   is appended to the evidence record and anchored
   (COV-EVD-09).
5. **Release**: only on anchor success, the exact signed
   output whose identity was anchored is released through
   the permitted submission path — those bytes and no
   others.

On **anchor failure** at step 4, the output is
**withheld**: it is not released, the operation retains
its committed state, and recovery proceeds under
COV-SGN-12. This separation preserves the commitment
boundary of COV-SGN-01: production creates no approval
consumption (the commitment already consumed the
approval, once, at the boundary), and release creates no
second consumption event. COV-SGN-06 is amended
accordingly: its output record is the step-4 record of
this section, and its "before the operation may proceed"
is the release gate of step 5. COV-SGN-07(d) is likewise
clarified: evidence-unavailable refuses **release**, and
production that cannot be persisted under step 4 does
not proceed to a releasable state at all.

**COV-SGN-12 (new; §9) — Signer recovery.** The signer
recovers interrupted work under exactly these rules:

| Interruption | Required behavior |
|---|---|
| Before signing intent is durable | No signature is produced and none is released; the operation is unclaimed and may be presented again as new work |
| After intent, before signature production | Resume or reconcile the existing operation under its recorded claim; no new claim, no new operation |
| After production, before anchoring | Withhold the output; anchor the retained output's identity when the anchor is again available, then release under COV-SGN-11 step 5 if the commitment is still current |
| After anchoring, before release | Release only the recorded output — the exact bytes whose identity was anchored — and only if release is still permitted (commitment current, operation unsettled) |
| After release, with uncertain submission | Preserve the exposure and reconcile the **same** operation under §11; the signed output is a matter of record and is never re-created |
| Duplicate work delivery | No new execution permission: the delivery joins the existing operation (its claim, its output, its state) and changes none of them |

Where the exact signed representation is retained in
protected durable storage, recovery is idempotent over
it: the same bytes, the same identity, the same release
decision. Where the component **cannot establish whether
an output escaped** — retention lost before anchoring,
with escape neither provable nor disprovable — it must
**preserve the uncertainty**: the operation is recorded
unresolved, no different signed artifact is automatically
generated, and nothing is treated as a new authorization.
Resolution proceeds only through §11's reconciliation
against ledger evidence. Re-production of a signature
over the same commitment is permitted only where the
containment record establishes that the prior output
never left custody; for a deterministic signature scheme
the re-produced output is in any case the identical
bytes, under the same operation identity — a continuation
of the operation, never a new authorization. And, stated
for completeness against COV-SGN-08: the signing
component exposes **no general-purpose signing endpoint**
— to the principal, to other components, or to the
operator. Its only input is an authenticated commitment
under COV-SGN-10; its only output is a release under
COV-SGN-11.

---

## 8. COV-V04-07 — Annex TXN-A: representations, signing, settlement correlation (corrects D15; extends D13)

The v0.4 draft deferred the byte-level codec annex and
named `covtxsyn/1` a non-inherited stand-in; both stand.
What was missing is the normative bridge between the
representations. This annex is that bridge. It does not
reproduce the network's serialization definitions
(COV-TXN-01 already adopts them by reference); it fixes
the five representations, the deterministic
transformations among them, and the correlation by which
settlement finds its approval.

**The five representations.**

| # | Representation | Definition |
|---|---|---|
| R1 | Approved finalized transaction | The network's canonical binary serialization of the transaction with every economic field final (COV-TXN-03), `SigningPubKey` present and equal to the mandate's authorized signing public key, and `TxnSignature` absent |
| R2 | Approval transaction digest | `tx_id` (envelope field 10): **SHA-512Half of the TXN domain prefix `0x54584E00` followed by R1** — the network's transaction-ID *form*, applied to the finalized unsigned representation |
| R3 | Network signing payload | The STX domain prefix `0x53545800` followed by R1 — the exact bytes the network's signing rule covers. The account signature is produced over this payload itself: for an Ed25519 account key, the signing algorithm's input is the payload bytes (Ed25519's internal hashing is part of the algorithm; no digest of the payload is substituted as the signed input). The payload's SHA-512Half is the signed input only for an ECDSA account key under the network's rule; elsewhere in this framework it serves as a record digest of the payload, never as an Ed25519 signing input |
| R4 | Final signed representation | The canonical serialization of the transaction with `TxnSignature` inserted — identical to R1 in every field except the presence of `TxnSignature` |
| R5 | Network transaction ID | SHA-512Half of the TXN domain prefix `0x54584E00` followed by R4 — the ledger's identifier for the submitted transaction |

**COV-TXN-06 (new; §7) — The representation chain.** The
transformations R1 → R5 are deterministic and are the
only permitted path from approval to submission:

1. `tx_id` names R2 and nothing else. It is a digest of
   the **unsigned finalized** representation under the
   TXN form; it is not, and must never be presented as,
   the network transaction ID (R5) of any signed
   transaction. (Clarity, per the review: implementations
   must name the R2 value distinctly in their internals —
   `approved_tx_digest` is this framework's recommended
   internal name — while the wire field remains `tx_id`,
   its normative meaning fixed by this annex.)
2. The authorized public key enters at R1: the finalized
   representation is not final until `SigningPubKey`
   carries the mandate's authorized signing key, and the
   approval binds the representation **with** that key in
   place. A signing payload constructed over a
   representation naming any other key is not this
   approval's payload.
3. **No modification or autofill at signing.** The
   signing step adds exactly one field, `TxnSignature`,
   to R1 to produce R4. It must not alter, populate, or
   default any other field — fee, sequence,
   last-ledger bound, amount, destination, tag state are
   final at approval (COV-TXN-03) and are not the
   signer's to complete. A component that autofills has
   signed a different transaction from the approved one.
4. **Independent field preservation.** Before release
   (COV-SGN-11 step 5) and again at verification
   (COV-TXN-07), the final signed representation is
   confirmed against the approval: R4 with `TxnSignature`
   removed re-serializes, under the trusted codec, to
   exactly R1. Any additional, missing, or altered field
   fails the confirmation and the output is withheld (or,
   if already submitted, the settlement correlation of
   COV-TXN-07 fails and the operation resolves as a
   framework defect, never as an approved execution).
5. The codec that produces these representations is the
   trusted codec of §14, named by digest in the release
   manifest together with the **definitions revision** it
   implements; COV-A33 as extended (§10) tests this
   chain, not merely byte output.

**COV-TXN-07 (new; §7) — Settlement correlation.** The
signer's output record (COV-SGN-11 step 4) records the
pair (R2, R5): the approval transaction digest and the
actual signed transaction's network ID. Settlement (§11)
correlates by R5 — the ledger lookup key — and attributes
the settled operation to its approval by R2; the
verification package carries both, and the verifier
recomputes R2 from the presented approval and R5 from
the presented signed representation and requires the
recorded pair to match its recomputation. A settlement
whose R5 is recorded against a different R2, or whose R4
fails COV-TXN-06 rule 4, does not settle an approved
operation. The v0.3 and v0.4-draft fixture files' labeled
synthetic `tx_id` strings are fixture devices of the
synthetic era, superseded for the real profile by R2's
definition here; the corrected fixtures carry a worked
example of the full chain (their transformation case),
computed under the network's own codec rules and checked
against the network library's transaction identifier.

---

## 9. COV-V04-08 — Staged authorization (corrects D14)

COV-SGN-09 made a trusted manifest and completed
acceptance evidence preconditions of the phase that
*builds* a signer — evidence that can only exist after
the building it gated. The principle was right; the
sequencing was circular. It is replaced by stages.

**COV-SGN-13 (new; §9) — Authorization stages.**
Authority under this framework is granted per stage, and
no stage's grant implies any later stage's:

| Stage | Preconditions | Permitted scope |
|---|---|---|
| 1. Specification adoption | The corrected draft, and Mike's exact-byte acceptance of it | Adopt the design requirements as the governing specification |
| 2. Implementation release | Explicit human authorization naming the phase and its bounded scope | Construct an **offline candidate** using **non-operational credentials** only |
| 3. Candidate qualification | A pinned release manifest (COV-EXE-01, COV-EXE-05), complete relevant acceptance evidence (§10), and independent review | Evaluate the exact implementation the manifest names |
| 4. Testnet signing activation | A separate human authorization; approved custody (COV-ATH-05's model, OQ-29 resolved for the deployment); live-endpoint evidence (including the freshness-qualification obligation carried from GATE-0 closure); and completed stage 3 | Restricted execution on designated **disposable testnet accounts** only |
| 5. Mainnet activation | A separate specification, qualification, and human authorization | **Currently excluded** — no stage-4 success argues for it |

Two rules are stated expressly, because the conflation
they prevent is the finding: **a build authorization
(stage 2) provides no authority to sign against any live
account; and a passing offline suite (stages 2–3)
provides no authority to activate a signing service
(stage 4).** COV-SGN-09's three preconditions are not
discarded — they are distributed to the stages where
they belong: Mike's authorization gates stages 2 and 4
separately; the trusted manifest is stage 3's object;
the acceptance evidence is stage 3's input and stage 4's
precondition. COV-SGN-09 is superseded in its gate form
by this section; its sentence — adoption of this
revision does not authorize building or operating a
signing component — stands without qualification, and
under the ladder it now has its precise form: adoption
is stage 1, and stage 1 permits nothing but adoption.

---

## 10. Acceptance additions (corrects D17)

The v0.4 draft's groups COV-A25..A32 stand. COV-A33 is
extended, and eight groups are added, binding on any
candidate implementation of the real-authentication
profile and on the acceptance of any future
execution-capable phase. The concrete cases stand in the
companion file
([COVENANT-APPROVAL-FIXTURES-v0.4-CORRECTED-DRAFT.md](COVENANT-APPROVAL-FIXTURES-v0.4-CORRECTED-DRAFT.md)),
which supersedes the v0.4 draft fixtures for the real
profile (the v0.4 draft fixtures stand unedited as the
record of the uncorrected draft).

**COV-A33 (extended) — Codec and transformation
evidence.** A candidate implementation of an
execution-capable profile must (a) reproduce byte-exact
transaction digests for the profile's published
transaction fixtures under the real §7 codec named in its
release manifest, **and** (b) demonstrate the Annex TXN-A
relationships on those fixtures: the approval digest (R2)
computed over the finalized unsigned representation; the
signing payload (R3) constructed with the authorized
`SigningPubKey` in place; the final signed
representation (R4) differing from R1 in `TxnSignature`
only; the network transaction ID (R5) recomputed from R4
and matching the network's own identifier; and the
settlement pair (R2, R5) recorded. Byte-exact output
without the relationships does not pass this group; a
candidate whose digests derive from `covtxsyn/1` or any
labeled-string stand-in fails it by construction.

| ID | Case | Expected |
|---|---|---|
| COV-A34 | Credential enrollment — an enrollment presented without an authorization the credential-authority record recognizes; an enrollment whose proof of possession does not verify under the proposed key (COV-ENV-16); an enrollment whose key fails COV-ENV-11 as amended | Refuse at registration; the credential never becomes of record, and later evidence under it refuses (COV-A31) |
| COV-A35 | Credential replacement — a registration reusing a retired credential reference (with any block); a successor interval overlapping its predecessor's; an attempt to reactivate a superseded or revoked identity | Refuse at registration; a history containing such an entry is defective and all evidence under the approver refuses (COV-ENV-15) |
| COV-A36 | Cryptographic encoding — the malformed-input set of COV-ENV-16: noncanonical scalar, invalid encoded public key, small-order public key, noncanonical signature point, prohibited subgroup input, wrong payload domain, wrong Ed25519 variant | Refuse in every case, at the step COV-ENV-16 orders; no fallback variant or decoder is tried |
| COV-A37 | Issuance lifecycle — concurrent registration of one request; delayed completion; crash between intent preservation and completion; a conflicting completion (a signature over a different payload presented against a preserved intent) | One registration, from the preserved intent, age measured from the preserved observation; conflicting completion refuses and the original stands (COV-ENV-17) |
| COV-A38 | Commitment provenance at the signer — a fabricated commitment record (no anchored counterpart); a stale record (genuine, no longer current); a record whose signing configuration is substituted against its anchored digest | Refuse (COV-SGN-10 with COV-SGN-07(a)/(b)/(c)); the signer never proceeds on origin, familiarity, or a digest it did not re-derive |
| COV-A39 | Signer recovery — duplicate work delivery, and interruption at each durable boundary of COV-SGN-11 (before intent; after intent; after production before anchoring; after anchoring before release; after release with uncertain submission) | The behavior of COV-SGN-12's table, case for case; no new execution permission arises from any recovery path |
| COV-A40 | Output containment — anchor failure after private signature production; loss of the retained output before anchoring with escape indeterminate | Output withheld; on anchor recovery, release of the recorded output only; on indeterminate escape, the uncertainty is preserved and no different signed artifact is generated (COV-SGN-11, COV-SGN-12) |
| COV-A41 | Emergency authority — during a credential compromise: revocation recorded by the independent emergency authority, without the compromised key; the compromised key's own attempt to enroll a successor or to block the revocation | The revocation takes effect at its recorded ledger and evidence under the compromised credential refuses from it; the compromised key authorizes nothing, including its own rescue (COV-ATH-05, COV-ENV-15) |

**The acceptance matrix.** The review's ten families,
mapped to the groups and concrete cases that cover them.
Every case has identifiable inputs, an expected decision,
and an independently checkable outcome; the approval
fixtures are numbered in the corrected fixtures file
(F1–F22), the signer and transformation cases are its
scenario set (S1–S6), and the v0.4 draft fixtures are
cited where they stand uncorrected.

| Family (Astra §4) | Groups | Concrete cases |
|---|---|---|
| Credential enrollment | COV-A34 | Corrected F19 (possession by the wrong key); COV-ENV-15 rule 2 (missing authorization — stated case) |
| Credential replacement | COV-A35 | Corrected F20 (reused reference; overlapping validity; retired-identity restoration) |
| Cryptographic encoding | COV-A36 | Corrected F12–F18 (the seven malformed inputs) |
| Issuance lifecycle | COV-A37, COV-A30 | Corrected F8, F9 (missing; mismatch), F21 (conflicting completion; delayed completion; crash recovery as stated cases) |
| Profile isolation | COV-A28 | Corrected F6 (synthetic under real) and F7 (real under synthetic) — **both directions are required cases**; a decision on wrong-profile evidence verifies INVALID (COV-EVD-13) |
| Commitment provenance | COV-A38 | Corrected S1 (fabricated record), S2 (stale record), S3 (substituted signing configuration) |
| Signer recovery | COV-A39 | Corrected S5 (duplicate delivery) and S4 (interruption at the anchoring boundary); the remaining boundaries as COV-SGN-12 stated cases |
| Output containment | COV-A40 | Corrected S4 (anchor failure after private production) |
| Transaction transformation | COV-A33 (extended) | Corrected S6 (the worked representation chain, computed under the network codec and checked against the network library's identifier) |
| Emergency authority | COV-A41 | Corrected F22 (revocation through the independent authority during compromise) |

The mechanism families of the v0.4 draft (COV-A25..A32)
are covered by corrected F2, F3, F4, F5, F10, F11 and
v0.4-draft fixtures as cited there; the lifecycle
properties they rely on are unchanged.

---

## 11. Register — updated and continued (corrects D18)

Entries OQ-01..OQ-28 stand as v0.3 states them. The
v0.4 draft's OQ-31, OQ-32, OQ-33, OQ-37 stand as written.
The following entries are updated or resolved per the
review's §5 rulings, and the six further decisions the
review requires are registered as dispositions.

| ID | Question | Disposition |
|---|---|---|
| OQ-29 | Approver-key custody (updated) | **Open for operational deployment** — no custody form is approved, and none may be chosen before the deployment's authority-and-recovery model exists (COV-ATH-05). **Expressly permitted:** isolated, explicitly non-operational test credentials — including publicly reproducible fixture keys — for authorized offline implementation (COV-SGN-13 stage 2); such keys must never be enrolled as operational credentials. The parallel signer-key rule is COV-SGN-08's. |
| OQ-30 | XRPL account key reuse (resolved as a rule) | **Resolved: prohibited in the first profile.** `real-1` credentials are purpose-specific approval credentials; the approver's credential must not be, and must not reuse the keypair of, any XRPL account key (superseding the v0.4 draft's permissive note in its §2.3). Covenant approval and ledger signing are distinct authorities and hold distinct key material. Any broader credential-reuse design is a future profile question, not a deployment choice. |
| OQ-34 | Key loss and compromise (updated) | Loss and compromise are handled by the lifecycle of COV-ENV-15 and the authority of COV-ATH-05: supersession or revocation recorded through the independent channels; **no step requires the lost or compromised key**; no in-framework key *recovery* exists or may be improvised. The v0.4 draft's text stands as amended by §§3 of this correction. |
| OQ-35 | Codec annex (resolved) | **Resolved by Annex TXN-A (§8).** The short normative annex the review requires — representations, digest algorithm and domain, permitted signing transformation, signed-output verification, settlement correlation, trusted codec and definitions revision — is §8 of this correction. The byte-level serialization definitions themselves remain the network's, adopted by reference (COV-TXN-01); COV-A33 as extended requires the relationship evidence. |
| OQ-36 | Demonstration profile (updated) | Unchanged in bounds and shape (§16.4 of v0.3). Its authorization path is now COV-SGN-13's ladder: the demonstration is a stage-4 act, requiring stages 1–3 complete and its own stage-4 authorization. The v0.4 draft's reference to COV-SGN-09's three preconditions is read through COV-SGN-13. |
| OQ-38 | Initial credential-authority bootstrap | **Disposition of COV-V04-02:** decided by COV-ATH-05. The credential-authority record is established by the operator from the approver's independently authenticated human authority, with the bootstrap basis stated in the record and anchored in the evidence record. Default: **no authority record, no enrollment** — the absence of a bootstrap refuses every registration under it. The record's own establishment is a deployment fact reviewed at stage-3 qualification; the framework does not pretend to authenticate it from inside. |
| OQ-39 | Independent emergency-revocation authority | **Disposition of COV-V04-02:** decided by COV-ATH-05. A named authority, independent of every approver credential, holds stop-only power (revoke; suspend new commitments), authenticated through its own channel named in the credential-authority record. Default: an emergency action from any other source — including the compromised credential itself — is not recorded and effects nothing. |
| OQ-40 | Exact Ed25519 verification acceptance semantics | **Disposition of COV-V04-04: RESOLVED** by COV-ENV-16 (`COVSIG-VERIFY-1`). Any change to the pinned rule is a specification revision; no implementation may widen the acceptance set locally. |
| OQ-41 | Immutable issuance-registration lifecycle | **Disposition of COV-V04-05: RESOLVED** by COV-ENV-17. The preserved-intent state machine is the registration contract; a registration that did not pass through it does not exist. |
| OQ-42 | Signer work authentication and recovery | **Disposition of COV-V04-06:** decided, as specification, by COV-SGN-10 and COV-SGN-12. Implementation of either remains unauthorized (COV-SGN-13 stages); the disposition settles the contract a future candidate will be qualified against, and nothing else. |
| OQ-43 | Signed-output containment and release | **Disposition of COV-V04-06: RESOLVED** by COV-SGN-11. Production and release are separate acts; an output that was not anchored was not released, and an output whose escape is indeterminate preserves the uncertainty (COV-SGN-12). |

The register's discipline is unchanged: every default
refuses or restricts; no disposition above expands
execution authority; the dispositions of findings are
specification decisions, and each names the stage at
which anything it describes could first be built or
operated — which is never this document.

---

## Annex B — Traceability: the review's required closure evidence

| Finding | Required closure evidence (Astra §8) | Where supplied |
|---|---|---|
| COV-V04-01 | Exact mandate profile-binding definition | §2 (COV-MAN-04; corrected fixtures, shared context and F1) |
| COV-V04-02 | Credential enrollment, replacement, immutable identity and revocation contract | §3 (COV-ENV-15, COV-ATH-05; COV-ENV-11 amended); register OQ-38, OQ-39 |
| COV-V04-03 | One normative binding calculation per mechanism identifier and matching fixture | §4 (the spell's construction, exactly applied); corrected F1 |
| COV-V04-04 | Exact Ed25519 accepted-input definition and negative fixtures | §5 (COV-ENV-16, COV-ATH-06); corrected F12–F18 |
| COV-V04-05 | Immutable issuance-registration and recovery contract | §6 (COV-ENV-17; COV-ENV-12 amended); corrected F21 |
| COV-V04-06 | Authenticated commitment, contained signature production, anchored release and idempotent recovery | §7 (COV-SGN-10, COV-SGN-11, COV-SGN-12); corrected S1–S5 |
| COV-V04-07 | Normative representation, signing and settlement correlation annex | §8 (Annex TXN-A: COV-TXN-06, COV-TXN-07); COV-A33 extended; corrected S6 |
| COV-V04-08 | Separate build, qualification and activation authorities | §9 (COV-SGN-13) |
| (D17) | The corresponding acceptance matrix | §10 |
| (D18) | The updated register | §11 |

**Decisions this correction does not take** (named, per
the drafting rule): adoption of the corrected revision
(Mike's, on exact bytes, after Astra's correction
review); the `interpretation_revision` identifier's final
form (the fixtures use `covspec/0.4.1`; the identifier is
the court's to settle at adoption, its *binding* is what
COV-MAN-04 requires); approver-key and signer-key custody
(OQ-29, open); whether any stage beyond stage 1 is ever
authorized (COV-SGN-13). One judgment call is flagged
for the reviewer in the courier: the §4 input mapping
that carries the spell's approver token as the credential
digest's hex form — the construction is the spell's
unchanged; the mapping is this framework's, and it is
the round's one place where a choice among faithful
readings had to be made and named.

*End of specification v0.4, CORRECTED DRAFT — not
accepted, not adopted; authorizes nothing.*
