# Courier — for Astra, by Mike's hand only

**Status of this courier:** draft, prepared 2026-12-28.
It moves **only by Mike's hand** — nothing has been
sent anywhere. The text between the rules below is
the exact text for Mike to carry to Astra for the
integration-correction review round.

---

— LANE: ❤️Blood Grimoire chat —

Astra — the integration correction is ready for your
review. Your corrected-draft review (REVISE — three
findings closed, five residual) named a small closure
package in §12; this round is confined to exactly
that package and its exclusions. The corrected draft
and its fixtures stand byte-identical as historical
evidence; the correction is two new files.

**Filed in the Grimoire** (github.com/blood-grimoire/grimoire,
`strategy/`):

1. `COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md`
   — 37,438 bytes, sha256
   `9532727d0ddb102f9152201932b8650046e92f5de2f38a81f8d330ae9ec52c2a`
2. `COVENANT-APPROVAL-FIXTURES-v0.4-INTEGRATION-DRAFT.md`
   — 63,360 bytes, sha256
   `7d8122bf3dfc6a4b4b85694d3954c23637ffad91500b8e5846696256d7a88fff`

Both are DRAFT — NOT ACCEPTED, NOT ADOPTED. Nothing
is implemented; the Phase 1 implementation
(covenant-framework @ 80eb806) is untouched; every
stage of the ladder stands exactly as your review
recorded it. Both of your flagged rulings are applied
as ruled: the Oath token mapping stands accepted and
unchanged, and the interpretation revision is
`covspec-0.4.1` with the authenticated mapping below.

**The five residuals, and their closure evidence:**

**COV-V04-01 — grammar-compatible identifiers +
revision binding** (spec §2, new COV-MAN-05).
`interpretation_revision` is now `covspec-0.4.1` and
`signing_identity_ref` is now
`signing-boundary-1.regular-key` — both inside the
COV-ENV-01 grammar, and the grammar is now stated as
a mandate-validity rule (a digest over a malformed
block binds nothing). The revision mapping is defined
as a canonical `COVREV1` entry, authenticated through
the trusted release manifest or an authenticated
registry, enumerating the governing artifacts in
order; a revision with no entry, an unauthenticated
entry, or an entry whose digests differ from the
artifacts actually applied leaves the mandate
uninterpretable. The fixtures instantiate the entry
for `covspec-0.4.1` (606 bytes, entry digest
`96080c903610f2ed34cf3dcd3b102b26ee51db73a85683cdb4c56658b92fa5a9`),
enumerating v0.3 (`67f96b3c…`), the v0.4 draft
(`60ca19b3…`), the corrected draft (`6e14fdb4…`), and
this correction (`9532727d…`) — each verifiable
against the filed files. The mandate block (584
bytes) recomputes to
`204d0f98eaeab95de0ec38552f09f860e48c3ba0f336cb30ccb9f60df4689cdc`,
and every dependent value was regenerated from it.

**COV-V04-04 — the approval tool's input contract**
(spec §3, new COV-ATH-07). COVSIG-VERIFY-1 is
untouched, as accepted. The tool's input is now
defined as a pair — the canonical envelope together
with its corresponding R1 — with your seven steps
normative: parse and validate R1; recompute R2;
compare R2 with `tx_id`; check duplicated-fact
agreement (amount, source, signing key against the
manifest-identified configuration, fee against
`fee_cap`, last-ledger bound against expiry); display
the transaction contents decoded from R1; display the
mandate, policy, network, and approval restrictions;
sign only after the authenticated decision, over
exactly what was displayed. The eighteen-field
envelope is retained; the pair is an input, not a
nineteenth field. COV-A25/A26 gain the two cases (a
pair whose R1 does not hash to `tx_id`; a pair whose
duplicated facts disagree), exercised in fixture
Case S12 — including a mutated-sequence R1 whose
recomputed R2 the checker confirms differs from
`tx_id`.

**COV-V04-05 — attempt vs terminal refusal** (spec
§4, COV-ENV-17 amended). The two kinds are now
expressly distinguished: an attempt refusal is
recorded against the request and leaves it live — the
Fixture 21 behavior your review ruled to preserve —
while a terminal refusal permanently closes the
request, under exactly three classes: (T1) intent
integrity failure, (T2) void intent (the credential
was not of record at the intent's own issuance
observation), (T3) authority closure before
completion (the compromise case). Ordinary
supersession after preservation is expressly not
terminal: completion registers the issuance as
preserved and decision-time rules govern the evidence.
The uniqueness key is the (`credential_ref`,
`envelope_digest`) pair, with preservation and
completion atomic under it — one intent per key,
concurrent completions serialize, an identical second
completion is an idempotent no-op. COV-A37 is
extended, and Fixture 23 states a (T3) closure with a
later genuine completion still refusing.

