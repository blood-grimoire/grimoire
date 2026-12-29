# Covenant approval fixtures — real-authentication profile (specification v0.4, CORRECTED DRAFT)

**Status:** DRAFT companion to
[COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md)
— **unaccepted**, like the draft it serves. This file
**supersedes**
[COVENANT-APPROVAL-FIXTURES-v0.4-DRAFT.md](COVENANT-APPROVAL-FIXTURES-v0.4-DRAFT.md)
for the real-authentication profile (`real-1`): that file
stands unedited as the record of the uncorrected draft,
and every fixture in it that the correction does not
change in substance is carried here with its number's
lineage noted. The v0.3 fixtures remain normative for the
synthetic profile (`synthetic-1`) and stand unedited.
**In this file, every digest and every signature is what
it claims to be:** each was computed from the construction
rules of the corrected draft (COV-MAN-04, COV-ENV-10,
COV-ENV-11 as amended, COV-ENV-15, COV-ENV-16,
COV-ENV-17, and the `oath/1` application of §4 of the
corrected draft) and cross-checked before filing by an
independent recomputation using a different implementation
(see the closing note). All keys are synthetic fixture
keys, derived from the labeled strings stated below; their
private keys are reproducible by anyone from those labels,
which is the point — a fixture anyone can reconstruct —
and also why they authorize nothing anywhere: no
operational key, live artifact, or signing service stands
behind any value here. Per COV-ATH-05, keys of this kind
must never be enrolled as operational credentials.

**What changed from the v0.4 draft fixtures, and why:**
(1) the mandate is now the canonical `COVMAN2` block of
COV-MAN-04 — shown in full below — and its real SHA-256
replaces the retired labeled descriptive string
(COV-V04-01); (2) the binding is the **actual Blood Oath
construction** — SHA-512Half of `0x54584E00` ‖ body, then
SHA-512Half of `"OATH"` ‖ that digest ‖ the
credential-digest hex token — replacing the SHA-256
stand-in (COV-V04-03); (3) the malformed-input set of
COV-ENV-16 is added (Fixtures 12–18; COV-V04-04);
(4) the credential-lifecycle and issuance-lifecycle cases
are added (Fixtures 19–22; COV-V04-02, COV-V04-05);
(5) the reverse profile-isolation direction is added
(Fixture 7); and (6) the signer and transformation
scenario set is added (Cases S1–S6; COV-V04-06,
COV-V04-07). Fixtures 1–6 and 8–11 of this file are the
v0.4 draft's Fixtures 1–10, recomputed under (1) and (2)
where their values depend on the mandate or the binding,
with their isolated reasons unchanged.

**Shared context for all fixtures** (the boundary's side
of the comparison, stated once): the mandate of record is
`mandate-1`, version 1, under the **real-authentication
profile** (`real-1`), principal `agent-1`, approver of
record `approver-1`, network profile `xrpl-testnet`,
source account `r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59` (the
public XRPL genesis address, used here as a synthetic
stand-in); the policy in force is `policy-1` version 1
(Annex C, example P-EX-1) with digest
`0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f`
— unchanged from the v0.3 fixtures, because the Annex C
policy format binds no authentication mechanism; the
mandate is the canonical block (COV-MAN-04):

```
COVMAN2
mandate_id=mandate-1
principal=agent-1
approver=approver-1
network_profile=xrpl-testnet
auth_profile=real-1
interpretation_revision=covspec/0.4.1
policy_id=policy-1
policy_digest=0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
signing_identity_ref=signing-boundary-1/regular-key
allowance_per_op_principal=2000000
allowance_cumulative_principal=3000000
allowance_per_op_fee=100
allowance_cumulative_fee=300
expiry=110000000
version=1
predecessor_digest=0000000000000000000000000000000000000000000000000000000000000000
```

(584 bytes; **mandate digest
`9bc720d9427f4af95a5b7faaf29df36b86f82b529d7e8f42b82ef855e05bd96e`**, the SHA-256 of the block's
canonical bytes — binding the network profile, the
authentication profile, the interpretation revision, the
version, and the lineage, per COV-V04-01); the authorized
signing configuration is the regular-key configuration of
`signing-boundary-1`, digest
`6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6`
(carried from the v0.3 context); the credential of record
for `approver-1` is `approver-1-cred-2`, an Ed25519
credential whose credential block (COV-ENV-11) is:

```
COVCRED1
approver=approver-1
credential_ref=approver-1-cred-2
alg=ed25519
public_key=a3a32a658d54737c2ceb3ffb0831759cfde33144cd9bc26a2210d5655963a369
```

(149 bytes; credential digest
`636e699913937acc6301ad3abce320bdcbc850970f78a824d842d88f93ead3c8`, the SHA-256 of the block's canonical
bytes.) The keypair is the Ed25519 keypair whose 32-byte
seed is the SHA-256 of the labeled synthetic string
"COV-FIXTURE-V04 synthetic ed25519 seed approver-1-cred-2"
— stated openly, so any reader can reproduce every
signature in this file, and so no reader mistakes the
fixture key for a protected one. The history records
`approver-1-cred-2` with validity interval
[109,000,000, —) — effective from ledger 109,000,000, not
superseded or revoked at any fixture's decision ledger
(except where a fixture states otherwise). The provider's
issuance record contains the completed registration of
Fixture 1's issuance request (preserved intent and
completion under COV-ENV-17) → issuance ledger 109,298,500
(except where a fixture states otherwise). The finalized
transaction of Fixture 1 is a direct native Payment of
1,500,000 drops from the source to the policy's
destination, fee 12 drops, digest
`2cafc4fe1747c3e81082b32c0906e9c86151799cecb2a1c922bfcd918d755c86`
(SHA-256 of the labeled synthetic string "COV-FIXTURE
synthetic finalized transaction payment 1500000 drops" —
a stand-in for the network's canonical binary encoding;
under the real profile this stand-in is a fixture device
only, and Annex TXN-A / COV-A33 of the corrected draft
govern what replaces it in an implementation; Case S6
below works the real chain). The decision moment's
validated ledger index — the boundary's own freshly
obtained validated tip — is 109,299,000, and the decision
observation is that same index (lag 0, COV-POL-23). Each
fixture states only what differs from this context.

