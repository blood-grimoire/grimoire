# Covenant approval fixtures — real-authentication profile (specification v0.4, CLOSURE DRAFT)

**Status:** DRAFT companion to
[COVENANT-FRAMEWORK-SPEC-v0.4-CLOSURE-DRAFT.md](COVENANT-FRAMEWORK-SPEC-v0.4-CLOSURE-DRAFT.md)
(38,842 bytes, sha256
`86b0fd1f25f8d9c22eec1f12ee967fb051670f6cd7a56f1a42a385fa8c91bec2`)
— **unaccepted**, like the draft it serves. This file
carries the closure round's fixtures only: the new
shared context (the concrete signing configuration and
its content digest, policy P-EX-3, mandate-2, and the
updated revision entry), the regenerated integrated
Fixture 1, Fixture 24 (key substitution), Case S12
corrected to the pre-signature construction, and Cases
S13–S14 (the ordering transitions). It **supersedes**
the integration file's Fixture 1 and Case S12.
[COVENANT-APPROVAL-FIXTURES-v0.4-INTEGRATION-DRAFT.md](COVENANT-APPROVAL-FIXTURES-v0.4-INTEGRATION-DRAFT.md)
stands unedited as historical evidence: its Fixtures
2–23 and Cases S1–S11 remain as filed, in the context
that file states — the closure round does not silently
re-key them, and nothing in this file rewrites them.
The v0.3 fixtures remain normative for the synthetic
profile (`synthetic-1`) and stand unedited. **In this
file, every digest and every signature is what it
claims to be:** each was computed from the construction
rules of the specification as corrected by the closure
correction (COV-MAN-04, COV-MAN-05 as amended,
COV-ENV-17 as amended, COV-ATH-07 as restated,
COV-SGN-15, COVCFG1, and the `oath/1` application of
§4 of the corrected draft) and cross-checked before
filing by an independent recomputation using a
different implementation (see the closing note) — a
recomputation that this round also confirms, for each
digest, that the digest is taken over the object it
claims to bind. All keys are synthetic fixture keys,
derived from the labeled strings stated below; their
private keys are reproducible by anyone from those
labels, which is the point — a fixture anyone can
reconstruct — and also why they authorize nothing
anywhere: no operational key, live artifact, or signing
service stands behind any value here. Per COV-ATH-05,
keys of this kind must never be enrolled as operational
credentials.

