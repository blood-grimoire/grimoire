# Blood Covenant — Framework Specification v0.1

**Status:** DRAFT for GATE-0 closure review. **Not accepted.**
Acceptance is GATE-0 item G0-15 — Mike's, on this exact
revision — and has not been given. **Nothing in this
document authorizes implementation.** The implementation
hold stands: no framework runtime, no signing service, no
new execution-capable integration, no new MCP
authorizations, no mainnet activity of any kind.

**Authority and basis:** drafted under Mike's adoption
ruling of 2026-12-27 ("adopt and spec green light") of
Astra's GATE-0 review
([ASTRA-COVENANT-GATE-0-REVIEW-2026-12-27.md](ASTRA-COVENANT-GATE-0-REVIEW-2026-12-27.md);
adoption record
[ASTRA-COVENANT-GATE-0-ADOPTION-2026-12-27.md](ASTRA-COVENANT-GATE-0-ADOPTION-2026-12-27.md)).
The requirements basis is
[COVENANT-FRAMEWORK-REQUIREMENTS-2026-12-25.md](COVENANT-FRAMEWORK-REQUIREMENTS-2026-12-25.md);
the lifecycle evidence is the Blood Tribunal's mandate
lifecycle case (P5 bounded approval binding, P6 mandate
lifecycle) as refined 2026-12-27 (blood-tribunal,
`lifecycle-models/REFINEMENT-2026-12-27.md`). Where this
specification and an earlier record disagree, this
specification governs the framework design and the earlier
record stands as history.

**Reading rules.** "Must" and "must not" are normative.
Every normative requirement carries a stable identifier:
`COV-I01..I10` are the invariants (§2); section requirements
are `COV-<SEC>-<nn>` with SEC = PUR, SEC, ATH, ARC, MAN,
POL, TXN, ENV, SGN, ACN, SET, REV, PER, EXE, EVD, ACP, VER.
Acceptance groups are the SUB cases and `COV-A01..A24`
(§16). Model gaps are `COV-G01..G03`. The research
requirement is `COV-R01`. Unresolved decisions live only in
the open-questions register (Annex A), each with its
authority-refusing default; **this specification contains
no unresolved decision that could expand execution
authority.**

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

**COV-PUR-02.** Version 0.1 is a specification for a
restricted first profile (§6): one test network, native
payments only, one source account, an explicit destination
set, authenticated single-use approvals, delegation
disabled. Everything outside the profile is refused, not
deferred to implementation discretion.

**COV-PUR-03.** Out of scope for v0.1: issued assets,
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
approval.* (Model: COV-S04 in part. Amended SUB-04.)

**COV-I03 — One execution per approval.** *A single-use
approval produces at most one signing commitment. A consumed
approval never authorizes again, under restart, recovery,
replay, or relabeling.* (Model: COV-S08, COV-S07.)

**COV-I04 — Allowance bound.** *Reserved plus consumed
authority never exceeds the mandate's allowances — per
operation and cumulative, for principal and for fees
separately. Reservations are established atomically with
the authorization decision; concurrent requests cannot
jointly exceed a bound.* (Model: COV-S02, COV-S03.)

**COV-I05 — No self-expansion.** *The principal cannot
create authority it was not granted: no policy amendment,
no allowance increase, no destination addition, no approval
of its own elevation, no delegation beyond the parent grant.
Delegation is disabled in the v0.1 profile regardless of
what a policy states.* (Model: COV-S09; version-binding
aspects in §17.)

**COV-I06 — Revocation, expiry, and stop.** *Revocation,
expiry, kill, and emergency stop prevent new signing
commitments from the moment each takes durable effect. A
durably accepted emergency-stop request blocks new signing
authorizations immediately, before administrative
completion (COV-G02). Work already committed remains
accounted until its outcome resolves. No provision of this
specification promises that revocation can recall a
signature that has already escaped custody.* (Model:
COV-S06, COV-L01, as refined.)

**COV-I07 — Unknown outcomes.** *An unresolved outcome never
restores authority and never releases its reservation.
Authority is restored only by reconciliation evidence
defined in §11. Restoring unused economic allowance and
restoring permission to execute are separate decisions
(COV-G03): an approval that crossed the signing commitment
boundary remains consumed even when its expenditure is later
restored.* (Model: COV-S07 in part, COV-L02, as refined.)

**COV-I08 — Restart and recovery.** *Restart and recovery
never recreate spent or reserved authority, never resurrect
a consumed or spent approval, and never resolve an uncertain
outcome without evidence. Recovery reconstructs state from
the durable record and reconciles against the ledger before
any new authorization is granted.* (Model: COV-L03 in
part; persistence mechanics in §13.)

