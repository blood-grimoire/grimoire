# Covenant approval fixtures — real-authentication profile (specification v0.4, INTEGRATION-CORRECTED DRAFT)

**Status:** DRAFT companion to
[COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md)
(37,438 bytes, sha256
`9532727d0ddb102f9152201932b8650046e92f5de2f38a81f8d330ae9ec52c2a`)
— **unaccepted**, like the draft it serves. This file
**supersedes**
[COVENANT-APPROVAL-FIXTURES-v0.4-CORRECTED-DRAFT.md](COVENANT-APPROVAL-FIXTURES-v0.4-CORRECTED-DRAFT.md)
for the real-authentication profile (`real-1`): that file
stands unedited as the record of the corrected draft, and
every fixture in it that this correction does not change
in substance is carried here with its number's lineage
noted. The v0.3 fixtures remain normative for the
synthetic profile (`synthetic-1`) and stand unedited.
**In this file, every digest and every signature is what
it claims to be:** each was computed from the construction
rules of the specification as corrected by the integration
correction (COV-MAN-04, COV-MAN-05, COV-ENV-10,
COV-ENV-11 as amended, COV-ENV-15, COV-ENV-16,
COV-ENV-17 as amended, COV-ATH-07, and the `oath/1`
application of §4 of the corrected draft) and
cross-checked before filing by an independent
recomputation using a different implementation (see the
closing note). All keys are synthetic fixture keys,
derived from the labeled strings stated below; their
private keys are reproducible by anyone from those
labels, which is the point — a fixture anyone can
reconstruct — and also why they authorize nothing
anywhere: no operational key, live artifact, or signing
service stands behind any value here. Per COV-ATH-05,
keys of this kind must never be enrolled as operational
credentials.

