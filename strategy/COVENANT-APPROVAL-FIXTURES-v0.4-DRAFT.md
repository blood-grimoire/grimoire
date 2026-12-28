# Covenant approval fixtures — real-authentication profile (specification v0.4 DRAFT)

**Status:** DRAFT companion to
[COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md)
§3 and §7 — **unaccepted**, like the draft it serves. These
fixtures specify the `covsig/1` provider's concrete
behavior for the real-authentication profile (`real-1`).
They do not replace the v0.3 fixtures, which remain
normative for the synthetic profile (`synthetic-1`) and
stand unedited; the two files govern different profiles,
and COV-ENV-14 makes presenting one profile's artifacts
under the other a refusal (Fixture 6 below). **In this
file, every digest and every signature is what it claims
to be:** each was computed from the construction rules of
the v0.4 draft (§3: COV-ENV-10, COV-ENV-11, COV-ENV-12)
and cross-checked before filing by an independent
recomputation using a different implementation (see the
closing note). All keys are synthetic fixture keys,
derived from the labeled strings stated below; their
private keys are reproducible by anyone from those labels,
which is the point — a fixture anyone can reconstruct —
and also why they authorize nothing anywhere: no
operational key, live artifact, or signing service stands
behind any value here.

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
mechanism is a property of the profile and of the
mandate's profile identifier, not of the policy, so the
policy and its digest carry across profiles unmodified;
the mandate digest is
`39a0e8273df8f598561a023e50ddab9662621f5447d7af24a9971e3e84bb2ecc`
(SHA-256 of the labeled synthetic string "COV-FIXTURE-V04
synthetic mandate mandate-1 version 1 covsig profile");
the authorized signing configuration is the regular-key
configuration of `signing-boundary-1`, digest
`6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6`
(carried from the v0.3 context — the signing configuration
is the boundary's, and the approver's authentication
provider does not touch it); the credential of record for
`approver-1` is `approver-1-cred-2`, an Ed25519 credential
whose credential block (COV-ENV-11) is:

```
COVCRED1
approver=approver-1
credential_ref=approver-1-cred-2
alg=ed25519
public_key=a3a32a658d54737c2ceb3ffb0831759cfde33144cd9bc26a2210d5655963a369
```

(149 bytes; credential digest
`636e699913937acc6301ad3abce320bdcbc850970f78a824d842d88f93ead3c8`,
the SHA-256 of the block's canonical bytes.) The keypair
is the Ed25519 keypair whose 32-byte seed is the SHA-256
of the labeled synthetic string "COV-FIXTURE-V04 synthetic
ed25519 seed approver-1-cred-2" — stated openly, so any
reader can reproduce every signature in this file, and so
no reader mistakes the fixture key for a protected one.
The history records `approver-1-cred-2` effective from
ledger 109,000,000 and not superseded or revoked at any
fixture's decision ledger (except where a fixture states
otherwise). The provider's issuance record contains the
registration (`approver-1-cred-2`, Fixture 1's envelope
digest) → issuance ledger 109,298,500 (except where a
fixture states otherwise). The finalized transaction of
Fixture 1 is a direct native Payment of 1,500,000 drops
from the source to the policy's destination, fee 12 drops,
digest
`2cafc4fe1747c3e81082b32c0906e9c86151799cecb2a1c922bfcd918d755c86`
(SHA-256 of the labeled synthetic string "COV-FIXTURE
synthetic finalized transaction payment 1500000 drops" —
a stand-in for the network's canonical binary encoding;
under the real profile this stand-in is a fixture device
only, and §6 / COV-A33 of the v0.4 draft govern what
replaces it in an implementation). The decision moment's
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
under the credential of record (COV-ENV-05 step (a), as
scoped by the v0.4 draft's D4); the `covsig/1` evidence
establishes, by a signature only the approver's key could
produce, that the approver of record authorized this exact
envelope (COV-ENV-10, step (b)); the issuance record
exists and agrees with the signed issuance observation
(COV-ENV-12); the approval age is within the policy bound;
and the approval is eligible for reservation and, at the
commitment point, for the durable authorization commit
(§9), subject to the state checks of COV-I01 at that
moment. ACCEPT here is a specification-level decision
against these rules; no implementation exists, and none is
authorized by the draft this file serves.

Canonical body (647 bytes; envelope digest
`877217d94c2f14f5a5c2df15d3f42f46872d794643d65fd40d3866e3b27aa217`):

```
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=39a0e8273df8f598561a023e50ddab9662621f5447d7af24a9971e3e84bb2ecc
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
(COV-ENV-06) — 1,205 bytes in total, within the
4,096-byte maximum, which applies to the complete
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
mandate_digest=39a0e8273df8f598561a023e50ddab9662621f5447d7af24a9971e3e84bb2ecc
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
b341b2ede4682fecd98234a14779c2c55928a660781d16d950fa880ba78441ca
part=credential_ref bytes=17
approver-1-cred-2
part=auth_evidence bytes=317
COVSIG1
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=877217d94c2f14f5a5c2df15d3f42f46872d794643d65fd40d3866e3b27aa217
issuance_ledger=109298500
signature=0a3d5bb25bdda89f7bc076a8cb951a498ee9f36f1475d1cafa2de99ee5496d288a6021a0eb80361187fba3129dcdd3df34d2e0fa138f705a28280a692b57b107
```

How each non-body part is derived (all deterministic, all
recomputable from this file and the shared context):

- **Binding value** — under the profile's binding
  mechanism `oath/1`, computed under the approver's public
  credential (v0.4 draft, D4). The fixture's synthetic
  stand-in for the Oath binding, stated openly as in the
  v0.3 file: the SHA-256 of the credential digest's 32 raw
  bytes followed by the canonical body bytes =
  `b341b2ede4682fecd98234a14779c2c55928a660781d16d950fa880ba78441ca`.
  The stand-in preserves the contract property that
  matters here: the value is a deterministic function of
  the credential and the exact body, and nothing else —
  and, per COV-ENV-02, it establishes association only,
  never authorization.
- **Authentication evidence** — the `COVSIG1` block above
  (317 bytes). Its `signature` is the Ed25519 signature,
  by the `approver-1-cred-2` private key, over the signing
  payload (183 bytes):

  ```
  COVSIG1-SIGN
  mechanism=covsig/1
  alg=ed25519
  credential_ref=approver-1-cred-2
  envelope_digest=877217d94c2f14f5a5c2df15d3f42f46872d794643d65fd40d3866e3b27aa217
  issuance_ledger=109298500
  ```

  A verifier holding the credential-of-record history
  (which carries the public key — a nonsecret value, and
  the only credential material this provider's
  verification needs) reconstructs the payload from the
  presented artifact and verifies the signature exactly
  (COV-ENV-10). Unlike the synthetic provider's
  attestation, this value cannot be produced from the
  history: it requires the private key, which appears
  nowhere in this file, the history, or any framework
  record.
- **Approval age** — issuance ledger 109,298,500 (the
  provider's registered issuance record for this envelope,
  agreeing with the signed value, COV-ENV-12); commitment
  (decision) ledger 109,299,000; age =
  109,299,000 − 109,298,500 = **500 ledgers**, within
  P-EX-1's `max_approval_age_ledgers` of 1,000 (inclusive
  comparison). Expiry 109,300,000 is strictly above the
  decision ledger. There is no `attested_ledger`: the
  evidence attests the issuance context, and the decision
  context is bound by the expiry, the age rule, the nonce,
  and the boundary's fresh observation (v0.4 draft,
  COV-ENV-13).