**COV-I09 — Network and identity binding.** *The network,
the source account, and the signing identity are bound at
mandate creation, in the policy, in the approval, and at
the signing boundary, and must agree at every step.
Cross-network replay of any artifact — mandate, policy,
approval, or transaction — is refused.* (Model: COV-S10 is
not expressible in the finite model; this invariant is
framework-only, with COV-S05 carrying its policy-version
part. §7 and §9 carry the mechanism.)

**COV-I10 — Evidence.** *Every authorization decision —
grant or refusal — produces a protected evidence record
identifying the policy (identifier and digest), the mandate
(digest), the approval, the executable identity, and the
outcome, sufficient for an independent verifier to
reconstruct the authority history without trusting the
operator's live systems.* (§15.)

**COV-R01 — Information-flow boundaries (narrow v0.1
obligations).** (a) The v0.1 demonstration and profile
exclude confidential inputs. (b) Transaction memos are
prohibited in the v0.1 profile (§7). (c) Secrets never
enter approval artifacts, receipts, or evidence records.
(d) Refusal messages disclose only the refusal class and
the requirement identifier that failed — never policy
contents, balances beyond the request's own figures, or
key material. (e) The signer is isolated from agent context
not necessary to the signing decision. General
information-flow analysis is a later research program and
does not expand v0.1.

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
v0.1, so no worker may act except as the principal itself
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
coordinator's committed authorization.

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
across versions of the same mandate lineage.

## 6. Policy specification

### 6.1 The first profile (normative scope)

| Dimension | v0.1 profile |
|---|---|
| Network | one explicitly selected test network per mandate (register OQ-11) |
| Transaction type | native Payment only |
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
    behavior — v0.1: allowances do not reset; they are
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

## 7. Transaction representation

**COV-TXN-01.** The framework represents a transaction in
exactly one canonical form: the network's canonical binary
encoding of the finalized transaction, produced by the
trusted codec (§14). The approval (§8), the policy
evaluation (§6), and the signature all bind to this exact
representation and to its digest.

**COV-TXN-02.** Only the v0.1 profile's transaction shape is
representable: a native Payment with the fields the profile
defines. A transaction carrying any additional field, flag,
or feature is unrepresentable and refused — the framework
never signs a superset of what was evaluated.

**COV-TXN-03.** The finalized transaction is finalized
before approval: fee, sequence or ticket, last-ledger bound,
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
(COV-I09).

## 8. Approval envelope

The envelope is the approver's authenticated, transaction-
bound approval. It has **sixteen logical fields**, in this
fixed order:

| # | Field | Content |
|---|---|---|
| 1 | `principal_id` | the principal the approval is issued to |
| 2 | `mandate_id` | mandate identifier |
| 3 | `mandate_digest` | digest of the exact mandate version |
| 4 | `policy_id` | policy identifier |
| 5 | `policy_digest` | digest of the exact policy version |
| 6 | `audience` | the signing boundary / service the approval is addressed to |
| 7 | `purpose` | the declared purpose class of this execution |
| 8 | `tx_id` | digest of the exact finalized transaction (§7) |
| 9 | `network` | the one permitted network |
| 10 | `source` | source account, canonical encoding |
| 11 | `signing_authority_digest` | digest identifying the authorized signing configuration |
| 12 | `amount` | authorized amount, native drops, exact integer |
| 13 | `fee_cap` | maximum fee this approval authorizes, drops |
| 14 | `expiry` | ledger-based expiry of the approval itself |
| 15 | `nonce` | single-use value, never repeated under a mandate |
| 16 | `approver` | approver identity — **a claim until the boundary authenticates it** (COV-ENV-04) |

**Conditional fields** (present only when their condition
holds; absence is meaningful and never defaults open):
`not_before` (future-dated approvals — unused in v0.1,
register OQ-04); `approval_rule_digest` (multi-approver or
threshold rules — unused in v0.1, OQ-02);
`delegation_chain_digest` (delegation — disabled in v0.1);
`semantic_profile` (multiple interpretation profiles);
`execution_constraints` (external restrictions). A
conditional value may instead be incorporated into the
policy or mandate digest **only if** the boundary resolves
it unambiguously from that digest; authoritative
information is never duplicated without a defined
disagreement rule, and any disagreement is a refusal.

**COV-ENV-01 — Encoding.** The envelope's authenticated
representation defines: exact field order; required fields;
type and length restrictions per field; canonical account
encoding; integer representation and units; identifier
normalization; maximum artifact size (v0.1 profile value:
4,096 bytes — register OQ-12); duplicate-field rejection;
unknown-field rejection; unsupported-version treatment
(refuse). Lengths must be representable in the encoding
before encoding begins — a field whose length the encoding
cannot represent is refused at construction, never
truncated. (The Tribunal's property constructor used
two-byte lengths as a laboratory device; **the laboratory
constructor must not become the framework parser** without
this validation.)