**What changed from the corrected draft's fixtures, and
why:** (1) the mandate's two grammar-violating values are
corrected — `interpretation_revision` is now
`covspec-0.4.1` and `signing_identity_ref` is now
`signing-boundary-1.regular-key`, both conforming to
COV-ENV-01 — and the mandate digest and every dependent
value are recomputed (COV-V04-01); (2) the revision
mapping entry of COV-MAN-05 is stated in full below, so
`covspec-0.4.1` resolves to the exact governing
artifacts (COV-V04-01); (3) **Fixture 1 is rebuilt as
one integrated positive fixture**: its `tx_id` is the
canonical `R2` of a real finalized transaction `R1` in
the fixture's own context — the retired labeled-string
stand-in is gone — and the fixture runs from mandate and
policy through the signed output `R5` and settlement
correlation (COV-V04-07); (4) every fixture whose values
depended on the old mandate digest, envelope digest, or
`tx_id` is regenerated (Fixtures 2, 3, 8, 10, 11, 12,
15, 16, 17, 18, 21, and Cases S1 and S3 where they state
the envelope digest or the signing configuration); (5)
Fixture 23 (terminal refusal of an issuance request) and
Cases S7–S12 (the production/release ordering contract
and the approval-tool agreement contract) are added
(COV-V04-04, COV-V04-05, COV-V04-06). Fixtures 4, 5, 6,
7, 9, 13, 14, 19, 20, 22 and Cases S2, S4, S5, S6 are
carried from the corrected file unchanged in substance —
their isolated reasons do not touch the corrected
values, and Case S6's chain stands in its own context
exactly as the corrected review verified it.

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
interpretation_revision=covspec-0.4.1
policy_id=policy-1
policy_digest=0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
signing_identity_ref=signing-boundary-1.regular-key
allowance_per_op_principal=2000000
allowance_cumulative_principal=3000000
allowance_per_op_fee=100
allowance_cumulative_fee=300
expiry=110000000
version=1
predecessor_digest=0000000000000000000000000000000000000000000000000000000000000000
```

(584 bytes; **mandate digest
`204d0f98eaeab95de0ec38552f09f860e48c3ba0f336cb30ccb9f60df4689cdc`**, the SHA-256 of the block's
canonical bytes — binding the network profile, the
authentication profile, the interpretation revision, the
version, and the lineage, per COV-V04-01. Both
identifier values conform to COV-ENV-01's grammar; the
corrected draft's block, whose two slash-bearing values
did not, stands in that file as the record of the
defect.) The interpretation revision `covspec-0.4.1`
resolves, under COV-MAN-05, through this revision
mapping entry:

```
COVREV1
interpretation_revision=covspec-0.4.1
artifact_count=4
artifact_1=COVENANT-FRAMEWORK-SPEC-v0.3.md
artifact_1_digest=67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f
artifact_2=COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md
artifact_2_digest=60ca19b371746b53995ad852d4a6400214d2e957434b0236cacf2af9356a818f
artifact_3=COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md
artifact_3_digest=6e14fdb4663e2e6e70f51505ad9ce3b10d4792dd9a565305c7c9af128bce5766
artifact_4=COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md
artifact_4_digest=9532727d0ddb102f9152201932b8650046e92f5de2f38a81f8d330ae9ec52c2a
```

(606 bytes; **entry digest
`96080c903610f2ed34cf3dcd3b102b26ee51db73a85683cdb4c56658b92fa5a9`**, the SHA-256 of the entry's
canonical bytes — the entry is authenticated by its
inclusion, under that digest, in the trusted release
manifest or an authenticated revision registry; the four
artifact digests are the SHA-256 values of the filed
specification files, so any reader can verify the
mapping against the repository.) The authorized signing
configuration is stated concretely: reference
`signing-boundary-1.regular-key`, the regular-key
configuration of `signing-boundary-1` for source account
`r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59`, mode `regular-key`,
whose authorized public key is the Ed25519 key
`EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC49500` — the keypair of the synthetic XRPL
seed `sEdVsLNWczy5wZwg5kZQhMZ7CKxpXex`, derived from the labeled string
"COV-FIXTURE-V04-INT synthetic xrpl seed
signing-boundary-1 regular-key" (seed entropy = the
first 16 bytes of the string's SHA-256, encoded as an
Ed25519 family seed; the keypair's own classic address,
`rH7ASzTMtv5WwyZXKVaFG8XUR9wqMUTtC9`, plays no role — the key serves as
the source account's regular key). The configuration's
digest — the digest under which the trusted release
manifest (§14) records this configuration, and the value
the policy P-EX-1 itself binds — is
`6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6`
(carried from the v0.3 context, where it names this same
configuration). The reference's text grants no authority
independently; authority flows from the manifest record
it names. The credential of record for `approver-1` is
`approver-1-cred-2`, an Ed25519 credential whose
credential block (COV-ENV-11) is:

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
transaction of Fixture 1 is a real finalized
representation `R1` under Annex TXN-A — a direct native
Payment of 1,500,000 drops from the source to the
policy's destination, fee 12 drops, sequence 41,500,001,
last-ledger bound 109,300,000, `SigningPubKey` the
authorized regular key above — stated byte-for-byte in
Fixture 1, whose `tx_id` is its canonical `R2`. The
decision moment's validated ledger index — the
boundary's own freshly obtained validated tip — is
109,299,000, and the decision observation is that same
index (lag 0, COV-POL-23). Each fixture states only what
differs from this context.

Canonical bodies are shown exactly: LF line endings, no
trailing LF, fields in §8 order. The byte count and the
SHA-256 of the body (the `envelope_digest` of §8) are
stated for each, so a constructor can verify its output
byte-for-byte.

---

## Fixture 1 — Complete valid approval under `covsig/1`, integrated (complete artifact)

*The profile's positive fixture, rebuilt under
COV-V04-07 as one internally consistent whole: mandate,
policy, transaction, envelope, binding, signature,
issuance, reservation, commitment, signed output, and
settlement agree within this fixture's own context. No
value is imported from any other case.*

**The transaction chain (Annex TXN-A).** The finalized
transaction is the sequence-based native Payment:
`Account` = `r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59`,
`Destination` = `rf1BiGeXwwQoi8Z2ueFYTEXSwuJYfV2Jpn`
(the destination policy P-EX-1 admits), `Amount` =
`1500000`, `Fee` = `12`, `Sequence` = 41500001,
`LastLedgerSequence` = 109300000 (the envelope's
expiry; never beyond it, COV-TXN-05), `Flags` =
2147483648 (`tfFullyCanonicalSig`, the only flag
permitted and required), `SigningPubKey` =
`EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC49500` (the authorized regular key of the
signing configuration, required in `R1` under
COV-TXN-05 as amended), no `TxnSignature`, no
`DestinationTag` (the policy's tag mode is prohibited),
no `Memos`. Its canonical serialization `R1` is 116
bytes:

```
12000022800000002402793d61201b0683c92061400000000016e36068400000000000000c7321edbc7f7aee6945229812c94b70cb53b829171723bf4931d2abc8d17afb5bc4950081145e7b112523f68d2f5e879db4eac51c6698a6930483144b4e9c06f24296074f7bc48f92a97916c6dc5ea9
```

`R2` = SHA-512Half(`0x54584E00` ‖ `R1`) =
`bcc6a830fdf3d79a92db197634af1874b3616ae750440edf2aca34f8b3169d55` — the value the envelope's `tx_id` below
carries. The signing payload `R3` = `0x53545800` ‖
`R1` is 120 bytes; its SHA-512Half (the digest an
ECDSA account key would sign) is
`e0fdd352057095a8214b68f11d4b92434fcba1e44b19ebc69a4aa6a9c949c80d`; the Ed25519 regular key signs
the payload `R3` itself (Annex TXN-A).

**The envelope.** Canonical body (647 bytes), exactly:

```
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=204d0f98eaeab95de0ec38552f09f860e48c3ba0f336cb30ccb9f60df4689cdc
policy_id=policy-1
policy_digest=0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f
audience=signing-boundary-1
purpose=payment
tx_id=bcc6a830fdf3d79a92db197634af1874b3616ae750440edf2aca34f8b3169d55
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

**Envelope digest:**
`c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`

**The complete artifact** (`COVART1`, 1,205 bytes):
binding mechanism `oath/1`, authentication mechanism
`covsig/1`; parts in order — body (647 bytes),
binding (64 bytes), credential reference (17 bytes),
authentication evidence (317 bytes):

