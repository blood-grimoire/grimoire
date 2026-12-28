# Blood Covenant — Framework Specification v0.4 (DRAFT)

**Status:** DRAFT — **NOT ACCEPTED, NOT ADOPTED.** This
revision has not been accepted by Mike under G0-15 or any
successor acceptance, and it has not been adopted by the
court. It is a drafting artifact, prepared for Astra's
review and Mike's later decision, and it changes no
standing authority. **Nothing in this document authorizes
implementation of anything.** In particular it does not
authorize: building or operating an execution-capable
signing component; live signing authority on any network,
testnet included; any transaction on any network; any
change to the Phase 1 implementation
(`blood-grimoire/covenant-framework` @ `80eb806`); or any
MCP authorization. Those remain NOT AUTHORIZED, exactly as
Astra's closure review #3 recorded them. Acceptance of
this revision, if it ever occurs, is a separate human
decision on its exact bytes, and — as §5 of this draft
states in normative text (COV-SGN-09) — even acceptance
would not by itself authorize building or operating a
signing component.

**Authority and basis:** drafted under Mike's
authorization of 2026-12-28 ("approve next steps"), given
against the report of the completed Phase 1 implementation
whose stated next step was that a real authentication
mechanism requires a new specification revision. The basis
chain stands: specification v0.3
([COVENANT-FRAMEWORK-SPEC-v0.3.md](COVENANT-FRAMEWORK-SPEC-v0.3.md)
@ book `4e0019a`, 107,947 bytes, sha256
`67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f`),
accepted by Mike and closed at GATE-0 by Astra's closure
review #3 (15 of 15; filed @ book `9a52ab5`); and the
Phase 1 implementation and its results record
(`blood-grimoire/covenant-framework` @ `80eb806`; book
record
[COVENANT-IMPLEMENTATION-RELEASE-2026-12-28.md](COVENANT-IMPLEMENTATION-RELEASE-2026-12-28.md)
@ book `ac16546`, addendum @ `ad4d600`). Revisions v0.1,
v0.2, and v0.3 stand byte-identical and unedited, as do
their fixtures.

**Why this revision exists.** GATE-0 closed on a
constraint Astra welded to the closure, and this draft
quotes it in substance because the whole revision is its
consequence: *covauth/1 is accepted solely as a synthetic
specification and test provider; a synthetic attestation
is a deterministic function of a nonsecret credential
digest, provides no proof of possession and no proof of
human authorization, and must never provide authority to
an actual transaction-signing component, including on
testnet; an implementation must physically separate
synthetic providers from execution-capable providers —
merely marking a provider as synthetic in an interface
would be insufficient containment.* COV-ENV-08 of v0.3
states the same mandate from inside the specification: a
deployment substitutes a real authentication mechanism
**only by a specification revision** that preserves every
point of the COV-ENV-07 contract. This draft is that
revision. It specifies the real mechanism; it builds
nothing.

**Document form — a delta document.** This revision is a
**delta**: it specifies only what changes from v0.3. Every
v0.3 provision not expressly amended in §1's change table
stands unchanged and governs with its v0.3 text — the
invariants COV-I01..I10, the lifecycle and commitment
semantics of §9 as repaired, the accounting and settlement
tables of §§10–11, the persistence rules of §13, the
evidence contract of §15, and the acceptance battery of
§16 except as §7 of this draft extends it. Where this
draft amends a v0.3 requirement, it gives the amendment as
a new numbered requirement or an expressly scoped note, so
that the delta is reviewable without reconstructing text.
If this draft is ever accepted, the governing specification
is v0.3 as amended by the accepted delta; a consolidated
restatement is a later editorial act, not a substitute for
acceptance of these bytes.

**Reading rules.** As v0.3: "must" and "must not" are
normative. New requirements continue the v0.3 numbering:
`COV-ATH-04`, `COV-ARC-05`, `COV-ENV-10..14`,
`COV-SGN-05..09`, `COV-EXE-05`, `COV-EVD-13`, acceptance
groups `COV-A25..A33`, register entries `OQ-29..OQ-37`.
No v0.3 identifier is reused with a different meaning, and
no v0.3 requirement is renumbered.

---

## 1. Change table — every delta from v0.3

The complete set of changes this draft makes. A v0.3
section or requirement not listed here is unchanged.