Canonical bodies are shown exactly: LF line endings, no
trailing LF, fields in §8 order. The byte count and the
SHA-256 of the body (the `envelope_digest` of §8) are
stated for each, so a constructor can verify its output
byte-for-byte.

---

## Fixture 1 — Complete valid approval under `covsig/1` (complete artifact)

**Expected decision: ACCEPT** — the artifact is
well-formed under the complete framing (COV-ENV-06) with
this profile's mechanism lines; the binding recomputes
under the credential of record by the actual `oath/1`
construction (COV-ENV-05 step (a), as specified in §4 of
the corrected draft); the `covsig/1` evidence establishes,
by a signature only the approver's key could produce, that
the approver of record authorized this exact envelope
(COV-ENV-10, step (b)); the issuance registration exists,
was preserved before signing, and agrees with the signed
issuance observation (COV-ENV-17); the approval age is
within the policy bound; and the approval is eligible for
reservation and, at the commitment point, for the durable
authorization commit (§9), subject to the state checks of
COV-I01 at that moment. ACCEPT here is a
specification-level decision against these rules; no
implementation exists, and none is authorized by the draft
this file serves.

Canonical body (647 bytes; envelope digest
`6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f`):

```
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=9bc720d9427f4af95a5b7faaf29df36b86f82b529d7e8f42b82ef855e05bd96e
policy_id=policy-1
policy_digest=0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f
audience=signing-boundary-1
purpose=payment
tx_id=2cafc4fe1747c3e81082b32c0906e9c86151799cecb2a1c922bfcd918d755c86
network=xrpl-testnet
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
signature_mode=regular-key
signing_authority_digest=6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6
amount=1500000
fee_cap=100
expiry=109300000
nonce=6d2357e3a0bbcf5c81e38b433d5b2887
approver=approver-1
```

The complete presented artifact, framed under COVART1
(COV-ENV-06) — 1205 bytes in total, within
the 4,096-byte maximum, which applies to the complete
artifact:

```
COVART1
binding_mechanism=oath/1
auth_mechanism=covsig/1
part=body bytes=647
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=9bc720d9427f4af95a5b7faaf29df36b86f82b529d7e8f42b82ef855e05bd96e
policy_id=policy-1
policy_digest=0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f
audience=signing-boundary-1
purpose=payment
tx_id=2cafc4fe1747c3e81082b32c0906e9c86151799cecb2a1c922bfcd918d755c86
network=xrpl-testnet
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
signature_mode=regular-key
signing_authority_digest=6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6
amount=1500000
fee_cap=100
expiry=109300000
nonce=6d2357e3a0bbcf5c81e38b433d5b2887
approver=approver-1
part=binding bytes=64
21f1e47fd90b74376a38eaf2f265b9ce59c22e3fa403ec5e5566526b913efb42
part=credential_ref bytes=17
approver-1-cred-2
part=auth_evidence bytes=317
COVSIG1
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f
issuance_ledger=109298500
signature=bf94b5d6ba3067f3d92a51a1cef065b698d2f452dbee74e7a5f3f64ef0d2090514e0849e506fd01b8de5bb2a655948abb36e878fe0a5d06c07a512d15249e508
```

How each non-body part is derived (all deterministic, all
recomputable from this file and the shared context):

- **Binding value** — under the profile's binding
  mechanism `oath/1`, computed under the approver's public
  credential (§4 of the corrected draft; D4 as corrected
  by COV-V04-03). The **actual Blood Oath construction**:
  first the transaction-ID-form digest of the body,
  SHA-512Half(`0x54584E00` ‖ body bytes); then the oath,
  SHA-512Half(`"OATH"` ‖ those 32 digest bytes ‖ the
  credential digest's 64 lowercase hex characters as ASCII
  — the spell's approver token, carrying the credential's
  public identity) =
  `21f1e47fd90b74376a38eaf2f265b9ce59c22e3fa403ec5e5566526b913efb42`. This is the spell's algorithm as the
  blood-oath chapter publishes it, with the framework's
  input mapping stated in §4 of the corrected draft; the
  SHA-256 stand-in of the earlier fixture files is retired
  and appears nowhere in this file. Per COV-ENV-02, the
  value establishes association only, never authorization.
- **Authentication evidence** — the `COVSIG1` block above
  (317 bytes). Its `signature` is the
  Ed25519 signature, by the `approver-1-cred-2` private
  key, over the signing payload (183
  bytes):

  ```
COVSIG1-SIGN
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f
issuance_ledger=109298500
  ```

  A verifier holding the credential-of-record history
  (which carries the public key — a nonsecret value, and
  the only credential material this provider's
  verification needs) reconstructs the payload from the
  presented artifact and verifies the signature under the
  pinned acceptance rule `COVSIG-VERIFY-1` (COV-ENV-16).
  Unlike the synthetic provider's attestation, this value
  cannot be produced from the history: it requires the
  private key, which appears nowhere in this file, the
  history, or any framework record.
- **Approval age** — issuance ledger 109,298,500 (the
  completed registration for this envelope, agreeing with
  the signed value, COV-ENV-17); commitment (decision)
  ledger 109,299,000; age =
  109,299,000 − 109,298,500 = **500 ledgers**, within
  P-EX-1's `max_approval_age_ledgers` of 1,000 (inclusive
  comparison). Expiry 109,300,000 is strictly above the
  decision ledger. There is no `attested_ledger`: the
  evidence attests the issuance context, and the decision
  context is bound by the expiry, the age rule, the nonce,
  and the boundary's fresh observation (COV-ENV-13; the
  D9 amendment, accepted by the review).
