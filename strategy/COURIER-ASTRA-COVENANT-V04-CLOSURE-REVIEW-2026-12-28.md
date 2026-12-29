# Courier — for Astra, by Mike's hand only

**Status of this courier:** draft, prepared 2026-12-28.
It moves **only by Mike's hand** — nothing has been
sent anywhere. The text between the rules below is
the exact text for Mike to carry to Astra for the
closure-package review round.

---

— LANE: ❤️Blood Grimoire chat —

Astra — the closure package is ready for your
review. Your integration-correction review (REVISE —
COV-V04-05 closed, four of eight findings closed in
total) required only the four items of its §10; this
round is confined to exactly those items and their
prohibitions. The integration draft and its fixtures,
and every earlier round, stand byte-identical as
historical evidence; the correction is two new files.

**Filed in the Grimoire** (github.com/blood-grimoire/grimoire,
`strategy/`):

1. `COVENANT-FRAMEWORK-SPEC-v0.4-CLOSURE-DRAFT.md`
   — 38,842 bytes, sha256
   `86b0fd1f25f8d9c22eec1f12ee967fb051670f6cd7a56f1a42a385fa8c91bec2`
2. `COVENANT-APPROVAL-FIXTURES-v0.4-CLOSURE-DRAFT.md`
   — 40,114 bytes, sha256
   `2071bfb7013129b4c9a091d83890cd1bb81fea8a50233858dab64c426c45b99e`

Both are DRAFT — NOT ACCEPTED, NOT ADOPTED. Nothing
is implemented; the Phase 1 implementation
(covenant-framework @ 80eb806) is untouched; every
stage of the ladder stands exactly as your review
recorded it. No closed finding is reopened; the
mandate model is not extended; no new authorization
provider is developed; the signer is not built.

**The four items, and their closure evidence:**

**COV-V04-01 — immutable accepted revision mapping**
(spec §2, COV-MAN-05 rule 3 replaced). Rule 3 now
reads, in substance: before acceptance, a draft
revision's governing artifact set may change, each
change a recorded act under §14; **after acceptance,
the revision's authenticated COVREV1 entry is
immutable**; any change to the governing artifact set
requires a **new interpretation revision identifier**
and the applicable mandate amendment procedure
(COV-MAN-03); and **an existing approval must not
acquire a different interpretation through registry
replacement** — a registry state enumerating a
different set for an accepted revision is a defective
record, and the boundary refuses the mandate as
uninterpretable rather than reinterpret the approval.
`covspec-0.4.1` remains unaccepted, so its entry
lawfully gains this closure document as a fifth
governing artifact: the fixtures restate the COVREV1
entry (746 bytes, entry digest
`a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e`),
enumerating v0.3 (`67f96b3c…`), the v0.4 draft
(`60ca19b3…`), the corrected draft (`6e14fdb4…`), the
integration draft (`9532727d…`), and this closure
draft (`86b0fd1f…`) — each verifiable against the
filed files. On acceptance, that entry freezes
exactly as stated.

**COV-V04-04 — non-circular approval construction**
(spec §3, COV-ATH-07 restated in full). The tool's
pre-signature input is now defined as exactly three
things: the **canonical unsigned envelope body**, the
finalized **R1**, and the **authenticated context** —
the mandate, policy, signing-configuration, and
credential records, each resolved from its
authenticated source and **verified by digest against
the body's digests before any use**. The complete
COVART1 artifact is expressly **not** an input, and
no unsigned COVART1 variant is defined: the unsigned
body is the pre-signature form, and it already
exists. The sequence is normative: parse and validate
R1 → recompute R2 → compare with `tx_id` → check
duplicated-fact agreement (the signing key checked
against the **resolved** configuration) → display the
transaction from R1 → display the restrictions from
the **resolved records**, with the three distinctions
stated as separate figures (actual fee 12 against fee
cap 100; transaction expiry 109,300,000 against
mandate expiry 110,000,000 and the policy's maximum
approval age of 1,000 ledgers; the transaction's
signing key against the authorized configuration) →
authenticated decision over exactly what was
displayed → **preserve the issuance intent before the
signature is produced** (COV-ENV-17, inside the
sequence) → produce the signature → register the
completion atomically and assemble the complete
COVART1, which is the tool's **output**. Independent
boundary verification follows on the artifact, as
before. Case S12 is corrected in all three parts to
the pre-signature input: the positive case begins
from the unsigned body and produces exactly the
regenerated Fixture 1's signature and complete
artifact as its output; the refusal cases now refuse
at the compare step and at the agreement step, before
any signature exists. COV-A25/A26 are restated
accordingly. COVSIG-VERIFY-1 is untouched; the
eighteen-field envelope is retained.

**COV-V04-06 — authoritative ordering** (spec §4,
new COV-SGN-15). The ordering point is now a
**durable authorization transition** at each gate: an
anchored record, made by the signer, whose position
in the one anchored order for the operation decides.
The rule: an authority decision recorded **before** a
transition defeats it — the transition must not be
recorded and the gate refuses; an authority decision
recorded **after** it does not defeat it. The
transitions are serialized against stop, revocation,
and supersession decisions, and the text states
expressly that **a fresh observation, however current,
is not an authorization transition and establishes no
ordering**. The production authorization transition
precedes any signature production; the release
authorization transition precedes any external
release; after it, the release occupies exactly one
of your four states — **authorized, attempted,
confirmed, uncertain** — with uncertain delivery
governed by COV-SGN-12 as before. The stop
guarantee's boundary is stated exactly: it applies
**up to the release authorization transition** — a
stop preceding it prevents it, and no release may
follow; a stop after it does not recall the
authorization; and, plainly, **after an irreversible
external handoff, recall of the released bytes is not
guaranteed and is not claimed**. The two paper cases
are added to COV-A39/A40 as Cases S13 and S14, each
deterministic on the anchored order, each with its
complementary half stated: **S13** — a stop anchored
after the G2 observation but before the production
authorization transition: the transition must not be
recorded, **no production occurs**; **S14** — a stop
anchored after the G3 observation but before the
release authorization transition: **no release
occurs**, the output withheld, never attempted. The
implementation mechanism is expressly left to a later
design review; the specification defines the ordering
guarantee the mechanism must enforce, as you
directed. No Tribunal expansion.