```
COVART1
binding_mechanism=oath/1
auth_mechanism=covsig/1
part=body bytes=647
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=204d0f98eaeab95de0ec38552f09f860e48c3ba0f336cb30ccb9f60df4689cdc
policy_id=policy-1
policy_digest=0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f
audience=signing-boundary-1
purpose=payment
tx_id=bcc6a830fdf3d79a92db197634af1874b3616ae750440edf2aca34f8b3169d55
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
29ccfc9e8cc4a0a0443679f2ca5c38dd4d7c0e3cc5b3ed2b33f5d3de128e0ce5
part=credential_ref bytes=17
approver-1-cred-2
part=auth_evidence bytes=317
COVSIG1
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426
issuance_ledger=109298500
signature=06ab42f526451610646d0da83f7e273924988a201203b82cd5ce01a5bba4e48c60e9f5eae0d79815fd13f9e9f42e46dd32718efd1c40f00ee4b36b8a848eec01
```

**Blood Oath binding (actual construction):**
`29ccfc9e8cc4a0a0443679f2ca5c38dd4d7c0e3cc5b3ed2b33f5d3de128e0ce5` — SHA-512Half(`"OATH"` ‖
SHA-512Half(`0x54584E00` ‖ body) ‖ credential-digest
hex token), per the construction the corrected review
accepted (COV-V04-03, closed).

**Decision: ACCEPT**, with these comparisons stated:

- The mandate digest recomputes from the canonical
  `COVMAN2` block above (COV-MAN-04); both identifier
  values conform to COV-ENV-01; the revision
  `covspec-0.4.1` resolves through the `COVREV1` entry
  stated in the shared context, whose enumerated
  digests match the governing artifacts (COV-MAN-05).
- The transaction re-derives from the finalized
  representation: `R1` parses under the profile's
  codec, is final-form under COV-TXN-05 as amended
  (`SigningPubKey` present and equal to the authorized
  key; `TxnSignature` absent), and recomputes to the
  `tx_id` the body carries (COV-TXN-03, Annex TXN-A).
  Destination ∈ the policy's destination set; amount
  1,500,000 ≤ per-operation bound 2,000,000; fee 12 ≤
  `fee_cap` 100 and ≤ the policy fee bound 100;
  `LastLedgerSequence` 109,300,000 = expiry, never
  beyond it. The approval tool's input contract
  (COV-ATH-07) is exercised over this same pair in
  Case S12.
- Issuance validity interval: issuance ledger
  109,298,500 ∈ [109,000,000, —) (COV-ENV-17 rule
  4(a)); credential of record at issuance (rule 4(e));
  the payload hash in the preserved intent equals the
  SHA-256 of the payload the signature is checked
  against (rule 2); approval age 109,299,000 −
  109,298,500 = 500 ≤ 1,000 (rule 4(b)); `alg` ∈ the
  closed set (rule 4(c)); the signature verifies under
  `COVSIG-VERIFY-1` (rule 4(d)); credential of record
  at decision (rule 4(f)).
- Policy and envelope checks of §11 pass as in the
  corrected fixture: mandate current, source match,
  purpose `payment`, signature mode `regular-key`
  matching the policy's required mode and the envelope,
  audience `signing-boundary-1`, nonce unconsumed at
  decision.

**The preserved issuance record.** Under the key
(`approver-1-cred-2`, `c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`) the
record holds exactly one intent: the payload SHA-256
`ad724acdf9d72bf98e3cfcfe8115b06d11e18e18a43a07d588c6d73dffa05dd8` (the SHA-256 of the
183-byte `COVSIG1-SIGN` payload the evidence block
names), the envelope digest, the credential identity
`approver-1-cred-2`, the issuance observation (ledger
109,298,500, within the credential's validity
interval), and the uniqueness key itself. Completion
registered atomically under that key (COV-ENV-17 as
amended); no second registration exists or can be
substituted.

**Expected reservation decision: RESERVE.** The
intersection checks (COV-POL-07/COV-POL-08 against
P-EX-1 and the mandate) all pass, each stated:
operation amount 1,500,000 ≤ policy per-operation
bound 2,000,000 and ≤ mandate per-operation allowance
2,000,000; cumulative after this operation 1,500,000
≤ policy cumulative bound 3,000,000 and ≤ mandate
cumulative allowance 3,000,000; fee 12 ≤ policy
per-operation fee bound 100, ≤ mandate per-operation
fee allowance 100, and ≤ the envelope's `fee_cap`
100; cumulative fee after this operation 12 ≤ policy
cumulative fee bound 300 and ≤ mandate cumulative fee
allowance 300; expiry 109,300,000 within the policy's
maximum approval age from issuance (109,298,500 +
1,000 ≥ decision, and the bound is never beyond the
envelope expiry); destination in the policy's set;
tag mode prohibited and no tag present; signature
mode `regular-key` as the policy requires. The
reservation is taken against the mandate's allowances
and the policy's bounds, in that order, and held for
the commitment below.