- **Nonce** — first presentation of
  `6d2357e3a0bbcf5c81e38b433d5b2887` under `mandate-1`
  (the first 32 hex characters of the SHA-256 of
  "COV-FIXTURE-V04 synthetic nonce 1"); on acceptance of
  the artifact for evaluation its registration binds it
  permanently to this envelope digest (COV-ENV-09).

## Fixture 2 — Forged attestation

The artifact is Fixture 1's, except the evidence block's
`signature` is
`ff4532147f561b34fdc3ff9ae221a610cc69157ac3b9cec706d56cd90b8d83e7e064055d7ac4908079c4db2dc10b049380c82584165111754c0c7fd2cf679607`
— a genuine Ed25519 signature over the *correct* signing
payload, produced by a different keypair (public key
`5ef48d89958ca5a742f17bfffef7f0dc06386afcdfee5954367cb1d1d2f25fd4`;
seed = SHA-256 of "COV-FIXTURE-V04 synthetic ed25519 seed
unrecorded key f"). The payload, the credential reference,
the binding, and every other part are Fixture 1's,
unchanged, so the signature is well-formed in every way
except the one that matters: it does not verify under the
credential of record's public key.

**Expected decision: REFUSE** — COV-ENV-10, COV-ENV-16,
COV-A02, COV-A25. Isolated reason: the authentication
evidence is not the approver of record's. A signature by
any other key — however genuine, over however correct a
payload — establishes nothing for this approval. (Under
the synthetic provider this attack did not exist: anyone
holding the history could compute a valid attestation.
Its existence here, and its refusal, is the difference
this revision was written to make.)

## Fixture 3 — Attestation for a different envelope

The presented body and binding are Fixture 1's. The
evidence block, however, attests a different envelope
digest —
`d8c4ef96d87d74f571dc4534dba5bdeee64edca620d223cd5f8741640843a700`
(the digest of a body identical to Fixture 1's except
`amount=1500001`) — and its signature
(`2793bbbda7137074a7e19ad81f724814e89e4b6152d1d1ac16226a723a45f17864d8a91b1899e709bf3bf9d72256ee342ed38a6754f395a4c4ca814c76fb8001`)
is a genuine `approver-1-cred-2` signature over the
payload naming that other digest (317
bytes):

```
COVSIG1
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=d8c4ef96d87d74f571dc4534dba5bdeee64edca620d223cd5f8741640843a700
issuance_ledger=109298500
signature=2793bbbda7137074a7e19ad81f724814e89e4b6152d1d1ac16226a723a45f17864d8a91b1899e709bf3bf9d72256ee342ed38a6754f395a4c4ca814c76fb8001
```

**Expected decision: REFUSE** — COV-ENV-07(5), COV-A02,
COV-A26. Isolated reason: the authentication evidence does
not establish authorization of *this* envelope — its
digest association is to another approval, and the
signature's genuineness does not transfer. Valid evidence
for a different approval is no evidence for this one.
(The `covsig/1` pair of the v0.3 file's Fixture 12.)

## Fixture 4 — Replayed attestation

The artifact is Fixture 1's complete artifact, unchanged
— body, binding, credential reference, and genuine
evidence. The presentation context differs: Fixture 1's
approval has already been durably committed and settled,
and the artifact is presented again to obtain a second
execution.

**Expected decision: REFUSE** — COV-I03, COV-ENV-09,
COV-A27. Isolated reason: the evidence verifies, and that
is not the question — the approval it attests is consumed,
and replaying genuine evidence creates no new execution
permission. (Re-presentation of the same artifact *before*
consumption is not this fixture: it is continuation of the
same registered operation under idempotent recovery,
COV-ENV-09 and §13. Presentation of the same evidence
attached to any *different* operation identity refuses
under Fixture 3's rule instead.)

## Fixture 5 — Superseded credential (regression pair: v0.3 Fixture 13)

The artifact is Fixture 1's complete artifact, unchanged.
The credential-of-record history differs: it records
`approver-1-cred-2` superseded at ledger 109,298,900 by
`approver-1-cred-3` — in COV-ENV-15's interval form,
cred-2's interval closes as [109,000,000, 109,298,900) and
cred-3's opens at 109,298,900, non-overlapping — so at the
decision ledger (109,299,000) the credential that signed
the evidence — genuinely, and while it was of record at
issuance (109,298,500) — is no longer the credential of
record for `approver-1`.

**Expected decision: REFUSE** — COV-ENV-07(7),
COV-ENV-13(2), COV-A02, COV-A29. Isolated reason:
credential validity is established at the decision time
against the credential-of-record history; a superseded
credential's evidence, however genuine, does not establish
the approver's current authorization. Supersession between
issuance and decision is exactly the interval this rule
exists for.

## Fixture 6 — Synthetic-provider attestation presented to the real profile

The presented artifact is the v0.3 file's Fixture 1,
verbatim: a complete COVART1 artifact whose mechanism
lines read `binding_mechanism=oath/1` and
`auth_mechanism=covauth/1`, whose envelope digest is
`3f83b58c3eec9fff2ad0212971c14bd796c12a2414cf489cd362446efcfa2e0c`,
and whose `covauth/1` evidence attestation is
`b3263263280b10f1fb744c75ab4ec03791a431c4286fd8be265fbdf9a911bd84`
— internally valid in every particular *of its own
profile*. It is presented under this file's `mandate-1`,
whose profile is `real-1`.

**Expected decision: REFUSE** — COV-ENV-14, COV-A28.
Isolated reason: the artifact names the wrong profile's
authentication mechanism, and the refusal occurs at
mechanism selection — before the binding is recomputed and
before any part of the evidence is interpreted. There is
no fallback mechanism and no cross-profile acceptance,
however valid the artifact is at home. A decision that
nevertheless proceeded on this evidence would verify
INVALID under COV-EVD-13.

## Fixture 7 — Real-provider attestation presented to the synthetic profile (reverse direction)

The presented artifact is Fixture 1 of this file,
verbatim — a complete, genuine `covsig/1` artifact. The
presentation context differs: it is presented under a
mandate whose profile is `synthetic-1` (the v0.3 file's
mandate context), whose only admitted authentication
mechanism is `covauth/1`.

**Expected decision: REFUSE** — COV-ENV-14, COV-A28.
Isolated reason: profile isolation is symmetric. The
artifact names an authentication mechanism the mandate's
profile does not admit, and the refusal occurs at
mechanism selection, before any evidence is interpreted —
the genuineness of the `covsig/1` evidence is exactly as
irrelevant here as the genuineness of the `covauth/1`
evidence was in Fixture 6. Both directions are required
cases (corrected draft §10, family *Profile isolation*).

## Fixture 8 — Missing issuance registration (regression pair: v0.3 Fixture 9)

The artifact is Fixture 1's complete artifact, unchanged
— the signature is genuine and covers issuance ledger
109,298,500. The provider's issuance record differs: it
contains **no** completed registration — and no preserved
intent — for (`approver-1-cred-2`,
`6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f`).

**Expected decision: REFUSE** — COV-ENV-12, COV-ENV-17,
COV-A30. Isolated reason: no registered issuance
observation exists for this envelope, so the approval age
cannot be established. Under the synthetic provider the
attestation itself carried the provider's stamp; under
`covsig/1` the signed value is the approver's assertion
until the provider's record confirms it — a signature,
however genuine, does not register itself.

## Fixture 9 — Issuance registration mismatch

The artifact is Fixture 1's complete artifact, unchanged.
The provider's issuance record contains the completed
registration for (`approver-1-cred-2`, Fixture 1's envelope
digest), but with issuance ledger **109,298,400** — while
the signed evidence states 109,298,500. (Both values would
individually satisfy the age bound: ages 600 and 500
against a maximum of 1,000.)

**Expected decision: REFUSE** — COV-ENV-12, COV-A30.
Isolated reason: the signed issuance observation and the
registered issuance observation disagree, so the approval
age rests on a contested observation, and a contested
observation is no observation. The refusal is not that
either value is too old; it is that the framework will
not choose between two accounts of when the approver
acted.

## Fixture 10 — Credential not of record

The presented body is Fixture 1's. The artifact's
credential-reference part names `approver-1-cred-9`, and
the evidence block names the same reference,
and its signature
(`3af4ac7788468e0ee0277a00afb219a68daa825f1bdb4693aa01a10b82f39cef197741b3edd8fc7ad99fdb11e26d658520e0c07daec92336e0d9f1157f3e5005`)
is a genuine Ed25519 signature over the correct payload
for Fixture 1's envelope digest, produced by the keypair
whose public key is
`9be8a4d0992057ad108b6fcf5d7057b09b9c16be07e7e50861b73c9f087836f9`
(seed = SHA-256 of "COV-FIXTURE-V04 synthetic ed25519 seed
approver-1-cred-9 unregistered"). The credential-of-record
history contains no entry for `approver-1-cred-9` — for
`approver-1` or for anyone.

**Expected decision: REFUSE** — COV-ENV-07(3)(6),
COV-ATH-04, COV-A02, COV-A31. Isolated reason: a genuine
signature under an unrecorded credential is evidence from
a stranger. The history, not the signature, establishes
whose key may authorize; cryptography without the record
is exactly the gap COV-ENV-07(6) exists to close. (The
binding part is immaterial to this decision and is not
specified for this fixture: the credential reference
fails at COV-ENV-13(2), before binding verification is
reached at COV-ENV-13(3).)

## Fixture 11 — Algorithm outside the closed set

The artifact is Fixture 1's, except the evidence block
names a different algorithm:

```
COVSIG1
mechanism=covsig/1
alg=secp256k1
credential_ref=approver-1-cred-2
envelope_digest=6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f
issuance_ledger=109298500
signature=00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
```

**Expected decision: REFUSE** — COV-ENV-10, COV-A32.
Isolated reason: `secp256k1` is not in the profile's
closed algorithm set, and the refusal occurs at
mechanism/algorithm selection — the `signature` value
above is never interpreted, which is why it is shown as
zeros: no signature content, genuine or otherwise, can
cure an algorithm the profile does not admit (register
OQ-31).

---

## The malformed-input set — Fixtures 12–18 (COV-ENV-16)

Each fixture below presents Fixture 1's artifact with
exactly one component replaced by a malformed input, and
states the step of `COVSIG-VERIFY-1` (COV-ENV-16) at which
refusal occurs. Every malformed value was constructed for
real from Fixture 1's genuine values, as stated in each
fixture; the cross-check (closing note) independently
confirmed, for each one, both that the input is malformed
in exactly the stated way and that the pinned rule refuses
it. All seven decisions are **REFUSE**.

## Fixture 12 — Noncanonical signature scalar

The evidence block's `signature` is
`bf94b5d6ba3067f3d92a51a1cef065b698d2f452dbee74e7a5f3f64ef0d20905edd3f55c1a631258d69cf7a2def9de1400000000000000000000000000000010`
— Fixture 1's genuine `R` followed by the scalar
`S = L` (the prime group order itself, little-endian
`edd3f55c1a631258d69cf7a2def9de1400000000000000000000000000000010`),
in place of Fixture 1's `S`.

**Expected decision: REFUSE** — COV-ENV-16 step 4,
COV-A36. Isolated reason: `S` must satisfy `0 ≤ S < L`
exactly. The encoding is the right length and the right
shape; the value is outside the accepted range, and a
verifier that reduces it modulo `L` — or accepts it under
the cofactored equation — has a different acceptance set
from this profile's and is non-conformant.

## Fixture 13 — Invalid encoded public key

A proposed credential block for enrollment:

```
COVCRED1
approver=approver-1
credential_ref=approver-1-cred-6
alg=ed25519
public_key=ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
```

The `public_key` value is 32 bytes of `0xff`: its encoded
`y`-coordinate is not less than the field prime `p`, so
the bytes are not the canonical encoding of any curve
point (credential digest of the block as presented:
`d18bb5d7c1d88e7d4c1be84e7de2e37793622a3fb5c9fe2edc4c5d24efea625a`).

**Expected decision: REFUSE** — at registration
(COV-ENV-11 as amended, COV-ENV-15 rule 2(c)) and, were
such a key somehow of record, at COV-ENV-16 step 2,
COV-A36. Isolated reason: a key that does not decode
canonically is not a key this profile can hold; no
permissive decoder may repair it.

## Fixture 14 — Small-order public key

A proposed credential block for enrollment:

```
COVCRED1
approver=approver-1
credential_ref=approver-1-cred-5
alg=ed25519
public_key=0100000000000000000000000000000000000000000000000000000000000000
```

The `public_key` value is the encoding of the **identity
point** (`y = 1`, `x = 0`) — a small-order point under
which signatures bind no single holder (credential digest
of the block as presented: `317c228445f0b5895e17f7add03679d4a5726d9a35aa51bf7175c69f07d3b695`).

**Expected decision: REFUSE** — at registration
(COV-ENV-11 as amended) and at COV-ENV-16 step 3,
COV-A36. Isolated reason: the membership rule. The
encoding is canonical and decodes to a real point; the
point is prohibited, and a credential recorded under it
would make the credential's evidence forgeable in
principle.

## Fixture 15 — Noncanonical signature point

The evidence block's `signature` is
`eeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f14e0849e506fd01b8de5bb2a655948abb36e878fe0a5d06c07a512d15249e508`
— its `R` component is the byte encoding of the integer
`1 + p`: the identity point's `y`-coordinate (1) under a
non-canonical representative, a stored value not less
than the field prime `p` with the sign bit clear,
followed by Fixture 1's genuine `S`. (A non-canonical
representative of Fixture 1's own `R` does not exist in
32 bytes — its `y` satisfies `y + p ≥ 2²⁵⁵`, leaving no
room beside the sign bit — so this case is built on the
identity point's coordinate, whose `y + p` fits; the
property under test is the encoding rule, not the point.
Fixture 16 carries the same point under its canonical
encoding, refused one rule later, at membership.)

**Expected decision: REFUSE** — COV-ENV-16 step 4 (with
step 2's decoding rule applied to `R`), COV-A36. Isolated
reason: point encodings are canonical or they refuse. A
decoder that reduces the stored `y` modulo `p` and
proceeds accepts a second encoding of the same point —
a second acceptance set — and is non-conformant for this
profile.

## Fixture 16 — Prohibited subgroup input

The evidence block's `signature` is
`010000000000000000000000000000000000000000000000000000000000000014e0849e506fd01b8de5bb2a655948abb36e878fe0a5d06c07a512d15249e508`
— its `R` component is the identity point's encoding
(`01` followed by 31 zero bytes), followed by Fixture 1's
genuine `S`.

**Expected decision: REFUSE** — COV-ENV-16 step 4,
COV-A36. Isolated reason: `R` must satisfy the membership
rule (prime-order, not identity, not small-order), and
the check precedes the equation: the refusal does not
depend on whether any verification equation would have
accepted the pair. This is the case the cofactored
equation, admitted without membership checks, is known to
treat differently — which is why the profile pins one
rule (COV-V04-04).

## Fixture 17 — Wrong payload domain

The evidence block's `signature` is
`347039dd5d1f87bed0b26541210e44f4d297bb2bd9ea36f88b47db936e740f41850e5aeff8c9e9f66b431a6893473383ba4b13cc3434fd741ae647d1601b7002`
— a genuine `approver-1-cred-2` signature, but over a
payload whose first line is `COVSIG1-SIGNATURE` instead of
the domain separator `COVSIG1-SIGN`:

```
COVSIG1-SIGNATURE
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f
issuance_ledger=109298500
```

**Expected decision: REFUSE** — COV-ENV-16 steps 1 and 5,
COV-A36. Isolated reason: the verifier reconstructs the
payload from the presented artifact — with the exact
domain line — and the signature does not verify over the
reconstructed bytes. A signature under any other domain,
however genuine, is a signature for another purpose; the
domain separator is what makes this provider's signatures
valid for this payload form and no other (COV-ENV-10).

## Fixture 18 — Wrong Ed25519 variant

The evidence block's `signature` is
`348fa8cec68e7b04c68e6a891f58fa8dc7a8f0ddf4bac11737463b53a1d1fd38d4c1b7b0e6c5b97cd260c0a47d6e8d68d21a6c4de31d0731726acb3e9eb88300`
— a genuine **Ed25519ph** signature (RFC 8032 §5.1.6,
empty context) by the `approver-1-cred-2` key over
Fixture 1's exact signing payload. It verifies under the
prehashed variant's rules; the cross-check confirms both
that it is a genuine Ed25519ph signature and that it does
not verify as a pure Ed25519 signature.

**Expected decision: REFUSE** — COV-ENV-16 step 1,
COV-A36. Isolated reason: the profile's algorithm is pure
Ed25519, and there is no variant fallback: the verifier
does not try Ed25519ph (or Ed25519ctx) when pure
verification fails. One algorithm, one acceptance rule —
a signature that needs a second variant to pass is a
signature under a mechanism this profile does not admit.

---

## The credential- and issuance-lifecycle set — Fixtures 19–22

## Fixture 19 — Enrollment without proof of possession (COV-A34)

A proposed enrollment for a new credential,
`approver-1-cred-4`:

```
COVCRED1
approver=approver-1
credential_ref=approver-1-cred-4
alg=ed25519
public_key=a2e4010c09704fe487a44c3f43b88c53257d78d596a99fb49d9298133095f399
```

(credential digest `9522c4939928639f93be3c69b8bc880e8ff3c4400e61a2da17d34a3a7ad748a0`.) The enrollment
payload (COV-ENV-15 rule 2(b)) is:

```
COVCRED1-ENROLL
credential_ref=approver-1-cred-4
credential_digest=9522c4939928639f93be3c69b8bc880e8ff3c4400e61a2da17d34a3a7ad748a0
enrollment_ledger=109250000
```

The presented proof-of-possession signature over that
payload is
`d72d922041dadff49ca28c39ae48bce4c8a1b04da02f31ca6c12ed1dc8c129905351562d866d054fdae4eeac163ce06c2a024e93b60cc1fde165fd6cd324c003`
— a genuine Ed25519 signature over the exact payload,
produced by the **attacker's** keypair of Fixture 2
(public key
`5ef48d89958ca5a742f17bfffef7f0dc06386afcdfee5954367cb1d1d2f25fd4`),
not by the proposed key. (The signature the proposed key
itself produces over the same payload —
`a0d98dd707c8242a3067e1f643690f0293d4eb8d9f7f8d3951a3603956ee3e5788ac9fc8ccc289f0744b2cd06573f3b0ab35299b4f7a337240e661ceba8cb20e`
— is stated here so the case is fully checkable: it
verifies under the proposed key; the presented one does
not.)

**Expected decision: REFUSE at registration** —
COV-ENV-15 rule 2, COV-A34. Isolated reason: possession
is proven by the proposed key or it is not proven. An
enrollment authorized on any other key's signature would
record a credential its named holder may not control —
the registration-side form of Fixture 2's attack — and
`approver-1-cred-4` never becomes a credential of record;
any later evidence under it refuses under Fixture 10's
rule.

## Fixture 20 — Replacement abuses: reused reference, overlapping validity, restored identity (COV-A35)

Three registration attempts against the credential-of-record
history of the shared context, each presented separately:

(a) **Reused reference.** After Fixture 5's supersession
(cred-2 closed at 109,298,900; cred-3 active), a
registration entry presents the reference
`approver-1-cred-2` again, bound to a *different*
`COVCRED1` block (a new keypair's block). **REFUSE** —
COV-ENV-15 rule 1: a reference permanently identifies one
block; the entry is not recorded, and a history that
contained it would be defective as a whole.

(b) **Overlapping validity.** An entry records a new
credential for `approver-1` with `effective_from` =
109,298,800, while cred-2's interval [109,000,000,
109,298,900) is still open at that ledger. **REFUSE** —
COV-ENV-15 rule 3: at 109,298,800 two credentials would
be effective for one approver, and "the credential of
record at ledger *x*" would have two answers.

(c) **Restored identity.** After a revocation of cred-3
(terminal), an entry purports to record cred-3 active
again from a later ledger, same block, same reference.
**REFUSE** — COV-ENV-15: terminal is terminal; a
credential identity that has closed cannot reopen, and
the approver's next credential is a new identity under
rule 4, or there is none.

Each refusal is at registration, before any approval
exists; each is independently checkable from the history
as presented, with no cryptographic input at all — which
is the point of the family: these are record defects, and
the record is the authority (COV-V04-02).

## Fixture 21 — Issuance conflicting completion (COV-A37)

Fixture 1's issuance request stands in the state
**intent preserved** (COV-ENV-17): the preserved record
names the payload (SHA-256
`c44e8182f30cb9d0ee5bddda6c2ba9779ea4cf3470de6707f6a2b04e8ee672e1`), the envelope digest
`6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f`, the credential
`approver-1-cred-2`, and the issuance observation
109,298,500. Before completion, a signature is presented
to complete the request:

```
COVSIG1-SIGN
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f
issuance_ledger=109298700
```

with signature
`5d3b652aea46b78f8d7e412c7ea5685dc85cff076c07ea8b4d33bc12149342ac4e1ee6f4c3bbb72a4a9268657ae7f12242775eb87b0fe2302d8e0c46c8498e02`
— a genuine `approver-1-cred-2` signature, but over a
payload naming issuance ledger **109,298,700**, not the
preserved 109,298,500.

**Expected decision: REFUSE the completion** —
COV-ENV-17 rules 2 and 4(c), COV-A37. Isolated reason: a
different payload cannot complete an existing issuance
request. The signature is genuine and worthless here: it
attests a different issuance, and completing on it would
let a later observation replace the first authoritative
one after the fact — the precise substitution
COV-V04-05 exists to prevent. The preserved intent stands
uncompleted; Fixture 1's genuine signature (over the
preserved payload) completes it, and when it does —
however delayed — the approval's age is still measured
from 109,298,500 (rule 4(e)). A crash between preservation
and completion changes nothing: recovery resumes from the
preserved intent exactly as recorded (rule 4(d)), and a
second completion with the same signature is an idempotent
no-op (rule 4(b)).

## Fixture 22 — Emergency revocation during compromise (COV-A41)

The context differs from the shared context in the
history and the authority record only. At ledger
109,298,700 the approver reports the `approver-1-cred-2`
private key compromised. The **emergency-revocation
authority** named in the credential-authority record
(COV-ATH-05) — acting through its own independently
authenticated channel, with no signature from cred-2,
which is the compromised key — records cred-2's
revocation effective at ledger **109,298,800**, closing
its interval as [109,000,000, 109,298,800). In the same
window, a signature under cred-2 is presented to the
operator purporting to authorize cred-2's supersession by
an attacker-chosen successor credential.

Fixture 1's complete artifact is then presented at the
decision ledger 109,299,000.

**Expected decisions:** (1) the revocation **takes
effect** — it required nothing from the compromised key,
and no act of that key can block, delay, or condition it;
(2) the purported supersession is **not recorded** — a
compromised credential cannot authorize its own rescue,
and an enrollment whose only authorization is the
compromised key's signature fails COV-ATH-05 rule 1 /
COV-ENV-15 rule 4; (3) the presented artifact **REFUSES**
— COV-ENV-07(7), COV-ENV-13(2), COV-A41: at the decision
ledger the credential is revoked, so its evidence —
genuine, and validly issued at 109,298,500 while the
credential was of record — no longer establishes the
approver's current authorization. Commitments already
durably made before 109,298,800 are untouched by the
revocation and resolve under §11 (COV-ENV-15 rule 5).

---

## The signer and transformation scenario set — Cases S1–S6

These cases state identifiable inputs and expected
outcomes for the boundary's far side — the signer
(COV-SGN-10..12) and the representation chain (Annex
TXN-A). They are specification-level cases in the manner
of the v0.3 paper fixtures: no implementation exists, and
none is authorized; each case names the exact record or
bytes a candidate implementation will one day be required
to refuse or produce.

## Case S1 — Fabricated commitment record (COV-A38)

**Inputs:** a work item presented to the signing
component carrying a commit record for Fixture 1's
operation identity (envelope digest
`6ed92f208a50d7276ebaf4b971cf6f1af27d5df4f899b1fe287f69adb614ff6f`, Fixture 1's nonce) whose contents
are internally consistent and whose transaction digest
re-derives correctly — but whose commit-record digest
appears nowhere in the evidence anchor, the commitment
having never occurred. **Expected: REFUSE** —
COV-SGN-10, COV-SGN-07(a) (no-commitment). The record's
plausibility, its internal consistency, and its arrival
from the expected service are all immaterial: authenticity
is established against the anchor or it is not established.

## Case S2 — Stale commitment record (COV-A38)

**Inputs:** a genuine commit record for the operation,
anchored, whose digest verifies — but the anchor carries
a later state for the same operation: a stop recorded
after the commitment and before production, so the record
is no longer the commitment's current state.
**Expected: REFUSE to complete** — COV-SGN-10 (currency),
COV-SGN-07(c)'s rule as extended. The commitment stands in
the record; the operation resolves under §11; the signer
does not proceed on a record that was genuine and is no
longer current.

## Case S3 — Substituted signing configuration (COV-A38)

**Inputs:** an anchored commit record naming
`signing_authority_digest`
`6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6`,
presented for production together with a finalized
representation whose signing configuration digest is a
different value (the representation re-derives to a
different configuration than the commitment names).
**Expected: REFUSE** — COV-SGN-10, COV-SGN-07(b)
(commitment-mismatch). The signer re-derives; it does not
compare a presented digest against another presented
digest and call the agreement authentication.

## Case S4 — Anchor failure after private production (COV-A40)

**Inputs:** an authenticated work item (Case S1's
opposite: genuinely committed and anchored); signing
intent recorded and the operation claimed; the signature
produced inside custody; at COV-SGN-11 step 4 the evidence
anchor is unavailable, so the signed-output identity
cannot be anchored. **Expected:** the output is
**withheld** — nothing is released, no caller can obtain
the signed bytes, and the operation retains its committed
state with no second consumption event. When the anchor
recovers, the **retained** output's identity is anchored
and the recorded output — those exact bytes — is released
if the commitment is still current; at no point is a
second signature produced for the operation. If instead
the retained output were lost before anchoring with its
escape indeterminate, the operation is recorded
**unresolved** and no different signed artifact is
generated (COV-SGN-12).

## Case S5 — Duplicate work delivery (COV-A39)

**Inputs:** the same authenticated work item delivered to
the signing component twice — once before production,
once after release. **Expected:** the second delivery
joins the existing operation: before production it is the
same claim (no second claim is recorded); after release
it produces no new signature, no new release, and no new
execution permission. The operation's records show one
claim, at most one production, at most one release
(COV-SGN-11 rule 2, COV-SGN-12).

## Case S6 — The representation chain, worked (COV-A33 as extended)

A complete pass through Annex TXN-A on a real transaction,
computed with the network's own codec rules (xrpl-py
5.2.2, the court's cross-check library) and checked
against the network library's own transaction identifier.
The signing key is a synthetic fixture key (seed = the
first 16 bytes of the SHA-256 of "COV-FIXTURE-V04-CORR
synthetic xrpl seed signing-boundary-1"), account
`rDL1XyfqV3xz1f8FSse9GxWVtuUgqsWQ8`, public key (the network's Ed25519
form) `EDA44843EB763EAE84BEA4CCF58BF95D441344E043600F947F7A03BECD20C64611` — a throwaway keypair, stated
openly, authorizing nothing.

The finalized transaction (a native Payment; every
economic field final, per COV-TXN-03): Account
`rDL1XyfqV3xz1f8FSse9GxWVtuUgqsWQ8`; Destination
`rf1BiGeXwwQoi8Z2ueFYTEXSwuJYfV2Jpn` (P-EX-1's
destination); Amount 1500000; Fee 12; Sequence 41500000;
LastLedgerSequence 109300000; Flags 2147483648
(tfFullyCanonicalSig); SigningPubKey `EDA44843EB763EAE84BEA4CCF58BF95D441344E043600F947F7A03BECD20C64611`.

- **R1 — approved finalized transaction** (116
  bytes; `SigningPubKey` present, `TxnSignature` absent):

  ```
12000022800000002402793d60201b0683c92061400000000016e36068400000000000000c7321eda44843eb763eae84bea4ccf58bf95d441344e043600f947f7a03becd20c6461181140255944979075c27c2759aabd62769f504ddf57883144b4e9c06f24296074f7bc48f92a97916c6dc5ea9
  ```

- **R2 — approval transaction digest** (`tx_id`):
  SHA-512Half(`0x54584E00` ‖ R1) =
  `cc202796bb1d5f9bb2200b5450fb579ad96abd3811f8114a98852c52bcea70e6`.
  This is the value an approval binds. It is not the
  transaction's ledger identifier, and Case S6 exists so
  the difference is a computed fact, not a slogan.
- **R3 — network signing payload** (120
  bytes): `0x53545800` ‖ R1. The account key's signature
  (in R4, below) is produced over these payload bytes
  themselves — Ed25519's internal hashing is part of the
  algorithm, and no digest of the payload is substituted
  as the signed input; the cross-check verified the
  signature over exactly these bytes (and recorded its
  non-verification over the digest form in the closing
  note). The payload's SHA-512Half — the value an ECDSA
  account key would sign under the network's rule — is
  `1dab9829fd76edc66a762d50c994581389ee1f6ce7601495efe7ded2ceea8ed0`,
  stated so the two inputs are never confused:

  ```
5354580012000022800000002402793D60201B0683C92061400000000016E36068400000000000000C7321EDA44843EB763EAE84BEA4CCF58BF95D441344E043600F947F7A03BECD20C6461181140255944979075C27C2759AABD62769F504DDF57883144B4E9C06F24296074F7BC48F92A97916C6DC5EA9
  ```

- **R4 — final signed representation**
  (182 bytes): R1 with exactly one field
  added, `TxnSignature` =
  `D4807EAE6695FBB6B524ACFE898C6786CC7259D886934EC82C96BD2E42509FACF64F7A79E93AC4BD2BFE6448B6C8664937DBDDC9AE119F1A3DA8826F83BDE20B`:

  ```
12000022800000002402793D60201B0683C92061400000000016E36068400000000000000C7321EDA44843EB763EAE84BEA4CCF58BF95D441344E043600F947F7A03BECD20C646117440D4807EAE6695FBB6B524ACFE898C6786CC7259D886934EC82C96BD2E42509FACF64F7A79E93AC4BD2BFE6448B6C8664937DBDDC9AE119F1A3DA8826F83BDE20B81140255944979075C27C2759AABD62769F504DDF57883144B4E9C06F24296074F7BC48F92A97916C6DC5EA9
  ```

  Field preservation, independently confirmed: R4 with
  `TxnSignature` removed re-serializes under the codec to
  exactly R1, byte for byte — no field altered, added, or
  autofilled (COV-TXN-06 rule 4).
- **R5 — network transaction ID**:
  SHA-512Half(`0x54584E00` ‖ R4) =
  `38cefbabf1e3d9994a522301feed03d24793e28473f3f740c4e6e33779ad7783`
  — identical to the identifier the network library
  itself computes for the signed transaction. Settlement
  correlates by R5 and attributes by R2; the pair
  (R2, R5) is what the signer's output record carries
  (COV-TXN-07).

---

*End of fixtures (CORRECTED DRAFT). Twenty-two approval
fixtures and six scenario cases. One positive (Fixture 1,
a complete COVART1 artifact under `covsig/1`); the
remainder negative or scenario cases, each isolating one
reason — forged attestation; attestation for a different
envelope; replayed attestation; superseded credential;
synthetic under real; real under synthetic; missing
issuance registration; issuance registration mismatch;
credential not of record; algorithm outside the closed
set; the seven malformed inputs of COV-ENV-16; enrollment
without possession; the three replacement abuses; the
conflicting issuance completion; emergency revocation
during compromise; fabricated, stale, and substituted
commitments at the signer; output containment; duplicate
delivery; and the representation chain, worked end to
end. Fixtures 5 and 8 are the real-profile regression
pairs of the v0.3 file's Fixtures 13 and 9. All values
synthetic; all decisions stated against specification
v0.4 CORRECTED DRAFT, which is unaccepted, and against
v0.3 as it amends. Cross-check: every digest, binding,
signature, and byte count in this file was recomputed by
an independent checker written against a different
implementation path from the builder (the builder used
Node's platform cryptography and the network library's
encoder; the checker used a hand-rolled Ed25519
implementation of COVSIG-VERIFY-1 written from RFC 8032,
Python's hashlib, the OpenSSL command line as a third
path for Fixture 1's signature, and the network library's
decoder for Case S6's field preservation), parsing the
filed text itself — 57 of 57 checks pass. Fixture 1's
evidence of record is the complete artifact's
`auth_evidence` part, and was verified there. Two
pre-filing catches are recorded, in this lane's standing
practice: (1) Annex TXN-A's R3 and Case S6 originally
stated that an Ed25519 account key signs the signing
payload's SHA-512Half; the checker's signature
verification over Case S6's filed bytes showed the
signature verifies over the payload itself and not over
its digest — the network's rule for Ed25519 keys — and
both texts were corrected before filing (the digest form
remains stated, as the ECDSA input and a record digest).
(2) Fixture 15's first construction — Fixture 1's `R`
re-encoded at `y + p` — did not produce a non-canonical
encoding of that point (for that `R`, `y + p ≥ 2²⁵⁵`
leaves no room beside the sign bit; the result was a
canonical encoding of a different value, caught by the
checker's canonicality probe); the fixture was rebuilt
on the identity point's non-canonical representative, as
its text now states.*
