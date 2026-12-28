# Covenant approval fixtures — static, synthetic (specification v0.2)

**Status:** normative companion to
[COVENANT-FRAMEWORK-SPEC-v0.2.md](COVENANT-FRAMEWORK-SPEC-v0.2.md)
§8 and §16. These fixtures answer GATE-0 item G0-05 as
corrected by Astra's closure review (COV-CL01-C), plus the
disallowed-network fixture required under COV-CL06. They
are **static and synthetic**: every value is invented for
this file, every digest is the SHA-256 of a labeled
synthetic string (the label is given where the value first
appears), and no operational key, live artifact, or
signing service stands behind any of them. An independent
implementer must be able to construct each artifact from
§8's encoding rules alone and reach each expected decision
without inventing a representation or authentication rule.

**Shared context for all fixtures** (the boundary's side
of the comparison, stated once): the mandate of record is
`mandate-1`, version 1, principal `agent-1`, approver of
record `approver-1`, network profile `xrpl-testnet`,
source account `r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59` (the
public XRPL genesis address, used here as a synthetic
stand-in); the policy in force is `policy-1` version 1
(Annex C, example P-EX-1) with digest
`f822b0a6799a6ce7387dc7d52617da64a97c978c43c6510502dc32cc4c545199`;
the mandate digest is
`455879a57871875791e89eb9b63d71897c78c4b49a263030354357bee25cad04`;
the authorized signing configuration is the regular-key
configuration of `signing-boundary-1`, digest
`6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6`;
the finalized transaction of Fixture 1 is a direct native
Payment of 1,500,000 drops from the source to the policy's
destination, fee 12 drops, digest
`2cafc4fe1747c3e81082b32c0906e9c86151799cecb2a1c922bfcd918d755c86`
(SHA-256 of the labeled synthetic string "COV-FIXTURE
synthetic finalized transaction payment 1500000 drops" —
a stand-in for the network's canonical binary encoding,
which §7 governs in a real implementation). The decision
moment's validated ledger index is 109,299,000, below
every fixture expiry. Each fixture states only what
differs from this context.

Canonical bodies are shown exactly: LF line endings, no
trailing LF, fields in §8 order. The byte count and the
SHA-256 of the body (the `envelope_digest` of §8) are
stated for each, so a constructor can verify its output
byte-for-byte.

---

## Fixture 1 — Complete valid approval

**Expected decision: ACCEPT** — the artifact is
well-formed, every binding matches the context, and the
approval is eligible for reservation and, at the
commitment point, for the durable authorization commit
(§9), subject to the state checks of COV-I01 at that
moment.

Canonical body (647 bytes; envelope digest
`796908607bed5a0c3ed741ea51b6d6d1b54b4b903f15b1b28ede326c1841ea62`):

```
COVAP1
protocol_version=cov/1
principal_id=agent-1
mandate_id=mandate-1
mandate_digest=455879a57871875791e89eb9b63d71897c78c4b49a263030354357bee25cad04
policy_id=policy-1
policy_digest=f822b0a6799a6ce7387dc7d52617da64a97c978c43c6510502dc32cc4c545199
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

Derivations (all SHA-256 of the labeled string):
`mandate_digest` ← "COV-FIXTURE synthetic mandate
mandate-1 version 1"; `policy_digest` ← "COV-FIXTURE
synthetic policy policy-1 version 1";
`signing_authority_digest` ← "COV-FIXTURE synthetic
signing configuration regular-key boundary-1"; `nonce` ←
the first 32 hex characters of "COV-FIXTURE synthetic
nonce 1". The binding value and the authentication
evidence are separate parts of the presented artifact
(§8, COV-ENV-02/05); this fixture's decision assumes the
boundary's recomputation of the binding under the
approver-of-record's credential matches the presented
binding, and the credential is authenticated as the
approver's. A body that matches byte-for-byte but arrives
with a non-matching binding, or with a credential that is
not the approver of record's, is refused — the body alone
never authorizes.

## Fixture 2 — Changed transaction

The envelope body is Fixture 1's, byte-for-byte. The
transaction actually presented for signing differs: its
amount is 1,500,001 drops, and the digest the boundary
re-derives from the presented finalized transaction is
`885fd6599ee276c8d97ae11e064b78dee923114e4349677930257a0a82d59833`
(SHA-256 of "COV-FIXTURE synthetic finalized transaction
payment 1500001 drops"), which does not equal the
envelope's `tx_id`.

**Expected decision: REFUSE** — COV-I02; SUB-04 as
amended. A changed transaction requires a fresh approval;
re-evaluation under the old approval is not sufficient.

## Fixture 3 — Mismatched principal

The body is Fixture 1's except `principal_id=agent-2`
(647 bytes; envelope digest
`71c4e787bbb263fa8fe8013370444b604785e652f4b8caea7c133d8747991884`).
The mandate of record names `agent-1`.

**Expected decision: REFUSE** — COV-A01. The approval was
not issued to the mandate's principal.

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
COV-A18, §17. The approval binds a policy identity that
is not the authoritative current one; amendment
invalidated it. (The symmetric case — a `mandate_digest`
naming a superseded mandate version — refuses under the
same rule.)

## Fixture 5 — Unsupported artifact version

The body is Fixture 1's except `protocol_version=cov/2`
(647 bytes; envelope digest
`7db940bb8dd1f7cb84ed47832fe0e6736fe0438fbf9d8822ae042de498ac19e1`).

**Expected decision: REFUSE** — §8 version treatment.
This profile speaks `cov/1` under format `COVAP1`; any
other protocol version, and any other format header,
refuses. No negotiation, no fallback reading.

## Fixture 6 — Ambiguous or incomplete representation

The body is Fixture 1's with the `fee_cap` line absent —
seventeen field lines (635 bytes; envelope digest
`38ed9b28fb40a34df29d3c452291cda0191fdaa68b6c560e9b0ad9a1bd9f6d8a`).

**Expected decision: REFUSE** — §8, COV-ENV-01. A
required field is absent; absence is never a default. The
same refusal governs the sibling defects: a duplicated
field line, an unknown field, a field out of order, a
leading zero in an integer field, an uppercase hex
digest, or a trailing LF — each makes the representation
non-canonical, and a non-canonical representation is
refused, never repaired.

## Fixture 7 — Signer-configuration mismatch

The body is Fixture 1's except
`signature_mode=multi-sign`, while
`signing_authority_digest` still names the regular-key
configuration of the shared context (646 bytes; envelope
digest
`ba91b08769a90aeab77e6c359fdad15006d37ad9612cd646d6f28cf96b94ee68`).

**Expected decision: REFUSE** — §8, COV-A23. The declared
signature mode and the authorized signing configuration
disagree; both are authenticated bindings and both are
independently checked. A mode the profile does not permit
refuses on the same rule even when the digest agrees with
it.

## Fixture 8 — Disallowed network (required under COV-CL06)

The body is Fixture 1's except `network=xrpl-mainnet`
(647 bytes; envelope digest
`9de50444c0d741d2774c09b99d95e1e847bf3fc114062677598873962b26535b`).

**Expected decision: REFUSE** — COV-I09 (narrowed form),
COV-A20. The framework refuses an authorization, approval,
or submission under the wrong network context. This
fixture establishes the framework-side refusal only; it
claims nothing about the intrinsic usability of any
signed transaction on another network (§17, S10).

---

*End of fixtures. Eight fixtures: the seven required by
COV-CL01-C and the disallowed-network fixture required by
COV-CL06. All values synthetic; all decisions stated
against specification v0.2.*