| # | v0.3 location | Change | Why | Touches |
|---|---|---|---|---|
| D1 | §6.1 (profile) | A second profile is defined: the **real-authentication profile**, identifier `real-1`, differing from the v0.3 profile (`synthetic-1`) in exactly one dimension — the approval-authentication provider is `covsig/1` (§3 of this draft) in place of `covauth/1`. Every other profile dimension is identical. | The mechanism is a profile property (§8, COV-ENV-07(2)); a new provider therefore arrives as a new profile, never as a silent substitution under an existing mandate. | COV-ENV-14; fixtures (companion file) |
| D2 | §5 / COV-MAN-01 | Clarifying amendment: the mandate's profile identifier binds the profile *including its authentication provider*; moving a mandate lineage from one profile to another is an amendment under COV-MAN-03 creating a new mandate version, and invalidates outstanding approvals (§17(5) applies by analogy and is stated here expressly). | Prevents a synthetic-profile mandate from being re-pointed at the real provider — or the reverse — without a fresh approver-authorized artifact. | COV-ENV-14 |
| D3 | §3 | New COV-ATH-04: registration of a real approver credential is an approver-authorized, operator-recorded act; the boundary and the verifier only read the credential-of-record history. | The real credential is a public key in an operator record (COV-ENV-11); its provenance needs the same one-way authority flow as mandate creation (COV-ATH-01). | COV-ENV-11 |
| D4 | §8 / COV-ENV-02 | Scoped note: under `covsig/1` the binding is computed under the approver's **public** credential as named in the credential-of-record history. The binding's established meaning is unchanged — it establishes that the credential was applied to this representation, and nothing more (COV-ENV-02). Possession is established solely by the COV-ENV-10 signature evidence. | With an asymmetric credential, the credential a verifier can hold is the public key; the two-step structure of COV-ENV-05 survives only if step (a) is explicit about which credential form it uses. | Fixtures 1–3 |
| D5 | §8 / COV-ENV-05 | Scoped note: step (b) is instantiated for the real-authentication profile by COV-ENV-10 (`covsig/1`). Steps (a) and (b) both remain required; the failure of either remains a refusal (COV-A02). | Carries the v0.3 two-step rule onto the real provider without weakening it. | COV-A25 |
| D6 | §8 | New COV-ENV-10: the `covsig/1` provider — evidence format `COVSIG1`, signing payload `COVSIG1-SIGN`, the closed algorithm set, signature and key encodings. | The real mechanism itself — the subject of this revision. | Fixtures 1–3, 9, 10; COV-A25..A33 |
| D7 | §8 | New COV-ENV-11: the real credential of record — the `COVCRED1` credential block, its digest, the history entry's contents, registration-time key checks. | COV-ENV-07(6) fixes the history's role; the real profile must fix what a credential *is* in it: a public key, not a digest of a secret. | Fixtures 1, 5, 9 |
| D8 | §8 | New COV-ENV-12: issuance under `covsig/1` — the registration flow and the rule that the signed issuance observation and the provider's issuance record must agree. | Preserves COV-ENV-08's central property — issuance is never an unauthenticated caller assertion — when the attestation is a signature the provider cannot produce. | Fixtures 7, 8; COV-A30 |
| D9 | §8 | New COV-ENV-13: decision-time checks under `covsig/1`, including the **express amendment** of the decision-context rule: `covsig/1` evidence carries no `attested_ledger`, and COV-ENV-07(8)'s "attested for a different decision context" defect is discharged for this provider by the envelope expiry, the approval-age rule, the nonce rule, and COV-POL-23 — stated here so the change is judged, not smuggled. | A human-held private key signs once, at issuance; it cannot attest a future commitment ledger. The synthetic provider could produce decision-time attestations only because its credential is nonsecret. The amendment names the substitute controls rather than pretending the field survives. | Fixtures 1, 4; flagged to Astra in the courier |
| D10 | §8 | New COV-ENV-14: profile/mechanism binding and cross-profile refusal — an artifact naming any authentication mechanism other than its mandate profile's refuses at mechanism selection, before any evidence is interpreted; the rule is symmetric (synthetic under real, real under synthetic). | Physical separation carried into the artifact layer: cross-acceptance must be a verification failure by construction, not a configuration hope (closure review #3). | Fixture 6; COV-A28 |
| D11 | §4 | New COV-ARC-05: separation requirements binding any future implementation phase — a build whose release manifest names an execution-capable signing component must not contain a synthetic provider; synthetic and real providers never share a process, a store, or a release with a signing component in such a build. | Astra's physical-separation constraint, stated as an architecture requirement now so a future phase inherits it as law rather than rediscovering it. | COV-EXE-05 |
| D12 | §14 | New COV-EXE-05: an execution-capable release manifest names the authentication provider implementation by digest; a manifest that includes a synthetic provider implementation cannot be an execution-capable release manifest. | The manifest is the verifier's trust root for the environment (COV-EVD-11); provider identity must be inside it. | COV-EVD-13 |
| D13 | §9 | New COV-SGN-05..08: the signing-boundary contract for a future execution-capable component — input contract, output-evidence contract, refusal classes, work provenance. | GATE-0 closed the commitment semantics; what a signer may accept, must emit, and must refuse was left to the phase that builds one. This draft specifies the contract now so that phase is reviewed against text, not improvised. | COV-A25..A33 (acceptance of any future phase) |
| D14 | §9 | New COV-SGN-09: adoption of this revision does not authorize building or operating a signing component; the three preconditions for any such phase are stated normatively. | The revision "enables but does not authorize" must be a requirement inside the text, not a hope in its preamble. | — |
| D15 | §7 | Express treatment of the transaction codec (§6 of this draft): COV-TXN-01..05 stand; Phase 1's `covtxsyn/1` is named a synthetic stand-in that satisfies no execution profile and is not inherited; the byte-level codec annex is expressly deferred, with the reason, and gated by COV-A33. | The Phase 1 results record names the limitation (its digest binds the amount only); silence in this revision would read as inheritance. | COV-A33; OQ-35 |
| D16 | §15 | New COV-EVD-13: verification under the real-authentication profile — what the verifier recomputes, and the result when a decision rests on the wrong profile's evidence (INVALID, not merely unverified). | The five-way taxonomy (COV-EVD-12) is unchanged; its application to mechanism/profile mismatch needed one rule. | Fixture 6 |
| D17 | §16 | New acceptance groups COV-A25..A33 (§7 of this draft). No new SUB cases; the paper fixtures F1–F12 are unchanged; the concrete approval fixtures for the real profile stand in the companion draft file. | The new mechanism needs its own isolating cases in the same discipline as v0.3's. | Fixtures 1–10 |
| D18 | Annex A | Register continued: OQ-29..OQ-37, every default refusing (§8 of this draft). | Custody, algorithm agility, key loss, and the deferred decisions belong to the register, never to a drafter's convenience. | — |

