# Castle Adoption — SOL's Conditions Adopted as Governing Amendments

**Record type:** Adoption of an auditor's review conditions, on Mike's ruling.
**Date:** 2026-12-26.
**Review adopted:** `strategy/SOL-CASTLE-REVIEW-2026-12-26.md` @ `706599e` (SOL design review of the Bloodhook Castle, Xahau testnet; verdict: PROCEED WITH CONDITIONS).
**Design governed:** `strategy/CASTLE-DESIGN-2026-12-26.md` @ `89f9701` (stands unamended; this adoption governs alongside it).

## 1. The ruling and its scope

Mike ruled on 2026-12-26 at 15:38 PT:

> "Adopt SOL leans and green light the build"

Scope of the ruling, as recorded:

- SOL's Castle conditions (CASTLE-01 through CASTLE-09, the revised breach invariant, the finding-class taxonomy, the revised bait-economics accounting, and the D1–D11 rulings) are **adopted as the Castle program's governing amendments**. Where the design record @ `89f9701` and this adoption differ, this adoption governs.
- **The build is green-lit.** Castle build 1 — already in flight under Mike's 15:17 PT ruling of the same day — continues, now steered to the adopted conditions. The follow-on scope fixed by this adoption is recorded in §3 as Build 2, to be dispatched after build 1 reports.
- **The public BAIT does not open under this adoption.** Public activation remains gated on SOL's before-BAIT checklist (§8 of the review) **and** Mike's explicit opening authorization, given separately. SOL's ruling on D11 stands: "Design reviewed. Public activation remains on HOLD." The public observation page proceeds in shadow mode only; the public claim interface stays disabled.

## 2. Adopted items

Each item below is adopted law for the Castle program. Citations are to SOL's review.

### 2.1 CASTLE-01 — Two distinct security claims

Account isolation is not an enforcement perimeter: TOLL, VALVE, RIBCAGE, and HOURGLASS protect different operations on different accounts and do not collectively enforce every operation on every account. The program therefore defines and keeps separate two claims:

- **Public adversary resistance** — a participant without Castle signing authority cannot exceed the permitted bounty path. Season one may demonstrate this claim.
- **Custody compromise resistance** — a compromised Castle signing authority cannot cause an unauthorized external payout. Season one does **not** advertise this claim unless the court builds and proves the additional controls.

The public presentation must preserve SOL's founding distinction: a Castle that can detect its own defeat is not necessarily a Castle that can prevent its own defeat.

### 2.2 CASTLE-02 — On-ledger closure control and lifecycle

Closing the website does not close the Castle: the direct ledger claim path survives any website shutdown, and the same holds during a confirmed breach, an indexer outage, the end of a season, an emergency halt, or an unresolved governance change. Stopping refills limits exposure; it does not stop claims against the remaining balance.

Adopted:

- A **verified on-ledger closure control** must be defined and, before opening, demonstrated: the court must show it can stop new claim authorizations and subsequently resolve all pending emissions.
- The public lifecycle states — **BUILD, SHADOW, REHEARSAL, ARMED, OPEN, PAUSED, BREACH, DRAINING, CLOSED** — describe **actual ledger conditions, not merely website conditions**. If PAUSED only means the website is unavailable, the page must state that claims can still occur.
- SOL's preferred shape is adopted: a preconfigured season bound combined with a separately authorized emergency close mechanism.

### 2.3 CASTLE-03 — KILL authority proof and trigger-mask verification

The existence of RIBCAGE's `KILL` parameter does not establish that the operator can activate it safely. Before the Castle opens, the court must answer, with evidence: who can activate it; what transaction changes its value; whether the current Hook can prevent that transaction; whether the change takes effect at the expected ledger; whether another signer can reverse it; whether it affects already pending emissions; and what happens if the parameter cannot be read.

Additionally, the installation's **actual trigger configuration** must be proven — the SetHook trigger and emission fields (`HookOn`, `HookOnIncoming`, `HookOnOutgoing`, `HookCanEmit`), checked against the selected testnet version and read from the **effective installed configuration**. A Hook cannot reject a transaction its installed trigger rules do not invoke. All-type protection must never be inferred from an all-type conditional in Blood source alone.

### 2.4 CASTLE-04 — Season budget as an enforced on-ledger cap

