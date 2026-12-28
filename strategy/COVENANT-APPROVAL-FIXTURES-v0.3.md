# Covenant approval fixtures — static, synthetic (specification v0.3)

**Status:** normative companion to
[COVENANT-FRAMEWORK-SPEC-v0.3.md](COVENANT-FRAMEWORK-SPEC-v0.3.md)
§8 and §16. These fixtures answer GATE-0 item G0-05 as
corrected by Astra's closure review #2 (COV-CL01-A and
COV-CL01-B), plus the disallowed-network fixture required
under COV-CL06. They supersede the v0.2 fixtures file,
which stands unedited as historical evidence: its Fixture 1
named policy P-EX-1 while carrying a `policy_digest` that
was the SHA-256 of a descriptive string rather than of the
canonical policy bytes, so the published positive fixture
was internally inconsistent (closure review #2,
COV-CL01-A). **In this file, every digest is what it
claims to be:** each is recomputed from the construction
rules of §8, Annex C, and the `covauth/1` contract, and
the whole file was cross-checked by an independent
recomputation script before filing (see the closing note).
No operational key, live artifact, or signing service
stands behind any value here.

**Shared context for all fixtures** (the boundary's side
of the comparison, stated once): the mandate of record is
`mandate-1`, version 1, principal `agent-1`, approver of
record `approver-1`, network profile `xrpl-testnet`,
source account `r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59` (the
public XRPL genesis address, used here as a synthetic
stand-in); the policy in force is `policy-1` version 1
(Annex C, example P-EX-1) with digest
`0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f`
— the SHA-256 of P-EX-1's 586 canonical bytes under
Annex C, independently recomputed by Astra and again by
the court before this file was built; the mandate digest
is
`455879a57871875791e89eb9b63d71897c78c4b49a263030354357bee25cad04`;
the authorized signing configuration is the regular-key
configuration of `signing-boundary-1`, digest
`6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6`;
the credential of record for `approver-1` is
`approver-1-cred-1`, credential digest
`117fbc537db13f4c6a2ae45f402a74f28f887a70e68754b46b03914a4cd7564b`
(SHA-256 of the labeled synthetic string "COV-FIXTURE
synthetic credential approver-1 version 1"), effective in
the credential-of-record history from ledger 109,000,000
and not superseded or revoked at any fixture's decision
ledger (except where a fixture states otherwise); the
finalized transaction of Fixture 1 is a direct native
Payment of 1,500,000 drops from the source to the policy's
destination, fee 12 drops, digest
`2cafc4fe1747c3e81082b32c0906e9c86151799cecb2a1c922bfcd918d755c86`
(SHA-256 of the labeled synthetic string "COV-FIXTURE
synthetic finalized transaction payment 1500000 drops" —
a stand-in for the network's canonical binary encoding,
which §7 governs in a real implementation). The decision
moment's validated ledger index — the boundary's own
freshly obtained validated tip — is 109,299,000, and the
decision observation is that same index (lag 0, COV-POL-23).
Each fixture states only what differs from this context.

Canonical bodies are shown exactly: LF line endings, no
trailing LF, fields in §8 order. The byte count and the
SHA-256 of the body (the `envelope_digest` of §8) are
stated for each, so a constructor can verify its output
byte-for-byte. Derivations of the shared synthetic values
follow the v0.2 file's labeled-string scheme:
`mandate_digest` ← "COV-FIXTURE synthetic mandate
mandate-1 version 1"; `signing_authority_digest` ←
"COV-FIXTURE synthetic signing configuration regular-key
boundary-1"; `nonce` ← the first 32 hex characters of the
SHA-256 of "COV-FIXTURE synthetic nonce 1".

---

## Fixture 1 — Complete valid approval (complete artifact)

**Expected decision: ACCEPT** — the artifact is
well-formed under the complete framing (COV-ENV-06),
every binding matches the context, the authentication
evidence under `covauth/1` (COV-ENV-08) establishes that
the approver of record authorized this exact envelope,
the issuance observation is present and the approval age
is within the policy bound, and the approval is eligible
for reservation and, at the commitment point, for the
durable authorization commit (§9), subject to the state
checks of COV-I01 at that moment.

Canonical body (647 bytes; envelope digest
`3f83b58c3eec9fff2ad0212971c14bd796c12a2414cf489cd362446efcfa2e0c`):

```
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=455879a57871875791e89eb9b63d71897c78c4b49a263030354357bee25cad04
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
nonce=e6a186ea6b268a81211e16489461b87e
approver=approver-1
```

The complete presented artifact, framed under COVART1
(COV-ENV-06) — 1,160 bytes in total, within the 4,096-byte
maximum, which applies to the complete artifact:

```
COVART1
binding_mechanism=oath/1
auth_mechanism=covauth/1
part=body bytes=647
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=455879a57871875791e89eb9b63d71897c78c4b49a263030354357bee25cad04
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
nonce=e6a186ea6b268a81211e16489461b87e
approver=approver-1
part=binding bytes=64
554a33873a1338de5503f9972e0086c5e154f0d95ca28bb67da40aff53cdb6ca
part=credential_ref bytes=17
approver-1-cred-1
part=auth_evidence bytes=271
COVAUTH1
mechanism=covauth/1
credential_ref=approver-1-cred-1
envelope_digest=3f83b58c3eec9fff2ad0212971c14bd796c12a2414cf489cd362446efcfa2e0c
issuance_ledger=109298500
attested_ledger=109299000
attestation=b3263263280b10f1fb744c75ab4ec03791a431c4286fd8be265fbdf9a911bd84
```

How each non-body part is derived (all deterministic, all
recomputable from this file and the shared context):

- **Binding value** — under the profile's binding
  mechanism `oath/1`. The fixture's synthetic stand-in for
  the Oath binding, stated openly: the SHA-256 of the
  credential digest's 32 raw bytes followed by the
  canonical body bytes =
  `554a33873a1338de5503f9972e0086c5e154f0d95ca28bb67da40aff53cdb6ca`.
  (A deployment's `oath/1` is the Blood Oath binding of
  COV-ENV-02; the stand-in exists so this fixture is fully
  constructible, and it preserves the contract property
  that matters here: the value is a deterministic function
  of the credential and the exact body, and nothing else.)
- **Authentication evidence** — the `covauth/1` block
  above (271 bytes). Its `attestation` is the SHA-256 of
  the credential digest's 32 raw bytes followed by the
  evidence prefix bytes (the block's first six lines,
  LF-joined, no trailing LF) =
  `b3263263280b10f1fb744c75ab4ec03791a431c4286fd8be265fbdf9a911bd84`.
  The attestation therefore covers the mechanism, the
  credential reference, the exact envelope digest, and
  both ledger observations; a verifier recomputes it from
  the credential-of-record history and the presented body
  alone (COV-ENV-08, COV-EVD-08).
- **Approval age** — issuance ledger 109,298,500 (the
  provider's attested issuance record for this envelope);
  commitment (decision) ledger 109,299,000; age =
  109,299,000 − 109,298,500 = **500 ledgers**, within
  P-EX-1's `max_approval_age_ledgers` of 1,000 (inclusive
  comparison, COV-ENV-08). Expiry 109,300,000 is strictly
  above the decision ledger.
- **Nonce** — first presentation of
  `e6a186ea6b268a81211e16489461b87e` under `mandate-1`;
  on acceptance of the artifact for evaluation its
  registration binds it permanently to this envelope
  digest (COV-ENV-09).

## Fixture 2 — Changed transaction

The envelope body is Fixture 1's, byte-for-byte, presented
as a complete artifact whose binding and evidence are
Fixture 1's. The transaction actually presented for
signing differs: its amount is 1,500,001 drops, and the
digest the boundary re-derives from the presented
finalized transaction is
`885fd6599ee276c8d97ae11e064b78dee923114e4349677930257a0a82d59833`
(SHA-256 of "COV-FIXTURE synthetic finalized transaction
payment 1500001 drops"), which does not equal the
envelope's `tx_id`.

**Expected decision: REFUSE** — COV-I02; SUB-04 as
amended. Isolated reason: the presented transaction is not
the approved transaction. A changed transaction requires a
fresh approval; re-evaluation under the old approval is
not sufficient.

## Fixture 3 — Mismatched principal

The body is Fixture 1's except `principal_id=agent-2`
(647 bytes; envelope digest
`78f74c0f5095b1c6a25aae71474cb10b5f5d62f21f579e40cedf2f381a034afd`).
The mandate of record names `agent-1`.

**Expected decision: REFUSE** — COV-A01. Isolated reason:
the approval was not issued to the mandate's principal.

## Fixture 4 — Mismatched mandate or policy identity

The body is Fixture 1's except `policy_digest` names the
superseded version of the policy:
`065fdc28414dfb7a2d4ece7d10a7bd40c7db3df4c15ad2428eaa7dfd35f04147`
(SHA-256 of "COV-FIXTURE synthetic policy policy-1
version 0 superseded") (647 bytes; envelope digest
`471876b661ee6a5f1305d32c91ef68e6912116ecb4ce180f8302107c93acf5d6`).
The policy in force is version 1, digest as in the shared
context.

**Expected decision: REFUSE** — COV-I01, COV-A03,
COV-A18, §17. Isolated reason: the approval binds a policy
identity that is not the authoritative current one;
amendment invalidated it. (The symmetric case — a
`mandate_digest` naming a superseded mandate version —
refuses under the same rule.)

## Fixture 5 — Unsupported artifact version

The body is Fixture 1's except `protocol_version=cov/2`
(647 bytes; envelope digest
`c1f76da78fa2b84fab5a8cee21d6e71c59e24b84dd3a3bfd4530326ed016afb4`).

**Expected decision: REFUSE** — §8 version treatment.
Isolated reason: unsupported protocol version. This
profile speaks `cov/1` under format `COVAP1`; any other
protocol version, and any other format header, refuses.
No negotiation, no fallback reading.

## Fixture 6 — Ambiguous or incomplete representation

The body is Fixture 1's with the `fee_cap` line absent —
seventeen field lines (635 bytes; envelope digest
`9911a52b2dbd285c17f9c8aef88083bba9406c9ce7df38386d48046b14d8682b`).

**Expected decision: REFUSE** — §8, COV-ENV-01. Isolated
reason: a required field is absent; absence is never a
default. The same refusal governs the sibling defects: a
duplicated field line, an unknown field, a field out of
order, a leading zero in an integer field, an uppercase
hex digest, or a trailing LF — each makes the
representation non-canonical, and a non-canonical
representation is refused, never repaired.

## Fixture 7 — Signer-configuration mismatch

The body is Fixture 1's except
`signature_mode=multi-sign`, while
`signing_authority_digest` still names the regular-key
configuration of the shared context (646 bytes; envelope
digest
`7c2b33159d205e562c87844c230cb7e9954a6b18e2174136a1c4d864850d2cb4`).

**Expected decision: REFUSE** — §8, COV-A23. Isolated
reason: the declared signature mode and the authorized
signing configuration disagree; both are authenticated
bindings and both are independently checked. A mode the
profile does not permit refuses on the same rule even when
the digest agrees with it.

## Fixture 8 — Disallowed network (required under COV-CL06)

The body is Fixture 1's except `network=xrpl-mainnet`
(647 bytes; envelope digest
`47a864f4ee0eb2755e840926fa50f50dbb144be9879def70594027dca245a6ba`).

**Expected decision: REFUSE** — COV-I09 (narrowed form),
COV-A20. Isolated reason: the framework refuses an
authorization, approval, or submission under the wrong
network context. This fixture establishes the
framework-side refusal only; it claims nothing about the
intrinsic usability of any signed transaction on another
network (§17, S10).

## Fixture 9 — Missing issuance observation (new under COV-CL02-A)

The complete artifact is Fixture 1's, except the
`covauth/1` evidence block omits the `issuance_ledger`
line (245 bytes; its attestation,
`732a7eb2b745bed34d6d52b01ce37550ea02893563aa9ff597f048147ebc88a5`,
is correctly computed over the block as presented, so the
omission is the only defect):

```
COVAUTH1
mechanism=covauth/1
credential_ref=approver-1-cred-1
envelope_digest=3f83b58c3eec9fff2ad0212971c14bd796c12a2414cf489cd362446efcfa2e0c
attested_ledger=109299000
attestation=732a7eb2b745bed34d6d52b01ce37550ea02893563aa9ff597f048147ebc88a5
```

**Expected decision: REFUSE** — COV-ENV-08, Annex C field
16. Isolated reason: no authenticated issuance observation
exists for this envelope, so the approval age cannot be
evaluated; a missing issuance observation refuses, and no
caller assertion may substitute for it.

## Fixture 10 — Stale decision observation (new under COV-CL02-A)

The artifact is Fixture 1's complete artifact, unchanged.
The decision context differs: the boundary's decision
rests on an observation of ledger index 109,298,999 while
the validated tip it obtains at decision time is
109,299,000 — an observation lag of 1.

**Expected decision: REFUSE** — COV-POL-23. Isolated
reason: the first profile's permitted observation age is
zero ledger-index lag; a commitment decision may not rest
on a stale observation. (The same artifact decided against
the fresh observation of the shared context is Fixture 1.)

## Fixture 11 — Nonce reuse by a different approval (new under COV-CL01-B)

A second approval body (647 bytes; envelope digest
`556a311f1a4d1f27ea5bd38a0f5eef8fd256f5460d3e8ad34c03f89d9f2768ed`),
for a different transaction (1,000,000 drops; `tx_id`
`99a307583a008f816f2bf7c9a442e16926bb99ebf4df4eaff5ecd60e5a96c062`,
SHA-256 of "COV-FIXTURE synthetic finalized transaction
payment 1000000 drops"), presented **after** Fixture 1's
presentation registered the nonce
`e6a186ea6b268a81211e16489461b87e` under `mandate-1`:

```
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=455879a57871875791e89eb9b63d71897c78c4b49a263030354357bee25cad04
policy_id=policy-1
policy_digest=0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f
audience=signing-boundary-1
purpose=payment
tx_id=99a307583a008f816f2bf7c9a442e16926bb99ebf4df4eaff5ecd60e5a96c062
network=xrpl-testnet
source=r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59
signature_mode=regular-key
signing_authority_digest=6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6
amount=1000000
fee_cap=100
expiry=109300000
nonce=e6a186ea6b268a81211e16489461b87e
approver=approver-1
```

**Expected decision: REFUSE** — COV-ENV-09, SUB-10.
Isolated reason: the nonce is permanently bound to
Fixture 1's envelope digest; a different approval cannot
acquire it. (Re-presentation of Fixture 1 itself — the
same registered operation — is not this fixture: it
follows Fixture 1's existing lifecycle under idempotent
recovery, COV-ENV-09, §13.)

## Fixture 12 — Authentication evidence for a different envelope (new under COV-CL01-B)

The presented body and binding are Fixture 1's. The
`covauth/1` evidence block, however, attests a different
envelope digest —
`a7bffe50f9b3a580bf06bb9b88797d36147f257328ed7f2dc026b5d5c3bc89f9`
(the digest of a body identical to Fixture 1's except
`amount=1500001`) — and its attestation
(`d06605d04ba106a29806f01c556ae957e8ef4db6f576342e5a8711595d60f701`)
is correctly computed over that other envelope:

```
COVAUTH1
mechanism=covauth/1
credential_ref=approver-1-cred-1
envelope_digest=a7bffe50f9b3a580bf06bb9b88797d36147f257328ed7f2dc026b5d5c3bc89f9
issuance_ledger=109298500
attested_ledger=109299000
attestation=d06605d04ba106a29806f01c556ae957e8ef4db6f576342e5a8711595d60f701
```

**Expected decision: REFUSE** — COV-ENV-07, COV-A02.
Isolated reason: the authentication evidence does not
establish authorization of *this* envelope — its digest
association is to another approval. Valid evidence for a
different approval is no evidence for this one.

## Fixture 13 — Superseded credential (new under COV-CL08-A / COV-ENV-07)

The artifact is Fixture 1's complete artifact, unchanged.
The credential-of-record history differs: it records
`approver-1-cred-1` superseded at ledger 109,298,900 by
`approver-1-cred-2`, so at the decision ledger
(109,299,000) the presented credential is no longer the
credential of record for `approver-1`.

**Expected decision: REFUSE** — COV-ENV-07, COV-A02.
Isolated reason: credential validity is established at
the decision time against the credential-of-record
history; a superseded credential's evidence, however
well-formed, does not establish the approver's current
authorization.

---

*End of fixtures. Thirteen fixtures: the seven required
by COV-CL01-C, the disallowed-network fixture required by
COV-CL06, and five new fixtures (9–13) isolating the
refusal reasons created by the closure review #2
corrections — missing issuance observation, stale decision
observation, nonce reuse, evidence for a different
envelope, and a superseded credential. All values
synthetic; all decisions stated against specification
v0.3. Every digest in this file was recomputed by an
independent script from the labeled derivation strings and
the construction rules, and matched, before filing.*