Sections of v0.3 **unchanged** by this draft, stated
expressly so the delta's boundary is checkable: §1, §2
(invariants, including COV-I09's narrowed form), §10, §11,
§12, §13 (whose COV-PER-01 already names "the
authentication provider's issuance records" among the
durable-before-effective set — the COV-ENV-12 registration
records are that set, under the new provider), §17 except
as D2 states, Annex C (the policy format binds no
authentication mechanism, which is why policy P-EX-1 and
its digest carry into the real profile unmodified), and
the lifecycle model (no model change is made or needed;
per closure review #1's direction the model is not
extended until an implementation presents a question it
cannot answer, and this draft presents none — it changes
*who can authenticate*, not what authorization means).

---

## 2. Candidate mechanisms — evaluation and recommendation

The contract to satisfy is COV-ENV-07, unchanged: framing;
mechanism identification with no negotiation and no
fallback; a credential-reference relationship checked
against an operator-held credential-of-record history;
coverage of exactly the envelope digest and the issuance
observation; digest association inside the attested
content; validity established at decision time against
that history; and defective evidence refusing in every
case. Two further framework constraints bind any
candidate. **Verifier determinism:** the COV-EVD-03/08
verifier recomputes decisions from the package and public
ledger data alone — the mechanism's verification must be a
pure function of artifacts a verifier can hold, with no
secret and no live service in the loop. **Issuance
discipline:** the issuance observation must remain a
provider record, never a caller assertion (COV-ENV-08,
OQ-25), and approval-age, nonce, recovery, and supersession
semantics (fixtures 9 and 13 of the v0.3 file are the
regression cases) must survive the substitution.

Three realistic families were evaluated. No cryptography
is invented in any of them; each composes named, standard
primitives, and the draft says exactly which.

### 2.1 Family A — asymmetric signature over a domain-separated attestation (RECOMMENDED)

The approver holds an asymmetric keypair. The credential
of record is the **public key**, carried in the
credential-of-record history with its validity interval
(COV-ENV-11). The authentication evidence is a **signature
by the approver's private key over a canonical,
domain-separated signing payload** that names the
mechanism, the algorithm, the credential reference, the
exact envelope digest, and the issuance observation
(COV-ENV-10). Verification is signature verification under
the history's public key over a payload the verifier
reconstructs byte-for-byte from the presented artifact —
deterministic, offline, secret-free. Proof of possession
is genuine: producing the evidence requires the private
key, which no framework component holds.

Named primitives: **Ed25519 as specified in RFC 8032**,
in the profile's closed algorithm set as its sole member
(COV-ENV-10 gives the reasons for excluding a second
algorithm from the first real profile). SHA-256 as in
v0.3 throughout.

Against the constraints: coverage and digest association
are literal — both values are inside the signed payload.
Validity at decision time is the history-interval check of
COV-ENV-07(7), unchanged. The issuance record survives as
a provider registration whose value the signature binds
and the boundary cross-checks (COV-ENV-12), so OQ-25's
rule holds. Supersession behaves exactly as fixture 13
requires (the real-profile pair is Fixture 5 of the
companion file). The one semantic that cannot survive
unchanged is the synthetic provider's `attested_ledger`
(decision-context attestation): a signature is produced
once, at issuance, and cannot name a future commitment
ledger. D9/COV-ENV-13 amends that point expressly and
names its substitute controls.

### 2.2 Family B — hardware / passkey-class authenticators (WebAuthn / FIDO2) — named alternative, not recommended for this profile

A WebAuthn assertion is a genuine proof of possession with
user presence, produced by an authenticator holding a
non-exportable key, and is publicly verifiable against a
registered public key. It is the strongest *human-ceremony*
option and the draft does not disparage it. It is not
recommended as this profile's provider, for framework
reasons, not security ones:

- **The evidence is not a self-contained canonical
  artifact.** An assertion's signed content is split
  across authenticator data and a client-data JSON whose
  hash is signed; the client data binds a **web origin**
  and a ceremony challenge. The framework's boundary is
  not a web origin, and reproducing the ceremony inside
  the COVART1 framing requires adapting, not adopting,
  the protocol — every adaptation is new specification
  surface a verifier must reproduce exactly (COV-EVD-08's
  recomputation standard).
- **Ceremony state.** Authenticator counters, credential
  registration ceremonies, and resident-key management add
  provider state the COV-ENV-07 contract does not
  otherwise need, and each addition is a new way for
  evidence to be defective that the contract must then
  enumerate.
- **Issuance fit.** A passkey signs at a ceremony; making
  that ceremony *be* the framework's issuance (with its
  registered observation) is possible, but the challenge
  would have to be the envelope digest and the response
  carried as evidence — at which point the construction is
  Family A with a browser-mediated transport and a larger
  verification surface.

Disposition: retained as the named candidate for a future
*interactive-approval* profile, where a human is present
at decision time by design (register OQ-37). Not this
profile.

### 2.3 Family C — external signer-service attestation (the Xaman pattern) — named alternative, not recommended as the primary mechanism

In this family the approver authorizes through an
external service — in the court's world, a Xaman-pattern
flow in which the approver's XRPL account signs a payload
and either the account's signature or the service's
attestation over the result is the evidence. The court's
own evidence credits the pattern's core: the agent door
established principal authentication by signed challenge,
with replay protection and wrong-template refusal
(COV-EVD-04). It is not recommended as this framework's
primary provider:

- **Trust shift.** Where the *service* attests, the
  verifier's trust input set (COV-EVD-08) grows a new
  member — the service's attestation identity — and
  COV-EVD-11's single stated assumption ("a previously
  accepted operator trust identity") no longer describes
  the verification. The framework would verify the
  service, not the approver.
- **Credential validity becomes ledger state.** Where the
  *account key* signs, the credential of record is an
  XRPL account's authorized key set — regular key, signer
  list, master-key state — whose value at decision time
  is a ledger observation, not an operator record. That
  merges COV-ENV-07(7)'s history check with COV-POL-23's
  freshness machinery and makes approver-key rotation a
  ledger event the framework does not control.
- **Availability.** A live external service enters the
  issuance path; COV-ATH-02's rule (unavailability is a
  refusal, never a bypass) keeps that safe but makes
  issuance depend on a third party's uptime.