**COV-ENV-02 — Binding primitive.** Blood Oath (or its
successor) binds the approver's credential to the exact
envelope representation. The binding primitive is not an
authentication service: it proves a credential was applied
to this representation, and nothing about who the approver
is.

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

## 9. Signing boundary

**COV-SGN-01 — The commitment point.** Signing is a
two-phase act with a defined point of no return:

1. **Reservation.** The coordinator atomically establishes
   the reservation against the mandate's allowances
   (COV-I04). A reservation alone grants **no** permission
   to sign, and grants none after a stop takes effect.
2. **Final authority check.** Immediately before signing,
   the boundary re-authenticates the principal and the
   approval, re-verifies the exact finalized transaction
   against the current mandate and policy (including policy
   digest currency, §17), confirms network and signing
   identity, and confirms no revocation, expiry, kill, or
   stop has taken durable effect.
3. **Durable authorization commit.** The boundary records
   the authorization durably. The durable commit and the
   final check have a defined atomic ordering: a stop (or
   revocation, expiry, kill) whose durable effect precedes
   the commit prevents the signature; one that follows it
   does not recall it, and the committed work remains
   accounted until its outcome resolves (COV-I06).
4. **Crossing.** Once the signature is produced, the
   approval has crossed the signing commitment boundary: it
   is consumed for permission purposes regardless of the
   transaction's later fate (COV-G03, §10–§11).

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
no offline or degraded signing mode in v0.1.

**COV-SGN-04.** Cancellation: before the durable commit, the
approver or operator may cancel a reservation; cancellation
releases the reservation and voids the approval. After the
commit, cancellation is impossible; the outcome is resolved
only through settlement and reconciliation (§11).

## 10. Authority accounting

**COV-ACN-01 — Five categories.** Authority accounting
tracks five separate categories per mandate, in exact
integer drops: **reserved principal**, **consumed
principal**, **reserved fees**, **consumed fees**, and
**unresolved expenditure**. No category is ever netted
against another in the records; a display may sum them only
by naming the sum as derived.

**COV-ACN-02.** A reservation moves amount from available
authority into reserved principal, and the approval's fee
cap into reserved fees, atomically with the authorization
decision (COV-I04). A successful settlement moves reserved
principal to consumed principal and the actual fee to
consumed fees, releasing any unused fee reservation.

**COV-ACN-03 — Failed transactions still cost.** A
transaction that fails on the ledger can consume a fee and
a sequence (`tec`-class outcomes). A failed transaction
therefore does **not** imply zero expenditure: on validated
failure evidence, the fee moves to consumed fees; the
principal reservation is treated under COV-G03 — released
if the failure is proven to precede the signing crossing,
retained as unresolved until reconciliation if it does not
(§11).

**COV-ACN-04 — The COV-G03 split.** Restoring unused
economic allowance and restoring permission to execute are
separate decisions, taken separately, recorded separately:
(a) expenditure restoration follows the settlement evidence
of §11; (b) permission restoration never happens for an
approval that crossed the signing commitment boundary — a
retry requires a fresh approval. A confirmed pre-signing
refusal (the boundary refused before any commitment)
releases both the reservation and the approval back to
issued, because nothing was ever committed.

**COV-ACN-05.** Accounting survives amendment and restart:
consumed totals are monotone within a mandate lineage, and
no operation — amendment, rollback, recovery, key rotation —
decreases a consumed total (§17).

## 11. Settlement

**COV-SET-01.** Settlement is established from ledger
evidence, never from submission receipts: the transaction's
validated presence in a closed ledger, its result code, and
— where delivered value is relevant — the **delivered
amount**, which is mandatory evidence for any claim about
value moved. A submission acknowledgment is not settlement.

**COV-SET-02.** Each committed authorization resolves into
exactly one settlement state: *settled-success* (consume
exactly once, COV-I03), *settled-failed* (fee accounting per
COV-ACN-03; principal per COV-G03), or *unresolved*
(reservation retained; COV-I07). Missing or contradictory
settlement evidence leaves the state unresolved — never
guessed (COV-A16).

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
refined on 2026-12-27 to the stronger semantics, and the
refinement record is part of this specification's basis.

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
totals (§10), and the evidence record (§15). An effect that
is not yet durable does not exist for authorization
purposes; a component that cannot reach the durable store
refuses (COV-SGN-03).

**COV-PER-02 — Lifecycle.** The durable lifecycle of an
approval is: *issued → reserved → (committed) → consumed /
spent / released*, with *stale* on policy supersession and
*unresolved* as the standing state of any committed work
whose settlement evidence is incomplete. Every transition
is recorded with its cause. (Model counterpart: the refined
lifecycle model, REFINEMENT-2026-12-27.)

