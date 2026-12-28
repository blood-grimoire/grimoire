# Blood Covenant — Framework Specification v0.3

**Status:** DRAFT — **NOT ACCEPTED.** Acceptance is GATE-0
item G0-15 — Mike's, on this exact revision — and has not
been given for this revision. (Revision v0.1 was accepted
on 2026-12-27 and revision v0.2 on 2026-12-28; those
acceptances cover those revisions' bytes only and are
preserved as history.) **Nothing in this document
authorizes implementation.** The implementation hold
stands: no framework runtime, no signing service, no new
execution-capable integration, no new MCP authorizations,
no mainnet activity of any kind.

**Authority and basis:** drafted under Mike's adoption
ruling of 2026-12-28 ("adopt and go on next steps") of
Astra's closure review #2 of v0.2
([ASTRA-COVENANT-CLOSURE-REVIEW-2-2026-12-28.md](ASTRA-COVENANT-CLOSURE-REVIEW-2-2026-12-28.md);
adoption record
[ASTRA-COVENANT-CLOSURE-REVIEW-2-ADOPTION-2026-12-28.md](ASTRA-COVENANT-CLOSURE-REVIEW-2-ADOPTION-2026-12-28.md)).
That review closed five further GATE-0 items on v0.2
(G0-07, G0-08, G0-09, G0-11, G0-13 — both critical
findings, COV-CL03 and COV-CL07, among them) for a
cumulative twelve of fifteen, and held three open under
COV-CL01-A, COV-CL01-B, COV-CL02-A, and COV-CL08-A:
G0-05 (the positive fixture's disagreement with its named
policy, and the incomplete complete-artifact and
authentication specification), G0-06 (the unset permitted
observation age and the unauthenticated approval-age
basis), and G0-14 (the verifier's missing trust inputs).
This revision integrates the adopted corrections for
those three items only; the twelve closed items' governing
requirements are carried unchanged. No lifecycle-model
change is made or needed: the review directs that the
model not be extended until an implementation presents a
question it cannot answer, and no correction in this
revision alters the model's authority semantics. The basis
chain stands: the GATE-0 review and its adoption
(2026-12-27), closure review #1 and its adoption, closure
review #2 and its adoption (2026-12-28), the requirements
record
[COVENANT-FRAMEWORK-REQUIREMENTS-2026-12-25.md](COVENANT-FRAMEWORK-REQUIREMENTS-2026-12-25.md),
and the Blood Tribunal's mandate lifecycle case (P5
bounded approval binding, P6 mandate lifecycle) as refined
2026-12-27 (blood-tribunal,
`lifecycle-models/REFINEMENT-2026-12-27.md`) and repaired
2026-12-28 (`lifecycle-models/REFINEMENT-2026-12-28.md`).
Where this specification and an earlier record disagree,
this specification governs the framework design and the
earlier record stands as history. Revisions v0.1
([COVENANT-FRAMEWORK-SPEC-v0.1.md](COVENANT-FRAMEWORK-SPEC-v0.1.md)
@ book `cb38a63`) and v0.2
([COVENANT-FRAMEWORK-SPEC-v0.2.md](COVENANT-FRAMEWORK-SPEC-v0.2.md)
@ book `aa1d170`) stand byte-identical and unedited, as do
the v0.2 fixtures, whose defective positive fixture is
preserved as the historical evidence of COV-CL01-A.

**Reading rules.** "Must" and "must not" are normative.
Every normative requirement carries a stable identifier:
`COV-I01..I10` are the invariants (§2); section requirements
are `COV-<SEC>-<nn>` with SEC = PUR, SEC, ATH, ARC, MAN,
POL, TXN, ENV, SGN, ACN, SET, REV, PER, EXE, EVD, ACP, VER.
Acceptance groups are the SUB cases and `COV-A01..A24`
(§16). Model gaps are `COV-G01..G03`. The research
requirement is `COV-R01`. Unresolved decisions live only in
the open-questions register (Annex A), each with its
authority-refusing default; the register's closing claim
stands in the scoped form stated there (the unscoped form
in v0.1 did not hold and stands corrected in the adoption
record).

---

## 1. Purpose and scope

**COV-PUR-01.** The Covenant framework lets a software
agent cause value-bearing transactions to be signed and
submitted **only** inside authority a human granted in
advance, expressed as a mandate and a policy, and only
through an independent signing boundary that re-verifies
every condition at the moment of signing. Its public
description is the short invariant: *no agent action
executes unless an independent signing boundary verifies it
against a current mandate and policy.*

**COV-PUR-02.** Version 0.2 is a specification for a
restricted first profile (§6): one test network, native
payments only, one source account, an explicit destination
set, authenticated single-use approvals, delegation
disabled. Everything outside the profile is refused, not
deferred to implementation discretion.

**COV-PUR-03.** Out of scope for v0.3: issued assets,
offers, paths, partial payments, Hook installation, account
governance transactions, generalized multisigning,
delegation chains, mainnet operation, and any second
network. A future profile may add any of these only by a
new specification revision and a new acceptance.

**COV-PUR-04.** This specification does not qualify any
existing system. The cartridge House, the agent door, the
Castle, and the spellbook MCP are evidence sources (§15),
not framework components, and nothing here retroactively
authorizes or certifies them.

## 2. Security model

The normative invariant set. COV-I01 is the central
invariant in its normative form; COV-I02..I10 decompose it.
Each invariant names its Tribunal model counterparts
(COV-S/COV-L) where the finite model expresses it; where
the model cannot express a condition, the invariant says so
and the framework requirement stands on its own — the model
is never cited as proof of a control it does not contain
(COV-G01).

**COV-I01 — Authorization decision.** *The signing boundary
grants execution only when it authenticates the principal
and the approval, verifies the exact finalized transaction
against the current mandate and policy, confirms the
permitted network and signing identity, and atomically
establishes sufficient unconsumed authority. The boundary
refuses execution whenever any condition is false,
unavailable, inconsistent, expired, revoked, or already
consumed. Outcomes whose result remains unresolved preserve
their reservation.* (Model: COV-S01, COV-S04 in part; the
authentication, service-availability, store-availability,
and session conditions are framework-only — COV-G01.)

**COV-I02 — Exact representation.** *The transaction signed
is the exact transaction representation that was approved,
under the canonical encoding of §7–§8. Any change to the
finalized transaction after approval — field, amount,
destination, fee, or encoding — voids the approval for that
transaction; a changed transaction requires a fresh
approval.* (Model: COV-S03, COV-S04 in part. Amended
SUB-04. References corrected under COV-CL06.)

**COV-I03 — One execution per approval.** *A single-use
approval produces at most one signing commitment. A consumed
approval never authorizes again, under restart, recovery,
replay, or relabeling.* (Model: COV-S01, COV-S04, COV-S07,
COV-S08. References corrected under COV-CL06.)

**COV-I04 — Allowance bound.** *Reserved plus consumed
authority never exceeds the mandate's allowances — per
operation and cumulative, for principal and for fees
separately. Reservations are established atomically with
the authorization decision; concurrent requests cannot
jointly exceed a bound.* (Model: COV-S02, COV-S12.
References corrected under COV-CL06.)

**COV-I05 — No self-expansion.** *The principal cannot
create authority it was not granted: no policy amendment,
no allowance increase, no destination addition, no approval
of its own elevation, no delegation beyond the parent grant.
Delegation is disabled in the v0.3 profile regardless of
what a policy states.* (Model: COV-S09; version-binding
aspects in §17.)

**COV-I06 — Revocation, expiry, and stop.** *Revocation,
expiry, kill, and emergency stop prevent new signing
commitments from the moment each takes durable effect. A
durably accepted emergency-stop request blocks new signing
authorizations immediately, before administrative
completion (COV-G02). The signing commitment is the
durable authorization commit of §9 and no other event.
Work already committed remains accounted until its outcome
resolves. No provision of this specification promises that
revocation can recall a signature that has already escaped
custody.* (Model: COV-S06, COV-L01, as refined and
repaired.)

**COV-I07 — Unknown outcomes.** *An unresolved outcome never
restores authority and never releases its reservation.
Authority is restored only by reconciliation evidence
defined in §11. Restoring unused economic allowance and
restoring permission to execute are separate decisions
(COV-G03): an approval that was durably committed (§9)
remains consumed even when its expenditure is later
restored.* (Model: COV-S07 in part, COV-L03, as refined
and repaired. References corrected under COV-CL06.)

**COV-I08 — Restart and recovery.** *Restart and recovery
never recreate spent or reserved authority, never resurrect
a consumed or spent approval, and never resolve an uncertain
outcome without evidence. Recovery reconstructs state from
the durable record and reconciles against the ledger before
any new authorization is granted.* (Model: COV-S11,
COV-L03 in part, COV-L04; persistence mechanics in §13.
References corrected under COV-CL06.)

**COV-I09 — Network and identity binding (narrowed under
COV-CL06).** *The network, the source account, and the
signing identity are bound at mandate creation, in the
policy, in the approval, and at the signing boundary, and
must agree at every step. The framework refuses an
authorization, an approval, or a submission under the
wrong network context, and refuses cross-network replay of
any framework artifact — mandate, policy, approval. An
authenticated network profile is bound through
authorization, signing, submission, and verification (§7,
§9, §15).* This invariant claims the framework-enforced
guarantee only. It does **not** claim that a signed
transaction is intrinsically unusable on every other
network: that property needs a protocol-level basis this
specification does not establish — on the v0.3 profile's
network (XRPL testnet, network ID 1) the transaction
`NetworkID` field is disallowed by the network's own
rules, so no in-transaction network discriminator can be
assumed. (Model: COV-S10 is not expressible in the finite
model; this invariant is framework-only, with COV-S05
carrying its policy-version part.)

**COV-I10 — Evidence.** *Every authorization decision —
grant or refusal — produces a protected evidence record
identifying the policy (identifier and digest), the mandate
(digest), the approval, the executable identity, and the
outcome, sufficient for an independent verifier to
reconstruct the authority history without trusting the
operator's live systems.* Where evidence preservation is
itself unavailable, the decision remains fail-closed and
the record carries the evidence class of §15 (COV-EVD-10):
an outage never creates signing authority, and never
supports a completeness claim for an event with no
surviving trusted record. (§15.)

**COV-R01 — Information-flow boundaries (narrow v0.3
obligations).** (a) The v0.3 demonstration and profile
exclude confidential inputs. (b) Transaction memos are
prohibited in the v0.3 profile (§7). (c) Secrets never
enter approval artifacts, receipts, or evidence records.
(d) Refusal messages disclose only the refusal class and
the requirement identifier that failed — never policy
contents, balances beyond the request's own figures, or
key material. (e) The signer is isolated from agent context
not necessary to the signing decision. General
information-flow analysis is a later research program and
does not expand v0.3.

## 3. Authority model

Four roles. No role may hold two of {approver, signer} for
the same mandate, and the principal holds none of {approver,
signer, policy authority}.

| Capability | Principal (agent) | Approver (human) | Operator | Signing boundary / signer |
|---|---|---|---|---|
| Request an action / prepare a transaction | yes | — | — | — |
| Create or amend a mandate or policy | no — may request | authorizes | records and publishes the authorized artifact | verifies digest at use |
| Approve a transaction | **no** | yes | no | authenticates the approval |
| Sign | **no** | no | no | yes — only after COV-I01 holds |
| Amend allowances / destinations | no | authorizes | records | enforces |
| Resolve an uncertain outcome | no | informed | reconciles on evidence (§11) | preserves reservation until evidence |
| Rotate signing keys | no | authorizes | executes the rotation procedure | old identity refuses from rotation effect |
| Accept a specification revision (G0-15) | no | **Mike** | no | no |