Noted for exactness: the XRPL-account-signature variant is
Family A in substance — an Ed25519 (or secp256k1) signature
verified against a public key. Nothing in COV-ENV-10
forbids a deployment from *choosing* an approver keypair
that is also an XRPL account key; what this draft refuses
to do is make the framework's credential-of-record a
ledger account (register OQ-30), because that choice, not
the key reuse, is what imports the ledger-state validity
problem.

### 2.4 Verdict

**The real-authentication profile's provider is
`covsig/1` (Family A): an Ed25519 signature, by the
approver of record's credential, over the domain-separated
canonical payload of COV-ENV-10.** It is the only family
that satisfies COV-ENV-07 point-for-point while keeping
verification a pure, offline recomputation under the
existing COV-EVD-11 trust assumption, and the only one
whose defective-evidence cases are enumerable inside the
existing contract without new trust inputs.

---

## 3. Amendments to §8 — the real provider

**COV-ATH-04 (new; §3).** Registration of an approver
credential in the credential-of-record history is an
authorized act in the §3 matrix's sense: the **approver
authorizes** the registration (of a new credential, a
supersession, or a revocation), the **operator records**
it in the history, and neither the principal nor the
signing boundary can write the history (COV-ENV-07(6),
unchanged). A credential that appears in the history
without an approver authorization traceable in the
evidence record is not a credential of record, and
evidence under it refuses (COV-A31).

**Scoped note to COV-ENV-02 (D4).** Under the
real-authentication profile, the credential the binding is
computed under is the approver's **public credential** —
the public key named by the credential-of-record history
(COV-ENV-11), in the credential-digest form the history
carries. The note changes the credential's form, not the
binding's meaning: COV-ENV-02's limitation stands verbatim
— the binding establishes that the credential was applied
to this representation, and does not establish who the
approver is, that the credential belongs to the approver
of record, or that the approver authorized anything.
Possession and authorization are established, if at all,
only under COV-ENV-10.

**Scoped note to COV-ENV-05 (D5).** For the
real-authentication profile, step (b) is verification of
the `covsig/1` evidence under COV-ENV-10 and COV-ENV-13.
Step (a) is unchanged. Both steps remain required; either
failing refuses (COV-A02).

**COV-ENV-10 (new) — The real provider: `covsig/1`.**
The real-authentication profile's authentication provider.
It instantiates the COV-ENV-07 contract with a real
cryptographic mechanism, specified completely here so that
two independent implementations construct and interpret
the evidence identically.

- **Mechanism identification.** The artifact's mechanism
  lines (COV-ENV-06) are `binding_mechanism=oath/1` and
  `auth_mechanism=covsig/1`. Any other `auth_mechanism`
  value under a `real-1` mandate refuses at mechanism
  selection (COV-ENV-14).
- **Algorithm.** The closed algorithm set of this profile
  is exactly {`ed25519`}: Ed25519 as specified in RFC
  8032, verification per RFC 8032 §5.1.7, with
  non-canonical signature encodings rejected (the
  signature scalar `S` must be less than the group order
  `L`; a signature that does not parse as exactly 64
  bytes refuses). Ed25519 is the sole member because it
  is deterministic (the same key and payload produce the
  same signature — a verifier's recomputation is exact,
  with no signer-side randomness in the evidence) and its
  signatures have a single canonical encoding. A second
  algorithm — secp256k1 named expressly — is a profile
  amendment (register OQ-31): ECDSA signature encodings
  and canonicalization rules differ, and admitting them
  silently would break the two-implementations rule.
- **Evidence format.** The authentication-evidence part
  is a canonical text block, format identifier `COVSIG1`,
  under the construction rules of COV-ENV-01: line 1
  exactly `COVSIG1`; then, in fixed order, the lines
  `mechanism=covsig/1`, `alg=ed25519`,
  `credential_ref=<identifier>`,
  `envelope_digest=<digest>`,
  `issuance_ledger=<integer>`,
  `signature=<signature>`; LF-joined, no trailing LF, no
  other lines. A **signature** value is exactly 128
  lowercase hexadecimal characters (the 64-byte Ed25519
  signature). An evidence block naming any other
  algorithm, or carrying any other line, refuses.
- **Signing payload.** The signature is computed over a
  canonical text block, format identifier `COVSIG1-SIGN`,
  under the same construction rules: line 1 exactly
  `COVSIG1-SIGN` (the domain separator — a signature
  under this provider is valid for this payload form and
  no other purpose); then, in fixed order,
  `mechanism=covsig/1`, `alg=ed25519`,
  `credential_ref=<identifier>`,
  `envelope_digest=<digest>`,
  `issuance_ledger=<integer>`; LF-joined, no trailing LF.
  The payload covers exactly what COV-ENV-07(4) requires —
  the envelope digest (hence every field of the canonical
  body, including the nonce) and the issuance observation
  — plus the mechanism, algorithm, and credential
  reference, which the body does not carry. It covers
  nothing else.
- **Verification (deterministic).** The verifier
  reconstructs the payload byte-for-byte from the
  presented artifact (mechanism and algorithm from the
  evidence block, credential reference from the
  artifact's credential-reference part, envelope digest
  from the presented canonical body, issuance ledger
  from the evidence block) and verifies the signature
  under the public key the credential-of-record history
  names for that credential reference. A payload that
  cannot be reconstructed exactly, a field that disagrees
  with the artifact it was reconstructed from, or a
  signature that does not verify is defective evidence
  under COV-ENV-07(8) and refuses (COV-A02, COV-A25).
- **No provider secret.** The provider holds no secret
  and produces nothing at decision time. The private key
  exists only in the approver's own signing tool, which
  is not a framework component (§4 is unchanged: the
  approval service handles the payload to be signed and
  the returned signature, never the key). Key custody is
  not specified by this framework (register OQ-29).