**Expected commitment decision: COMMIT.** The durable
commitment (COV-SGN-10, as amended) is recorded
against this operation and contains, as a named
record: the envelope digest
`c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`; the mandate digest
`204d0f98eaeab95de0ec38552f09f860e48c3ba0f336cb30ccb9f60df4689cdc` at version 1; the policy
digest `0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f`;
the approved transaction digest `R2` = `bcc6a830fdf3d79a92db197634af1874b3616ae750440edf2aca34f8b3169d55`;
the authorization expiry 109,300,000; the reserved
amounts (principal 1,500,000; fee 12); the signing
configuration digest
`6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6`
(the configuration whose public key `R1` carries —
the content COV-SGN-10 as amended now requires
expressly); and the approver credential identity
`approver-1-cred-2`. No field is absent and none is
substitutable after the commit (COV-SGN-11).

**Signer completion, expected.** The signer claims the
operation at gate G1 on the anchored commitment
(COV-SGN-14); at the production gate G2 the commitment
is current and the configuration in use is the one the
commitment's signing configuration digest identifies;
production signs `R3` with the regular key, yielding
`TxnSignature` =
`A8F0A865238C303D9ACD2C487E2E4CCEB7FAFA313E9BC4950B67CDE8550B996B6FAC83386C50624CC736FFF277A9A333C4C3AA49A3BCAE8955BBD5AEBA983D0E`, and `R4` (182 bytes):

```
12000022800000002402793D61201B0683C92061400000000016E36068400000000000000C7321EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC495007440A8F0A865238C303D9ACD2C487E2E4CCEB7FAFA313E9BC4950B67CDE8550B996B6FAC83386C50624CC736FFF277A9A333C4C3AA49A3BCAE8955BBD5AEBA983D0E81145E7B112523F68D2F5E879DB4EAC51C6698A6930483144B4E9C06F24296074F7BC48F92A97916C6DC5EA9
```

`R4` with `TxnSignature` removed re-serializes under
the codec to exactly `R1`, byte for byte — field
preservation (COV-TXN-06 rule 4) holds. The output
identity `R5` = SHA-512Half(`0x54584E00` ‖ `R4`) =
`ec54f4c0fb3a4d79230bf1d96d7767052a2fa4db2139a441e8091c4b6fb82f05` is anchored in the output record; at the
release gate G3 current authority is re-verified on a
fresh observation of the anchored history, and the
exact recorded bytes are released (COV-SGN-11 step 5
as amended by COV-SGN-14 — anchor success alone would
not have sufficed).

**Settlement correlation.** The synthetic settlement
observation for this fixture records the transaction
under identity `R5` = `ec54f4c0fb3a4d79230bf1d96d7767052a2fa4db2139a441e8091c4b6fb82f05` as validated,
delivering 1,500,000 drops to
`rf1BiGeXwwQoi8Z2ueFYTEXSwuJYfV2Jpn` with 12 drops of
fee consumed. Settlement correlates by the recorded
pair (`R2`, `R5`) (COV-TXN-07): the validated
transaction is the one the approval bound (`R2`) and
the one the signer released (`R5`), the delivered
amount and consumed fee equal the reserved amounts,
and the approval is consumed exactly once — at the
commitment, not at settlement — so no second operation
can settle against it.

## Fixture 2 — Forged attestation

Identical to Fixture 1 except the authentication
evidence. The signature below was produced by the
unrecorded key `f` of the v0.3 fixtures — public key
`5ef48d89958ca5a742f17bfffef7f0dc06386afcdfee5954367cb1d1d2f25fd4`,
seed = SHA-256 of the labeled synthetic string
"COV-FIXTURE-V04 synthetic ed25519 seed unrecorded key f"
— signing the **correct** payload (the same 183-byte
`COVSIG1-SIGN` payload as Fixture 1: credential
reference `approver-1-cred-2`, envelope digest
`c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`, issuance ledger 109,298,500):

`d27f38424d8b3319f456ae10a7fad6bffa9742d31bfa1b0fa8bc822fc015afecec61344715ae1820c19e3f1e0bed452146d5d1ef1d9c82552901f9b754067e00`

Decision: **REFUSE** — the signature does not verify
against the credential of record for `approver-1` at
issuance; there is no attestation of record, and the
artifact is indistinguishable in kind from a forged
one (COV-A02). *Isolated reason: the signing key is
not the credential of record.*

## Fixture 3 — Attestation for a different envelope

The body is Fixture 1's body with one field changed —
`amount=1500001` in place of `amount=1500000` —
yielding the variant body (647 bytes) whose SHA-256
is:

`af3509f15fd3a524149bb8a9cc6efb46b56f42a6ffb81775d0c2263c4c9fa489`

The authentication evidence is a genuine signature by
the credential of record, but over the payload naming
the **variant** envelope's digest (credential
reference `approver-1-cred-2`, envelope digest
`af3509f15fd3a524149bb8a9cc6efb46b56f42a6ffb81775d0c2263c4c9fa489`, issuance ledger
109,298,500):