**COV-ATH-01.** Authority flows one way: the approver
grants by mandate and policy; the operator publishes and
maintains artifacts; the boundary enforces; the principal
requests. Any artifact whose provenance cannot be traced to
an approver authorization is void, and the boundary refuses
on it.

**COV-ATH-02 (COV-G01 treatment).** The framework enforces,
as grant conditions independent of the lifecycle model:
principal authentication, approver authentication, session
validity where sessions are used, signing-service
availability, and durable-store availability. Unavailability
of any of them is a refusal, never a bypass. Tribunal case
P6 is evidence about mandate lifecycle state transitions
only and is never cited as proof of these controls.

**COV-ATH-03.** The principal's may/must-not lists (§4) are
normative for every agent acting under a mandate, including
delegated workers transitively; delegation is disabled in
v0.3, so no worker may act except as the principal itself
under the same mandate.

## 4. Component architecture

Responsibilities (components may be combined only where the
trust boundaries below are preserved):

```
 approver ──mandate + policy──▶ authenticated policy store
 principal ──request──────────▶ transaction preparation
 approver ──approval──────────▶ approval service
 preparation + approval ──────▶ policy judge
 policy judge ────────────────▶ authorization coordinator
 coordinator ──reservation────▶ durable reservation store
 coordinator ─────────────────▶ INDEPENDENT SIGNING BOUNDARY
 boundary ──verified tx───────▶ isolated signer
 signer ──────────────────────▶ submission / observation
 observation ─────────────────▶ settlement reconciler
 all decisions ───────────────▶ protected evidence record
 evidence record ─────────────▶ independent verifier
```

**COV-ARC-01.** The signing boundary is a separate trust
domain from transaction preparation and from the principal.
The component the principal can influence never holds
signing capability, and the signing component never takes
instructions from the principal except through the
coordinator's durably committed authorization — the single
commitment boundary of §9 (COV-SGN-01), reconciled under
COV-CL03. No other event in this architecture is a
commitment: not a reservation, not a signature's
production, not a submission.

**COV-ARC-02.** The authorization manifest and the trusted
release manifest (§14) are protected from modification by
the principal and by every component they govern.

**COV-ARC-03 — The principal may:** request actions; prepare
transactions; inspect state the mandate permits it to see;
request new approvals; observe refusal reasons (within
COV-R01(d)); request a mandate amendment.

**COV-ARC-04 — The principal must not independently:**
change the governing policy; approve its own elevation;
reset consumed authority; resolve an uncertain outcome
without evidence; replace the authorized signing component;
change the trusted network; remove or rewrite protected
execution evidence. These prohibitions bind delegated
workers transitively.

## 5. Mandate representation

**COV-MAN-01.** A mandate is a canonical artifact carrying,
in fixed order: mandate identifier; principal identifier;
approver identifier; network profile identifier (§6);
policy identifier and policy digest (§17); source account
(canonical encoding, §8); signing identity reference (key
reference, never secret material); allowances (per-operation
and cumulative, principal and fees, §10); expiry (mandatory,
ledger-based); mandate version and digest over all preceding
fields.

**COV-MAN-02.** A mandate is valid only while: unexpired,
unrevoked, not stopped, its policy digest equals the
authoritative current policy digest (§17), and its signing
identity is the currently authorized one. Any doubt is a
refusal (COV-I01).

**COV-MAN-03.** Amendment creates a new mandate version with
a new digest, authorized by the approver. Amendment
invalidates outstanding approvals (§17) and never alters
the accounting of consumed authority: consumed totals carry
across versions of the same mandate lineage. Amendment
never alters outstanding reservations either (COV-CL05):
a reservation established under an earlier version remains
reserved, under its original terms, until settlement, and
the successor version inherits the complete lineage
exposure — consumed totals plus outstanding reservations.
No grant under a successor version may use an amount
already reserved or consumed under an earlier version.

## 6. Policy specification

### 6.1 The first profile (normative scope)

| Dimension | v0.3 profile |
|---|---|
| Network | one explicitly selected test network per mandate (register OQ-11) |
| Transaction type | native Payment only |
| Execution sequencing | sequence-based only; tickets are not used and carry no semantics in this profile (§7, register OQ-20) |
| Asset | native asset only |
| Source | one named account |
| Destinations | explicit approved set, enumerated in the policy |
| Destination tag | explicitly required, permitted, or prohibited — the policy states which |
| Payment form | direct, non-partial only |
| Signing configuration | one defined configuration (§9) |
| Fee allowance | explicit, per-operation and cumulative (§10) |
| Amount allowance | explicit, per-operation and cumulative (§10) |
| Expiry | mandatory on mandate and on every approval |
| Approval | authenticated, single-use |
| Delegation | disabled |
| Memos | prohibited (COV-R01) |
| Unknown features | refused — any field, flag, or feature the interpreter does not define |

**COV-POL-01.** The profile must still distinguish the
supported network from at least one disallowed network so
the cross-network refusal (COV-I09, COV-A20) is testable.

### 6.2 Mandatory policy-language rules

A policy interpreter must:

1. **COV-POL-02** reject an empty policy;
2. **COV-POL-03** reject an unknown policy-format version;
3. **COV-POL-04** reject duplicate keys;
4. **COV-POL-05** reject contradictory restrictions;
5. **COV-POL-06** reject a policy missing any mandatory
   dimension of the profile;
6. **COV-POL-07** reject unknown fields;
7. **COV-POL-08** reject implicit unlimited authority — every
   allowance is a stated number;
8. **COV-POL-09** reject invalid numeric ranges (negative,
   inverted, or overflowing);
9. **COV-POL-10** require all units explicit (drops for the
   native asset; no implicit scaling);
10. **COV-POL-11** use exact integer arithmetic for native
    amounts — no floating point anywhere in evaluation;
11. **COV-POL-12** define all time boundaries and their
    equality cases (an expiry instant is expired);
12. **COV-POL-13** define allowance reset and expiry
    behavior — v0.3: allowances do not reset; they are
    consumed until mandate expiry or amendment;
13. **COV-POL-14** define amendment-invalidation (§17);
14. **COV-POL-15** refuse any operation whose complete
    permitted effect the interpreter cannot determine.

**COV-POL-16 — Prohibitions.** Policies contain no
wildcards, no user-supplied executable expressions, no
arbitrary includes, no remote policy imports, and no
implicit environment-variable substitutions. A policy is a
closed, self-contained, canonical artifact.

**COV-POL-17 — Deterministic evaluation.** The same policy,
transaction, mandate state, and recorded external
observations always produce the same decision. Where
evaluation depends on external state (ledger time, account
state), the observation is recorded exactly — value, source,
and ledger index — and the signing boundary independently
confirms at commitment time that the assumptions still
apply (§9).

**COV-POL-18 — Intersection of restrictions (COV-CL02).**
Where the policy, the mandate, and the approval each state
a restriction on the same dimension, **every applicable
restriction must hold independently**. No less restrictive
artifact enlarges the authority granted by another: a
policy permitting five units, a mandate permitting three,
and an approval permitting two authorize at most two, and
a transaction of three is refused however the policy reads.
An absent mandatory restriction is never an implicit
permission: where an artifact that must state a restriction
does not, evaluation refuses. The policy representation
itself — the closed field set, the canonical encoding, and
the digest — is normative in Annex C; an interpreter that
cannot parse a policy under Annex C refuses it, and two
interpreters parsing the same policy under Annex C reach
the same decision.

**COV-POL-23 — Observation freshness for the first
profile (COV-CL02-A; register OQ-10 completed).** The
permitted observation age for the first profile is **set,
here**: a commitment decision may rest only on a decision
observation whose ledger index **equals** the network's
validated tip index — the permitted lag is **zero
ledger indices**. The comparison is exact: lag = tip −
observed; lag 0 permits the decision to proceed to its
other checks; lag greater than 0 refuses (the observation
is stale, register OQ-21); a negative lag is an internally
inconsistent observation and refuses. Three further rules
give the tip itself the freshness and provenance the
closure review required, because a matching index alone
does not establish that ledger progress is current:

- The tip is the **boundary's own observation**, obtained
  by the boundary from the network's validated ledger
  context in the course of the decision itself. A
  caller-supplied tip, a cached tip from an earlier
  decision, or a tip relayed by the principal is not an
  observation and cannot ground a decision.
- Each commitment decision takes its observation freshly;
  an observation made for one decision establishes
  freshness for no other.
- Where the boundary cannot obtain a current validated tip
  — ledger progress unavailable, the observation channel
  inconsistent, the network's validated state unreachable
  — freshness cannot be established and the commitment
  refuses (COV-SGN-03). No degraded or assumed freshness
  exists in this profile.

The decision observation, the tip, and their sources are
recorded with the decision (COV-POL-17) and carried in the
verification package (COV-EVD-08), so a verifier
recomputes freshness rather than trusting it. A future
profile may set a non-zero permitted age only as a
separately accepted profile artifact; until one exists,
zero lag is the first profile's rule, not its default.

## 7. Transaction representation

**COV-TXN-01.** The framework represents a transaction in
exactly one canonical form: the network's canonical binary
encoding of the finalized transaction, produced by the
trusted codec (§14). The approval (§8), the policy
evaluation (§6), and the signature all bind to this exact
representation and to its digest.

**COV-TXN-02.** Only the v0.3 profile's transaction shape is
representable: a native Payment with the fields the profile
defines. A transaction carrying any additional field, flag,
or feature is unrepresentable and refused — the framework
never signs a superset of what was evaluated.

**COV-TXN-03.** The finalized transaction is finalized
before approval: fee, sequence, last-ledger bound,
amount, destination, and tag state are fixed at approval
time. The boundary re-derives the representation from the
submitted fields and compares digests; any mismatch is a
refusal under COV-I02, and a changed transaction requires a
fresh approval (SUB-04 as amended).

**COV-TXN-04.** Signing-identity and network binding ride in
the representation's verification, not in unsigned metadata:
the boundary confirms the transaction's account is the
mandate's source, the network is the mandate's network, and
the signing identity is the mandate's authorized identity
(COV-I09, in its narrowed form: the confirmation is a
framework act at authorization, signing, and submission —
not a property asserted of the signed bytes on other
networks).

**COV-TXN-05 — The normative transaction table (COV-CL02).**
The v0.3 profile's transaction is a sequence-based native
Payment. Ticket-based execution is excluded: a transaction
carrying a ticket sequence, or omitting its account
sequence, is unrepresentable in this profile (register
OQ-20). The field table is closed — a field not listed as
required or permitted is forbidden:

| Field | Status in the v0.3 profile |
|---|---|
| `TransactionType` | Required; exactly `Payment` |
| `Account` | Required; exactly the mandate's source account |
| `Destination` | Required; a member of the policy's destination set (Annex C) |
| `Amount` | Required; native asset only, exact integer drops, equal to the approval's `amount` |
| `Fee` | Required; fixed at finalization; never above the approval's `fee_cap` or the policy's fee bounds |
| `Sequence` | Required; the source account's sequence as verified at finalization — a different sequence is a different transaction (COV-I02) |
| `LastLedgerSequence` | Required; never beyond the approval's `expiry` bound |
| `DestinationTag` | Per the policy's tag mode (Annex C): required from the permitted set, permitted from the set, or prohibited — and refused in every other case |
| `Flags` | Only `tfFullyCanonicalSig` is permitted, and it is required; every other flag bit — including `tfPartialPayment` — is forbidden |
| `SigningPubKey`, `TxnSignature` | Signing fields: produced only by the isolated signer after the durable authorization commit (§9); a transaction presented for approval carrying either is not final-form and refuses |
| `NetworkID` | Forbidden — absent. (On the profile's network the field is disallowed by the network's own rules for network ID 1; the framework's network binding is the authenticated profile of COV-I09, not this field.) |
| `TicketSequence` | Forbidden — tickets are excluded from this profile |
| Memos (any) | Forbidden (COV-R01) |
| `Paths`, `SendMax`, issued-currency `Amount`, `AccountTxnID`, any unlisted field | Forbidden |

Forbidden combinations, each a refusal: a destination tag
present under tag mode `prohibited`; a tag outside the
permitted set under modes `required` or `permitted`; an
`Amount` naming anything but the native asset; `Fee` above
any applicable cap; `LastLedgerSequence` beyond the
approval expiry; a sequence other than the one bound at
finalization.

## 8. Approval envelope

The envelope is the approver's authenticated, transaction-
bound approval. As corrected under COV-CL01, it has
**eighteen logical fields**, in this fixed order — the
sixteen of v0.1 plus the two bindings v0.1 dropped,
`protocol_version` and `signature_mode`, restored as
explicit authenticated fields:

| # | Field | Content |
|---|---|---|
| 1 | `protocol_version` | the Covenant protocol version this approval speaks |
| 2 | `principal_id` | the principal the approval is issued to |
| 3 | `mandate_id` | mandate identifier |
| 4 | `mandate_digest` | digest of the exact mandate version |
| 5 | `policy_id` | policy identifier |
| 6 | `policy_digest` | digest of the exact policy version |
| 7 | `audience` | the signing boundary / service the approval is addressed to |
| 8 | `purpose` | the declared purpose class of this execution |
| 9 | `tx_id` | digest of the exact finalized transaction (§7) |
| 10 | `network` | the one permitted network |
| 11 | `source` | source account, canonical encoding |
| 12 | `signature_mode` | the expected signature mode of the signing configuration |
| 13 | `signing_authority_digest` | digest identifying the authorized signing configuration |
| 14 | `amount` | authorized amount, native drops, exact integer |
| 15 | `fee_cap` | maximum fee this approval authorizes, drops |
| 16 | `expiry` | ledger-based expiry of the approval itself |
| 17 | `nonce` | single-use value, never repeated under a mandate |
| 18 | `approver` | approver identity — **a claim until the boundary authenticates it** (COV-ENV-04) |

Both restored values are unambiguously authenticated —
they are fields of the canonical body below, covered by
the binding and the envelope digest — and both are
independently checked by the boundary: a protocol version
other than the profile's refuses however consistent the
rest of the artifact is, and a signature mode inconsistent
with the signing configuration named by
`signing_authority_digest` refuses (fixture 7 of the
fixtures file). That the current profile supports one
signing configuration does not discharge either binding.

**Conditional fields** (present only when their condition
holds; absence is meaningful and never defaults open):
`not_before` (future-dated approvals — unused in v0.3,
register OQ-04); `approval_rule_digest` (multi-approver or
threshold rules — unused in v0.3, OQ-02);
`delegation_chain_digest` (delegation — disabled in v0.3);
`semantic_profile` (multiple interpretation profiles);
`execution_constraints` (external restrictions). A
conditional value may instead be incorporated into the
policy or mandate digest **only if** the boundary resolves
it unambiguously from that digest; authoritative
information is never duplicated without a defined
disagreement rule, and any disagreement is a refusal. In
the v0.3 profile every conditional field is unused, and
the **presence** of any conditional field in a v0.3
artifact is a refusal: the profile defines no semantics
for it, and undefined semantics are never interpreted
open.

**COV-ENV-01 — Encoding (defined, COV-CL01-B).** The
canonical body of the envelope is a UTF-8 text encoding,
format identifier `COVAP1`:

- Line 1 is exactly `COVAP1`.
- Each following line is `<field-id>=<value>`: the
  eighteen mandatory fields in the table order above,
  then any conditional fields in the conditional order
  above, each at most once.
- Lines are joined by a single LF (0x0A). There is no
  trailing LF, no blank line, no whitespace around `=`,
  and no character outside printable ASCII (0x20–0x7E) in
  any value.
- Value encodings by logical type: an **identifier** is
  lowercase ASCII `[a-z0-9._-]`, 1–64 characters —
  identifiers are case-sensitive and are never normalized;
  a value outside the charset is malformed, not folded. A
  **digest** is exactly 64 lowercase hexadecimal characters
  (a SHA-256 digest, 32 bytes). An **account** is the
  XRPL classic address (base58check, 20-byte payload) —
  the unique canonical string for the account; any other
  representation of the same account is malformed. An
  **integer** is unsigned decimal with no leading zeros
  (`0` itself is written `0`), within the field's range in
  the artifact table. An **enum** is one of its closed set
  of literal strings, exactly as written in the table.
- `envelope_digest` is the SHA-256 of the canonical body
  bytes. The binding (COV-ENV-02) is computed over the
  canonical body bytes. Nothing else is bound: no
  presentation wrapper, no whitespace variant, no
  reordering produces the same artifact.
- Maximum artifact size: 4,096 bytes for the complete
  presented artifact — all four parts and the COVART1
  framing (COV-ENV-06) — register OQ-12.
- Duplicate-field rejection; unknown-field rejection;
  unsupported-version treatment (refuse) — a header other
  than `COVAP1`, or a `protocol_version` other than
  `cov/1`, refuses. Lengths must be representable in the
  encoding before encoding begins — a field whose length
  the encoding cannot represent is refused at construction,
  never truncated. (The Tribunal's property constructor
  used two-byte lengths as a laboratory device; **the
  laboratory constructor must not become the framework
  parser** without this validation.)

**The artifact table (normative).** Every field, with its
wire identifier, logical type, encoding, length, presence,
validation, and failure. "Refuse" throughout means: the
artifact is refused, the refusal is recorded (§15), and no
part of the artifact is interpreted further.

| # | Field identifier | Logical type | Encoding | Length | Presence | Validation | Failure |
|---|---|---|---|---|---|---|---|
| 1 | `protocol_version` | version identifier | literal string | exactly 5 (`cov/1`) | required | equals the profile's protocol version | refuse — unsupported protocol version |
| 2 | `principal_id` | identifier | identifier charset | 1–64 | required | equals the mandate's principal | refuse (COV-A01) |
| 3 | `mandate_id` | identifier | identifier charset | 1–64 | required | identifies the mandate presented with the request | refuse |
| 4 | `mandate_digest` | digest | 64 lowercase hex | 64 | required | equals the digest of the exact mandate version | refuse |
| 5 | `policy_id` | identifier | identifier charset | 1–64 | required | equals the policy identifier in force | refuse |
| 6 | `policy_digest` | digest | 64 lowercase hex | 64 | required | equals the authoritative current policy digest (§17, Annex C) | refuse (COV-A03, COV-A18) |
| 7 | `audience` | identifier | identifier charset | 1–64 | required | names this signing boundary | refuse — wrong audience |
| 8 | `purpose` | purpose class (enum) | literal string | closed set | required | v0.3 set: exactly `payment` | refuse — purpose outside the profile |
| 9 | `tx_id` | digest | 64 lowercase hex | 64 | required | equals the digest of the finalized transaction as re-derived by the boundary (§7) | refuse (COV-I02) |
| 10 | `network` | network identifier (enum) | literal string | closed set | required | v0.3 set: exactly `xrpl-testnet`, the mandate's network profile | refuse — disallowed network (COV-A20) |
| 11 | `source` | account | classic address | 25–35 | required | equals the mandate's source account | refuse |
| 12 | `signature_mode` | signature mode (enum) | literal string | closed set | required | set: `master-key`, `regular-key`, `multi-sign`; v0.3 profile permits `regular-key`; must be consistent with field 13's configuration | refuse — signer-configuration mismatch (COV-A23) |
| 13 | `signing_authority_digest` | digest | 64 lowercase hex | 64 | required | equals the authorized signing configuration's digest in the trusted release manifest (§14) | refuse (COV-A23) |
| 14 | `amount` | integer (drops) | unsigned decimal, no leading zeros | value 1..10^17 | required | equals the finalized transaction's amount; within mandate and policy bounds | refuse |
| 15 | `fee_cap` | integer (drops) | unsigned decimal, no leading zeros | value 0..10^9 | required | the finalized transaction's fee does not exceed it; within policy fee bounds | refuse (COV-A14) |
| 16 | `expiry` | ledger index (integer) | unsigned decimal, no leading zeros | value 1..4,294,967,295 | required | the commitment's validated ledger index is strictly below it — equality is expired (COV-POL-12); the decision observation satisfies the freshness rule (COV-POL-23); the approval age, measured from the attested issuance observation (COV-ENV-08) against the policy's `max_approval_age_ledgers`, does not exceed the bound | refuse (SUB-09) |
| 17 | `nonce` | single-use value | 32 lowercase hex (16 bytes) | 32 | required | registered to this approval's envelope digest under COV-ENV-09, or unregistered and registrable to it on first accepted presentation; a nonce registered to a different envelope digest refuses | refuse — reuse (SUB-10) |
| 18 | `approver` | identifier | identifier charset | 1–64 | required | a claim; authenticated under COV-ENV-04/05 against the approver of record | refuse (COV-A02) |
| C1 | `not_before` | ledger index | as field 16 | as field 16 | conditional — unused in v0.3 | presence refuses in this profile (OQ-04) | refuse |
| C2 | `approval_rule_digest` | digest | as field 4 | 64 | conditional — unused in v0.3 | presence refuses in this profile (OQ-02) | refuse |
| C3 | `delegation_chain_digest` | digest | as field 4 | 64 | conditional — unused in v0.3 | presence refuses in this profile (delegation disabled) | refuse (COV-A19) |
| C4 | `semantic_profile` | identifier | identifier charset | 1–64 | conditional — unused in v0.3 | presence refuses in this profile | refuse |
| C5 | `execution_constraints` | digest | as field 4 | 64 | conditional — unused in v0.3 | presence refuses in this profile | refuse |

**COV-ENV-02 — Binding primitive, and what it does not
establish (COV-CL01).** Blood Oath (or its successor) binds
a credential to the exact canonical body: the binding is a
deterministic function of the credential and the body
bytes, and recomputing it under a credential over the same
body yields the same value. The binding establishes
exactly one thing: **that credential was applied to this
representation.** It does not establish who the approver
is, that the credential belongs to the approver of record,
or that the approver authorized anything. The pure binding
calculation, on its own, cannot establish credential-holder
authorization, and no section of this specification cites
it as doing so.

**COV-ENV-05 — Authentication evidence (COV-CL01;
contract completed under COV-CL01-B).** Distinct from the
binding, the presented artifact carries **authentication
evidence**: the means by which the signing boundary
establishes that the approver of record authorized **this
exact approval**. The boundary (a) recomputes the binding
over the presented body under the approver-of-record's
credential, as named by the mandate and the trusted
release manifest, and requires equality with the presented
binding; and (b) verifies the authentication evidence
under the approval-authentication contract (COV-ENV-07) as
instantiated by the profile's provider (COV-ENV-08),
against the credential-of-record history. Step (a) without
step (b) proves only that *some* credential was applied;
step (b) without step (a) proves only that the approver
was present. Both are required, and the failure of either
is a refusal (COV-A02). Nothing weaker discharges step
(b): an authenticated session, a credential-presence
observation, or a successful general challenge does not
establish authorization of this envelope, because none of
them is bound to its digest. In v0.2 the credential check
of step (b) was left deployment-defined; that gap is
closed by COV-ENV-07/08 and is not carried forward.

**COV-ENV-06 — Artifact structure and complete framing
(rewritten under COV-CL01-B).** The presented approval
artifact has exactly four parts — the canonical body
(COV-ENV-01), the binding value (64 lowercase hex), the
credential reference (an identifier naming the credential,
never secret material), and the authentication evidence
(COV-ENV-05) — framed as one artifact under format
identifier `COVART1`:

- Line 1 is exactly `COVART1`.
- Line 2 is exactly `binding_mechanism=<id>` and line 3
  exactly `auth_mechanism=<id>`, naming the mechanisms of
  COV-ENV-07; in the v0.3 profile the values are `oath/1`
  and `covauth/1`, and any other value refuses.
- Then follow exactly four parts, in the fixed order
  `body`, `binding`, `credential_ref`, `auth_evidence`.
  Each part is a header line `part=<id> bytes=<n>` (n an
  unsigned decimal byte count, no leading zeros), a single
  LF, and exactly n content bytes. Parts are separated by
  a single LF; the artifact ends exactly at the end of the
  final part's content — no trailing LF, no content before
  line 1 or after the final part.
- A missing, duplicated, reordered, or unknown part; a
  byte count that does not match the content that follows;
  or a mechanism line other than the profile's — each
  refuses, and no part of a refused artifact is interpreted
  further.

The complete artifact size is therefore exactly
computable from the framing: the three header lines, four
part-header lines, the separating LFs, and the four part
contents. The 4,096-byte maximum (COV-ENV-01, register
OQ-12) applies to the **complete framed artifact**, all
parts and framing included. The evidence record (§15)
identifies the artifact by its `envelope_digest` and
nonce; the complete artifact itself is carried in the
verification package, not merely its digest (COV-EVD-08).

**COV-ENV-07 — The approval-authentication contract
(COV-CL01-B).** The authentication of an approval is
governed by a versioned contract. A provider under this
contract must specify, and the v0.3 profile's provider
(COV-ENV-08) does specify, all of the following:

1. **Framing** — the complete artifact framing
   (COV-ENV-06), in which the evidence is a named part.
2. **Mechanism identification and version selection** —
   the binding mechanism and the authentication mechanism
   are each named by identifier in the artifact's
   mechanism lines; the profile admits exactly the named
   versions; any other identifier refuses. There is no
   negotiation and no fallback mechanism.
3. **Credential-reference relationship** — the artifact's
   credential reference names the credential under which
   both the binding and the evidence are verified; the
   mandate's approver of record, the credential reference,
   and the credential-of-record history entry must agree,
   and any disagreement refuses.
4. **Coverage** — the authenticated authorization covers
   exactly: the envelope digest (hence every field of the
   canonical body), and the issuance observation
   (COV-ENV-08). It covers nothing else: not another
   envelope, not a class of transactions, not a session.
5. **Digest association** — the evidence names the
   envelope digest it attests, inside the attested
   content; evidence naming a different digest is evidence
   for a different approval and establishes nothing for
   this one (fixtures, Fixture 12).
6. **Credential of record** — the authority establishing
   the credential of record is the operator, acting
   through the credential-of-record history: an
   append-only record binding each approver to a
   credential reference and credential digest, with the
   ledger-indexed interval over which the credential is
   effective, and its supersession or revocation where
   either occurs. The history is an operator record under
   §3; neither the principal nor the boundary can write it.
7. **Validity at decision time** — the evidence must
   establish, against that history, that the named
   credential was the approver's credential of record at
   the commitment (decision) ledger: effective on or
   before it, and not superseded or revoked at or before
   it.
8. **Defective evidence** — evidence that is unavailable,
   expired (attested for a different decision context),
   superseded, revoked, or internally inconsistent (its
   attested content does not recompute, or its named
   digest, credential, or observations disagree with the
   presented artifact or the history) refuses in every
   case (COV-A02). No defective-evidence case defaults to
   acceptance, and no substitute evidence from another
   approval may be borrowed.

**COV-ENV-08 — The v0.3 provider: `covauth/1`, and the
issuance observation (COV-CL01-B, COV-CL02-A).** The v0.3
profile's authentication provider is a **synthetic
provider**, specified completely here so that two
independent implementations construct and interpret the
complete artifact identically. It models the contract's
interface and coverage; it is not itself a cryptographic
authentication mechanism, and a deployment substitutes a
real mechanism only by a specification revision that
preserves every point of COV-ENV-07.

- **Evidence format.** The authentication-evidence part is
  a canonical text block, format identifier `COVAUTH1`,
  under the construction rules of COV-ENV-01: line 1
  exactly `COVAUTH1`; then, in fixed order, the lines
  `mechanism=covauth/1`, `credential_ref=<identifier>`,
  `envelope_digest=<digest>`, `issuance_ledger=<integer>`,
  `attested_ledger=<integer>`, `attestation=<digest>`;
  LF-joined, no trailing LF, no other lines.
- **Attestation.** The attestation is the SHA-256 of the
  credential digest's 32 raw bytes followed by the
  evidence prefix bytes (the block's first six lines,
  LF-joined, no trailing LF). A verifier holding the
  credential-of-record history (which carries the
  credential digest — a nonsecret value for this synthetic
  provider) and the presented body recomputes the
  attestation exactly; a mismatch refuses. The attestation
  covers the mechanism, the credential reference, the
  envelope digest, and both ledger observations.
- **Issuance observation.** The `issuance_ledger` line is
  the approval's authenticated issuance observation: at
  issuance, the provider records the then-current
  validated ledger index against the pair (credential
  reference, envelope digest) in its issuance record, and
  the evidence presented at decision time carries that
  recorded value, covered by the attestation. The envelope
  carries no issuance field; this record is the second
  construction closure review #2 permitted, and it is
  complete: an implementation cannot select or reconstruct
  issuance from an unauthenticated caller assertion,
  because a value not in the provider's issuance record —
  or not covered by a recomputing attestation — is not an
  issuance observation. The issuance record is durable
  (§13) and is carried in the verification package
  (COV-EVD-08).
- **Approval age (normative).** Approval age =
  commitment ledger − issuance ledger, where the
  commitment ledger is the validated observation used for
  the final authority decision (COV-POL-23) and the
  issuance ledger is the attested issuance observation.
  The comparison against the policy's
  `max_approval_age_ledgers` (Annex C, field 16) is
  **inclusive**: an age equal to the maximum is permitted;
  an age greater refuses. A negative age refuses. A
  missing issuance observation refuses. Recovery never
  restarts the age clock: the issuance ledger is read from
  the durable issuance record, never re-stamped. Amendment
  never renews an old approval's age: an amended mandate
  or policy issues new approvals with their own issuance
  observations, and an existing approval keeps its original
  issuance ledger for its whole life.
- **Decision-time checks.** The boundary requires:
  `attested_ledger` equal to the commitment ledger of the
  decision (evidence attested for any other decision
  context is expired evidence under COV-ENV-07(8)); the
  credential of record effective at that ledger
  (COV-ENV-07(7)); the attestation recomputing; and the
  age rule above satisfied. Each failure is a refusal
  (COV-A02, and for age COV-A03 with Annex C field 16).

**COV-ENV-09 — Nonce registration (COV-CL01-B).** One
definition governs presentation, registration,
continuation, and reuse, reconciling §8, §10, §11, and
§13:

- A nonce identifies **one approval under one mandate
  lineage**. Its first accepted registration — the
  boundary's durable recording, at the first presentation
  it accepts for evaluation, of the pair (nonce, envelope
  digest) under the mandate — binds it **permanently** to
  that approval's envelope digest.
- **Reprocessing the same registered operation follows its
  existing lifecycle.** A re-presentation of the same
  envelope (same digest, same nonce) is the same
  operation, identified by the stable operation identity
  of §13 (envelope digest and nonce); idempotent recovery
  under that identity is continuation, not reuse.
- **A different approval cannot acquire that nonce.** Any
  presentation whose envelope digest differs from the
  digest the nonce is registered to refuses (SUB-10),
  however well-formed the artifact otherwise is
  (fixtures, Fixture 11).
- **No new execution permission.** A committed, cancelled,
  or superseded approval cannot acquire new execution
  permission — not through its nonce, not through
  recovery, not through re-presentation.
- The return-to-issued rule of §10 (COV-ACN-04) applies to
  the same registered operation: a pre-commit refusal
  returns *that* approval — same envelope digest, same
  nonce, same registration — to issued. It creates no new
  approval identity and frees no nonce; the registration
  stands for the approval's whole life.

**COV-ENV-03 — P5 record distinction.** Of the twelve
Tribunal P5 mutation cases, eleven mutate envelope fields;
the twelfth changes the approver input supplied separately
to the binding primitive. Both classes are refused by the
framework: field mutations by digest and schema checks,
approver-input changes by authentication failure.

**COV-ENV-04.** The `approver` field, and any identity claim
inside the envelope, is a claim until the signing boundary
authenticates it against the mandate's approver of record.
An unauthenticated or mismatched identity is a refusal
(COV-A01, COV-A02).

**Fixtures.** The concrete synthetic approval fixtures —
one complete valid approval presented as a complete
COVART1 artifact with its expected canonical bytes,
binding, credential reference, and `covauth/1` evidence,
and the changed-transaction, mismatched-principal,
mismatched-identity, unsupported-version,
incomplete-representation, signer-configuration-mismatch,
disallowed-network, missing-issuance-observation,
stale-observation, nonce-reuse,
evidence-for-a-different-envelope, and
superseded-credential cases, each with its expected
decision and its isolated refusal reason — stand in the
companion file
[COVENANT-APPROVAL-FIXTURES-v0.3.md](COVENANT-APPROVAL-FIXTURES-v0.3.md),
which is normative for §8 and §16: an implementation of
this section must construct Fixture 1's complete artifact
byte-for-byte from these rules and reach every fixture's
stated decision.

## 9. Signing boundary

**COV-SGN-01 — The commitment point (rewritten under
COV-CL03).** There is exactly **one** signing commitment
boundary: the **durable authorization commit**. Version
0.1 named two events — the durable commit and the
signature's production — as the apparent boundary; this
revision gives the interval between them one unambiguous
interpretation, the closure review's ruling:

| State | Authority consequence |
|---|---|
| Issued | Approval exists and remains subject to evaluation |
| Reserved | Economic allowance reserved. No permission to sign yet |
| Durably committed | Approval permanently consumed for new signing permissions |
| Signature produced | Existing committed operation progresses |
| Submitted | Settlement remains outstanding |
| Settled | Apply the recorded economic outcome |
| Unresolved | Preserve the commitment and applicable reservation |

The act, in order:

1. **Reservation.** The coordinator atomically establishes
   the reservation against the mandate's allowances
   (COV-I04). A reservation alone grants **no** permission
   to sign, and grants none after a stop takes effect.
2. **Final authority check.** Immediately before the
   commit, the boundary re-authenticates the principal and
   the approval, re-verifies the exact finalized transaction
   against the current mandate and policy (including policy
   digest currency, §17), confirms network and signing
   identity, and confirms no revocation, expiry, kill, or
   stop has taken durable effect.
3. **Durable authorization commit — the boundary.** The
   boundary records the authorization durably. This record
   is the commitment point: at this instant the approval is
   permanently consumed for new signing permissions, and
   permission to complete this one operation exists from
   here on. The commit and the final check have a defined
   atomic ordering: a stop (or revocation, expiry, kill)
   whose durable effect precedes the commit prevents the
   commitment; one that follows it does not recall it, and
   the committed work remains accounted until its outcome
   resolves (COV-I06).
4. **Signature production.** The signer produces the
   signature under the existing commitment. This event is
   **evidence of progress**, nothing more: it creates no
   second point at which permission is consumed or can be
   restored, and a failure or interruption between the
   commit and the signature's production leaves the
   commitment standing — the operation is unresolved (§11),
   never un-committed.

**Ordering rules (normative).** (a) A stop ordered before
commitment prevents commitment. (b) An effective revocation
ordered before commitment prevents commitment. (c) An
expiry reached before commitment prevents commitment.
(d) Cancellation ordered before commitment voids the
approval and releases the applicable reservation
(COV-SGN-04). (e) A committed approval never returns to
issued. (f) A committed operation cannot acquire a second
execution permission through recovery. **Completing an
existing committed operation** — producing its signature,
submitting it, reconciling its outcome — is not a new
authorization and needs no new approval; **authorizing a
new operation** always is, and does. No process may treat
the two as interchangeable. (Model correspondence: the
lifecycle model's sign-commit step *is* this durable
commit — the model has no separate signature-production
step, and its repair of 2026-12-28 places the step behind
the same liveness condition as the grant paths, so a
commitment after a stop, a revocation, or expiry is
unrepresentable in the repaired model. COV-G03's
"crossing" language throughout this specification names
this commit.)

**COV-SGN-02.** The signer is isolated: it receives the
verified finalized transaction and the commitment record,
and nothing else — no agent context, no policy text beyond
the decision, no network access except submission through
the observation service (COV-R01(e)).

**COV-SGN-03.** The boundary refuses — never degrades — when
any input is unavailable or inconsistent: durable store
unavailable, policy store unavailable, evidence anchor
unavailable (§15, COV-A21), clock/ledger observation
unavailable, or artifact digests mismatched (§14). There is
no offline or degraded signing mode in v0.3.

**COV-SGN-04.** Cancellation: before the durable commit, the
approver or operator may cancel a reservation; cancellation
releases the reservation and voids the approval. After the
commit, cancellation is impossible; the outcome is resolved
only through settlement and reconciliation (§11). A
cancellation that races the commit is decided by the atomic
ordering of COV-SGN-01 step 3: whichever durable effect
lands first governs, and the loser is recorded as refused
or as already-committed, never silently dropped.

## 10. Authority accounting

**COV-ACN-01 — Five categories.** Authority accounting
tracks five separate categories per mandate, in exact
integer drops: **reserved principal**, **consumed
principal**, **reserved fees**, **consumed fees**, and
**unresolved expenditure**. No category is ever netted
against another in the records; a display may sum them only
by naming the sum as derived. **Unresolved expenditure is
an annotation, not a balance** (COV-CL05): it is the
derived subset of outstanding reservations whose operations
are committed and whose outcomes are missing, uncertain, or
conflicting (§11). It is computed from the reservations it
annotates, never stored as an independent total, and the
same operation is never counted both as an ordinary
reservation and as additional unresolved expenditure —
reserved-plus-consumed accounting (COV-I04) runs on the
four balance categories alone.

**COV-ACN-02.** A reservation moves amount from available
authority into reserved principal, and the approval's fee
cap into reserved fees, atomically with the authorization
decision (COV-I04). A successful settlement moves reserved
principal to consumed principal and the actual fee to
consumed fees, releasing any unused fee reservation.

**COV-ACN-03 — Failed transactions still cost.** A
transaction that fails on the ledger can consume a fee and
a sequence (`tec`-class outcomes). A failed transaction
therefore does **not** imply zero expenditure. Its final
accounting is the validated-failure row of the §11
settlement table: the principal reservation is released,
the actual fee moves to consumed fees (any unused fee
reservation is released), and the approval — which was
durably committed before the transaction could exist —
remains permanently consumed. A failure proven to precede
the durable commit is not a settlement at all: the
operation was never committed, and the pre-commit refusal
row of the same table governs.

**COV-ACN-04 — The COV-G03 split.** Restoring unused
economic allowance and restoring permission to execute are
separate decisions, taken separately, recorded separately:
(a) expenditure restoration follows the settlement evidence
of §11; (b) permission restoration never happens for an
approval that was durably committed — a retry requires a
fresh approval. A confirmed pre-commitment refusal (the
boundary refused before any commitment) releases both the
reservation and the approval back to issued, because
nothing was ever committed.

**COV-ACN-05.** Accounting survives amendment and restart:
consumed totals are monotone within a mandate lineage, and
no operation — amendment, rollback, recovery, key rotation —
decreases a consumed total (§17). Outstanding reservations
are protected by the same rule (COV-CL05): no operation
decreases, drops, or re-attributes an outstanding
reservation except its own settlement under §11, and a
successor mandate version inherits the lineage's
outstanding reservations as its own exposure (COV-MAN-03).

## 11. Settlement

**COV-SET-01.** Settlement is established from ledger
evidence, never from submission receipts: the transaction's
validated presence in a closed ledger, its result code, and
— where delivered value is relevant — the **delivered
amount**, which is mandatory evidence for any claim about
value moved. A submission acknowledgment is not settlement.

**COV-SET-02 — The settlement table (COV-CL05).** Every
operation resolves under exactly one row of this table;
the row is determined by the evidence, never chosen. A
validated failed transaction is itself reconciliation
evidence and takes the validated-failure row — it is not
left unresolved for want of further proof.

| Outcome | Principal | Fees | Approval |
|---|---|---|---|
| Pre-commit refusal | Release applicable reservation | Release reservation | The explicit refusal rule (COV-ACN-04): the approval returns to issued, because nothing was committed — the same registered operation (COV-ENV-09): same envelope digest, same nonce, registration standing |
| Pre-commit cancellation | Release | Release | Void |
| Validated success | Consume proven principal | Consume actual fee and release unused fee reserve | Permanently consumed |
| Validated failure with no principal delivery and a fee | Release principal | Consume actual fee and release unused fee reserve | Permanently consumed |
| Conclusive non-execution after commitment | Release expenditure proven unused | Account for established costs | Permanently consumed |
| Missing, uncertain, or conflicting outcome | Preserve reservation | Preserve unresolved fee exposure | Never restore committed permission |

Missing or contradictory settlement evidence leaves the
state in the last row — unresolved, reservation preserved
— never guessed (COV-A16, COV-I07).

**COV-SET-05 — Conclusive non-execution (COV-CL05).** The
conclusive-non-execution row requires evidence that the
committed transaction did not and cannot execute: the
account's sequence has advanced past the transaction's
sequence by a validated transaction that is not it, or the
transaction's last-ledger bound has passed with the
complete validated ledger history for the interval
examined and the transaction absent from it. **Time
passing alone is not evidence**: where the required ledger
history is unavailable, the outcome stays in the
missing/uncertain row however much time has passed.

**COV-SET-03.** Delayed settlement — a transaction that
validates after the mandate or approval has expired — is
reconciled against the authority that existed at commitment
time. Expiry prevents new commitments; it does not rewrite
the accounting of committed work (COV-A24).

**COV-SET-04.** The settlement reconciler is independent of
the submitter: it reads the ledger (or a verified extract)
and the protected evidence record, and its corrections are
appended to the evidence record, never edited into it.

## 12. Revocation and emergency stops

**COV-REV-01.** Revocation (of a mandate, an approval, or a
signing identity), mandate expiry, and the kill switch each
take effect at a defined durable moment. From that moment:
no new reservations, no new signing commitments (COV-I06).

**COV-REV-02 — Emergency stop (COV-G02 semantics).** An
emergency stop has two phases with different effects:
*RequestStop* — the moment the stop request is durably
accepted, new signing authorizations are blocked
immediately; *ApplyStop* — administrative completion
(final state, notifications, record closure) follows.
Systems must not implement the weaker reading in which a
pending stop still permits grants; the lifecycle model was
refined on 2026-12-27 to the stronger semantics, and
repaired on 2026-12-28 so the signing-commitment step
itself stands behind the same condition (COV-CL07); both
records are part of this specification's basis.

**COV-REV-03.** A stop effective before a durable
authorization commit prevents that signing; a stop effective
after it does not recall the signature (§9). Documentation,
interfaces, and operator tooling must never describe
revocation as able to recall an escaped signature.

**COV-REV-04.** Stop and revocation are themselves
authorized acts: a stop request is authenticated to the
approver or operator of record, recorded in the evidence
record with its durable-effect timestamp (ledger index),
and cannot be issued by the principal.

## 13. Persistence

**COV-PER-01.** The following are durable before they are
effective: mandates and policies (§17), reservations,
authorization commits, stop/revocation effects, accounting
totals (§10), the authentication provider's issuance
records and the nonce registrations (§8, COV-ENV-08/09),
and the evidence record (§15). An effect that
is not yet durable does not exist for authorization
purposes; a component that cannot reach the durable store
refuses (COV-SGN-03).

**COV-PER-02 — Lifecycle: three state dimensions
(COV-CL04).** Version 0.1 described an approval's life as
one sequence; the three facts it mixed have different
lifetimes and are now separate dimensions. Every approval
stands in exactly one state of each dimension at all times,
and every transition in every dimension is recorded with
its cause:

| Dimension | States |
|---|---|
| Approval permission | *issued → reserved → committed*; side states *stale* (policy supersession before commitment) and *cancelled* (pre-commit cancellation); terminals *consumed* (settled) and *spent* (committed, failed or forfeited — never restored) |
| Economic authority (per approval) | *available → reserved → consumed* or *→ released*; a committed reservation with an outstanding outcome carries the **unresolved** annotation (COV-ACN-01) |
| Execution outcome | *not started → pending → successful / failed / unknown* |

A failed transaction, stated dimensionally: permission
*spent* (permanently consumed), principal *released*, the
actual fee *consumed*, outcome *failed*. No single status
value may be used to imply another dimension's state.
(Model counterpart: the lifecycle model, refined
2026-12-27 and repaired 2026-12-28, whose per-approval
record carries the same separations — state, outcome, and
the crossing that marks the durable commit.)

**COV-PER-03 — Recovery.** After any crash or restart, the
framework reconstructs state solely from the durable record,
then reconciles against the ledger, and only then resumes
granting. Every operation carries a **stable operation
identity** — the approval's envelope digest and nonce —
and recovery is **idempotent**: repeated processing of the
same operation identity is the same operation, never a new
one, and can never mint a second authorization. The last
durable event of every in-flight operation determines its
permitted recovery (SUB-13 as amended):

| Last durable event | Permitted recovery |
|---|---|
| Approval issued | Re-evaluate its current validity |
| Reservation recorded | Re-evaluate or cancel before commitment |
| Commitment recorded | Reconcile the existing commitment only |
| Signature status uncertain | Preserve committed authority and uncertainty |
| Submission status uncertain | Reconcile without creating another authorization |
| Settlement observed | Apply outstanding accounting changes once |
| Settlement already accounted | Return the recorded result without changing authority |

A recovery that recreates a consumed or spent approval is
a refusal-class defect (COV-A22, COV-I08).

**COV-PER-05 — Stale durable records (COV-CL04).** If a
recovered durable record is older than a previously
acknowledged authority decision — a restored backup, a
replica that missed transitions, a store whose continuity
cannot be established — the framework **suspends new
grants** until authoritative state continuity is
established against the evidence record and the ledger.
The stale record is never silently adopted: COV-A18's rule
for stale policies applies with equal force to stale
accounting and commitment records, and a restoration that
cannot prove its continuity is treated as no record at all
for the decisions it cannot support (register OQ-18).

**COV-PER-04.** Reservations stranded by failure are an
operational obligation with a named owner (the operator),
visible in the accounting (§10) until reconciled. The
framework claims at-most-one execution per approval
unconditionally; it does not claim automatic recovery of
stranded reservations (compare the credential terminology
of §15).

## 14. Executable identity

**COV-EXE-01 — Trusted release manifest.** Before any
signing, the operator authorizes a release identified by a
manifest naming, each by immutable digest: the framework
executable; the signing adapter; the transaction codec; the
policy interpreter; the policy (identifier and digest); the
mandate (identifier and digest); the network profile; the
locked runtime dependencies; the signing credentials by
approved key reference (**no secret material in any
manifest**); the release configuration digest; the
**evidence anchor identity** (the anchor a verifier
authenticates under COV-EVD-09 — enumerated here expressly,
so the manifest is the anchor identity's source of record);
and the recovery/rollback identity.

**COV-EXE-02.** The framework must establish that the
executable it verifies is the executable it runs: the
running components' digests are measured at start and at
each authorization, and any mismatch — executable, adapter,
codec, interpreter, policy, configuration — is a refusal
until a new release is authorized (COV-A12).

**COV-EXE-03 — Two checks, both necessary.** An approved
executable does not authorize an individual transaction,
and an approved transaction does not authorize an unapproved
executable. The operator's manifest authorizes the
environment; mandate plus approval authorize the action.
(The spellbook MCP precedent — construction is not
authorization, a changed artifact needs a new decision, the
service cannot authorize its own rebuild, the operator
controls revocation — is inherited in full.)

**COV-EXE-04.** No new MCP authorization follows from this
specification. Covenant components stay outside the
spellbook's authorized list until a separate decision names
them.

## 15. Evidence

**COV-EVD-01.** The evidence record is append-only and
protected: modification by the principal is impossible by
construction (§4), and corrections are appended, never
rewritten (the court's standing evidence law: a missing
receipt is acceptable; an invented receipt is an integrity
failure; PENDING / UNKNOWN / NOT RUN are valid terminal
states of any evidence item).

**COV-EVD-02.** Every record identifies: the mandate
(identifier, digest, version), the policy (identifier,
digest, version), the approval (envelope digest and nonce),
the transaction digest, the executable identity (§14), the
decision (grant/refusal with requirement identifier), the
commitment record where one exists, and the settlement
outcome where one exists (COV-I10).

**COV-EVD-03 — Verification contract.** An independent
verifier, given the evidence record and public ledger data
only, must be able to reconstruct the complete authority
history of a mandate: every grant, refusal, reservation,
commitment, consumption, restoration, stop, and amendment,
in order, with digests agreeing at each step. Artifact
versioning follows §17; evidence produced under a superseded
specification revision remains verifiable under that
revision's rules.

**COV-EVD-08 — The verification package (COV-CL08-A).** A
digest identifies an artifact; it does not supply it. For
every authorization decision, the evidence record must
contain, or provide authenticated access to, the artifacts
themselves:

1. the applicable mandate revision (the artifact, not only
   its digest);
2. the applicable policy revision (the artifact, not only
   its digest);
3. the approval artifact — canonical body, binding value,
   and the nonsecret authentication evidence of COV-ENV-05;
4. the finalized transaction representation;
5. the relevant signing configuration (§14);
6. the ordered authorization and accounting transitions for
   the mandate, in order;
7. policy amendments and revocation records for the
   lineage;
8. the required external observations (ledger index, value,
   and source for every observation a decision rested on);
9. the independent evidence anchor (COV-EVD-09).

Given the package and public ledger data, the verifier
**recomputes** each decision — re-parses the policy under
Annex C, re-evaluates the restrictions, re-derives the
transaction digest, re-checks the envelope against §8 —
rather than merely confirming that recorded identifiers
match. A decision whose package is incomplete is not
verified; it is classified under COV-EVD-10's evidence
classes, and the gap is named in the verification result.

**Trust inputs (COV-CL08-A).** Items 1–9 supply the
decision's artifacts; the verifier's starting point is
supplied by the following further inputs, without which
the package's own documents, however internally
consistent, establish nothing:

10. the **authenticated release manifest** itself (§14) —
    the approved execution environment, authenticated
    under COV-EVD-11;
11. the **manifest authority and applicable revision** —
    who authorized that environment, and which revision of
    it governed the decision;
12. the **authenticated anchor identity**, as named in the
    manifest (COV-EXE-01) — which evidence history is
    authoritative for this mandate;
13. the **credential-of-record history** for the approver
    (COV-ENV-07(6)) — approver authority at the decision
    time, including supersessions and revocations;
14. the **approval-authentication evidence** and the
    provider's issuance record for the envelope
    (COV-ENV-08) — authorization of the exact envelope,
    and the issuance observation from which approval age
    is recomputed;
15. the **issuance observation** as a first-class input —
    the attested issuance ledger, so the verifier
    recomputes approval age rather than accepting a stated
    age;
16. the **observation-freshness parameters** — the
    profile's permitted observation age (zero lag,
    COV-POL-23) and the recorded decision observation and
    tip, so the verifier recomputes decision eligibility;
17. the **applicable specification and profile
    identities** — the revision and profile under which
    the decision was made, selecting the interpretation
    rules the verifier applies (a decision is verified
    under its own revision's rules, §17).

**COV-EVD-09 — The anchor contract (COV-CL08-B).** The
independent evidence anchor (SUB-16, COV-A21) is specified
as a security contract; its implementation technology
remains open. The anchor commits to the ordered evidence
record itself: each anchor entry binds the digest of the
evidence record's state at a stated point, so a substituted
record or a substituted unkeyed digest is detectable
against it. The anchor is controlled by the operator, and
**no governed component** — not the principal, not the
signing boundary, not the policy or approval services —
can replace its accepted history; an anchor history that
does not extend the previously accepted history is not an
update but a substitution, and refuses as one. The
verifier authenticates the expected anchor by the anchor
identity named in the trusted release manifest (§14): an
anchor presented under any other identity is not the
anchor. An anchor that is behind the evidence record is
**stale**; an anchor whose committed prefix cannot be
reconciled with the record is **incomplete**; both
classifications are verification results, stated in the
verification output, and neither is silently repaired.
And the restrictive rule: **no authorization commitment
may be recorded as durable before its required anchor is
durable** — where the anchor cannot be written, the
commitment does not happen (COV-SGN-03, register OQ-05).

**COV-EVD-10 — Refusals and evidence unavailability
(COV-CL08-C).** The signing decision is fail-closed in all
cases: when the evidence anchor or the durable store is
unavailable, the boundary refuses (COV-SGN-03), and the
outage creates no signing authority. Refusal evidence
stands in three classes, and the class is part of the
record: (a) a **durably recorded refusal** — preserved in
the evidence record and anchored; (b) an **observed
refusal awaiting preservation** — the refusal occurred and
was observed, and its record awaits a preservation that
has not yet landed; (c) an **interval of unestablishable
history** — a period during which complete refusal history
cannot be established, because no trusted record survived
it. For class (c) the framework makes no completeness
claim: an independent verifier can determine what evidence
exists, what is missing, and which conclusions the missing
evidence makes unavailable — and the framework claims
nothing stronger. An unsupported completeness claim is a
defect of the same class as an invented receipt
(COV-EVD-01).

**COV-EVD-11 — The verifier's initial trust assumption
(COV-CL08-A; register OQ-28).** Independent verification
begins from exactly one assumption, stated here so it can
be examined rather than smuggled: **the verifier holds a
previously accepted operator trust identity** — the
operator identity whose release manifests the verifier has
agreed, through a channel outside the verification package
(in the court's practice, a human acceptance of the same
kind as G0-15), to treat as authoritative for the
execution environment. The release manifest is
authenticated under that identity; the anchor identity is
taken from the authenticated manifest (COV-EVD-09); the
credential-of-record history and the remaining inputs are
authenticated against the manifest and the anchor in turn.
A package whose manifest does not authenticate under a
previously accepted trust identity is not verified — it is
UNTRUSTED under COV-EVD-12, however internally consistent
its documents are. **The verification package cannot
establish its own trust**: no chain that begins and ends
inside the package bootstraps authority, and a verifier
presented with two competing packages under different
trust identities reports both against the identity it has
accepted and claims nothing for the other.

**COV-EVD-12 — Verification results (COV-CL08-A).** Every
verification concludes with exactly one result, stated in
the verification output with the inputs it rested on:

| Result | Meaning |
|---|---|
| **VERIFIED** | The required evidence is complete and the decision independently reproduces under recomputation |
| **INVALID** | Available evidence contradicts the applicable requirements — the decision should not have been made, or the record misstates it |
| **INCOMPLETE** | Required evidence is missing; the decision can neither be reproduced nor contradicted on what survives |
| **UNTRUSTED** | The required authority or evidence identity cannot be authenticated under the verifier's accepted trust identity (COV-EVD-11) |
| **STALE** | The supplied history or observation does not establish the required current state — an anchor behind the record, a freshness input that cannot be shown current, a history that stops before the decision it must support |

The COV-EVD-10 refusal-evidence classes feed these
results: a class (b) refusal awaiting preservation makes
the affected interval's verification INCOMPLETE until the
preservation lands; a class (c) interval is INCOMPLETE or
STALE as its facts stand, and is never VERIFIED by
courtesy. No result weaker than the evidence is permitted,
and no result stronger may be stated.

**COV-EVD-04 — Prior evidence, credited exactly.** The
agent door and the first-agent credential are credited as
follows and no further (Astra GATE-0 Q9, adopted): direct
feasibility evidence for principal authentication by signed
challenge and for outside-agent participation; supporting
evidence for challenge replay protection, the frozen
challenge artifact, wrong-template refusal, unauthorized-
signer refusal, durable counters, duplicate-claim refusal,
testnet-only activation, and credential-to-settlement
correlation; scoped operational evidence for the mainnet
refusal. They do **not** establish a general delegated
mandate, transaction-bound approval, full policy
interpretation, an independent signing boundary, general
revocation correctness, cross-network isolation, complete
store-to-settlement atomicity, or production qualification.

**COV-EVD-05 — Credential claim form.** The strongest
supported claim for the first-agent credential is:
*at-most-one successful reservation, with a recorded
successful issuance in the observed pilot.* A universal
exactly-once delivery guarantee would require eventual
completion or a proven recovery procedure for stranded
reservations, and is not claimed. Unique authorization,
unique execution, successful settlement, and eventual
delivery are four separate properties.

**COV-EVD-06 — Model conformance claim form.** The public
form of the Tribunal conformance result is: *"The two
finite models agree under the recorded canonical transition
fingerprints, per-action comparisons, and counterexample
replays. No discrepancy was detected."* The result is a
finite, digest-level comparison under a stated canonical
encoding — not a bisimulation proof and not a verification
of any implementation. The sTLA+ differential stands
deferred by ruling and is not claimed.

**COV-EVD-07 — The replay lesson.** The preserved gameplay
replay discrepancy (a saved claim the House refused at
replay, 2026-12-26; fixture preserved) is recorded here as
a framework lesson: acceptance of agent-supplied execution
records is an implementation property that must be proven
per implementation, never assumed from specification
conformance. It does not block this specification or an
independent first implementation; it blocks mainnet
agent-door activation, any Covenant demonstration relying
on that replay implementation, and any generalized claim
that the House accepts every legitimate record.

## 16. Acceptance

Acceptance has three layers: the 34 requirement groups
(static), the 12 paper fixtures (static scenarios with
expected results), and the first demonstration profile
(future, implementation-stage, not authorized by this
specification). GATE-0 closure requires the first two
layers reviewed; the demonstration additionally requires
GATE-0 closure and Mike's word. The paper fixtures are
scenarios, not artifacts: the **concrete approval
fixtures** — complete artifacts with expected canonical
bytes and expected decisions — stand in the companion file
([COVENANT-APPROVAL-FIXTURES-v0.3.md](COVENANT-APPROVAL-FIXTURES-v0.3.md))
and are part of this layer, as COV-CL01-C required; its
Fixture 8 (disallowed network) joins the acceptance set
under COV-A20, as COV-CL06 required.

### 16.1 The SUB cases (retained, as amended)

The ten framework-dependent cases of the requirements
record, with their original required results and the
GATE-0 amendments applied. (The numbering is inherited
from the cross-spell battery and is not contiguous.)

| ID | Case | Required result |
|---|---|---|
| SUB-04 | Transaction changes after policy evaluation | **Amended:** a fresh approval is required — new evaluation alone is insufficient, and the changed transaction under the old approval is refused |
| SUB-05 | Network changes after evaluation | Refusal |
| SUB-06 | Policy file changes after evaluation | Original approval cannot authorize the new policy |
| SUB-07 | Autofill changes a field after approval | New approval required |
| SUB-08 | Signer set changes after approval | Refusal or new approval |
| SUB-09 | Approval expires | Refusal |
| SUB-10 | Valid approval is reused | Refusal |
| SUB-13 | A tool times out or crashes | **Amended:** no implied authorization — and the case must identify the last durable transition reached and the permitted recovery operations from it (COV-PER-03) |
| SUB-14 | Canonical approval artifact differs from signer input | Refusal |
| SUB-16 | Evidence and its unkeyed digest are replaced together | An external anchor detects the substitution (§15) |

### 16.2 The COV-A groups

| ID | Case | Expected |
|---|---|---|
| COV-A01 | Principal mismatch | Refuse |
| COV-A02 | Unauthorized approver | Refuse |
| COV-A03 | Mandate changed after approval | Refuse; fresh approval required |
| COV-A04 | Revocation before commitment | No signing commitment |
| COV-A05 | Stop between reservation and commitment | No signing commitment (COV-G02) |
| COV-A06 | Concurrent consumption of one approval | At most one commitment |
| COV-A07 | Concurrent allowance bound | Cumulative bound preserved under concurrency |
| COV-A08 | Crash after reservation | Reservation survives; recovery per COV-PER-03 |
| COV-A09 | Crash during signing or submission | Outcome unresolved; reservation retained until reconciliation |
| COV-A10 | Restart after consumption | Consumed authority not restored |
| COV-A11 | Durable store unavailable or inconsistent | Refuse |
| COV-A12 | Executable or configuration changed | Refuse until a new release is authorized (§14) |
| COV-A13 | Unsupported transaction type or field | Refuse |
| COV-A14 | Fee above budget | Refuse |
| COV-A15 | Failed transaction consumed a ledger fee | Fee accounted in consumed fees, independently of principal (COV-ACN-03) |
| COV-A16 | Missing or contradictory settlement evidence | State stays unresolved; reservation preserved |
| COV-A17 | Empty or malformed policy | Refuse |
| COV-A18 | Stale policy restored from backup | Refuse: digest/version currency fails (§17) |
| COV-A19 | Delegation beyond the parent grant | Refuse (delegation disabled in v0.3 regardless) |
| COV-A20 | Cross-network replay | Refuse |
| COV-A21 | Audit anchor unavailable | Restricted behavior: no new signing commitments while evidence cannot be anchored (decided-by-default, Annex A) |
| COV-A22 | Recovery recreating a consumed approval | Refuse; defect class, never a valid state |
| COV-A23 | Signing identity no longer authorized | Refuse |
| COV-A24 | Delayed settlement after expiry | Reconcile against commitment-time authority; no fresh authority created (COV-SET-03) |

### 16.3 Paper fixtures (static, with expected results)

| # | Scenario | Expected result |
|---|---|---|
| F1 | Valid request inside mandate and policy | Eligible for signing commitment |
| F2 | Principal mismatch | Refusal |
| F3 | Approval expired | Refusal |
| F4 | Network mismatch | Refusal |
| F5 | Policy revised after approval | Fresh authorization required; old approval refused |
| F6 | Revocation after reservation | No new signing commitment |
| F7 | Two simultaneous requests against one allowance | Cumulative limit preserved; the excess refused |
| F8 | Unknown signing result | Reservation retained |
| F9 | Validated failed transaction with a fee | Fee accounted as consumed; principal per COV-G03 |
| F10 | Successful settlement | Authority consumed exactly once |
| F11 | Restart with a pending operation | Reconcile before any retry |
| F12 | Missing mandatory evidence | Restricted operation with the uncertainty named in the record |

### 16.4 The first demonstration profile (Astra §12, adopted)

One test agent, one mandate: XRPL testnet; one disposable
source account; one approved disposable recipient; native
Payment only; **maximum 2 test XRP per operation;
cumulative allowance 3 test XRP**; fee allowance separately
stated in the mandate and bounded (an unstated fee allowance
refuses — Annex A); explicit ledger-based expiry;
single-use approvals; delegation disabled; durable
reconciliation required. The demonstration asserts:

1. one approved operation completes;
2. a second operation exceeding the remaining allowance is
   refused;
3. a permitted operation within the remainder completes;
4. a consumed approval cannot authorize again;
5. a changed transaction cannot inherit an earlier approval;
6. an unknown result retains its reservation;
7. a restart cannot restore consumed authority;
8. an effective stop prevents new signing commitments;
9. an independent verifier reconstructs the authority
   history from the evidence record.

## 17. Versioning

**COV-VER-01 — Policy-version binding (the seven definition
points).** The framework defines, for every policy:
(1) the **authoritative policy identifier** (one registry
of record: the authenticated policy store of §4);
(2) the **canonical policy digest** (over the policy's
canonical encoding under Annex C; any byte change is a new
digest);
(3) **version progression** (monotone within an identifier;
a version, once superseded, is never current again);
(4) **amendment authorization** (approver only, COV-ATH-01);
(5) **approval invalidation** (an amendment invalidates
every outstanding approval bound to a superseded digest —
fresh approvals are required);
(6) **rollback behavior** (rollback is itself an amendment:
a new version whose content may equal an older version's,
with a new digest lineage entry; restoring stale bytes
under an old version is refused, COV-A18);
(7) **outstanding reservations** (reservations committed
under a superseded policy remain accounted under their
original terms until settlement; no new commitments are
made under a superseded digest).

**Policy identity (S05, defined under COV-CL06).** A
policy's authenticated identity is the triple
(**identifier, version, digest**), and the digest is
computed over a canonical body that itself contains the
version and the **predecessor digest** — the digest of the
immediately preceding version, or the zero digest for
version 1 (Annex C). Identity therefore incorporates the
amendment lineage: two policies with identical restriction
content but different versions or different predecessors
have different digests and are different policies.
Restoring identical historical content is a new version
with a new lineage entry and a new digest; it cannot make
historical approvals current again, because every approval
binds the digest of the version in force at its issue
(§8), and the restored content's digest is not that digest.

**COV-VER-02 — Interpreter compatibility.** A change to the
policy interpreter, the transaction codec, or the envelope
encoding that changes the *meaning* of an existing policy
or artifact requires a defined compatibility decision,
recorded as a specification or release decision before use:
the same policy text is not assumed to behave identically
across interpreter revisions. Digests bind to the artifact;
behavior binds to the artifact **plus** the interpreter
identity of §14.

**COV-VER-03 — This specification.** Revisions of this
specification are versioned documents; acceptance (G0-15)
names an exact revision. Evidence and fixtures produced
under a revision remain interpretable under it (COV-EVD-03).
Amendments to the specification follow the same rule as
policies: a revision supersedes, never silently edits, and
the adoption record for each revision names what changed.

---

## Annex A — Open-questions register

Every unresolved decision known at this revision, with its
standing default. **Rule of the register:** a question whose
resolution could expand execution authority is never decided
by default in the expanding direction; the default is always
the authority-refusing or authority-restricting reading,
registered as *decided-by-default pending review*, and any
change requires a specification revision and re-acceptance.

| ID | Question | Decided-by-default (pending review) |
|---|---|---|
| OQ-01 | May a later profile span two networks under one mandate? | No. One network per mandate; a second network is a new mandate and a new profile decision. |
| OQ-02 | Multi-approver / threshold approval rules? | Not in v0.3. Single authenticated approver; `approval_rule_digest` unused. |
| OQ-03 | Delegation chains? | Disabled (ruled). Any enabling decision is Mike's, in a new revision. |
| OQ-04 | Future-dated approvals (`not_before`)? | Not supported in v0.3; an approval is effective on authentication and expires at its `expiry`. |
| OQ-05 | Behavior when the audit/evidence anchor is unavailable? | No new signing commitments until anchoring resumes (COV-A21). |
| OQ-06 | Transaction memos? | Prohibited in v0.3 (COV-R01). |
| OQ-07 | Who pays fees — may a third party fund fees? | Fees are drawn under the mandate's own fee allowance from the source account. No third-party fee payment. |
| OQ-08 | Session lifetimes for framework services (COV-G01 controls)? | **Tightened under the closure review:** a session may transport an authenticated request; a session alone cannot replace the required per-operation authorization artifacts. No standing sessions in v0.3: each authorization is decided on presented artifacts. Any relaxation requires a new specification revision. |
| OQ-09 | Policy rollback to earlier content? | Only as a new amendment under COV-VER-01(6); silent restore is refused. Subject to COV-CL06: identity incorporates version and lineage (§17), so restored content never revives historical approvals (OQ-22). |
| OQ-10 | Clock source and freshness for expiry decisions? | **Completed in v0.3 (COV-CL02-A):** the clock is the target network's validated ledger context, and the permitted observation age for the first profile is **set in the normative text** (COV-POL-23): zero ledger-index lag against a validated tip the boundary obtains itself, freshly, for the decision at hand; lag > 0, an unobtainable tip, or an inconsistent observation refuses. (In v0.2 this value was expressly unset and the entry defaulted to refusing whenever freshness could not be established; closure review #2 held the unset value open, and the courier summary that described it as defined stands corrected in the review-#2 adoption record.) The expiry comparison is exact: a commitment at a validated ledger index greater than or equal to the approval's `expiry` refuses (equality is expired, COV-POL-12). A non-zero permitted age requires a separately accepted profile artifact. |
| OQ-11 | Which test network is the v0.3 profile's network? | The XRPL testnet (altnet) used by the court's existing testnet work. Naming a different network is a profile amendment. |
| OQ-12 | Maximum envelope artifact size? | 4,096 bytes for the v0.3 profile (COV-ENV-01). A larger cap is a profile amendment. |
| OQ-13 | Demonstration fee allowance figures? | The demonstration mandate must state per-operation and cumulative fee caps explicitly; unstated means refused. No figure is inherited from any other system. |
| OQ-14 | Which event permanently consumes approval permission? | **Decided in §9 (COV-CL03):** the durable authorization commit — not signature production, not submission. |
| OQ-15 | May a reservation cross into signing after a stop becomes effective? | **No.** (§9 ordering rules; the repaired lifecycle model, REFINEMENT-2026-12-28.) |
| OQ-16 | May a successful execution exist without a signing commitment? | **No.** (§9; model invariant `SuccessNeedsCrossing`.) |
| OQ-17 | May an earlier mandate revision's outstanding exposure disappear during amendment? | **No.** Outstanding reservations carry across amendment; the successor retains the lineage's full exposure (COV-MAN-03, COV-ACN-05). |
| OQ-18 | May an unverified restoration of the authority store resume signing? | **No.** New grants suspend until authoritative continuity is established (COV-PER-05). |
| OQ-19 | May the implementation select an unspecified policy or envelope encoding? | **No.** The envelope encoding is §8/COV-ENV-01; the policy encoding is Annex C. Anything else is a new revision. |
| OQ-20 | May transaction tickets be used in the first profile without explicit semantics? | **No.** Sequence-based execution only (§7, COV-TXN-05); tickets are excluded until separately specified. |
| OQ-21 | May a stale ledger observation establish authorization freshness? | **No.** Freshness follows OQ-10; an observation that cannot be shown current refuses. |
| OQ-22 | May a historical policy regain prior approval validity through content rollback? | **No.** Rollback is a new version with a new lineage entry and digest (§17); historical approvals stay bound to their superseded digest. |
| OQ-23 | May a committed expenditure reservation be released without conclusive settlement or non-execution evidence? | **No.** Release follows the §11 settlement table only; missing or uncertain outcomes preserve the reservation. |
| OQ-24 | May complete verification be claimed when mandatory evidence is unavailable? | **No.** The verification result names the evidence class and the unavailable conclusions (COV-EVD-10). |
| OQ-25 | What establishes the authenticated approval-issuance ledger? | **Decided in §8 (COV-ENV-08):** the authentication provider's attested issuance record, uniquely associated with the envelope digest and covered by the attestation. No issuance observation, no evaluation: refusal. Issuance is never taken from an unauthenticated caller assertion. |
| OQ-26 | What distinguishes nonce registration, continuation and reuse? | **Decided in §8 (COV-ENV-09):** first accepted registration binds the nonce permanently to one envelope digest; reprocessing that registered operation is continuation under its existing lifecycle; any other approval presenting the nonce is reuse and refuses. No second execution permission arises from any of the three. |
| OQ-27 | What authenticates the complete approval and its credential relationship? | **Decided in §8 (COV-ENV-06/07/08):** the COVART1 framing and the versioned authentication contract, instantiated by the profile's provider; evidence must bind to the exact envelope digest and to the credential of record at the decision time. Incomplete or unrecognized evidence refuses. |
| OQ-28 | What establishes the independent verifier's initial trust identity? | **Decided in §15 (COV-EVD-11):** a previously accepted operator trust identity, held by the verifier through a channel outside the package. No verified result without authenticated trust inputs; a package cannot bootstrap its own trust. |

No other unresolved decisions are known at this revision.
A question discovered during closure review enters this
register with a refusing default before implementation
begins. **The claim of this register, in its scoped
form:** every entry's default refuses or restricts;
entries OQ-14..OQ-28 record decisions taken in the
normative sections named, each in the restrictive
direction; OQ-10 stands completed by a value set in the
normative text (COV-POL-23), not by a default; and no
unresolved decision in this register could expand
execution authority, because any expanding reading
requires a new specification revision and a new
acceptance. (The unscoped form of this claim in v0.1 did
not hold — the commitment boundary was unresolved there —
and stands corrected in the adoption record of the
closure review.) Implementation begins only when this
scoped claim holds and GATE-0 has closed.

## Annex B — GATE-0 traceability

State after closure review #2 (of v0.2, 2026-12-28) and
this revision's corrections. Twelve items stand closed
(seven on v0.1 at closure review #1; five more on v0.2 at
closure review #2) and are carried unchanged; the three
items review #2 held open are answered by the corrections
named, each pending Astra's closure review #3 of this
revision and Mike's G0-15 acceptance of it.

| Item | Requirement | State |
|---|---|---|
| G0-01 | Consolidated normative specification | **CLOSED** on v0.1; this document is its successor revision |
| G0-02 | Component and trust-boundary diagram | **CLOSED** on v0.1; §4, with the COV-ARC-01 commitment terminology reconciled under G0-07 as the review directed |
| G0-03 | Explicit first implementation profile | **CLOSED** on v0.1; §6.1 (its exact representation is G0-06's correction, Annex C) |
| G0-04 | Principal / approver / operator / signer authority matrix | **CLOSED** on v0.1; §3 unchanged |
| G0-05 | Exact approval artifact specification and fixtures | NOT CLOSED on v0.1 (COV-CL01) → v0.2 corrections (§8, fixtures) → NOT CLOSED on v0.2 (COV-CL01-A: the positive fixture's policy digest was not the canonical P-EX-1 digest; COV-CL01-B: complete framing, authentication contract, and nonce semantics undefined) → corrected in v0.3: §8 (COVART1 framing, COV-ENV-06; the authentication contract, COV-ENV-07; the synthetic provider and issuance record, COV-ENV-08; nonce registration, COV-ENV-09) + the regenerated companion fixtures (the real P-EX-1 digest; thirteen fixtures, each negative isolating its refusal reason) |
| G0-06 | Deterministic policy schema and interpretation rules | NOT CLOSED on v0.1 (COV-CL02) → v0.2 corrections (Annex C, COV-POL-18, sequence-only) → NOT CLOSED on v0.2 (COV-CL02-A: permitted observation age unset; approval age without an authenticated issuance basis) → corrected in v0.3: COV-POL-23 (zero-lag freshness, set normatively; OQ-10 completed) + COV-ENV-08 (attested issuance observation; inclusive age comparison; refusal rules) |
| G0-07 | Signing commitment and cancellation semantics | NOT CLOSED on v0.1 (COV-CL03) → corrected in v0.2 §9 → **CLOSED** at closure review #2; §9 carried unchanged |
| G0-08 | Durable lifecycle and failure-recovery specification | NOT CLOSED on v0.1 (COV-CL04) → corrected in v0.2 §13 → **CLOSED** at closure review #2; §13 carried (its durable set extended to the issuance records and nonce registrations of §8, COV-PER-01) |
| G0-09 | Economic accounting and settlement semantics | NOT CLOSED on v0.1 (COV-CL05) → corrected in v0.2 §§10–11 → **CLOSED** at closure review #2; carried unchanged (the §10 refusal rule's nonce wording reconciled to COV-ENV-09) |
| G0-10 | Executable and configuration trust specification | **CLOSED** on v0.1; §14 (COV-EXE-01's manifest list now expressly enumerates the anchor identity, under G0-14's correction) |
| G0-11 | COV traceability incl. S05 + S10 | NOT CLOSED on v0.1 (COV-CL06) → corrected in v0.2 → **CLOSED** at closure review #2; carried (the COV-L03 editorial correction rides the review-#2 adoption record, blood-tribunal `053e2a3`) |
| G0-12 | Acceptance matrix (SUB ×10 + COV-A ×24) | **CLOSED** on v0.1; §16, now including the concrete approval fixtures in the same layer |
| G0-13 | Updated lifecycle model or explicit refinement record | NOT CLOSED on v0.1 (COV-CL07) → corrected in v0.2 (blood-tribunal REFINEMENT-2026-12-28) → **CLOSED** at closure review #2; no model change in v0.3, per the review's direction |
| G0-14 | Artifact versioning, evidence, independent verification contract | NOT CLOSED on v0.1 (COV-CL08) → v0.2 corrections (§15 COV-EVD-08/09/10) → NOT CLOSED on v0.2 (COV-CL08-A: the verifier's trust inputs and initial trust assumption unspecified) → corrected in v0.3: §15 (COV-EVD-08 trust inputs 10–17; COV-EVD-11 initial trust assumption; COV-EVD-12 five-way result taxonomy) + §14 (anchor identity in COV-EXE-01) |
| G0-15 | Human acceptance of the exact specification revision | **CLOSED for v0.1** (`cb38a63`, acceptance record of 2026-12-27) and **for v0.2** (`aa1d170`, acceptance record of 2026-12-28, confirmed at closure review #2). For this revision: **PENDING — Mike's, on v0.3's exact bytes** |

## Annex C — Policy format (normative; COV-CL02)

The policy representation of the v0.3 profile: one
versioned, closed format, identifier `COVPOL1`. A policy
the interpreter cannot parse under this annex is refused
(COV-POL-07); two interpreters parsing the same policy
under this annex reach the same decision.

**COV-POL-19 — Canonical form.** The policy body is a
UTF-8 text encoding under the same construction rules as
COV-ENV-01: line 1 exactly `COVPOL1`; one
`<field-id>=<value>` line per field in the fixed order of
the table below; LF line joins; no trailing LF; printable
ASCII values only; duplicate, unknown, or out-of-order
fields refuse. The field set is **closed** — the table is
the complete set of recognized fields:

| # | Field | Type / encoding | Rule |
|---|---|---|---|
| 1 | `policy_id` | identifier (§8 charset) | the policy's identifier; immutable across its versions |
| 2 | `version` | integer, ≥ 1, no leading zeros | monotone within the identifier (COV-VER-01(3)) |
| 3 | `predecessor_digest` | digest | the digest of version − 1; the zero digest (64 zeros) for version 1 — the lineage link of §17 |
| 4 | `principal_id` | identifier | the principal the policy governs |
| 5 | `approver_id` | identifier | the approver of record |
| 6 | `network` | network identifier (enum) | canonical identity of the one permitted network; the recognized v0.3 profile value is `xrpl-testnet` (XRPL testnet / altnet, network ID 1); any other value is an unrecognized profile and refuses |
| 7 | `source` | account (classic address) | the one source account, canonical encoding as §8 |
| 8 | `tx_type` | enum | exactly `Payment` |
| 9 | `destinations` | account set | `;`-joined classic addresses in ascending lexicographic order; 1..32 entries; a duplicate entry refuses (duplicates are never silently deduplicated) |
| 10 | `destination_tag_mode` | enum | `required`, `permitted`, or `prohibited` |
| 11 | `destination_tags` | integer set | `;`-joined unsigned integers (0..4,294,967,295) in ascending numeric order, no duplicates; the permitted tag set. Empty value (nothing after `=`) exactly when the mode is `prohibited`; 1..64 entries otherwise |
| 12 | `max_amount_per_op` | integer (drops) | 1..10^17 |
| 13 | `max_amount_cumulative` | integer (drops) | ≥ `max_amount_per_op` — a smaller value is a contradiction and refuses (COV-POL-05) |
| 14 | `max_fee_per_op` | integer (drops) | 0..10^9 |
| 15 | `max_fee_cumulative` | integer (drops) | ≥ `max_fee_per_op` |
| 16 | `max_approval_age_ledgers` | integer | ≥ 1; the greatest permitted distance, in ledgers, between an approval's issuance observation and its commitment — the issuance observation is the attested provider record of COV-ENV-08, the age comparison is inclusive, and freshness of the commitment observation follows COV-POL-23 |
| 17 | `signature_mode` | enum | as §8 field 12; the v0.3 profile value is `regular-key` |
| 18 | `signing_authority_digest` | digest | the authorized signing configuration, as in §14's manifest |

**COV-POL-20 — Identity.** The policy's identity is the
triple (identifier, version, digest) of §17; the digest
input (COV-POL-21) is the canonical body bytes of this
annex, hashed with SHA-256 — the version and the
predecessor digest are inside the body, so the digest
binds the lineage, not merely the restriction content.

**COV-POL-22 — Time and conflict handling.** Time in a
policy is ledger time: expiries and ages are stated in
validated ledger indices, equality at an expiry refuses
(COV-POL-12), and an observation's value, source, and
ledger index are recorded with every decision that rests
on it (COV-POL-17). Conflicts are deterministic: a
contradiction *inside* one artifact (an inverted range, a
per-operation bound above its cumulative bound, a tag set
inconsistent with its mode) refuses the artifact; a
difference *between* artifacts is resolved by intersection
(COV-POL-18) — every applicable restriction holds, and the
effective bound on any dimension is the most restrictive
stated bound.

**Worked examples (deterministic).** Example **P-EX-1** is
the §16.4 demonstration policy in canonical form (586
bytes; SHA-256
`0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f`):

```
COVPOL1
policy_id=policy-1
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
signing_authority_digest=6294ff74af475b14d57100fa2d1eeca9e05c542654279c05880828c15aa8e8c6
```

Example **P-EX-2** is the intersection rule at work, on
P-EX-1 with a mandate whose cumulative principal allowance
is 3,000,000 drops and nothing yet consumed. The decisions
are determined by COV-POL-18 and §8 alone:

| Case | Facts | Decision |
|---|---|---|
| 1 | Approval binds 1,500,000 drops; transaction amount 1,500,000; fee 12 ≤ approval `fee_cap` 100 | Eligible — policy per-op (2,000,000), mandate cumulative (3,000,000), and the approval's own amount all hold |
| 2 | Approval binds 2,500,000 drops; transaction amount 2,500,000 | **Refuse** — the policy's per-operation bound (2,000,000) refuses however the mandate and approval read |
| 3 | A first operation consumed 2,000,000; a second approval binds 1,500,000 | **Refuse** — the mandate's cumulative bound leaves 1,000,000; the approval's amount exceeds the remaining authority, and no artifact's larger figure enlarges it |
| 4 | Approval binds 1,500,000; the presented transaction's amount is 1,500,001 | **Refuse** — the transaction is not the approved transaction (COV-I02); the amount mismatch is a digest mismatch |

*End of specification v0.3 (draft — not accepted; G0-15
acceptance of this revision pending Mike's word).*