**COV-PER-03 — Recovery.** After any crash or restart, the
framework reconstructs state solely from the durable record,
then reconciles against the ledger, and only then resumes
granting. The last durable transition of every in-flight
approval determines its permitted recovery operations
(SUB-13 as amended): a reserved-but-uncommitted approval may
be cancelled or re-presented; a committed approval may only
be reconciled; an unresolved approval stays reserved. A
recovery that recreates a consumed or spent approval is a
refusal-class defect (COV-A22, COV-I08).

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
manifest**); the release configuration digest; and the
recovery/rollback identity.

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
GATE-0 closure and Mike's word.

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
| COV-A19 | Delegation beyond the parent grant | Refuse (delegation disabled in v0.1 regardless) |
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
canonical encoding; any byte change is a new digest);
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
| OQ-02 | Multi-approver / threshold approval rules? | Not in v0.1. Single authenticated approver; `approval_rule_digest` unused. |
| OQ-03 | Delegation chains? | Disabled (ruled). Any enabling decision is Mike's, in a new revision. |
| OQ-04 | Future-dated approvals (`not_before`)? | Not supported in v0.1; an approval is effective on authentication and expires at its `expiry`. |
| OQ-05 | Behavior when the audit/evidence anchor is unavailable? | No new signing commitments until anchoring resumes (COV-A21). |
| OQ-06 | Transaction memos? | Prohibited in v0.1 (COV-R01). |
| OQ-07 | Who pays fees — may a third party fund fees? | Fees are drawn under the mandate's own fee allowance from the source account. No third-party fee payment. |
| OQ-08 | Session lifetimes for framework services (COV-G01 controls)? | No standing sessions in v0.1: each authorization is decided on presented artifacts. Any session mechanism an implementation introduces must carry a recorded bound; an unrecorded bound is a refusal. |
| OQ-09 | Policy rollback to earlier content? | Only as a new amendment under COV-VER-01(6); silent restore is refused. |
| OQ-10 | Clock source for expiry decisions? | The target network's ledger time as observed by the boundary at decision time; an unavailable or internally inconsistent observation is a refusal. |
| OQ-11 | Which test network is the v0.1 profile's network? | The XRPL testnet (altnet) used by the court's existing testnet work. Naming a different network is a profile amendment. |
| OQ-12 | Maximum envelope artifact size? | 4,096 bytes for the v0.1 profile (COV-ENV-01). A larger cap is a profile amendment. |
| OQ-13 | Demonstration fee allowance figures? | The demonstration mandate must state per-operation and cumulative fee caps explicitly; unstated means refused. No figure is inherited from any other system. |

No other unresolved decisions are known at this revision.
A question discovered during closure review enters this
register with a refusing default before implementation
begins; **implementation begins only when the register
contains zero unresolved decisions that could expand
execution authority — the state this revision is drafted
to be in.**

## Annex B — GATE-0 traceability

| Item | Requirement | Answered in | What remains |
|---|---|---|---|
| G0-01 | Consolidated normative specification | This document | G0-15 acceptance |
| G0-02 | Component and trust-boundary diagram | §4 | Closure review |
| G0-03 | Explicit first implementation profile | §6.1 | Closure review |
| G0-04 | Principal / approver / operator / signer authority matrix | §3 | Closure review |
| G0-05 | Exact approval artifact specification and fixtures | §8, §16.3 | Closure review |
| G0-06 | Deterministic policy schema and interpretation rules | §6.2, §8 (envelope encoding) | Closure review |
| G0-07 | Signing commitment and cancellation semantics | §9, §12 | Closure review |
| G0-08 | Durable lifecycle and failure-recovery specification | §13; tribunal REFINEMENT-2026-12-27 | Closure review |
| G0-09 | Economic accounting and settlement semantics | §10, §11 | Closure review |
| G0-10 | Executable and configuration trust specification | §14 | Closure review |
| G0-11 | COV traceability incl. S05 + S10 | §2 mapping; §17 (S05); §7/§9 (S10) | Closure review |
| G0-12 | Acceptance matrix (SUB ×10 + COV-A ×24) | §16.1–16.2 (34 groups), §16.3 fixtures | Closure review |
| G0-13 | Updated lifecycle model or explicit refinement record | blood-tribunal REFINEMENT-2026-12-27 (model updated, both forms) | Closure review |
| G0-14 | Artifact versioning, evidence, independent verification contract | §15, §17 | Closure review |
| G0-15 | Human acceptance of the exact specification revision | — | **PENDING — Mike's** |

*End of specification v0.1 (draft for closure review).*