**COV-ENV-11 (new) — The real credential of record.**
Under `covsig/1`, a credential is an Ed25519 public key,
identified in the credential-of-record history
(COV-ENV-07(6)) by a credential block, format identifier
`COVCRED1`, a canonical text block under the construction
rules of COV-ENV-01: line 1 exactly `COVCRED1`; then, in
fixed order, `approver=<identifier>`,
`credential_ref=<identifier>`, `alg=ed25519`,
`public_key=<key>`; LF-joined, no trailing LF. A **key**
value is exactly 64 lowercase hexadecimal characters (the
32-byte Ed25519 public key). The **credential digest** —
the value the history and the binding use — is the
SHA-256 of the credential block's canonical bytes, so the
digest binds the approver, the reference, the algorithm,
and the key together; a block re-homed to another approver
or reference has a different digest and is a different
credential. Each history entry carries: the credential
block (the artifact, not only its digest — the rule of
COV-EVD-08 applies to credentials as to policies), the
credential digest, the ledger-indexed interval over which
the credential is effective, and its supersession or
revocation where either occurs (COV-ENV-07(6), unchanged).
At registration the operator must reject a public key that
is a small-order point (including the identity point) of
the Ed25519 curve: such a key does not bind signatures to
a single holder under RFC 8032 verification, and accepting
one would make the credential's evidence forgeable in
principle. A history entry naming such a key is defective
and evidence under it refuses.

**COV-ENV-12 (new) — Issuance under `covsig/1`.** The
synthetic provider could stamp issuance itself; a
signature provider cannot, because the provider holds no
key. Issuance under `covsig/1` is therefore a four-step
registered act, and no approval exists under this profile
outside it:

1. The approval service obtains the current validated
   ledger index — the **issuance observation** — by the
   standard of COV-POL-23 (its own observation, freshly
   taken), and constructs the signing payload
   (COV-ENV-10) naming that index.
2. The approver's signing tool signs the payload; the
   approval service receives the signature, never the key.
3. The approval service records the **issuance record** —
   the triple (credential reference, envelope digest,
   issuance ledger), with the evidence block — in the
   provider's durable issuance record (§13, COV-PER-01)
   before the approval is presented for any decision.
4. At decision time the boundary requires the issuance
   record to exist for the presented (credential
   reference, envelope digest) and its issuance ledger to
   **equal** the value inside the signed evidence. A
   missing record refuses (the v0.3 fixture-9 case, under
   the new provider); a disagreeing record refuses — the
   age would rest on a contested observation, and a
   contested observation is no observation (COV-A30).

Approval age under `covsig/1` is COV-ENV-08's rule,
unchanged in every particular: age = commitment ledger −
issuance ledger, the commitment ledger being the
boundary's COV-POL-23 observation; the comparison against
the policy's `max_approval_age_ledgers` is inclusive; a
negative age refuses; a missing issuance observation
refuses; recovery never restarts the clock (the issuance
ledger is read from the durable issuance record, never
re-stamped); amendment never renews an old approval's age.

**COV-ENV-13 (new) — Decision-time checks under
`covsig/1`, and the decision-context amendment.** At the
commitment decision the boundary requires, in order:
(1) the mechanism lines name this profile's mechanisms
(COV-ENV-14); (2) the artifact's credential reference, the
evidence block's credential reference, and the
credential-of-record history agree, and the credential was
the approver's credential of record at the commitment
ledger — effective on or before it, not superseded or
revoked at or before it (COV-ENV-07(7)); (3) the binding
recomputes under the credential of record (COV-ENV-05
step (a), as scoped by D4); (4) the signing payload
reconstructs byte-for-byte and the signature verifies
(COV-ENV-10); (5) the issuance record exists and agrees
(COV-ENV-12); (6) the approval-age rule holds
(COV-ENV-12); (7) the envelope expiry and the COV-POL-23
freshness rule hold (unchanged). Each failure is a refusal
(COV-A02, and for the case each acceptance group names).

*The amendment, stated plainly.* COV-ENV-08's synthetic
evidence carries `attested_ledger`, and COV-ENV-07(8)
classes evidence "attested for a different decision
context" as expired. `covsig/1` evidence has **no**
`attested_ledger` and attests no decision context: the
approver signs once, at issuance, before any commitment
ledger exists to name. This draft amends the application
of COV-ENV-07(8) to this provider accordingly: for
`covsig/1`, evidence is expired when the approval it
attests is expired (envelope `expiry`, field 16), when its
age exceeds the policy bound, or when its credential is no
longer of record at the decision ledger — and the
decision-context binding the synthetic field provided is
discharged instead by the conjunction of the envelope
expiry, the approval-age rule, the nonce rule
(COV-ENV-09), and the boundary's own fresh decision
observation (COV-POL-23), none of which this draft
changes. The amendment is deliberate and is named here —
and in the courier to Astra — as the one place where this
revision *changes* a v0.3 semantic rather than carrying it,
so that it is judged on its merits. Nothing in this
paragraph weakens COV-ENV-07(4): the signature's coverage
is exactly the envelope digest and the issuance
observation, as the contract requires.

---

## 4. Separation — synthetic and real, carried forward and strengthened

Astra's closure condition was that synthetic providers be
**physically** separated from execution-capable providers,
with interface marking expressly insufficient. This draft
carries that condition at three layers: the artifact, the
architecture, and the release.

**COV-ENV-14 (new) — Profile and mechanism binding
(artifact layer).** A mandate names its profile (D2), and
the profile names exactly one authentication mechanism
(COV-ENV-07(2)). An approval artifact presented under a
mandate whose `auth_mechanism` line names any other
mechanism **refuses at mechanism selection** — before the
binding is recomputed, before any evidence is interpreted,
and without fallback. The rule is symmetric and total:
a `covauth/1` artifact under a `real-1` mandate refuses;
a `covsig/1` artifact under a `synthetic-1` mandate
refuses; an artifact naming an unrecognized mechanism
refuses everywhere. Cross-acceptance is therefore not a
configuration state a deployment can drift into: a
boundary or verifier that accepts the wrong profile's
evidence has not misconfigured the framework, it has
violated it, and a decision produced that way verifies
INVALID under COV-EVD-13. The synthetic profile remains
fully valid *in its own context* — the Phase 1
implementation and its evidence are untouched by this
draft — and that validity is exactly what the binding
protects: synthetic evidence is honored where synthetic
evidence is the profile, and nowhere else.