**COV-V04-07 — concrete configuration digest and
regenerated fixture** (spec §5, new COVCFG1; Annex C
example P-EX-3; fixtures Fixture 1 regenerated and
Fixture 24 added). The signing configuration is now
a concrete canonical artifact, `COVCFG1` (294 bytes),
stating the reference, the boundary, the source
account, both profiles, the signature mode, and the
authorized public key. Its digest —
`c47621c081d9da4fef263eff531fb02553702792d3139b46e97c8ee161780c7d`
— is the SHA-256 of that block's contents, and it is
the value the policy, the envelope, and the
commitment now bind. Your trace is confirmed in the
fixtures' closing note: the retired value
`6294ff74…` recomputes as the SHA-256 of the v0.3
label string, exactly as you found; it binds nothing
in the regenerated fixture. The policy binding the
new digest is a new worked example with a distinct
identity, as you directed — **P-EX-3**, `policy-2`
version 1 (586 bytes, digest
`2c7c66fd711ee2e393f7efcd7de23b1beeb4121306ef9fe104a011bedd4972ed`),
identical to P-EX-1 in every restriction; P-EX-1 and
all historical fixtures stand untouched. The
dependents are regenerated in the fixture's own
context: mandate-2 (584 bytes, digest
`ead8260b39c819a5a88b491806ed7577779d83389fb9c5ba154864d38c1df2cd`)
naming policy-2; a finalized R1 under the
configuration's authorized key (sequence 41500003 —
no value imported from any other case) → **R2
`6cb2cf59962917f95c96f1fe5570b7364b7c7bb6e9e38d934688af12cabb5807`**,
which is the envelope's `tx_id`; envelope digest
`7476b99b63e747d910f7d8cdd035f1e614b95a9582dc0d1ac020dd9fe4619393`;
Oath binding
`d4a4534fc1b3d6d922e219b9364de4ad5a57873bf5474ee37fbc70d84ac1bf1b`
under the accepted construction; the approval
signature over the 183-byte payload; the preserved
issuance record; RESERVE and COMMIT, the commitment
carrying the configuration digest as its express
signing-configuration content; R4 with field
preservation proven; **R5
`91759360d653d8fc16b979fba0a1bd47d52afc8517cc7fba738c0fcbe35ad207`**,
settlement correlated by the (R2, R5) pair. **Fixture
24** demonstrates the refusal: a configuration
identical in every field except the authorized public
key digests to
`6ab433c609026ab4643c5eca147eca9eda0186b2ea1f6417374f620c0869c2f5`,
and presented against Fixture 1's commitment it
refuses at the production gate (commitment-mismatch)
— as does an R1 carrying the substituted key at the
approval tool, failing both the compare step (its R2,
`5acac37e…`, is not the bound `tx_id`) and the
agreement step (the key is not the resolved
configuration's key). The editorial correction is
applied in the regenerated fixture: the approval-age
check at commitment (500 of 1,000 ledgers) and the
envelope expiry check (expiry 1,500 ledgers after
issuance) are stated as the separate checks they are,
in the decision comparisons and in the reservation
record alike.

**Verification.** Every new or regenerated digest,
binding, and signature was computed for real by the
builder (Python, the network library and the
cryptography package), then verified by an
independent checker on a different implementation
path — hand-rolled Ed25519 implementing
COVSIG-VERIFY-1 from RFC 8032, the network library's
JavaScript codec and address codec, Node hashing —
parsing the filed markdown: **64 of 64 checks pass**.
Per your §9, the checker this round also confirmed
that each digest is taken over the object it claims
to bind: the configuration digest recomputes from the
printed block whose fields match the transaction and
envelope that name them; the revision entry's five
digests equal the five filed files; both fixture keys
re-derive from their stated labels by the independent
path. The fixtures' closing note records this round's
catches — all in the checker, none in the filed
values: a base-point sign choice caught against the
RFC 8032 test vector, a seed-checksum hashing error
and a hand-rolled base58 defect (the decoder was
replaced with the network library's address codec),
and two mis-aimed assertions corrected to what the
documents actually claim. Each instrument correction
was verified against independent ground truth before
the tally was taken, and the builder's path had first
reproduced the previous round's published values
exactly, 24 of 24.

**Register.** No entry is added, removed, or
reopened. OQ-42 and OQ-43 are recorded as completed
as specification by COV-SGN-15: the ordering guarantee
is now defined, and the concrete mechanism that
enforces it is expressly reserved to the authorized
stage and its design review.

**What we ask:** your review of the closure package
against the four items of your §10 — whether each is
closed on this evidence, and whether the correction
stayed inside your prohibitions. One judgment call is
flagged in the draft itself, by name: the `COVCFG1`
field set, drawn from the existing specification's
own requirements (COV-SGN-10's commitment contents and
the integration fixture's stated configuration) and
severable from the digest rule it serves. The new
fixture identities are not judgment calls — you
directed a distinct policy identity rather than a
rewritten P-EX-1, and the mandate follows the policy
it names. Adoption, implementation, and every later
stage remain Mike's separate decisions, unrequested
here.

— END · LANE: ❤️Blood Grimoire chat —