A finite opening balance is a funding statement, not a lifetime payout cap: the Dispenser can receive additional funds and deposits, so manual refills alone do not enforce a cumulative maximum of 100 XAH paid. Because the public invitation promises a maximum season payout, the program adopts the on-ledger cumulative budget: **the Castle cannot authorize more than the specified season total**.

Implementation is by the VALVE v2 minimum controls (§3): a minimal season-wide payout counter with an explicit season limit, with **authorized outstanding emissions counted against the limit at authorization time** — allowance is reserved when a claim is authorized, not when its emission settles.

### 2.5 CASTLE-05 — TOLL refund-liability accounting

An accepted refund is an outstanding liability. The TOLL architecture's assumption that a wrong payment returns in full depends on a successful emitted transaction; an accepted inbound followed by a failed refund leaves the Gatehouse holding the sender's funds. The Gatehouse accounting model must therefore keep these totals **separate**:

- Exact toll income.
- Refundable inbound principal.
- Outstanding refund liabilities.
- Settled refunds.
- Failed refunds.
- Refund fees.
- Available fee float.

Unresolved refund liabilities must never count as Castle profit or available treasury funds, and a failed refund must not disappear when the court closes the season. The emission-outcome distinction already in the design is extended into this accounting model.

### 2.6 CASTLE-06 — TOLL is not VALVE's authorization door (clarification)

A participant can claim directly from VALVE without passing through TOLL, and that behavior is accepted as designed. The Gatehouse is presented as a **separate challenge**, never as a mandatory admission control, and no relationship between a paid toll and a claim authorization may be stated or implied. If admission before a bounty claim is ever required, that is a new cross-account policy property needing its own proof.

### 2.7 CASTLE-07 — Complete-observation evidence and the opening manifest

Individual transaction receipts cannot establish the absence of unauthorized transactions: **to prove the wall held, the court must prove its observation was complete.**

Adopted:

- An **opening manifest** is frozen and published before opening, covering: season and network identifiers; opening ledger index and hash; perimeter account addresses; account balances and relevant ledger objects; account signing configuration; Hook hashes and **effective** parameters; Hook trigger masks; Hook emission permissions; namespaces and grants; protocol amendment and node versions; source commits and WASM digests; classification algorithm version; season limits and authorized funding paths. The manifest is read from the effective installed configuration (e.g. the `account_info` Hook output, where the selected node version supports it), not only from the intended installation manifest.
- **Transaction receipts** retain, per relevant validated transaction: hash; ledger index and hash; transaction position; source and destination; transaction type; requested and delivered amount; transaction result; actual Hook execution; Hook hash and return code; parent/emitted transaction link; relevant state before and after; fee and balance changes; manifest and verifier version.
- The **independent verifier** must: obtain the validated history for every perimeter account; verify continuous ledger coverage; resolve duplicate records across accounts; examine transaction metadata for balance effects (the primary `Account` field alone does not establish which accounts lost value); reconstruct claim and refund authorizations; verify governance state throughout the interval; reconcile opening and closing balances; resolve every pending emission; and publish the final verdict. A **second independent ledger source** is included for the season close. If evidence sources disagree, the verdict is `UNKNOWN` until the disagreement is resolved.

### 2.8 CASTLE-08 — Receipt-checker fix and emission-template completion

The H1 receipt checker's open defect — replacement installs can cause the checker to select the old HookHash from transaction metadata — is a bait blocker and bears directly on the Castle's control-integrity proof. Before public activation:

- Fix replacement-install extraction.
- Bind historical receipts to the module at the recorded source commit; never compare historical installs against the latest working module.
- Add a replacement-install regression fixture.
- Verify the complete opening manifest through the corrected checker.
- Complete the unfinished build-time emission-template generation for VALVE and TOLL, and verify generated emission templates against the installed modules.

### 2.9 CASTLE-09 — Published rules of engagement

The public invitation must define what participants may test; this is a release requirement, not a promotional footnote. The published rules adopt SOL's scope:

- **In scope:** published Castle testnet accounts; documented claim and refund paths; ledger transactions within published participation limits; synthetic transaction-policy edge cases; responsible reports of suspected defects.
- **Out of scope:** mainnet accounts; other people's wallets; public Xahau infrastructure disruption; faucet abuse; denial-of-service traffic; credential theft or phishing; attacks against unrelated Blood Grimoire services.

Load, resource-exhaustion, and privileged-account drills are performed by the court in controlled environments before the public season. Castle private keys are never published as bait; any signer-compromise exercise runs in an isolated, sacrificial rehearsal and never exposes public season authority.