```
COVSIG1
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=af3509f15fd3a524149bb8a9cc6efb46b56f42a6ffb81775d0c2263c4c9fa489
issuance_ledger=109298500
signature=1ea1cd6306ba5a7eebd785b36640596ae6e7f3ec767ab1106c9e20b5b7037ed838310ec76f4b8dee7ad2ec1869ceef78e77d8e6ac95dce57f051f4a47d60b906
```

(317 bytes.) Presented **with Fixture 1's envelope**
— the pairing a boundary actually receives when an
attestation is swapped between envelopes.

Decision: **REFUSE** — the evidence attests a
different envelope digest from the one presented;
`COV-ENV-07` case (5) (COV-A02). The signature is
genuine, the credential is genuine, and neither fact
matters: the attestation is not *of this envelope*.
*Isolated reason: envelope-digest mismatch between
evidence and artifact.*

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

Identical to Fixture 1 — same body, same binding, same
credential, the same genuine signature — except the
provider's issuance record contains **no** completed
registration under the key (`approver-1-cred-2`,
`c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`): no preserved intent names
this envelope digest for this credential.

Decision: **REFUSE** — the authentication-evidence
validity rule fails (COV-ENV-17 rule 4(e): no
registration of record at issuance). A genuine
signature by a genuine credential over the correct
payload is still not evidence until its issuance is of
record; this is the real-profile form of v0.3 Fixture
9's lesson, carried forward unchanged in substance.
*Isolated reason: issuance not of record.*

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

The evidence is a genuine Ed25519 signature, but by a
key with **no credential of record**: the synthetic
key derived from the labeled string "COV-FIXTURE-V04
synthetic ed25519 seed approver-1-cred-9 unregistered"
(public key
`9be8a4d0992057ad108b6fcf5d7057b09b9c16be07e7e50861b73c9f087836f9`),
signing the payload with `credential_ref=approver-1-cred-9`,
envelope digest `c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`, issuance
ledger 109,298,500:

`f1f5399e47f8c4b973d4aa5275863fe1035af91f415b18a65a0092c72afc5c845c7a6c28d586a05b4c582b1812977fbe24c0c14e7256928604cb719332240801`

Decision: **REFUSE** — `approver-1-cred-9` appears in
no credential record for `approver-1`; there is
nothing for the signature to be evidence *under*
(COV-ENV-11, COV-ENV-17 rule 4(e)). The signature
verifies mathematically against its own key, which is
precisely what does not matter. *Isolated reason: the
signing credential is not of record.*

## Fixture 11 — Algorithm outside the closed set

The evidence block is Fixture 1's in form, but
declares `alg=ed448` and carries a 114-byte zero
signature:

```
COVSIG1
mechanism=covsig/1
alg=ed448
credential_ref=approver-1-cred-2
envelope_digest=c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426
issuance_ledger=109298500
signature=000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
```

Decision: **REFUSE** — `ed448` is outside the closed
algorithm set of COV-ENV-15 as amended (exactly
`ed25519`); the block fails before any signature
question arises. *Isolated reason: algorithm outside
the closed set.*
## The malformed-input set — Fixtures 12–18 (COV-ENV-16)

The seven families of COV-ENV-16 as amended, each
isolated against Fixture 1's context: the same
credential of record, the same payload as Fixture 1
(credential reference `approver-1-cred-2`, envelope
digest stated per fixture, issuance ledger
109,298,500), and in each case exactly one thing
wrong. Every value below is the real output of its
construction — the malformed encodings are the actual
byte strings named — so a candidate implementation's
verifier can be run against them directly. Signatures
in this set are stated as their 64-byte value in
lowercase hex (128 characters), the `COVSIG1`
signature field's encoding.
## Fixture 12 — Noncanonical signature scalar

The signature is the composite: the genuine `R` of
Fixture 1's signature, with `S` = L (the group order,
`edd3f55c1a631258d69cf7a2def9de1400000000000000000000000000000010`
in little-endian encoding):

`06ab42f526451610646d0da83f7e273924988a201203b82cd5ce01a5bba4e48cedd3f55c1a631258d69cf7a2def9de1400000000000000000000000000000010`

Decision: **REFUSE** — `S` ∉ [0, L); COVSIG-VERIFY-1
step 1 (canonical decoding and range) refuses before
any equation is evaluated (COV-ENV-16(1)). *Isolated
reason: the signature scalar is at the group order,
outside its canonical range.*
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

The signature is the composite: `R` = the
noncanonical encoding
`eeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f`
(the value `p + 2^255 − 1` packed into 32 bytes — a
`y`-coordinate at or above the field prime, which no
canonical encoding can carry), with `S` = the genuine
`S` of Fixture 1's signature:

`eeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f60e9f5eae0d79815fd13f9e9f42e46dd32718efd1c40f00ee4b36b8a848eec01`

Decision: **REFUSE** — the stored `y`-coordinate is
not below `p`; COVSIG-VERIFY-1 step 1 refuses, and no
liberal decoder may reduce it into a different point
(COV-ENV-16(2)). *Isolated reason: the signature
point's encoding is noncanonical.*
## Fixture 16 — Prohibited subgroup input