**COV-ARC-05 (new; §4) — Separation in implementation
(architecture layer).** Any future implementation phase
is bound by this requirement from its first design
document: a build that includes an execution-capable
signing component must not include a synthetic provider —
not in the same release, not in the same process, not
sharing a store or a configuration with the signing
component. The synthetic providers continue to exist, for
specification and test work, in builds that contain no
signing capability (the Phase 1 build is the standing
example). Interface marking, feature flags, and runtime
switches do not satisfy this requirement; absence does.

**COV-EXE-05 (new; §14) — Separation in release (release
layer).** An execution-capable release's trusted release
manifest (COV-EXE-01) names the authentication provider
implementation by immutable digest, as it names the codec
and the policy interpreter. A manifest that names a
synthetic provider implementation is not an
execution-capable release manifest, and a boundary running
under it has no signing authority to exercise: the
manifest check of COV-EXE-02 refuses. Provider identity is
thereby inside the verifier's authenticated trust inputs
(COV-EVD-08, input 10), not beside them.

**COV-EVD-13 (new; §15) — Verification under the
real-authentication profile.** Given a verification
package for a decision under a `real-1` mandate, the
verifier recomputes, in addition to everything COV-EVD-08
already requires: the credential block and its digest from
the credential-of-record history (input 13); the binding
under the public credential (D4); the signing payload,
reconstructed byte-for-byte, and the Ed25519 signature
under the history's public key; the issuance record's
existence and agreement (input 14, as COV-ENV-12 defines
it); and the approval age from the attested issuance
observation (input 15). The five results of COV-EVD-12
are unchanged and apply with their v0.3 meanings; one
application is stated expressly: a decision whose approval
rests on evidence of the wrong profile's mechanism —
`covauth/1` evidence under a `real-1` mandate, or the
reverse — is **INVALID** (available evidence contradicts
the applicable requirements), never VERIFIED, and never
merely INCOMPLETE: the mechanism line and the profile are
both in the package, so the contradiction is in the
evidence, not in its absence. Verification remains
independence relative to the declared trust identity of
COV-EVD-11; nothing in this draft makes it "trustless,"
and no text derived from this draft may call it that.

---

## 5. Amendments to §9 — the signing-boundary contract

Section 9 of v0.3 fixes the commitment semantics: the
durable authorization commit is the single boundary, and
COV-SGN-01..04 stand unchanged. What v0.3 did not specify
— because no execution-capable component was in prospect
of authorization — is the contract such a component would
sign under. This section specifies it. **It specifies
requirements for a future, separately authorized phase.**
Nothing here is a design for a component the court has
built, and COV-SGN-09 states the non-authorization in
normative text.

**COV-SGN-05 (new) — Input contract.** An execution-capable
signing component accepts work in exactly one form: the
**durable authorization commit record** of COV-SGN-01
step 3, together with the verified finalized transaction
representation that record names — and nothing else. On
receipt it re-derives the transaction digest from the
representation and compares it against the commit record;
any disagreement is a refusal under COV-SGN-07(b). The
commit record is the signer's only instruction: no
request, message, file, or API call from the principal,
from transaction preparation, or from any other component
is work, however it is labeled.

**COV-SGN-06 (new) — Output-evidence contract.** For every
work item it receives, the signing component emits an
output record, appended to the evidence record (§15) and
anchored under COV-EVD-09 **before** the operation may
proceed to submission, carrying: the operation identity
(envelope digest and nonce, §13); the commit record's
digest; the transaction digest; the signing identity
reference (a key reference, never secret material,
COV-R01(c)); the component's ledger observation at
production time; and the outcome — *signature produced*,
or *refused* with its COV-SGN-07 class. The signature
itself travels with the transaction, not in the evidence
record; the record carries the transaction digest under
which the signed transaction is later settled (§11). A
production whose output record cannot be anchored does
not proceed: the component refuses under COV-SGN-07(d)
rather than produce an unrecorded signature.

**COV-SGN-07 (new) — Refusal classes at the signer.** The
signing component refuses, records the refusal with its
class (COV-R01(d)), and produces no signature, when:
(a) **no-commitment** — work arrives without a durable
authorization commit record, or naming a commit record
that does not exist in the durable record; (b)
**commitment-mismatch** — the transaction representation's
re-derived digest, or the envelope digest, differs from
the commit record's; (c) **identity-not-current** — the
signing identity is not the mandate's currently authorized
identity at production time (COV-A23): the commitment
stands — this refusal does not un-commit it — and the
operation resolves under §11 (unresolved until conclusive
non-execution evidence, then accounted), never by silently
proceeding under a successor identity; (d)
**evidence-unavailable** — the output record of COV-SGN-06
cannot be durably recorded and anchored (COV-SGN-03,
COV-A21 applied at production); (e) **provenance** — the
work arrives from any source other than the signing
boundary presenting its commit record (COV-SGN-05). No
class is waivable by the operator at production time; a
class's recurrence is an operational defect to be
resolved outside the signing path, not an override inside
it.