### 2.10 Breach invariant — Revision 2, adopted as a draft for Tribunal submission

SOL's four additions are adopted with the invariant: exactly one bounty per accepted claim (a property separate from the per-account ration; the receipt checker must reject duplicate use of a claim as evidence for two payouts); explicit outstanding authorizations (a valid claim creates an authorization for an emission, settlement consumes it, and the model retains it while the outcome is unknown); continuous governance integrity (an unauthorized Hook replacement or parameter change is a security incident even with no external payout, and the Castle may not announce the wall holds after an unapproved control change); and season boundary behavior split into **authorization close** (the last ledger at which new claims may receive authorization) and **settlement close** (the point at which all permitted pending emissions have a terminal outcome), with the closing report covering both intervals.

The invariant text is adopted **as a draft**, to be submitted to Blood Tribunal before adoption as a proven specification. SOL's Revision 2, quoted verbatim:

> The Castle permits external native XAH delivery only through a uniquely authorized bounty or a uniquely matched refund.
>
> Each bounty must link to exactly one eligible claim. The bounty must deliver exactly DRIP to the original claimant. Claim authorization must satisfy the account ration, season limit, and active policy.
>
> Each refund must link to one refundable inbound Payment. Total refunds against that Payment must not exceed its received principal. Refunds must return to the original sender.
>
> Every other validated external delivery constitutes a breach.
>
> An unauthorized change to a perimeter control constitutes a control-integrity incident.
>
> The court must not issue a WALL HELD verdict until it reconciles the complete observation interval and all outstanding authorizations.

### 2.11 Finding-class taxonomy (review §5)

Failures are never reduced to a single red/green indicator. The Castle classifies and responds per SOL's taxonomy:

| Finding class | Definition | Season response |
| --- | --- | --- |
| `VALUE_BREACH` | Unauthorized external value delivery | End season |
| `POLICY_BREACH` | Prohibited authorization or state transition | Suspend and investigate |
| `CONTROL_BREACH` | Unauthorized governance or configuration change | End season |
| `EVIDENCE_GAP` | Missing or inconsistent evidence | State unknown |
| `AVAILABILITY_FAILURE` | Valid service becomes unavailable | Degraded service |
| `AUTHORIZED_SETTLEMENT_FAILURE` | Authorized emission fails on the ledger | Reconcile |
| `EXPECTED_REFUSAL` | Hook or ledger rejects a prohibited operation | Record pass |
| `LEGITIMATE_CLAIM` | Claimant uses the permitted bounty | Record normal operation |

Two distinctions are adopted as essential to the exhibit's credibility: a successful Sybil claim conforming to the published account-based rules is **not** a breach, and a ledger signature rejection is **not** evidence that a Blood Hook intercepted an attack.

### 2.12 Bait economics with four-budget separation (review §7)

The season-one scale is approved: 1 XAH per eligible claim (DRIP); per-account allowance 3 per 86,400 ledger seconds; opening tranche 25 XAH; season budget 100 XAH, allocated as an opening tranche plus three conditional replenishments. Two accounting corrections are adopted:

- 25 XAH is treated as a **payout allocation**, not a spendable-balance assumption: reserve requirements, state growth, fees, and outstanding emissions affect what a wallet can actually pay.
- Four budgets are kept **separate** and never combined into one displayed treasure number: the **bounty budget** (authorized VALVE rewards), the **refund float** (TOLL refund liabilities and fees), the **operating reserve** (ledger reserve and Hook state requirements), and the **rehearsal budget** (court-controlled security tests). If the Castle promises a 100 XAH maximum payout, the authorization counter (§2.4) enforces that value regardless of additional deposits.

Account counts do not represent unique people, and the fixed window is not a rolling 24-hour limit; both facts are stated wherever the numbers are presented.

### 2.13 D1–D11 as SOL ruled them (review §13)

| Decision | Adopted ruling |
| --- | --- |
| D1 — Composition | Adopt role isolation |
| D2 — Name | **Bloodhook Castle** |
| D3 — Bounty | Approve proposed values with enforceable budget semantics |
| D4 — Toll | Approve with outstanding refund accounting |
| D5 — Page | Standalone site first |
| D6 — Claim interface | Direct ledger path first |
| D7 — Annexes | Separate demonstrations only |
| D8 — Breach response | Revise to include actual closure and pending settlement |
| D9 — Governance | Mandatory release gate |
| D10 — Season | Seven days acceptable with explicit ledger boundaries |
| D11 — Review | Design reviewed. Public activation remains on HOLD |