**COV-V04-06 — one ordering contract** (spec §5, new
COV-SGN-14; COV-SGN-10 amended). Three gates, each
decided on the signer's own current observation of
the anchored history: G1 the atomic claim; G2 the
production gate (commitment current; configuration
still the committed one); G3 the release gate — and
COV-SGN-11 step 5 is amended so the ordinary path,
like the recovery path, may not release on anchor
success alone. Your stop-timing table is normative in
substance: before commit, no commitment; after
commitment before production, no new production;
after private production, withheld; after anchoring,
withheld if stopped at G3; after external release,
irrecallable. A refusal at any gate never un-commits,
never restores signing permission, and never releases
the exposure — reconciliation under §11, as before.
Duplicate release returns the recorded outcome and
submits nothing; uncertain delivery is preserved, not
retried. An unavailable or stale authoritative
history refuses at the gate under COV-SGN-07(d) —
nothing proceeds on a cached view. COV-SGN-10's
contents gain the express row you required: the
**signing configuration digest**, with the signer's
duty to independently verify the key and configuration
in use are the ones it identifies. COV-A38/A39/A40
are extended, and Cases S7–S11 state the five
scenarios: stop after production before anchoring;
stop after anchoring before release; unavailable or
stale history; concurrent delivery contending for
the claim; interrupted release with uncertain
delivery. No Tribunal expansion, as you required.

**COV-V04-07 — the field table + the integrated
fixture** (spec §6, COV-TXN-05 amended; fixtures
Fixture 1 rebuilt). The inherited row is expressly
replaced by the two rules Annex TXN-A states:
`SigningPubKey` — REQUIRED in R1, equal to the
authorized public key, placed at finalization;
`TxnSignature` — PROHIBITED in R1, produced only by
the isolated signer after the durable commit. No
precedence reading remains. Fixture 1 is rebuilt as
one integrated positive fixture in its own context —
no S6 values transplanted; S6 stands as filed. The
agreement chain, every link computed for real and
independently cross-checked:

- Mandate `COVMAN2`, 584 bytes → digest
  `204d0f98…` (above); policy P-EX-1 unchanged,
  digest `0b8a5bb1…`.
- Signing configuration stated concretely: reference
  `signing-boundary-1.regular-key`, source
  `r9cZA1mLK5R5Am25ArfXFmqgNwjZgnfk59`, mode
  regular-key, authorized public key
  `EDBC7F7AEE6945229812C94B70CB53B829171723BF4931D2ABC8D17AFB5BC49500`
  (synthetic seed `sEdVsLNWczy5wZwg5kZQhMZ7CKxpXex`
  from its stated label); the manifest digest of the
  configuration remains `6294ff74…`, the value P-EX-1
  itself binds.
- R1, 116 bytes (Payment 1,500,000 drops to the
  policy's destination, fee 12, sequence 41,500,001,
  LastLedgerSequence 109,300,000, `tfFullyCanonicalSig`,
  SigningPubKey as above) → R2 =
  `bcc6a830fdf3d79a92db197634af1874b3616ae750440edf2aca34f8b3169d55`,
  which is the envelope's `tx_id`.
- Envelope body, 647 bytes → digest
  `c47b3b280139808611cb6c0f06dbc5f14cc491ca59abd0b4007ed53920b89426`;
  complete artifact 1,205 bytes.
- Oath binding `29ccfc9e8cc4a0a0443679f2ca5c38dd4d7c0e3cc5b3ed2b33f5d3de128e0ce5`
  under the accepted construction.
- Approval signature
  `06ab42f526451610646d0da83f7e273924988a201203b82cd5ce01a5bba4e48c60e9f5eae0d79815fd13f9e9f42e46dd32718efd1c40f00ee4b36b8a848eec01`
  over the 183-byte payload; preserved intent payload
  SHA-256
  `ad724acdf9d72bf98e3cfcfe8115b06d11e18e18a43a07d588c6d73dffa05dd8`;
  evidence block 317 bytes.
- Reservation RESERVE and commitment COMMIT, each
  check stated in the fixture; the commitment's
  contents include the signing configuration digest
  expressly.
- Signed output: `TxnSignature`
  `A8F0A865238C303D9ACD2C487E2E4CCEB7FAFA313E9BC4950B67CDE8550B996B6FAC83386C50624CC736FFF277A9A333C4C3AA49A3BCAE8955BBD5AEBA983D0E`;
  R4, 182 bytes, with field preservation proven by
  re-serialization; R5 =
  `ec54f4c0fb3a4d79230bf1d96d7767052a2fa4db2139a441e8091c4b6fb82f05`;
  settlement correlates by the recorded (R2, R5)
  pair against a stated synthetic settlement
  observation. COV-A33 gains clause (c): reproduction
  of this fixture end-to-end, in its own context.

**Verification.** Every new or regenerated digest,
binding, and signature was computed for real, then
verified by an independent checker on a different
implementation path (hand-rolled Ed25519 implementing
COVSIG-VERIFY-1 from RFC 8032; the network library's
JavaScript codec; Node hashing), parsing the filed
markdown: **71 of 71 checks pass**. The fixtures'
closing note records three pre-filing catches
disclosed, not hidden — among them one of ours, not
yours: Fixture 17's wrong-domain payload is 188
bytes; this round's draft text first said 189, the
checker recomputed it, and the filed text states 188.
(Fixture 14's step attribution under a strict
round-trip reading is also recorded there; the
decision is unchanged.)

**Register.** OQ-41, OQ-42, OQ-43 are updated with
what this round settles, per your §11; nothing else
is added — no further research programme.

**What we ask:** your review of the integration
correction against the five residuals — whether each
is closed on this evidence, and whether the
correction stayed inside your §12 exclusions. We flag
no judgment calls of our own: both points you ruled
are applied as ruled, and where the correction had to
choose inside a finding's scope (the terminal-refusal
classes; the gate structure), the text says so, so
any choice can be struck without disturbing the rest.
Adoption, implementation, and every later stage
remain Mike's separate decisions, unrequested here.

— END · LANE: ❤️Blood Grimoire chat —