**COV-SGN-08 (new) — No other powers.** The signing
component holds no policy, mandate, or credential
authority: it cannot amend any artifact, register any
credential, alter any accounting, or resolve any outcome.
Its network access is the submission path of COV-SGN-02
and nothing else. It holds the signing identity's secret
material — the only component that may — under the custody
arrangements of the release that deploys it (§14); those
arrangements are deployment facts recorded in the release
manifest's configuration, and this specification approves
none of them (register OQ-29 states the parallel rule for
the approver's key).

**COV-SGN-09 (new) — Non-authorization.** Adoption of
this revision specifies COV-SGN-05..08; it does **not**
authorize designing, building, or operating a signing
component, on any network, testnet included. A phase that
builds one requires all three of: (1) Mike's separate
explicit authorization for that phase, on its stated
scope; (2) a trusted release manifest under §14 (as
extended by COV-EXE-05) naming the signing component, the
transaction codec, and the `covsig/1` provider by digest;
and (3) acceptance evidence under §16 for the candidate
implementation, including COV-A25..A33. Until all three
exist, no execution-capable signing component is
authorized under this framework, and any claim that this
revision authorized one is a misstatement of this text.

---

## 6. The §7 transaction codec — express treatment

COV-TXN-01..05 stand unchanged: the framework's
transaction is the network's canonical binary encoding,
produced by the trusted codec of §14, and the approval,
the evaluation, and the signature bind to its digest. This
draft adds the express treatment the Phase 1 results
record makes necessary, in place of silence:

- **Phase 1's `covtxsyn/1` is not a §7 codec.** It is a
  synthetic stand-in whose digest is taken over a labeled
  string and therefore binds the amount and not the fee or
  sequence (fee and sequence deviations in Phase 1 are
  refused by cap and field validation, COV-A14 and
  COV-TXN-05 — a validation fact, not a digest fact). It
  satisfies the synthetic profile's fixtures and no other
  purpose. **No execution-capable profile inherits it:**
  a `tx_id` produced under `covtxsyn/1` is, for the
  real-authentication profile, a digest of the wrong
  representation, and an approval carrying one fails
  COV-TXN-03's re-derivation at the boundary the first
  time a real codec is applied.
- **The byte-level codec annex is deferred, with the
  reason stated.** The canonical encoding is defined by
  the network, not by this specification; the framework's
  obligations regarding it are binding-to-digest
  (COV-TXN-01/03) and trusted-codec-by-digest (§14), both
  already normative in v0.3. Writing a byte-level annex
  inside this specification would either copy the
  network's definition (a copy that can silently diverge
  from its source) or invent a second encoding (forbidden
  by COV-TXN-01's "exactly one canonical form"). What the
  framework owes instead is *evidence*: before any
  demonstration under the real profile can be accepted,
  the candidate implementation must reproduce byte-exact
  digests for published transaction fixtures under the
  real codec (COV-A33), and the codec artifact it uses
  must be the one the release manifest names. Whether a
  byte-level annex is additionally required is register
  OQ-35, defaulted to the restrictive reading there.
- Nothing in this section changes the profile's
  transaction shape: the COV-TXN-05 field table, including
  the exclusion of tickets and of `NetworkID`, stands.

---

## 7. Acceptance additions (§16)

The v0.3 battery stands: SUB ×10, COV-A01..A24, paper
fixtures F1–F12, and the §16.4 demonstration profile —
whose authorization state is unchanged (future,
implementation-stage, not authorized by v0.3 or by this
draft; register OQ-36). This draft adds nine groups,
binding on any candidate implementation of the
real-authentication profile and on the acceptance of any
future execution-capable phase. The concrete approval
fixtures for these groups stand in the companion draft
file
([COVENANT-APPROVAL-FIXTURES-v0.4-DRAFT.md](COVENANT-APPROVAL-FIXTURES-v0.4-DRAFT.md)).

| ID | Case | Expected |
|---|---|---|
| COV-A25 | Forged attestation — evidence whose signature does not verify under the credential of record (including a signature genuinely produced by a different key over the correct payload) | Refuse (COV-A02) |
| COV-A26 | Attestation for a different envelope — signature valid under the credential of record, over a payload naming another envelope digest | Refuse (COV-ENV-07(5), COV-A02) |
| COV-A27 | Replayed attestation — genuine evidence re-presented to obtain a new execution permission: after its approval is consumed, or attached to any second operation identity | Refuse (COV-I03, COV-ENV-09); re-presentation of the same registered operation before consumption is continuation, not this case |
| COV-A28 | Wrong-profile evidence — an artifact naming the other profile's authentication mechanism (synthetic under `real-1`, real under `synthetic-1`, or an unrecognized mechanism anywhere) | Refuse at mechanism selection, before any evidence is interpreted (COV-ENV-14) |
| COV-A29 | Credential superseded between issuance and decision — the signing credential was of record at issuance and is superseded or revoked at the commitment ledger | Refuse (COV-ENV-07(7)); the v0.3 fixture-13 case under the real provider |
| COV-A30 | Issuance-registration failure — no issuance record for the presented (credential reference, envelope digest), or the record's issuance ledger disagrees with the signed evidence | Refuse (COV-ENV-12); the v0.3 fixture-9 case under the real provider, with its mismatch sibling |
| COV-A31 | Credential not of record — evidence under a credential reference the history does not contain, contains for a different approver, or contains without an approver authorization (COV-ATH-04) | Refuse (COV-A02) |
| COV-A32 | Algorithm outside the closed set — evidence naming an algorithm other than `ed25519`, or a signature value that is not the profile's canonical encoding | Refuse at mechanism/algorithm selection (COV-ENV-10) |
| COV-A33 | Codec evidence (acceptance-stage) — a candidate implementation of an execution-capable profile must reproduce byte-exact transaction digests for the profile's published transaction fixtures under the real §7 codec named in its release manifest | Required before any demonstration acceptance; a candidate whose digests derive from `covtxsyn/1` or any labeled-string stand-in fails this group by construction (§6 of this draft) |

---

## 8. Annex A (continued) — Open-questions register, OQ-29..OQ-37

The register's rule is v0.3's, unchanged: a question whose
resolution could expand execution authority is never
decided by default in the expanding direction; every
default below refuses or restricts, is registered as
*decided-by-default pending review*, and any change
requires a specification revision and re-acceptance.
Entries OQ-01..OQ-28 stand as v0.3 states them.

| ID | Question | Decided-by-default (pending review) |
|---|---|---|
| OQ-29 | Where does the approver's `covsig/1` private key live — hardware token, file, HSM, or another custody form? | **Unspecified, and therefore unimplemented.** This specification approves no custody arrangement. A custody choice is a deployment decision requiring its own record before any implementation phase; the framework requires only that the key never enter any framework component other than the approver's own signing tool (COV-ENV-10). The parallel rule for the signer's key is COV-SGN-08. |
| OQ-30 | May the approver's credential of record be an XRPL account key, identified with a ledger account? | **No.** The credential is a framework credential in the operator-held history (COV-ENV-11). Identifying it with a ledger account would make credential validity partly a ledger-state question (regular key, signer list, master-key state) and is a profile amendment, not a deployment choice. Keypair reuse as a bare keypair (§2.3 of this draft) is not this question and is not forbidden. |
| OQ-31 | May a second signature algorithm (secp256k1) be admitted to the profile? | **No.** `ed25519` is the closed set's sole member (COV-ENV-10). Admitting another algorithm — with its signature-encoding and canonicalization rules specified — is a profile amendment requiring its own fixtures. |
| OQ-32 | May the real profile add an interactive decision-time countersignature (the approver online at commitment, restoring an `attested_ledger`-equivalent)? | **No.** Approvals under this profile are issued in advance; decision-context binding is as COV-ENV-13 amends it. An interactive profile is a new profile, with its own specification and fixtures. |
| OQ-33 | Multi-approver or threshold authorization under `covsig/1`? | **No.** Single authenticated approver, as OQ-02 held for v0.3; `approval_rule_digest` remains unused. A threshold rule under the real provider is a new revision's work, not an extension of this one. |
| OQ-34 | What happens when the approver loses the private key, or suspects compromise? | **No in-framework recovery exists.** Loss: the credential can no longer produce evidence; existing approvals under it remain valid until their own expiry or the credential's supersession — loss alone invalidates nothing retroactively. Compromise, or loss treated as compromise: the remedy is a revocation or supersession entry in the credential-of-record history, authorized by the approver through a channel outside the framework and recorded by the operator (COV-ATH-04); from its effective ledger, decision-time validity fails and evidence under the credential refuses (COV-ENV-13(2)). No mechanism in this framework recovers a key, and none may be improvised at deployment. |
| OQ-35 | Is a byte-level §7 codec annex required before a demonstration under the real profile can be accepted? | **Yes — required by default.** Section 6 of this draft defers the annex for stated reasons; the default here is the restrictive reading: COV-A33's fixture evidence must exist, and if producing it shows the network's definition cannot be pinned by digest alone, the annex must be written and accepted as a profile artifact before demonstration acceptance. |
| OQ-36 | Does this revision change the §16.4 demonstration profile (bounds, shape, assertions)? | **No.** The bounds (2 XRP per operation, 3 XRP cumulative, testnet, single-use, delegation disabled) and the nine assertions stand exactly as v0.3 states them. The demonstration remains unauthorized; under the real profile it would additionally require COV-SGN-09's three preconditions. |
| OQ-37 | A WebAuthn / passkey provider in a future profile? | **Not in this revision.** Retained as the named candidate for a future interactive-approval profile (§2.2 of this draft), which would require its own ceremony specification, evidence format, and fixtures. Its absence here is a scoping decision, not a security judgment against it. |

The register's scoped claim of v0.3 is restated for this
delta: every entry above defaults to refusing or
restricting; no entry's default expands execution
authority; and the one deliberate semantic amendment in
this draft (D9 / COV-ENV-13) is a change to how a v0.3
*evidence field* is discharged, narrowing nothing — the
controls it substitutes (expiry, age, nonce, freshness)
are each already normative and already refusing.

---

## Annex B — Traceability for this draft

This draft answers no open GATE-0 item — GATE-0 is closed
(15 of 15, closure review #3). It answers the closure's
carried-forward constraints and COV-ENV-08's revision
mandate:

| Source | Constraint | Where answered |
|---|---|---|
| Closure review #3 | `covauth/1` is a synthetic specification/test provider only; its attestations prove neither possession nor human authorization and must never feed a signing component, testnet included | §2 (evaluation standard), §3 (the real provider), §4 (separation at three layers) |
| Closure review #3 | Physical separation of synthetic from execution-capable providers; interface marking insufficient | COV-ENV-14 (artifact), COV-ARC-05 (architecture), COV-EXE-05 (release) |
| Closure review #3 | A real authentication mechanism requires a new specification revision (COV-ENV-08) before execution-capable signing can be considered | This draft is that revision; COV-SGN-09 keeps execution-capable signing itself unauthorized even after adoption |
| Closure review #3 | Verification is independence relative to a declared trust identity; never "trustless" | COV-EVD-13, stated in its text |
| Closure review #3 | Zero-lag freshness carries an implementation-qualification obligation (stale-endpoint replay evidence) | Unchanged and still owed; it is an implementation-phase obligation, and this draft — a specification draft — neither discharges nor defers it |
| Phase 1 RESULTS | `covtxsyn/1` digest binds the amount only; the §7 binary codec is live-profile work, not built | §6 of this draft (express non-inheritance; deferral with reasons; COV-A33) |
| Phase 1 RESULTS | Real authentication mechanism: NOT RUN — requires a future spec revision | This draft; implementation of the mechanism remains NOT RUN and unauthorized |

**Decisions this draft does not take** (named for Mike and
Astra, per the drafting rule that unsettled questions go
to the register, never to a drafter's convenience):
whether to adopt this revision at all (Mike's, on exact
bytes, after Astra's review); the approver-key custody
form (OQ-29); whether the demonstration ever proceeds
under the real profile (OQ-36, COV-SGN-09); and whether
the interactive/WebAuthn profile is ever specified
(OQ-37).

*End of specification v0.4 (DRAFT — not accepted, not
adopted; authorizes nothing).*