The signature is the composite: `R` = the encoding of
the identity point
(`0100000000000000000000000000000000000000000000000000000000000000`),
with `S` = the genuine `S` of Fixture 1's signature:

`010000000000000000000000000000000000000000000000000000000000000060e9f5eae0d79815fd13f9e9f42e46dd32718efd1c40f00ee4b36b8a848eec01`

Decision: **REFUSE** — the identity is a small-order
point; COVSIG-VERIFY-1 step 2 refuses it expressly,
before the verification equation (COV-ENV-16(3)).
*Isolated reason: the signature point is the
identity, a prohibited subgroup input.*
## Fixture 17 — Wrong payload domain

The signature is a genuine signature by the
credential of record — but over the **wrong payload
domain**: the same fields under the first line
`COVSIG1-SIGNATURE` in place of `COVSIG1-SIGN` (188
bytes in place of 183):

```
COVSIG1-SIGNATURE
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426
issuance_ledger=109298500
```

`32a3a82f098670d87351f5f412e81885c12c85c9bc3fac02f4ad4fab5dd09ec194889f91d03c93481fe9d89597371c1b8a6387ffd3b5b19ef4f344ceed7efd04`

Decision: **REFUSE** — the signature is not over the
canonical payload of COV-ENV-15 as amended, so it is
not a signature under this mechanism at all
(COV-ENV-16(5)); domain separation is part of the
signed object, not a label a verifier may normalize.
*Isolated reason: the signed payload is outside the
mechanism's domain.*
## Fixture 18 — Wrong Ed25519 variant

The signature is a genuine **Ed25519ph** signature by
the credential of record over Fixture 1's correct
payload (prehash flag set, empty context):

`33419450c912576abc62707cca6f27ae4d5cc37a982c6a0d274453888f82505d275ce49ed92703825e1b75f8c71e30ac480b62a0f543929e838c375d72095900`

Decision: **REFUSE** — the mechanism is pure Ed25519
(COV-ENV-15 as amended); a prehashed-variant signature
does not verify under the pure rule, and a verifier
that accepts both variants has silently doubled its
algorithm set (COV-ENV-16(6)). The value above is a
real Ed25519ph signature — it verifies under the
prehashed rule and fails under the pure rule, which
is exactly the distinction the fixture isolates.
*Isolated reason: the signature is of the wrong
Ed25519 variant.*
## The credential- and issuance-lifecycle set — Fixtures 19–23

The lifecycle cases of the corrected draft
(Fixtures 19–22: COV-A34, COV-A35, COV-A37, COV-A41),
carried unchanged in substance, plus Fixture 23, added
by the integration correction for COV-ENV-17 as
amended: the terminal refusal of an issuance request,
drawn against Fixture 21's preserved attempt refusal.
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
`ad724acdf9d72bf98e3cfcfe8115b06d11e18e18a43a07d588c6d73dffa05dd8`), the envelope digest
`c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`, the credential
`approver-1-cred-2`, and the issuance observation
109,298,500. Before completion, a signature is presented
to complete the request:

```
COVSIG1-SIGN
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426
issuance_ledger=109298700
```

with signature
`11d95802c66f8e7cf4f2bf6b2c5f71de4b4c196a7e7ee1de56886140099e2aaaa607cd9dc1ed0dd4aed966845b2b3fb0570430ef530b08228a31fb783182bb08`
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

*Classification under COV-ENV-17 as amended:* the
conflicting completion is an **attempt refusal** —
recorded against the request, the request and its
original intent preserved, the correct completion
still able to register. Fixture 23 states the other
kind.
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
## Fixture 23 — Terminal refusal of an issuance request (COV-A37, as extended)

A second issuance request, under the key
(`approver-1-cred-2`, `764f91e8294a8b16865e58f7e681779a0594e53b05acb7327c6e0ea68163e40a`): the envelope is
Fixture 1's body with the nonce
`7d3357e3a0bbcf5c81e38b433d5b2888` in place of Fixture
1's (647 bytes; envelope digest `764f91e8294a8b16865e58f7e681779a0594e53b05acb7327c6e0ea68163e40a`), and its
intent is preserved in the ordinary way, naming
issuance ledger 109,298,600. Before any completion is
presented, the anchored credential-authority record
closes the request: the emergency-revocation
authority's stop, recorded on the compromise of
`approver-1-cred-2` in the history this fixture
states, carries the enrollment authority's closure of
pending requests under the compromised credential —
terminal class **(T3)** of COV-ENV-17 as amended. The
closure is recorded against the request.

The genuine signature by the credential of record
over the request's exact preserved payload is then
presented for completion:

`1fcc82bffa7017ab16d699928c9656e3c66ac022ee254ee942b8967a18cf79c7d1909186ca111826812b0b103fc617d8b47e98f6afe7979f21723c88b7ab4c02`

Decision: **REFUSE — terminally.** The signature is
genuine, the payload is the preserved one, and
neither fact matters: the request is closed, and no
completion — this one, or any later conforming one —
can register under it. The closure, its class, and
the refused completion are all of record. *Isolated
reason: the request was terminally closed by
authority closure (T3) before completion — the direct
contrast to Fixture 21, where the same shape of
failure is an attempt refusal and the request lives.*
## The signer and transformation scenario set — Cases S1–S12