**What changed from the integration draft's fixtures,
and why:** (1) the signing configuration is now stated
as a concrete canonical artifact, `COVCFG1`, and the
digest every component binds is the SHA-256 of that
block's contents — the historical label digest
`6294ff74…` is retired from the positive fixture,
because a digest of a label binds no contents
(COV-V04-07); (2) the policy binding that digest is a
new worked example, **P-EX-3** (`policy-2`), with a
distinct identity — P-EX-1 is preserved untouched, as
the review directed; (3) the mandate is `mandate-2`,
naming policy-2; the envelope, Oath binding, approval
signature, issuance record, reservation, commitment,
and signed output are regenerated against the new
bindings, in the fixture's own context (a new sequence,
41500003 — no value is imported from any other case);
(4) the approval-age check and the envelope expiry
check are stated as the separate checks they are (the
review's editorial correction); (5) Case S12 is
corrected: its inputs are the tool's pre-signature
inputs — the canonical unsigned envelope body, the
finalized `R1`, and the authenticated context — and
the complete `COVART1` appears only as the tool's
output (COV-V04-04); (6) Fixture 24 and Cases S13–S14
are added (COV-V04-07, COV-V04-06). The revision
`covspec-0.4.1` gains the closure draft as a fifth
governing artifact — permitted because the revision is
unaccepted (COV-MAN-05 rule 3 as amended) — and its
`COVREV1` entry is restated below.

**Shared context for this file's fixtures** (the
boundary's side of the comparison, stated once): the
mandate of record is `mandate-2`, version 1, under the
**real-authentication profile** (`real-1`), principal
`agent-1`, approver of record `approver-1`, network
profile `xrpl-testnet`, source account
`r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59` (the public XRPL
genesis address, used here as a synthetic stand-in);
the policy in force is `policy-2` version 1 (Annex C,
example P-EX-3). The authorized signing configuration,
stated concretely as a canonical artifact (COVCFG1,
§5 of the closure draft):

```
COVCFG1
signing_identity_ref=signing-boundary-1.regular-key
boundary=signing-boundary-1
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
network_profile=xrpl-testnet
auth_profile=real-1
signature_mode=regular-key
authorized_public_key=EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC49500
```

(294 bytes; **signing configuration digest
`c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d`**, the SHA-256 of the block's
canonical bytes.) The digest binds the block's
contents — the reference, the boundary, the source
account, both profiles, the mode, and the authorized
public key — and nothing else: it is computed over
this block, not over any label for it. The authorized
public key is the Ed25519 key
`EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC49500` — the keypair of the synthetic XRPL
seed `sEdVsLNWczy5wZwg5kZQhMZ7CKxpXex`, derived from the labeled string
"COV-FIXTURE-V04-INT synthetic xrpl seed
signing-boundary-1 regular-key" (seed entropy = the
first 16 bytes of the string's SHA-256, encoded as an
Ed25519 family seed; the keypair's own classic address,
`rH7ASzTMtv5WwyZXKVaFG8XUR9wqMUTtC9`, plays no role — the key serves as
the source account's regular key). The trusted release
manifest records this configuration by the digest
above over this block. The policy in force (Annex C,
example P-EX-3 — identical to P-EX-1 in every
restriction, differing in identity and in the signing
configuration it binds):

```
COVPOL1
policy_id=policy-2
version=1
predecessor_digest=0000000000000000000000000000000000000000000000000000000000000000
principal_id=agent-1
approver_id=approver-1
network=xrpl-testnet
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
tx_type=Payment
destinations=rf1BiGeXwwQoi8Z2ueFYTEXSwuJYfV2Jpn
destination_tag_mode=prohibited
destination_tags=
max_amount_per_op=2000000
max_amount_cumulative=3000000
max_fee_per_op=100
max_fee_cumulative=300
max_approval_age_ledgers=1000
signature_mode=regular-key
signing_authority_digest=c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d
```

(586 bytes; **policy digest
`2c7c66fd711ee2e393f7efcd7de23b1beeb4121306ef9fe104a011bedd4972ed`**, the SHA-256 of the block's
canonical bytes.) The mandate is the canonical block
(COV-MAN-04):

```
COVMAN2
mandate_id=mandate-2
principal=agent-1
approver=approver-1
network_profile=xrpl-testnet
auth_profile=real-1
interpretation_revision=covspec-0.4.1
policy_id=policy-2
policy_digest=2c7c66fd711ee2e393f7efcd7de23b1beeb4121306ef9fe104a011bedd4972ed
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
`ead8260b39c819a5a88b491806ed7577779d83389fb9c5ba154864d38c1df2cd`**, the SHA-256 of the block's
canonical bytes — binding the network profile, the
authentication profile, the interpretation revision,
the version, and the lineage, per COV-V04-01.) The
interpretation revision `covspec-0.4.1` resolves, under
COV-MAN-05, through this revision mapping entry —
restated with the closure draft as the fifth governing
artifact, the revision being unaccepted and its set
therefore still changeable by recorded act (COV-MAN-05
rule 3 as amended); on acceptance this entry freezes
exactly as stated:

```
COVREV1
interpretation_revision=covspec-0.4.1
artifact_count=5
artifact_1=COVENANT-FRAMEWORK-SPEC-v0.3.md
artifact_1_digest=67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f
artifact_2=COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md
artifact_2_digest=60ca19b371746b53995ad852d4a6400214d2e957434b0236cacf2af9356a818f
artifact_3=COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md
artifact_3_digest=6e14fdb4663e2e6e70f51505ad9ce3b10d4792dd9a565305c7c9af128bce5766
artifact_4=COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md
artifact_4_digest=9532727d0ddb102f9152201932b8650046e92f5de2f38a81f8d330ae9ec52c2a
artifact_5=COVENANT-FRAMEWORK-SPEC-v0.4-CLOSURE-DRAFT.md
artifact_5_digest=86b0fd1f25f8d9c22eec1f12ee967fb051670f6cd7a56f1a42a385fa8c91bec2
```

(746 bytes; **entry digest
`a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e`**, the SHA-256 of the entry's
canonical bytes — the entry is authenticated by its
inclusion, under that digest, in the trusted release
manifest or an authenticated revision registry; the
five artifact digests are the SHA-256 values of the
filed specification files, so any reader can verify
the mapping against the repository.) The credential of
record for `approver-1` is unchanged from the earlier
rounds: `approver-1-cred-2`, an Ed25519 credential
whose credential block (COV-ENV-11) is:

```
COVCRED1
approver=approver-1
credential_ref=approver-1-cred-2
alg=ed25519
public_key=a3a32a658d54737c2ceb3ffb0831759cfde33144cd9bc26a2210d5655963a369
```

(149 bytes; credential digest
`636e699913937acc6301ad3abce320bdcbc850970f78a824d842d88f93ead3c8`, the SHA-256 of the block's canonical
bytes.) The keypair is the Ed25519 keypair whose
32-byte seed is the SHA-256 of the labeled synthetic
string "COV-FIXTURE-V04 synthetic ed25519 seed
approver-1-cred-2" — stated openly, so any reader can
reproduce every signature in this file. The history
records `approver-1-cred-2` with validity interval
[109,000,000, —) — effective from ledger 109,000,000,
not superseded or revoked at any fixture's decision
ledger. The provider's issuance record contains the
completed registration of Fixture 1's issuance request
(preserved intent and completion under COV-ENV-17) →
issuance ledger 109,298,500. The finalized transaction
of Fixture 1 is a real finalized representation `R1`
under Annex TXN-A — a direct native Payment of
1,500,000 drops from the source to the policy's
destination, fee 12 drops, sequence 41,500,003,
last-ledger bound 109,300,000, `SigningPubKey` the
authorized regular key above — stated byte-for-byte in
Fixture 1, whose `tx_id` is its canonical `R2`. The
decision moment's validated ledger index — the
boundary's own freshly obtained validated tip — is
109,299,000, and the decision observation is that same
index (lag 0, COV-POL-23). Each fixture states only
what differs from this context.

Canonical bodies are shown exactly: LF line endings, no
trailing LF, fields in §8 order. The byte count and the
SHA-256 of the body (the `envelope_digest` of §8) are
stated for each, so a constructor can verify its output
byte-for-byte.

---

## Fixture 1 — Complete valid approval under `covsig/1`, integrated (closure form; complete artifact)

*The profile's positive fixture, regenerated under
COV-V04-07 against the concrete configuration binding:
mandate, policy, configuration, transaction, envelope,
binding, signature, issuance, reservation, commitment,
signed output, and settlement agree within this
fixture's own context. No value is imported from any
other case. This fixture supersedes the integration
file's Fixture 1; that file stands as the record of
the round it served.*

**The transaction chain (Annex TXN-A).** The finalized
transaction is the sequence-based native Payment:
`Account` = `r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59`,
`Destination` = `rf1BiGeXwwQoi8Z2ueFYTEXSwuJYfV2Jpn`
(the destination policy P-EX-3 admits), `Amount` =
`1500000`, `Fee` = `12`, `Sequence` = 41500003,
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
12000022800000002402793d63201b0683c92061400000000016e36068400000000000000c7321edbc7f7aee6945229812c94b70cb53b829171723bf4931d2abc8d17afb5bc4950081145e7b112523f68d2f5e879db4eac51c6698a6930483144b4e9c06f24296074f7bc48f92a97916c6dc5ea9
```

`R2` = SHA-512Half(`0x54584E00` ‖ `R1`) =
`6cb2cf59962917f95c96f1fe5570b7364b7c7bb6e9e38d934688af12cabb5807` — the value the envelope's `tx_id` below
carries. The signing payload `R3` = `0x53545800` ‖
`R1` is 120 bytes; its SHA-512Half (the digest an
ECDSA account key would sign) is
`33802a97cf251ad5d654742ccb05d8e60e2403af044a5f1adf6e46980e40d237`; the Ed25519 regular key signs
the payload `R3` itself (Annex TXN-A).

**The envelope.** Canonical body (647 bytes), exactly:

```
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-2
mandate_digest=ead8260b39c819a5a88b491806ed7577779d83389fb9c5ba154864d38c1df2cd
policy_id=policy-2
policy_digest=2c7c66fd711ee2e393f7efcd7de23b1beeb4121306ef9fe104a011bedd4972ed
audience=signing-boundary-1
purpose=payment
tx_id=6cb2cf59962917f95c96f1fe5570b7364b7c7bb6e9e38d934688af12cabb5807
network=xrpl-testnet
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
signature_mode=regular-key
signing_authority_digest=c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d
amount=1500000
fee_cap=100
expiry=109300000
nonce=236eb4975b3f0ed4ab1a1693cbf3d1b3
approver=approver-1
```

(The nonce is the first 32 hexadecimal characters of
the SHA-256 of the labeled synthetic string
"COV-FIXTURE-V04-CLO synthetic nonce closure fixture
1", stated so the body is reproducible byte-for-byte.)

**Envelope digest:**
`7476b99b63e747d910f7d8cdd035f1e614b95a9582dc0d1ac020dd9fe4619393`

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
mandate_id=mandate-2
mandate_digest=ead8260b39c819a5a88b491806ed7577779d83389fb9c5ba154864d38c1df2cd
policy_id=policy-2
policy_digest=2c7c66fd711ee2e393f7efcd7de23b1beeb4121306ef9fe104a011bedd4972ed
audience=signing-boundary-1
purpose=payment
tx_id=6cb2cf59962917f95c96f1fe5570b7364b7c7bb6e9e38d934688af12cabb5807
network=xrpl-testnet
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
signature_mode=regular-key
signing_authority_digest=c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d
amount=1500000
fee_cap=100
expiry=109300000
nonce=236eb4975b3f0ed4ab1a1693cbf3d1b3
approver=approver-1
part=binding bytes=64
d4a4534fc1b3d6d922e219b9364de4ad5a57873bf5474ee37fbc70d84ac1bf1b
part=credential_ref bytes=17
approver-1-cred-2
part=auth_evidence bytes=317
COVSIG1
mechanism=covsig/1
alg=ed25519
credential_ref=approver-1-cred-2
envelope_digest=7476b99b63e747d910f7d8cdd035f1e614b95a9582dc0d1ac020dd9fe4619393
issuance_ledger=109298500
signature=c315a1800c71f386a9e2d550e509c5c6a86b564b349a2c4fc439ce44aa7f3b02b2926f09696286bdc963b701ded756be4d8143f20297536935571c3fcac29b0c
```

**Blood Oath binding (actual construction):**
`d4a4534fc1b3d6d922e219b9364de4ad5a57873bf5474ee37fbc70d84ac1bf1b` — SHA-512Half(`"OATH"` ‖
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
- The policy digest recomputes from the canonical
  `COVPOL1` block of P-EX-3, and the policy's
  `signing_authority_digest` field is the digest of
  the `COVCFG1` block stated in the shared context —
  recomputed from that block's contents, not carried
  from any label (COVCFG1).
- The transaction re-derives from the finalized
  representation: `R1` parses under the profile's
  codec, is final-form under COV-TXN-05 as amended
  (`SigningPubKey` present and equal to the authorized
  key of the configuration the digest identifies;
  `TxnSignature` absent), and recomputes to the
  `tx_id` the body carries (COV-TXN-03, Annex TXN-A).
  Destination ∈ the policy's destination set; amount
  1,500,000 ≤ per-operation bound 2,000,000; fee 12 ≤
  `fee_cap` 100 and ≤ the policy fee bound 100;
  `LastLedgerSequence` 109,300,000 = expiry, never
  beyond it. The approval tool's construction contract
  (COV-ATH-07 as restated) is exercised over this same
  body and `R1` in Case S12(a).
- Issuance validity interval: issuance ledger
  109,298,500 ∈ [109,000,000, —) (COV-ENV-17 rule
  4(a)); credential of record at issuance (rule 4(e));
  the payload hash in the preserved intent equals the
  SHA-256 of the payload the signature is checked
  against (rule 2); the signature verifies under
  `COVSIG-VERIFY-1` (rule 4(d)); credential of record
  at decision (rule 4(f)). Two further checks are
  stated separately, as the integration review's
  editorial correction requires — they are different
  checks and neither implies the other:
  **(i) the approval-age check at commitment:**
  decision 109,299,000 − issuance 109,298,500 = **500
  ledgers**, against the policy's maximum approval age
  of 1,000 ledgers — the age check **passes at
  commitment** (rule 4(b)); **(ii) the envelope expiry
  check:** the envelope expiry 109,300,000 stands
  **1,500 ledgers after issuance**; the decision
  (109,299,000) precedes it, and `R1`'s
  last-ledger bound equals it and does not exceed it —
  the expiry check passes **independently** of the age
  check. The expiry is a bound on the transaction and
  the decision, not a measurement of the approval's
  age.
- Policy and envelope checks of §11 pass as in the
  earlier rounds: mandate current, source match,
  purpose `payment`, signature mode `regular-key`
  matching the policy's required mode and the envelope,
  audience `signing-boundary-1`, nonce unconsumed at
  decision.

**The preserved issuance record.** Under the key
(`approver-1-cred-2`, `7476b99b63e747d910f7d8cdd035f1e614b95a9582dc0d1ac020dd9fe4619393`) the
record holds exactly one intent: the payload SHA-256
`48fe81a9d6aebdd5cd4b49fd871441a28f217fa75b887bcea2a78cb1e042c839` (the SHA-256 of the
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
P-EX-3 and the mandate) all pass, each stated:
operation amount 1,500,000 ≤ policy per-operation
bound 2,000,000 and ≤ mandate per-operation allowance
2,000,000; cumulative after this operation 1,500,000
≤ policy cumulative bound 3,000,000 and ≤ mandate
cumulative allowance 3,000,000; fee 12 ≤ policy
per-operation fee bound 100, ≤ mandate per-operation
fee allowance 100, and ≤ the envelope's `fee_cap`
100; cumulative fee after this operation 12 ≤ policy
cumulative fee bound 300 and ≤ mandate cumulative fee
allowance 300; destination in the policy's set; tag
mode prohibited and no tag present; signature mode
`regular-key` as the policy requires. The two temporal
checks are recorded separately, per the editorial
correction: the approval age at commitment (500
ledgers) is within the policy's maximum approval age
(1,000 ledgers) — an age measurement, taken at the
commitment; and the envelope expiry (109,300,000,
which is 1,500 ledgers after issuance) bounds the
decision and the transaction's last-ledger sequence —
an expiry bound, satisfied because the decision
precedes it and the bound is never beyond it. The
reservation is taken against the mandate's allowances
and the policy's bounds, in that order, and held for
the commitment below.

**Expected commitment decision: COMMIT.** The durable
commitment (COV-SGN-10, as amended) is recorded
against this operation and contains, as a named
record: the envelope digest
`7476b99b63e747d910f7d8cdd035f1e614b95a9582dc0d1ac020dd9fe4619393`; the mandate digest
`ead8260b39c819a5a88b491806ed7577779d83389fb9c5ba154864d38c1df2cd` at version 1; the policy
digest `2c7c66fd711ee2e393f7efcd7de23b1beeb4121306ef9fe104a011bedd4972ed`;
the approved transaction digest `R2` = `6cb2cf59962917f95c96f1fe5570b7364b7c7bb6e9e38d934688af12cabb5807`;
the authorization expiry 109,300,000; the reserved
amounts (principal 1,500,000; fee 12); the signing
configuration digest
`c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d`
— the digest of the `COVCFG1` block stated in the
shared context, whose authorized public key is the
key `R1` carries (the content COV-SGN-10 as amended
requires expressly, now bound by content and not by
label); and the approver credential identity
`approver-1-cred-2`. No field is absent and none is
substitutable after the commit (COV-SGN-11).

**Signer completion, expected.** The signer claims the
operation at gate G1 on the anchored commitment
(COV-SGN-14); at the production gate G2 the commitment
is current and the configuration in use is the one the
commitment's signing configuration digest identifies;
the **production authorization transition** is recorded
(COV-SGN-15) before production; production signs `R3`
with the regular key, yielding `TxnSignature` =
`AE33D2ECC1644BCF094917A4407BD74F851FD16627CAF268A66258525383B2FD805E56DE850851EE0B12FFE5E02B7CB94E6D02BD3282AECB093EABB4D25A2E01`, and `R4` (182 bytes):

```
12000022800000002402793D63201B0683C92061400000000016E36068400000000000000C7321EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC495007440AE33D2ECC1644BCF094917A4407BD74F851FD16627CAF268A66258525383B2FD805E56DE850851EE0B12FFE5E02B7CB94E6D02BD3282AECB093EABB4D25A2E0181145E7B112523F68D2F5E879DB4EAC51C6698A6930483144B4E9C06F24296074F7BC48F92A97916C6DC5EA9
```

`R4` with `TxnSignature` removed re-serializes under
the codec to exactly `R1`, byte for byte — field
preservation (COV-TXN-06 rule 4) holds. The output
identity `R5` = SHA-512Half(`0x54584E00` ‖ `R4`) =
`91759360d653d8fc16b979fba0a1bd47d52afc8517cc7fba738c0fcbe35ad207` is anchored in the output record; the
**release authorization transition** is recorded at
the release gate G3 on a fresh observation of current
authority (COV-SGN-14 as completed by COV-SGN-15 —
anchor success alone would not have sufficed, and a
fresh observation alone would not have sufficed
either); the exact recorded bytes are released, and
delivery is **confirmed** by the settlement observation
below (COV-SGN-15's delivery states).

**Settlement correlation.** The synthetic settlement
observation for this fixture records the transaction
under identity `R5` = `91759360d653d8fc16b979fba0a1bd47d52afc8517cc7fba738c0fcbe35ad207` as validated,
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

## Fixture 24 — Substituted signing key against the configuration digest (COV-A38, as extended)

The demonstration COV-V04-07 requires: that
substituting the authorized key changes the
configuration digest, and that the change causes
refusal. The substituted configuration is the shared
context's `COVCFG1` block with exactly one field
changed — `authorized_public_key` names a different
key, the Ed25519 key
`ED9DF727DDD8DE3360E6E1831BE8B638F2E7437B642E34E7A1A918963615B0C804` (the keypair of the synthetic XRPL seed
`sEd7a1nHC2gs8223WfVnnKbdsebBuoQ`, derived from the labeled string
"COV-FIXTURE-V04-CLO synthetic xrpl seed substituted
signing key", seed entropy = the first 16 bytes of the
string's SHA-256, encoded as an Ed25519 family seed):

```
COVCFG1
signing_identity_ref=signing-boundary-1.regular-key
boundary=signing-boundary-1
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
network_profile=xrpl-testnet
auth_profile=real-1
signature_mode=regular-key
authorized_public_key=ED9DF727DDD8DE3360E6E1831BE8B638F2E7437B642E34E7A1A918963615B0C804
```

(294 bytes; digest
`6ab433c609026ab4643c5eca147eca9eda0186b2ea1f6417374f620c0869c2f5`.) One field differs; the digest differs —
`c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d` for the configuration of record,
`6ab433c609026ab4643c5eca147eca9eda0186b2ea1f6417374f620c0869c2f5` for the substituted one. The digest binds
contents; that is the whole of the demonstration's
first half.

**At the signer.** Fixture 1's anchored commitment —
which binds the signing configuration digest
`c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d` — is presented for
production together with the substituted configuration
as the configuration in use. **Expected: REFUSE at the
production gate** — COV-SGN-10 as amended,
COV-SGN-07(b) (commitment-mismatch): the configuration
the signer would use is not the configuration the
commitment authorizes, and the mismatch is established
by recomputation from the two blocks, not by comparing
a presented digest against another presented digest.
No production authorization transition is recorded
(COV-SGN-15), and no signature is produced.

**At the approval tool.** The pre-signature input of
Case S12(a) is presented with one change: `R1` carries
the substituted key as its `SigningPubKey` (the
transaction otherwise identical — sequence 41500003;
its serialization is 116 bytes and its `R2` is
`5acac37e14e7c4c052093adf4f032897893b0913f89d28e26a4a80d7928bd0c2`, which already differs from the
body's `tx_id`). **Expected: REFUSE** — the pair fails
twice over: at step 3, because the substituted
transaction does not hash to the bound `tx_id`; and,
independently, at step 4 of COV-ATH-07 as restated,
because the `SigningPubKey` the transaction carries is
not the authorized public key of the resolved signing
configuration (the configuration the body's
`signing_authority_digest` resolves to, whose block
names `EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC49500`). A tool that signed across
either failure would bind a transaction the approval
does not authorize, under a key the configuration does
not name. *Isolated reason: the substituted key is not
the key the configuration digest binds.*

## Case S12 — The approval tool's construction contract (COV-A25/A26, as extended; corrected)

The tool of COV-ATH-07 as restated is exercised over
three pre-signature inputs, against Fixture 1's
context. In every part the tool's input is what the
restated contract defines — the canonical unsigned
envelope body, the finalized `R1`, and the
authenticated context — and the complete `COVART1`
artifact appears, where it appears at all, only as the
tool's output. No part of this case presents a
completed artifact as an input; the integration file's
S12, which did, stands as the record of the defect
this correction removes.

**(a) The conforming construction.** Input: Fixture
1's unsigned body (the `COVAP1` block as Fixture 1
states it, 647 bytes, envelope digest
`7476b99b63e747d910f7d8cdd035f1e614b95a9582dc0d1ac020dd9fe4619393`), Fixture 1's `R1` (116 bytes), and
the authenticated context: the mandate-2 record
(resolved from the manifest and anchor; digest
verified equal to the body's `mandate_digest`,
`ead8260b39c819a5a88b491806ed7577779d83389fb9c5ba154864d38c1df2cd`), the policy-2 record (digest
`2c7c66fd711ee2e393f7efcd7de23b1beeb4121306ef9fe104a011bedd4972ed`), the signing configuration record
(the `COVCFG1` block of the shared context; digest
`c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d`, equal to the body's
`signing_authority_digest`), and the credential record
for `approver-1-cred-2`. The tool parses and validates
`R1` (final-form: `SigningPubKey` present,
`TxnSignature` absent); recomputes `R2` =
`6cb2cf59962917f95c96f1fe5570b7364b7c7bb6e9e38d934688af12cabb5807`, equal to the body's `tx_id`; checks
duplicated-fact agreement — `Amount` 1500000 = the
body's `amount`; `Account` = the body's `source`;
`SigningPubKey` = `EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC49500`, the authorized public
key of the resolved configuration; `Fee` 12 ≤
`fee_cap` 100; `LastLedgerSequence` 109300000 ≤
`expiry` 109300000 — and displays: from `R1`, the
destination `rf1BiGeXwwQoi8Z2ueFYTEXSwuJYfV2Jpn`,
amount 1,500,000, the **actual fee 12**, sequence
41500003, the last-ledger bound 109,300,000, and the
signing key identified as the resolved configuration's
authorized regular key; and from the **resolved
records** (not from the body alone): the mandate
(`mandate-2`: profiles `xrpl-testnet` / `real-1`,
principal `agent-1`, approver `approver-1`, allowances
2,000,000 per operation and 3,000,000 cumulative,
mandate expiry 110,000,000) and the policy (`policy-2`:
per-operation bound 2,000,000, cumulative 3,000,000,
fee bounds 100 / 300, destination set as displayed,
tag mode prohibited, maximum approval age 1,000
ledgers, required mode `regular-key`) — with the three
distinctions stated as separate figures, as the
contract requires: the actual fee **12** against the
approved fee cap **100**; the transaction expiry
**109,300,000** against the mandate expiry
**110,000,000** and the policy's maximum approval age
**1,000 ledgers**; and the transaction's signing key
against the authorized signing configuration it was
resolved from. On the approver's authenticated decision
over exactly that display, the tool preserves the
issuance intent (payload SHA-256
`48fe81a9d6aebdd5cd4b49fd871441a28f217fa75b887bcea2a78cb1e042c839`), produces the signature, registers the
completion, and assembles its output: exactly Fixture
1's complete artifact (1,205 bytes), whose approval
signature is
`c315a1800c71f386a9e2d550e509c5c6a86b564b349a2c4fc439ce44aa7f3b02b2926f09696286bdc963b701ded756be4d8143f20297536935571c3fcac29b0c`. Independent boundary verification
follows on that artifact, as Fixture 1 records.

**(b) The mismatched transaction.** Input: Fixture 1's
unsigned body together with an `R1` identical except
`Sequence` = 41500004, and the same authenticated
context. The tool's recomputation gives `R2` =
`daf7b625bc4655305b19295f985155560c3f7ff609ce4058b351d99d163a3090`, which differs from the body's
`tx_id`. Expected: **the tool refuses at step 3 — the
compare step — before any display and before any
signature exists.** A signature presented over this
envelope anyway refuses at the boundary — the approval
does not bind the presented transaction (COV-A25's
added case, as restated).

**(c) The disagreeing body.** Input: the variant body
— Fixture 1's body with `amount=1500001` in place of
`amount=1500000` (647 bytes; envelope digest
`b55157b0a1f1a9bc0950481dca9ea6147d007d3c4f88c24e28c8a932eb34b571`) — presented with Fixture 1's `R1` and
the same authenticated context. Here `R2` recomputes
from the presented `R1` to the variant's `tx_id` — the
pair passes step 3 — but the duplicated facts
disagree: the body states amount 1500001, `R1` states
1500000. Expected: **the tool refuses at step 4; the
pair is not one approval** (COV-A26's added case, as
restated). What the human would have been shown from
`R1` is not what the body says, and a tool that signs
across that gap has displayed one transaction and
bound another.

## Case S13 — Authority change after the G2 observation, before the production authorization (COV-A39, as extended)

The operation is Fixture 1's, at the production gate.
The anchored history, in order, states:

1. The commitment for the operation stands anchored and
   current; the signer observes it at G2 (COV-SGN-14):
   no stop, revocation, or supersession affecting the
   operation is present in the observed history.
2. **After that observation**, a stop affecting
   completion for the operation is anchored — the
   mandate's anchored suspension takes effect. The
   stop's position in the anchored order is after the
   commitment and after the signer's observation.
3. The signer moves to record the **production
   authorization transition** (COV-SGN-15).

**Expected: the transition must not be recorded, and
no production occurs.** The stop precedes the
transition in the anchored order, and under the
ordering rule an authority decision recorded before a
transition defeats it: the gate refuses, the refusal is
recorded, and the operation retains its committed
state — the approval is not returned to *issued*,
signing permission is not restored, and the
reservation's exposure persists until §11
reconciliation. The result is **deterministic**: it
depends only on the anchored order — stop before
transition — and not on how fresh the G2 observation
was; a signer whose observation was one ledger old and
a signer whose observation was one second old reach
the same refusal, because the observation was never
the authorization. *Complementary half:* had the
production authorization transition been recorded
**before** the stop was anchored, the transition would
stand — production would be authorized as recorded,
and the stop's effect would fall at the release gate
under COV-SGN-14's timing table and COV-SGN-15. The
order decides; nothing else does.

## Case S14 — Authority change after the G3 observation, before the release authorization (COV-A40, as extended)

The operation is Fixture 1's, through production and
anchoring: the signed output exists in custody and its
record is anchored (`R5` = `91759360d653d8fc16b979fba0a1bd47d52afc8517cc7fba738c0fcbe35ad207`), exactly as
Fixture 1 states. The anchored history, in order,
states:

1. The signer observes current authority at G3
   (COV-SGN-14): no stop affecting completion is
   present in the observed history.
2. **After that observation**, a stop affecting
   completion is anchored.
3. The signer moves to record the **release
   authorization transition** (COV-SGN-15).

**Expected: the transition must not be recorded, and
no release occurs.** The stop precedes the transition
in the anchored order and defeats it; the release
never enters the *Authorized* state, no delivery is
attempted, and the exact recorded bytes are withheld —
not released, not re-signed, not substituted. The
commitment semantics are preserved as in S13, and the
output is released only if the stop is lifted in the
anchored history and a later release authorization
transition is then recorded. The result is
**deterministic** on the anchored order, for the same
reason as S13. *Complementary half:* had the release
authorization transition been recorded **before** the
stop was anchored, the authorization would stand: the
later stop would not recall it, delivery would proceed
under it through COV-SGN-15's states (attempted, then
confirmed by evidence, or uncertain and preserved for
§11 reconciliation if the outcome cannot be
established), and — as the specification states
plainly — after an irreversible external handoff,
recall of the released bytes is not guaranteed and is
not claimed. The stop guarantee ends exactly at the
transition; this case and its complement are where it
ends.

---

*End of fixtures (CLOSURE DRAFT). The closure round's
fixtures: one regenerated positive fixture (Fixture 1,
integrated under the concrete configuration binding);
one substitution demonstration (Fixture 24); the
approval tool's construction contract exercised over
corrected pre-signature inputs (Case S12); and the two
ordering-transition cases (Cases S13, S14). Fixtures
2–23 and Cases S1–S11 of the integration file stand as
filed in their own context and are not restated here.
All values synthetic; all decisions stated against
specification v0.4 as corrected by the closure draft,
which is unaccepted, and against v0.3 as it amends.
Cross-check: see the closing note below.*

**Closing note — verification and catches.**
Every digest, binding, signature, and byte count in
this file was computed for real by the builder
(Python: the network library `xrpl-py` and the
`cryptography` package), then verified by an
**independent cross-check written against a different
implementation path**: a Node checker parsing the
filed markdown itself, using the network library's
JavaScript codec (`ripple-binary-codec`) for
serialization, `ripple-address-codec` for seed
decoding, and a hand-rolled Ed25519 implementation of
`COVSIG-VERIFY-1` written from RFC 8032 (canonical
decoding, subgroup membership, the strict cofactorless
equation) for every signature — the platform
cryptography used by the builder appears nowhere in
the checker. Before any closure value was trusted, the
builder's path reproduced the integration round's
published values exactly (24 of 24: the mandate,
credential, envelope, and Oath values, both keys from
their labels, and the full R1–R5 chain), and the
checker's Ed25519 was validated against the RFC 8032
signature test vector. **64 of 64 checks pass**,
including the semantic-binding checks this round's
review (§9) makes necessary: the `COVCFG1` digest
recomputes from the printed block, and the block's
fields are compared against the objects they name —
its authorized public key is the key `R1` carries, its
source is the envelope's source and `R1`'s account;
the policy's `signing_authority_digest` field equals
that content digest (not the retired label digest,
whose own recomputation is also confirmed, as the
review traced it); the mandate's `policy_digest`
equals the printed policy's digest; the envelope's
`tx_id` equals the `R2` recomputed from the printed
`R1`; the `COVREV1` entry's five digests equal the
SHA-256 values of the five filed specification files
on disk; both fixture keys are re-derived from their
stated seed labels by the independent path; the
substituted configuration differs from the
configuration of record in exactly the key field, its
digest differs, and its transaction recomputes to an
`R2` that is not the bound `tx_id`; and the historical
files of every earlier round are confirmed
byte-identical on disk.

The catches of this round were all in the checker, not
in the filed values, and are recorded rather than
smoothed over: (1) the checker's hand-rolled Ed25519
initially recovered the wrong base-point root (the
sign choice in `xrecover`) — caught against the RFC
8032 test vector and the platform library's agreement
with the corrected code, the same failure class as
the corrected round's second catch; (2) its seed
checksum at first hashed a hex string instead of the
raw bytes, and its hand-rolled base58 decoder
mis-decoded the fixture seed strings — the decoder
was replaced with the network library's address codec
(still independent of the builder's `xrpl-py`), after
which both seeds' entropy and both derived keys
matched the builder's values exactly; (3) two
assertions in the checker's first pass were simply
mis-aimed (a byte-count format in this file's header,
and a digest the specification deliberately leaves to
the fixtures) and were corrected to check what the
documents actually claim. No filed value changed in
any of this: every correction was to the instrument,
verified against independent ground truth before the
tally above was taken.*