- **Nonce** — first presentation of
  `6d2357e3a0bbcf5c81e38b433d5b2887` under `mandate-1`
  (the first 32 hex characters of the SHA-256 of
  "COV-FIXTURE-V04 synthetic nonce 1"); on acceptance of
  the artifact for evaluation its registration binds it
  permanently to this envelope digest (COV-ENV-09).

## Fixture 2 — Forged attestation

The artifact is Fixture 1's, except the evidence block's
`signature` is
`4a1c750223377a4b72b3fcc861765462e35db9ac5017909964ee138157ee3c93dcaca5d68f4367ef491cf6f16430b182876ddd7e66a8bdb8ee88ceb400d12c02`
— a genuine Ed25519 signature over the *correct* signing
payload, produced by a different keypair (public key
`5ef48d89958ca5a742f17bfffef7f0dc06386afcdfee5954367cb1d1d2f25fd4`;
seed = SHA-256 of "COV-FIXTURE-V04 synthetic ed25519 seed
unrecorded key f"). The payload, the credential reference,
the binding, and every other part are Fixture 1's,
unchanged, so the signature is well-formed in every way
except the one that matters: it does not verify under the
credential of record's public key.

**Expected decision: REFUSE** — COV-ENV-10, COV-A02,
COV-A25. Isolated reason: the authentication evidence is
not the approver of record's. A signature by any other
key — however genuine, over however correct a payload —
establishes nothing for this approval. (Under the
synthetic provider this attack did not exist: anyone
holding the history could compute a valid attestation.
Its existence here, and its refusal, is the difference
this revision was written to make.)

## Fixture 3 — Attestation for a different envelope

The presented body and binding are Fixture 1's. The
evidence block, however, attests a different envelope
digest —
`0d9b55c9b51b29e1ac9a8c6d818686055737168e5d4fa02f07abf7d9e2b6e5df`
(the digest of a body identical to Fixture 1's except
`amount=1500001`) — and its signature
(`0c522af63471ab3df31c3b88b0217368175d294595686c788124e881460de9ed5b5b34d5499b001e23f7db55f7a1a7322e59ca6f21f9ab9366d678ba7096f20c`)
is a genuine `approver-1-cred-2` signature over the
payload naming that other digest (317 bytes):

```
COVSIG1
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=0d9b55c9b51b29e1ac9a8c6d818686055737168e5d4fa02f07abf7d9e2b6e5df
issuance_ledger=109298500
signature=0c522af63471ab3df31c3b88b0217368175d294595686c788124e881460de9ed5b5b34d5499b001e23f7db55f7a1a7322e59ca6f21f9ab9366d678ba7096f20c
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
`approver-1-cred-3`, so at the decision ledger
(109,299,000) the credential that signed the evidence —
genuinely, and while it was of record at issuance
(109,298,500) — is no longer the credential of record for
`approver-1`.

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
however valid the artifact is at home. (Symmetrically,
Fixture 1 of this file presented under a `synthetic-1`
mandate refuses on the same rule.) A decision that
nevertheless proceeded on this evidence would verify
INVALID under COV-EVD-13.

## Fixture 7 — Missing issuance registration (regression pair: v0.3 Fixture 9)

The artifact is Fixture 1's complete artifact, unchanged
— the signature is genuine and covers issuance ledger
109,298,500. The provider's issuance record differs: it
contains **no** entry for (`approver-1-cred-2`,
`877217d94c2f14f5a5c2df15d3f42f46872d794643d65fd40d3866e3b27aa217`).

**Expected decision: REFUSE** — COV-ENV-12, COV-A30.
Isolated reason: no registered issuance observation exists
for this envelope, so the approval age cannot be
established. Under the synthetic provider the attestation
itself carried the provider's stamp; under `covsig/1` the
signed value is the approver's assertion until the
provider's record confirms it — a signature, however
genuine, does not register itself.

## Fixture 8 — Issuance registration mismatch

The artifact is Fixture 1's complete artifact, unchanged.
The provider's issuance record contains the entry for
(`approver-1-cred-2`, Fixture 1's envelope digest), but
with issuance ledger **109,298,400** — while the signed
evidence states 109,298,500. (Both values would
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

## Fixture 9 — Credential not of record

The presented body is Fixture 1's. The artifact's
credential-reference part names `approver-1-cred-9`, and
the evidence block names the same reference,
and its signature
(`54e2316809a9036ddb9ebbdfea0417a0c92324efeb0100d64e647a7d1f172246b24663131ea1d4f243d961e1e10599e03ff47998d561e83eb4dee9b718c7b601`)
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

## Fixture 10 — Algorithm outside the closed set

The artifact is Fixture 1's, except the evidence block
names a different algorithm:

```
COVSIG1
mechanism=covsig/1
alg=secp256k1
credential_ref=approver-1-cred-2
envelope_digest=877217d94c2f14f5a5c2df15d3f42f46872d794643d65fd40d3866e3b27aa217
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

*End of fixtures (DRAFT). Ten fixtures: one positive
(Fixture 1, a complete COVART1 artifact under `covsig/1`)
and nine negatives, each isolating one refusal reason —
forged attestation; attestation for a different envelope;
replayed attestation; superseded credential;
synthetic-provider attestation presented to the real
profile; missing issuance registration; issuance
registration mismatch; credential not of record; algorithm
outside the closed set. Fixtures 5 and 7 are the
real-profile regression pairs of the v0.3 file's Fixtures
13 and 9. All values synthetic; all decisions stated
against specification v0.4 DRAFT, which is unaccepted, and
against v0.3 as it amends. Every digest and signature in
this file was computed from the labeled derivation strings
and the draft's construction rules, and then checked by an
independent cross-check — a separate implementation that
parsed this file as written, recomputed every digest, and
verified every signature against the stated public keys
rather than regenerating them: **23/23 checks pass**. The
cross-check caught one defect during preparation (a
129-character placeholder where Fixture 10 requires
exactly 128), corrected before filing and verified in the
filed form.*