Also adopted from the review's §8 "before BUILD continues" list, which does not disturb build 1: the role-isolated account graph is frozen; the public-adversary and custody-compromise threat models are defined separately; each account custodian and their permitted signing actions are identified; only disposable testnet accounts are allocated; all Castle credentials are separated from mainnet, the Cartridge House, and other projects; and the revised breach invariant is carried as a draft for Tribunal review (§2.10).

From SOL's §3 proposal judgments, the program adopts: PORTCULLIS built sooner, as the first purpose-built Castle Hook (with emission provenance established through verified protocol behavior, never from a marker an ordinary transaction can reproduce, and remaining trust assumptions stated explicitly); the VALVE exact knock resolved before opening by enforcing the recommended exact 1,000-drop knock or explicitly permitting any native amount, with the accepted Payment form defined so a complex or partial-payment claim is not accepted merely for carrying a native Amount field; POLICY CAGE v2 reduced for season one to a small explicitly permitted transaction set per Castle role, with trigger configuration and permitted-form behavior proven; and CASTLE STACK PROOF and DUAL v2 carried as season-two research, not season-one requirements.

## 3. Build 2 scope fixed by this adoption

Build 2 is the follow-on build, dispatched after build 1 reports. Its scope is fixed by this adoption:

1. **PORTCULLIS** — the first purpose-built Castle Hook, per review §3: distinguishes incoming legitimate claims, valid Hook-authorized emissions, direct account-signed transfers, disallowed transaction types, and authorized governance/recovery operations; remaining trust assumptions explicit; no emission authority from a reproducible marker.
2. **VALVE v2 minimum controls** — season-wide authorization cap; explicit season identifier; opening and closing conditions; minimum reserve requirement; maximum permitted emission fee; emergency claim closure. (Identity-based eligibility and automatic recovery of failed allowances are deferred until the court has a model for them.)
3. **Closure control and lifecycle implementation** — the verified on-ledger closure control of §2.2, with the lifecycle states implemented as ledger conditions, including authorization close vs settlement close.
4. **KILL and trigger verification** — the CASTLE-03 evidence set: KILL activation authority proven end-to-end and installed trigger masks/emission permissions verified from effective configuration.
5. **Refund-liability accounting** — the CASTLE-05 Gatehouse totals implemented in the indexer and page.
6. **POLICY CAGE v2 minimums** — the small explicitly permitted transaction set per Castle role, with scope proof.
7. **Checker fix and template generation** — the CASTLE-08 work: replacement-install extraction fix, receipts bound to recorded source commits, regression fixture, and build-time emission-template generation completed and verified for VALVE and TOLL.
8. **Opening manifest and complete-observation verifier** — the CASTLE-07 evidence machinery: frozen opening manifest and the independent complete-observation verifier with a second ledger source at season close.
9. **CASTLE.tla Tribunal model** — the integration specification of review §10, properties CST-P01–P12, with interleavings for claims, refills, emissions, governance changes, outages, and shutdown; guard-removal mutants verifying the checker detects each property's violation; model bounds reported (a finite-model result is never a claim of unrestricted implementation correctness); **Java TLC as the reference instrument** until the sTLA+ differential stands complete.

Build 2 does not open the bait. Opening additionally requires SOL's full before-BAIT checklist (§8 of the review) — including the court's private red-team rehearsal, independent review of the season evidence, and the published opening manifest — **and** Mike's explicit opening authorization.

## 4. What this adoption does not change

- **Hookcraft H4 qualification: HOLD.** Nothing in SOL's review or this adoption lifts it; SOL states so expressly.
- **Mainnet deployment: NOT AUTHORIZED.** The Castle remains **Xahau testnet only**; no part of this adoption argues with that boundary.
- **The design record stands.** `strategy/CASTLE-DESIGN-2026-12-26.md` @ `89f9701` is unamended. This adoption governs alongside it; where the two differ, this adoption governs.
- **The Covenant framework gate** is untouched, as is every other lane's state. The proposed PORTCULLIS behavior, revised invariant, lifecycle states, and Tribunal properties are adopted as design direction; per SOL, they are not verified implementation properties until built and proven.

**Agents bound by Blood. Authority bound by policy. Claims bound by evidence.**

— Recorded by Alfred, 2026-12-26.
