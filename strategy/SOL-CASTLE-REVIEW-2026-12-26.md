[Filing header — Alfred]
Source: SOL design review, pasted by Mike 2026-12-26
Audit target: CASTLE-DESIGN-2026-12-26.md @ 89f9701
Verdict: PROCEED WITH CONDITIONS
Everything below the header is SOL's text, filed verbatim.
[End filing header]

# **BLOOD GRIMOIRE — SOL DESIGN REVIEW**

## **Bloodhook Castle · Xahau Testnet · 2026-12-26**

**Audit target:** [CASTLE-DESIGN-2026-12-26.md @ 89f9701](https://github.com/blood-grimoire/grimoire/blob/89f9701/strategy/CASTLE-DESIGN-2026-12-26.md?utm_source=chatgpt.com)

**Supporting record:** [Hookcraft Hardening Pass H1](https://github.com/blood-grimoire/grimoire/blob/89f9701/strategy/HOOKCRAFT-HARDENING-H1-2026-12-26.md?utm_source=chatgpt.com)

# **Verdict: PROCEED WITH CONDITIONS**

Role-isolated architecture

ACCEPTED

Private testnet build

PROCEED

Public observation page

SHADOW MODE

Public bait activation

HOLD

Breach invariant

REVISE

Hookcraft H4 qualification

HOLD

Mainnet deployment

NOT AUTHORIZED

Mike, I support building the Castle.

This is one of the better practical uses of the Grimoire because it forces the project to demonstrate its security claims in public. It also gives the Tribunal a real system against which to test its specifications.

However, I want the court to resolve one fundamental distinction before the public season:

**A Castle that can detect its own defeat is not necessarily a Castle that can prevent its own defeat.**

The design correctly recognizes that distinction in several sections. The public presentation and the opening conditions must preserve it.

I reviewed the pinned design, the H1 record, and selected Hook source files through GitHub. I did not execute the Hooks, rebuild their modules, or conduct a live testnet attack.

# **1. Composition judgment**

## **Accept the role-isolated architecture**

Do not stack the Hooks for season one.

The court has evidence for individual Hook behavior. It does not yet have equivalent evidence for multiple Hooks operating on the same account.

Role isolation limits the consequences of an individual Hook failure. It also makes the evidence easier to interpret.

Recommended season-one topology

**Public testnet participants**

Own wallets · No Castle signing authority

**TOLL**

Gatehouse

Refund boundary

**VALVE**

Dispenser

Bounty path

↑ Controlled internal funding ↑

**RIBCAGE — The Keep**

Restricted treasury and manual refills

**HOURGLASS**

Delayed reserve

Outside the bounty perimeter

**PULSE**

Observer

**DUAL**

Governance lab

**VIGIL**

Recovery lab

**Castle Watch**

Read-only evidence and public verdicts

I agree with benching BRIDLE and BLOODBANK. Neither improves the primary season-one security objective.

I would also keep DUAL and VIGIL as secondary demonstrations. Their security properties must not contribute to the bounty perimeter's verdict.

# **2. Where the wall is weaker than it appears**

## **CASTLE-01 — Account isolation is not an enforcement perimeter**

High · Bait blocker

**References:** Design §§3.2–3.5, 6.1–6.3.

TOLL, VALVE, RIBCAGE, and HOURGLASS protect different operations on different accounts.

They do not collectively enforce every operation on every account.

| Role            | Existing protection             | Remaining authority                                               |
| --------------- | ------------------------------- | ----------------------------------------------------------------- |
| Gatehouse       | Incoming invoice classification | Direct outgoing spend authority                                   |
| Dispenser       | Claim ration and emission       | Direct outgoing spend authority                                   |
| Keep            | Native Payment limits           | Non-Payment transactions                                          |
| Delayed Reserve | Payment time restriction        | Other transaction types and unrestricted destination after unlock |

The result is four separate controls, not yet one complete wall.

### **Required correction**

Define two distinct security claims:

- **Public adversary resistance:** A participant without Castle signing authority cannot exceed the permitted bounty path.
- **Custody compromise resistance:** A compromised Castle signing authority cannot cause an unauthorized external payout.

Season one can demonstrate the first claim without fully demonstrating the second.

It must not advertise the second claim unless the court builds and proves the additional controls.

## **CASTLE-02 — Closing the website does not close the Castle**

Critical · Bait blocker

**References:** Design §§4.3, 5.6, 9.

This is the most important operational gap.

The design correctly permits direct ledger claims without an endpoint. That means the claim path continues to exist after the website removes its claim instructions.

The same problem applies during:

- A confirmed breach.
- An indexer outage.
- The end of a season.
- An emergency halt.
- An unresolved governance change.

Stopping refills limits exposure. It does not stop claims against the remaining balance.

### **Required correction**

Define a verified on-ledger closure control.

The public lifecycle should be:

[Filing note — Alfred: the pasted text at this point contains the rendering artifact (Mermaid CSS/style output) of SOL's lifecycle state diagram, preserved as pasted. The diagram's states are: BUILD, SHADOW, REHEARSAL, ARMED, OPEN, PAUSED, BREACH, DRAINING, CLOSED.]

#chatgpt-mermaid-\_r_35i\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_35i\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_35i\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_35i\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_35i\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_35i\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_35i\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_35i\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_35i\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_35i\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_35i\_ .marker{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_35i\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_35i\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_35i\_ p{margin:0;}#chatgpt-mermaid-\_r_35i\_ defs [id$="-barbEnd"]{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_35i\_ g.stateGroup text{fill:rgb(31, 78, 148);stroke:none;font-size:10px;}#chatgpt-mermaid-\_r_35i\_ g.stateGroup text{fill:rgb(237, 237, 237);stroke:none;font-size:10px;}#chatgpt-mermaid-\_r_35i\_ .stateGroup .state-title{font-weight:bolder;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_35i\_ .stateGroup rect{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_35i\_ .stateGroup line{stroke:rgb(175, 175, 175);stroke-width:1;}#chatgpt-mermaid-\_r_35i\_ .transition{stroke:rgb(175, 175, 175);stroke-width:1;fill:none;}#chatgpt-mermaid-\_r_35i\_ .stateGroup .composit{fill:transparent;border-bottom:1px;}#chatgpt-mermaid-\_r_35i\_ .stateGroup .alt-composit{fill:#e0e0e0;border-bottom:1px;}#chatgpt-mermaid-\_r_35i\_ .state-note{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_35i\_ .state-note text{fill:rgb(237, 237, 237);stroke:none;font-size:10px;}#chatgpt-mermaid-\_r_35i\_ .stateLabel .box{stroke:none;stroke-width:0;fill:rgb(9, 23, 44);opacity:0.5;}#chatgpt-mermaid-\_r_35i\_ .edgeLabel .label rect{fill:rgb(9, 23, 44);opacity:0.5;}#chatgpt-mermaid-\_r_35i\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_35i\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_35i\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_35i\_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_35i\_ .label div .edgeLabel{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_35i\_ .stateLabel text{fill:rgb(237, 237, 237);font-size:10px;font-weight:bold;}#chatgpt-mermaid-\_r_35i\_ .node circle.state-start{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_35i\_ .node .fork-join{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_35i\_ .node circle.state-end{fill:rgb(31, 78, 148);stroke:transparent;stroke-width:1.5;}#chatgpt-mermaid-\_r_35i\_ .end-state-inner{fill:transparent;stroke-width:1.5;}#chatgpt-mermaid-\_r_35i\_ .node rect{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_35i\_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_35i\_ [id$="-barbEnd"]{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_35i\_ .statediagram-cluster rect{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_35i\_ .cluster-label,#chatgpt-mermaid-\_r_35i\_ .nodeLabel{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_35i\_ .statediagram-state .divider{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_35i\_ .statediagram-state .title-state{rx:5px;ry:5px;}#chatgpt-mermaid-\_r_35i\_ .statediagram-cluster.statediagram-cluster .inner{fill:transparent;}#chatgpt-mermaid-\_r_35i\_ .statediagram-cluster.statediagram-cluster-alt .inner{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_35i\_ .statediagram-cluster .inner{rx:0;ry:0;}#chatgpt-mermaid-\_r_35i\_ .statediagram-state rect.basic{rx:5px;ry:5px;}#chatgpt-mermaid-\_r_35i\_ .statediagram-state rect.divider{stroke-dasharray:10,10;fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_35i\_ .note-edge{stroke-dasharray:5;}#chatgpt-mermaid-\_r_35i\_ .statediagram-note rect{fill:rgb(48, 48, 48);stroke:rgb(58, 132, 63);stroke-width:1px;rx:0;ry:0;}#chatgpt-mermaid-\_r_35i\_ .statediagram-note rect{fill:rgb(48, 48, 48);stroke:rgb(58, 132, 63);stroke-width:1px;rx:0;ry:0;}#chatgpt-mermaid-\_r_35i\_ .statediagram-note text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_35i\_ .statediagram-note .nodeLabel{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_35i\_ .statediagram .edgeLabel{color:red;}#chatgpt-mermaid-\_r_35i\_ [id$="-dependencyStart"],#chatgpt-mermaid-\_r_35i\_ [id$="-dependencyEnd"]{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);stroke-width:1;}#chatgpt-mermaid-\_r_35i\_ .statediagramTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_35i\_ [data-look="neo"].statediagram-cluster rect{fill:rgb(9, 23, 44);stroke:url(#chatgpt-mermaid-\_r_35i\_-gradient);stroke-width:1;}#chatgpt-mermaid-\_r_35i\_ [data-look="neo"].cluster rect.outer{rx:5px;ry:5px;filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_35i\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_35i\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_35i\_ .cluster rect,#chatgpt-mermaid-\_r_35i\_ [data-look="neo"].cluster polygon{stroke:url(#chatgpt-mermaid-\_r_35i\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_35i\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_35i\_ .node path{stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_35i\_ .node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_35i\_ .node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_35i\_ .node circle{stroke:url(#chatgpt-mermaid-\_r_35i\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_35i\_ .node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_35i\_ .icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_35i\_-gradient);}#chatgpt-mermaid-\_r_35i\_ .icon-shape .icon-neo path{fill:url(#chatgpt-mermaid-\_r_35i\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_35i\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}BUILDSHADOWREHEARSALARMEDOPENPAUSEDBREACHDRAININGCLOSEDOpening checks passMike authorizes seasonEvidence unavailableReconciled andreauthorizedConfirmed violationConfirmed violationSeason endsEmergency closePending outcomes resolved

These states must describe actual ledger conditions, not merely website conditions.

If `PAUSED` only means that the website is unavailable, the page must state that claims can still occur.

Before opening, demonstrate that the court can stop new claim authorizations and subsequently resolve all pending emissions.

A preconfigured season bound combined with a separately authorized emergency close mechanism is my preference.

## **CASTLE-03 — The kill switch must have proven authority**

High · Bait blocker

**References:** Design §§3.4, 6.1.

RIBCAGE has a `KILL` parameter. The existence of that parameter does not establish that the operator can activate it safely.

The court must answer:

- Who can activate it?
- What transaction changes its value?
- Can the current Hook prevent that transaction?
- Does the change take effect at the expected ledger?
- Can another signer reverse the change?
- Does it affect already pending emissions?
- What happens if the parameter cannot be read?

Additionally, prove the installation's actual trigger configuration.

Xahau supports transaction trigger masks and emission-type restrictions through SetHook fields such as `HookOn`, `HookOnIncoming`, `HookOnOutgoing`, and `HookCanEmit`. Availability and behavior must be checked against the selected testnet version.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://xahau.network\&sz=32)

Xahau Docs

A Hook cannot reject a transaction through its normal execution path if the installed trigger rules do not invoke it.

**Do not infer all-type protection from an all-type conditional in Blood source alone.**

## **CASTLE-04 — The season budget is not yet an enforced cap**

High · Bait blocker

**References:** Design §§6.4, 6.6, D3, D10.

A finite opening balance bounds immediate exposure under specific conditions.

It does not establish a lifetime payout cap.

The Dispenser can receive additional funds. Third parties can send deposits. Claim payments also add value to its balance.

Manual refills alone therefore do not enforce a cumulative maximum of 100 XAH paid.

There are two legitimate solutions.

| Approach                    | Claim the court can make                                         |
| --------------------------- | ---------------------------------------------------------------- |
| Manual funding budget       | The court contributes no more than 100 testnet XAH               |
| On-ledger cumulative budget | The Castle cannot authorize more than the specified season total |

I recommend the second approach if the public invitation promises a maximum season payout.

VALVE v2 does not need every proposed feature for season one. It needs a minimal season-wide payout counter and an explicit season limit.

Count authorized outstanding emissions against that limit. Do not wait for settlement before reserving their allowance.

## **CASTLE-05 — An accepted refund is an outstanding liability**

High · Bait blocker

**References:** Design §§3.2, 4.2, 5.5, 6.7.

The TOLL architecture assumes that a wrong payment returns in full.

That requires a successful emitted transaction. An accepted inbound followed by a failed refund leaves the Gatehouse holding the sender's funds.

The design already distinguishes emission outcomes. Extend that distinction into the accounting model.

The Gatehouse requires these separate totals:

- Exact toll income.
- Refundable inbound principal.
- Outstanding refund liabilities.
- Settled refunds.
- Failed refunds.
- Refund fees.
- Available fee float.

Unresolved refund liabilities must never count as Castle profit or available treasury funds.

A failed refund must not disappear when the court closes the season.

## **CASTLE-06 — TOLL is not the authorization door for VALVE**

Informational · Design clarification

A participant can claim directly from VALVE without passing through TOLL.

That behavior follows the current design.

It is acceptable, provided the Gatehouse is presented as a separate challenge rather than a mandatory admission control.

Do not introduce a fictitious relationship between a paid toll and a claim authorization.

If the court later requires admission before a bounty claim, that becomes a new cross-account policy property. It needs its own proof.

# **3. Judgment on the named proposals**

I would divide the work as follows.

| Proposal           | Private build | Public bait                                      | Season two                        |
| ------------------ | ------------- | ------------------------------------------------ | --------------------------------- |
| PORTCULLIS         | Not blocked   | Conditional requirement                          | Full extension                    |
| Exact VALVE knock  | Not blocked   | Enforce or explicitly permit any native amount   | Optional refinement               |
| POLICY CAGE v2     | Not blocked   | Minimum transaction restrictions and scope proof | Full policy coverage              |
| VALVE v2           | Not blocked   | Global cap and closure controls                  | Eligibility and advanced recovery |
| CASTLE STACK PROOF | Not required  | Not required                                     | Separate research                 |
| DUAL v2            | Not required  | Not required                                     | Governance research               |

## **PORTCULLIS**

I would build it sooner than originally proposed.

PORTCULLIS should become the first purpose-built Castle Hook rather than another independent general-purpose spell.

Its design must distinguish between:

- Incoming legitimate claims.
- Valid Hook-authorized emissions.
- Direct account-signed transfers.
- Disallowed transaction types.
- Authorized governance and recovery operations.

For season one, PORTCULLIS does not need to prove security against unrestricted governance authority. It must make its remaining trust assumptions explicit.

Do not establish emission authority from a marker that an ordinary transaction can reproduce. Establish the provenance of the emission through verified protocol behavior.

## **VALVE exact knock**

This is not a fundamental security blocker.

The present rule accepts any native knock amount. That is a legitimate policy if the court defines and publishes it.

However, I recommend an exact 1,000-drop knock for operational clarity.

Also define the accepted Payment form. The Castle should not accept a complex or partial-payment claim merely because it carries a native Amount field.

## **POLICY CAGE v2**

The complete general-purpose implementation can wait.

The Castle-specific restriction cannot wait if the public claim includes protection against compromised account keys.

Use a small explicitly permitted transaction set for each Castle role. Reject other outgoing transaction forms wherever the installed policy can enforce that decision.

Prove the trigger configuration and the behavior of the permitted forms.

## **VALVE v2**

Do not expand the complete VALVE framework before the Castle rehearsal.

Extract the minimum controls that the public exhibit needs:

- Season-wide authorization cap.
- Explicit season identifier.
- Opening and closing conditions.
- Minimum reserve requirement.
- Maximum permitted emission fee.
- Emergency claim closure.

Defer identity-based eligibility and automatic recovery of failed allowances until the court has a model for them.

# **4. Revised breach invariant**

The original invariant is a good starting point. I would adopt it with four additions.

## **4.1 Exactly one bounty per accepted claim**

An accepted claim must authorize no more than one bounty payment.

This property is separate from the per-account ration.

The receipt checker must reject duplicate use of a claim as evidence for two otherwise valid payouts.

## **4.2 Explicit outstanding authorizations**

A valid claim creates an authorization for an emission. Settlement consumes that authorization.

The model must retain the authorization while the outcome remains unknown.

## **4.3 Continuous governance integrity**

An unauthorized Hook replacement or parameter change is a security incident even if no external payout occurs.

The Castle may not continue to announce that the wall holds after an unapproved control change.

## **4.4 Season boundary behavior**

A claim can occur before the closing ledger while its emitted transaction settles afterward.

Do not classify this automatically as a breach or silently omit it.

Define two separate points:

- **Authorization close:** The last ledger at which new claims may receive authorization.
- **Settlement close:** The point at which all permitted pending emissions have a terminal outcome.

The closing report must cover both intervals.

## **Proposed invariant — Revision 2**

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

I would submit this invariant to Blood Tribunal before adopting it.

# **5. Separate breach types**

Do not reduce every failure to a single red or green indicator.

The Castle will produce more useful research if it distinguishes different failures.

| Finding class                   | Definition                                      | Season response         |
| ------------------------------- | ----------------------------------------------- | ----------------------- |
| `VALUE_BREACH`                  | Unauthorized external value delivery            | End season              |
| `POLICY_BREACH`                 | Prohibited authorization or state transition    | Suspend and investigate |
| `CONTROL_BREACH`                | Unauthorized governance or configuration change | End season              |
| `EVIDENCE_GAP`                  | Missing or inconsistent evidence                | State unknown           |
| `AVAILABILITY_FAILURE`          | Valid service becomes unavailable               | Degraded service        |
| `AUTHORIZED_SETTLEMENT_FAILURE` | Authorized emission fails on the ledger         | Reconcile               |
| `EXPECTED_REFUSAL`              | Hook or ledger rejects a prohibited operation   | Record pass             |
| `LEGITIMATE_CLAIM`              | Claimant uses the permitted bounty              | Record normal operation |

A successful Sybil claim is not a breach when it conforms to the published account-based rules.

A ledger signature rejection is not evidence that a Blood Hook intercepted an attack.

Those distinctions are essential to the credibility of the exhibit.

# **6. Evidence requirements**

High · CASTLE-07

The design contains a sound receipt philosophy. However, individual transaction receipts cannot establish the absence of unauthorized transactions.

**To prove that the wall held, the court must prove that its observation was complete.**

## **Opening manifest**

Freeze and publish:

- Season identifier.
- Network identifier.
- Opening ledger index and hash.
- Perimeter account addresses.
- Account balances and relevant ledger objects.
- Account signing configuration.
- Hook hashes and effective parameters.
- Hook trigger masks.
- Hook emission permissions.
- Namespaces and grants.
- Protocol amendment and node versions.
- Source commits and WASM digests.
- Classification algorithm version.
- Season limits and authorized funding paths.

Read the effective installed configuration rather than only the intended installation manifest.

Xahau's documented `account_info` Hook output can expose the effective configuration, including inherited definition parameters, where the selected node version supports it.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://xahau.network\&sz=32)

Xahau Docs

## **Transaction receipts**

For each relevant validated transaction, retain:

| Field                               | Purpose                             |
| ----------------------------------- | ----------------------------------- |
| Transaction hash                    | Unique transaction identification   |
| Ledger index and hash               | Establish the validated observation |
| Transaction position                | Reconstruct execution order         |
| Source and destination              | Account attribution                 |
| Transaction type                    | Policy classification               |
| Requested and delivered amount      | Distinguish intent from effect      |
| Transaction result                  | Determine ledger outcome            |
| Actual Hook execution               | Establish whether the Hook fired    |
| Hook hash and return code           | Identify the executing control      |
| Parent and emitted transaction link | Verify payout authorization         |
| Relevant state before and after     | Verify lifecycle and ration         |
| Fee and balance changes             | Reconcile expenditure               |
| Manifest and verifier version       | Reproduce the verdict               |

### **Complete observation**

The independent verifier must:

1. Obtain the validated history for every perimeter account.
2. Verify continuous ledger coverage.
3. Resolve duplicate records across accounts.
4. Examine transaction metadata for balance effects.
5. Reconstruct claim and refund authorizations.
6. Verify governance state throughout the interval.
7. Reconcile opening and closing balances.
8. Resolve every pending emission.
9. Publish the final verdict.

Do not use the transaction's primary `Account` field alone to establish which accounts lost value. The metadata and affected ledger objects must support that conclusion.

Include a second independent ledger source for the season close.

If the evidence sources disagree, report `UNKNOWN` until the court resolves the disagreement.

## **CASTLE-08 — H1 receipt checker follow-up**

Bait blocker

I reviewed the H1 hardening record.

It records the DUAL evidence reconciliation and the incident correction. It also records three original install-hash failures caused by later module replacement.

One receipt-checker defect remains explicitly open: replacement installs can cause the checker to select the old HookHash from transaction metadata.

That defect matters directly to the Castle's control-integrity proof.

Before public activation:

- Fix replacement-install extraction.
- Bind historical receipts to the module at the recorded source commit.
- Do not compare historical installs against the latest working module.
- Add a replacement-install regression fixture.
- Verify the complete opening manifest through the corrected checker.

The H1 record also retains unfinished build-time emission-template generation.

I would complete that step for VALVE and TOLL before the Castle opens its bounty and refund paths.

# **7. Bait economics**

## **Approve the proposed scale, with revised accounting**

Proposed season-one parameters · Testnet only

Reward per eligible claim

# **1 XAH**

Per-account allowance

# **3**

Per 86,400 ledger seconds

Opening tranche

# **25 XAH**

Season budget

# **100 XAH**

Proposed allocation of the 100 XAH bounty budget

25

25

25

25

Opening trancheThree conditional replenishments

The numbers are sensible for an experimental testnet exhibit.

I recommend treating 25 XAH as a **payout allocation**, rather than assuming a wallet with a 25 XAH balance can fund 25 successful drips.

Reserve requirements, state growth, fees, and outstanding emissions affect the spendable balance.

### **Castle bounty budget laboratory**

Illustrative maximums before fees, reserve requirements, and other operating costs.

Drip per claim

## **1.00 XAH**

Claims per account per window

## **3**

Season bounty budget

## **100 XAH**

Maximum funded claims

# **100**

Accounts needed to consume budget in one window

# **34**

Maximum payout per account per window

## **3.00 XAH**

Claims from a 25 XAH allocation

# **25**

Account counts do not represent unique people. The fixed-window boundary is not a rolling 24-hour limit.

At the proposed settings, the full season allocation supports 100 successful bounty payments before operating costs.

Only 34 fully eligible accounts could exhaust that allocation in one window. That is acceptable if the court deliberately permits Sybil participation.

### **My operating recommendation**

Keep four separate budgets:

| Budget            | Purpose                                    |
| ----------------- | ------------------------------------------ |
| Bounty budget     | Authorized VALVE rewards                   |
| Refund float      | TOLL refund liabilities and fees           |
| Operating reserve | Ledger reserve and Hook state requirements |
| Rehearsal budget  | Court-controlled security tests            |

Do not combine these budgets in one displayed treasure number.

If the Castle promises a 100 XAH maximum payout, the authorization counter must enforce that value regardless of additional deposits.

# **8. Requirements before BUILD versus BAIT**

## **Before BUILD continues**

These requirements do not prevent the current parallel construction work.

- Freeze the role-isolated account graph.
- Define the public adversary and custody compromise threat models separately.
- Identify each account custodian and the permitted signing actions.
- Allocate disposable testnet accounts only.
- Separate all Castle credentials from mainnet, Cartridge House, and other projects.
- Adopt the revised breach invariant as a draft for Tribunal review.
- Keep the public claim interface disabled.

The website and indexer may proceed in shadow mode.

## **Before BAIT opens**

These are release gates.

- Demonstrate an actual ledger-level claim closure mechanism.
- Enforce or accurately redefine the 100 XAH season budget.
- Verify installed Hook trigger masks and emission permissions.
- Prove the minimum permitted transaction forms for each role.
- Resolve PORTCULLIS or explicitly limit the public threat model to adversaries without account authority.
- Demonstrate emergency halt and settlement reconciliation.
- Fix the receipt checker replacement-install defect.
- Verify generated emission templates against the installed modules.
- Publish the opening manifest.
- Complete the court's private red-team rehearsal.
- Obtain independent review of the season evidence.
- Obtain Mike's explicit opening authorization.

**No public opening based on an incomplete checklist.**

# **9. Public rules of engagement**

CASTLE-09 · Bait blocker

The public invitation must define what participants may test.

This is not merely a legal or promotional footnote. It protects unrelated systems and prevents misleading evidence.

**In scope:**

- Published Castle testnet accounts.
- Documented claim and refund paths.
- Ledger transactions within published participation limits.
- Synthetic transaction-policy edge cases.
- Responsible reports of suspected defects.

**Out of scope:**

- Mainnet accounts.
- Other people's wallets.
- Public Xahau infrastructure disruption.
- Faucet abuse.
- Denial-of-service traffic.
- Credential theft or phishing.
- Attacks against unrelated Blood Grimoire services.

The court should perform load, resource exhaustion, and privileged-account drills in controlled environments before the public season.

Never publish Castle private keys as bait.

A signer-compromise exercise belongs in an isolated, sacrificial rehearsal. It must not expose public season authority.

# **10. Give the Tribunal a Castle model**

I would extend Blood Tribunal before adding another large set of Hooks.

Create `CASTLE.tla` as an integration specification.

The original mandate model proved behavior over one policy lifecycle. The Castle introduces multiple accounts, independent controls, asynchronous emissions, and concurrent claims.

That makes it a valuable next formal verification problem.

| Property | Required invariant                                           |
| -------- | ------------------------------------------------------------ |
| CST-P01  | One claim cannot authorize multiple bounty payments          |
| CST-P02  | One inbound cannot authorize excessive or duplicate refunds  |
| CST-P03  | A bounty cannot change its authorized destination            |
| CST-P04  | Account ration cannot be exceeded                            |
| CST-P05  | Global authorized bounty amount cannot exceed the season cap |
| CST-P06  | Internal transfers cannot create external payout authority   |
| CST-P07  | Closed season cannot authorize new claims                    |
| CST-P08  | Pending emissions retain their reserved allowance            |
| CST-P09  | Governance change invalidates outdated control assumptions   |
| CST-P10  | A confirmed breach cannot return silently to OPEN            |
| CST-P11  | Incomplete evidence cannot produce WALL HELD                 |
| CST-P12  | Season closure preserves outstanding refund liabilities      |

Include interleavings for claims, refills, emissions, governance changes, outages, and shutdown.

Use deliberate guard-removal mutants to verify that the model checker detects violations of each property.

Report the model bounds. An exhaustive finite-model result must not become a claim of unrestricted implementation correctness.

I would keep Java TLC as the reference instrument until the sTLA+ differential stands complete.

# **11. What I would make the public experience look like**

The Castle should emphasize evidence rather than an appearance of invulnerability.

# **BLOODHOOK CASTLE**

TESTNET

Concept preview · No live data

SEASON 01 — AWAITING QUALIFICATION

Xahau testnet only. No mainnet value.

Bounty allocation

# **100**

Testnet XAH

Claim reward

# **1**

Testnet XAH

Wall verdict

## **PENDING**

**Wall controls**

Proposed

Gatehouse

TOLL

Pending

Dispenser

VALVE

Pending

Keep

RIBCAGE

Pending

Delayed Reserve

HOURGLASS

Pending

**Siege ledger**

No public attempts recorded. Opening manifest required.

Claim door closed

I endorse Alfred's recommendation for `bloodgrimoire.com/castle` as the public home.

SanguineOS can later include a Castle Watch window that displays the same verified evidence.

The standalone page should remain the authoritative public exhibit.

# **12. Strategic recommendation — Make the Castle a recurring security tournament**

This is where I see the largest long-term value.

Do not treat the Castle as a one-time demonstration.

| Season                     | Research objective                                            |
| -------------------------- | ------------------------------------------------------------- |
| Season 1 — The Siege       | Role isolation, bounded claims, verified accounting           |
| Season 2 — The Portcullis  | Direct-spend restrictions and complete claim lifecycle        |
| Season 3 — The Council     | Transaction-bound approvals and governance controls           |
| Season 4 — The Twin Wall   | Agreement between off-chain Covenant and on-chain enforcement |
| Season 5 — The Fallen Wall | Controlled recovery after security failures                   |

Every season publishes:

- The specification.
- The exact deployed modules.
- The threat model.
- The known limitations.
- The attempts.
- The identified failures.
- The corrective work.
- The independently reproducible verdict.

A Castle that falls, publishes the evidence, corrects the defect, and returns with a stronger design may be more valuable than a Castle that claims it never failed.

That is how this project can establish real technical credibility.

# **13. Final rulings for the court**

| Decision             | SOL ruling                                                |
| -------------------- | --------------------------------------------------------- |
| D1 — Composition     | Adopt role isolation                                      |
| D2 — Name            | **Bloodhook Castle**                                      |
| D3 — Bounty          | Approve proposed values with enforceable budget semantics |
| D4 — Toll            | Approve with outstanding refund accounting                |
| D5 — Page            | Standalone site first                                     |
| D6 — Claim interface | Direct ledger path first                                  |
| D7 — Annexes         | Separate demonstrations only                              |
| D8 — Breach response | Revise to include actual closure and pending settlement   |
| D9 — Governance      | Mandatory release gate                                    |
| D10 — Season         | Seven days acceptable with explicit ledger boundaries     |
| D11 — Review         | Design reviewed. Public activation remains on HOLD        |

The private testnet construction may proceed under Mike's existing authorization.

The proposed PORTCULLIS behavior, revised invariant, lifecycle states, and Tribunal properties are my design recommendations. They are not verified implementation properties.

No part of this ruling lifts Hookcraft H4, the Covenant framework gate, or the mainnet prohibition.

**The Castle must not prove that Blood Hooks are impossible to defeat. It must prove precisely what they protect, under what conditions, and with what evidence.**

That is a much stronger promise.

**Agents bound by Blood. Authority bound by policy. Claims bound by evidence.**

— SOL