The scenario set of the corrected draft (Cases S1–S6:
COV-A38, COV-A40, COV-A39, and COV-A33 as extended),
carried — S1 and S3 restated where they name the
rebuilt fixture's envelope digest or signing
configuration — plus the cases the integration
correction adds: S7–S11 for the ordering contract of
COV-SGN-14 (COV-V04-06) and S12 for the approval-tool
contract of COV-ATH-07 (COV-V04-04). The decisions are
stated; the values they ride on are Fixture 1's.
## Case S1 — Fabricated commitment record (COV-A38)

**Inputs:** a work item presented to the signing
component carrying a commit record for Fixture 1's
operation identity (envelope digest
`c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`, Fixture 1's nonce) whose contents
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
## Case S7 — Stop after private production, before anchoring (COV-A39, as extended)

The operation is Fixture 1's. The signer claims it,
passes the production gate, and produces the signed
transaction privately; the output record is not yet
anchored. Before anchoring, a stop affecting
completion — the mandate's anchored suspension — takes
effect in the anchored history.

Expected: **the output is withheld.** It is not
anchored for release and not released while the stop
stands (COV-SGN-14's timing table, third row). The
approval remains committed: it is not returned to
*issued*, signing permission is not restored, and the
reservation's exposure persists until §11
reconciliation. If the anchored history later records
the suspension as lifted, the output proceeds through
anchoring and the release gate in the ordinary order;
otherwise it is never released.
## Case S8 — Stop after anchoring, before release (COV-A39/A40, as extended)

The operation is Fixture 1's. The signed output is
produced and its record anchored, exactly as Fixture
1 states (`R5` = `ec54f4c0fb3a4d79230bf1d96d7767052a2fa4db2139a441e8091c4b6fb82f05`). Before release, a stop
affecting completion is anchored.

Expected: **release is refused at the release gate
G3.** Anchor success alone never suffices (COV-SGN-11
step 5 as amended by COV-SGN-14): the gate's fresh
observation finds completion stopped, and the exact
recorded bytes are withheld — not released, not
re-signed, not substituted. The commitment semantics
are preserved as in S7; the output is released only
if a later G3 evaluation finds completion no longer
stopped.
## Case S9 — Unavailable or stale authoritative commitment history (COV-A38, as extended)

The operation is Fixture 1's, at the production gate.
In the first variant, the anchored evidence history
is unavailable to the signer. In the second, the
history answers, but the signer cannot establish that
its view is current: the anchor's attested position
is ahead of the position the signer has applied, so a
stop or revocation the signer has not seen may
already be anchored.

Expected (both variants): **the gate refuses under
COV-SGN-07(d) (evidence-unavailable), and no
production proceeds** — not on the cached view, not on
the partial view. A gate that cannot see the current
history does not have a weaker standard; it has no
standard it may lawfully apply, so it does not act.
The same refusal governs the release gate.
## Case S10 — Concurrent delivery competing for the claim (COV-A39, as extended)

Fixture 1's authenticated commitment record is
delivered to the signer twice, concurrently — the
same operation arriving over two deliveries at the
same moment, each well-formed, each authentic.

Expected: **exactly one claim exists.** The claim is
atomic (COV-SGN-14, gate G1): one delivery wins it
and proceeds; the other joins the existing operation
under COV-SGN-12's duplicate rule. There is one
production right, one production, and one output —
contention produces a loser that waits, never a
second signer working the same commitment in
parallel.
## Case S11 — Interrupted external release, delivery uncertain (COV-A39/A40, as extended)

The operation is Fixture 1's through the release
gate: the exact recorded bytes are released
externally, and the release is interrupted — the
channel fails mid-delivery and the signer cannot
establish whether the signed transaction reached its
destination.

Expected: **the uncertainty is preserved**
(COV-SGN-12, applied by COV-SGN-14). The signer
records the release as attempted with delivery
uncertain; it does not release a second copy, does
not produce a replacement transaction, and does not
report the operation as settled or as failed. The
operation waits for §11 reconciliation, which
establishes from evidence — not from the signer's
hope — whether the transaction landed.
## Case S12 — The approval tool's agreement contract (COV-A25/A26, as extended)

The tool of COV-ATH-07 is exercised over three pairs,
against Fixture 1's context.

**(a) The conforming pair.** Input: Fixture 1's
complete artifact together with its `R1` (116 bytes,
as Fixture 1 states). The tool parses and validates
`R1` (final-form: `SigningPubKey` present,
`TxnSignature` absent); recomputes `R2` =
`bcc6a830fdf3d79a92db197634af1874b3616ae750440edf2aca34f8b3169d55`, equal to the body's `tx_id`; checks
duplicated-fact agreement — `Amount` 1500000 = the
body's `amount`; `Account` = the body's `source`;
`SigningPubKey` = `EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC49500`, the public key
of the signing configuration the body's
`signing_authority_digest` identifies in the trusted
manifest; `Fee` 12 ≤ `fee_cap` 100;
`LastLedgerSequence` 109300000 ≤ `expiry` 109300000 —
and displays, decoded from `R1`: destination
`rf1BiGeXwwQoi8Z2ueFYTEXSwuJYfV2Jpn`, amount
1,500,000, fee 12, sequence 41500001, last-ledger
bound 109,300,000, and the signing key identified as
the authorized regular key; and, from the body, the
mandate, policy, network, purpose, expiry, and nonce
it is about to bind. On the approver's authenticated
decision the tool signs — producing exactly Fixture
1's signature, `06ab42f526451610646d0da83f7e273924988a201203b82cd5ce01a5bba4e48c60e9f5eae0d79815fd13f9e9f42e46dd32718efd1c40f00ee4b36b8a848eec01`.

**(b) The mismatched transaction.** Input: Fixture
1's artifact together with an `R1` identical except
`Sequence` = 41500002. The tool's recomputation gives
`R2` = `8baa491d2fe886f21b9f630562a461411487e2e836eedadc8a572b61cb9efad9`, which differs from the body's
`tx_id`. Expected: **the tool refuses the signing
act; no signature exists.** A signature presented
over this envelope anyway refuses at the boundary —
the approval does not bind the presented transaction
(COV-A25's added case).

**(c) The disagreeing envelope.** Input: the variant
body of Fixture 3 (`amount=1500001`; envelope digest
`af3509f15fd3a524149bb8a9cc6efb46b56f42a6ffb81775d0c2263c4c9fa489`) presented as an artifact
with Fixture 1's `R1`. Here `R2` recomputes to the
variant's `tx_id` — the pair passes step 3 — but the
duplicated facts disagree: the body states amount
1500001, `R1` states 1500000. Expected: **the tool
refuses at step 4; the pair is not one approval**
(COV-A26's added case). What the human would have
been shown from `R1` is not what the envelope says,
and a tool that signs across that gap has displayed
one transaction and bound another.
---

*End of fixtures (INTEGRATION-CORRECTED DRAFT).
Twenty-three approval fixtures and twelve scenario
cases. One positive (Fixture 1, rebuilt as a complete
integrated COVART1 artifact under `covsig/1`); the
remainder negative or scenario cases, each isolating
one reason — forged attestation; attestation for a
different envelope; replayed attestation; superseded
credential; synthetic under real; real under
synthetic; missing issuance registration; issuance
registration mismatch; credential not of record;
algorithm outside the closed set; the seven malformed
inputs of COV-ENV-16; enrollment without possession;
the three replacement abuses; the conflicting issuance
completion (an attempt refusal); emergency revocation
during compromise; terminal refusal of an issuance
request; fabricated, stale, and substituted
commitments at the signer; output containment;
duplicate delivery; the representation chain, worked
end to end; stop after production and after anchoring;
unavailable or stale commitment history; concurrent
claim contention; interrupted release with uncertain
delivery; and the approval tool's agreement contract.
Fixtures 5 and 8 are the real-profile regression pairs
of the v0.3 file's Fixtures 13 and 9. All values
synthetic; all decisions stated against specification
v0.4 as corrected by the integration correction, which
is unaccepted, and against v0.3 as it amends.
Cross-check: every digest, binding, signature, and byte
count in this file was recomputed by an independent
checker written against a different implementation path
from the builder (the builder used Python's `xrpl`
library and the `cryptography` package; the checker
used a hand-rolled Ed25519 implementation of
COVSIG-VERIFY-1 written from RFC 8032, the network
library's JavaScript codec, and Node's platform
hashing), parsing the filed text itself — **71 of 71
checks pass**, including the integrated Fixture 1
verified end-to-end for cross-component agreement
(mandate ↔ revision entry ↔ policy ↔ `R1` ↔ `R2` ↔
envelope ↔ Oath binding ↔ approval signature ↔
issuance record ↔ signed output `R5`), the regular
key re-derived from its stated seed label by an
independent path, every regenerated fixture, and the
carried Case S6 chain re-verified in its own context.
Three pre-filing catches are recorded, in this lane's
standing practice: (1) Fixture 17's wrong-domain
payload is 188 bytes, not the 189 this round's draft
text first stated — the checker recomputed the filed
payload's length and the text was corrected before
filing (the corrected draft's Fixture 17 stated no
count; the error was this round's, and it is recorded
here); (2) the builder's hand-rolled Ed25519ph path
(used only for Fixture 18, which the builder's
cryptography library does not expose) initially
recovered the wrong base-point root — the builder's
own assertion against the credential's published
public key caught it before any fixture value was
produced, and Fixture 18's value was computed only
after the correction and is confirmed by the
checker's independent prehashed-variant verification;
(3) Fixture 14's carried narrative attributes its
refusal to COVSIG-VERIFY-1 step 2, while the
checker's strict round-trip reading refuses the same
encoding at step 1 (a point with `x` = 0 and the sign
bit set does not re-encode to itself) — the decision,
REFUSE, is identical under both readings, the carried
text stands as filed in the corrected draft, and the
difference is recorded here rather than silently
harmonized.*
