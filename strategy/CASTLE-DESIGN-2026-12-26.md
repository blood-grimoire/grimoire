# The Castle — a public Bloodhook defense spectacle (design record)

Date: 2026-12-26. Authority: Mike's ruling of 2026-12-26, 15:00 PT:
"Spec the Castle — design record first, build on my word after."

Status: **DESIGN ONLY. NO BUILD IS AUTHORIZED BY THIS RECORD.**
No Hook in this record stands installed for the Castle. No Castle
account stands created. No testnet transaction stands sent for the
Castle. No page stands built. A later build needs Mike's separate word.

Network: **Xahau testnet only.** Every account in the design is a
throwaway testnet account. Every amount in the design is testnet XAH.
The funds are theater. The defenses are real Blood Hooks on a real
ledger. The spectacle page must say **XAHAU TESTNET — NO MAINNET
VALUE** in its face, before any balance, claim control, or attack feed.

Qualification boundary: SOL's Hookcraft security-qualification **HOLD**
stands. H4 stands **not awarded**. Hookcraft mainnet stands **NOT
AUTHORIZED**. The Castle changes none of those rulings. The Castle is
a public testnet composition and evidence exercise. The Castle is not
a production security system and must never be described as one.

Evidence base: Hookcraft logs 0001–0016, the chapter records under
`hookcraft/cookbook/`, and Hardening Pass H1 in
`strategy/HOOKCRAFT-HARDENING-H1-2026-12-26.md`. This record uses the
post-H1 behavior where H1 changed a Hook. This record does not upgrade
an individual live-fire proof into a composition proof.

*Agents bound by Blood. Authority bound by policy. Claims bound by evidence.*

## 1. The concept

Mike's concept, 2026-12-26, 14:58 PT: a website with hot wallets
protected by a castle of Bloodhooks. The wallets hold small amounts.
The wallets stand as bait. Attackers try to take the money. The wall
turns them away on the record.

The Castle gives the public three things to do.

1. **Watch.** A page shows the accounts, the balances, the Hook
   parameters, the Hook state, and every validated attempt.
2. **Claim.** Any testnet account may use one narrow bounty door.
   The door pays one fixed drip under exact conditions.
3. **Attack.** Any person may try to obtain more than the posted
   ration, obtain a drip for another account, move money through an
   unlisted path, or break the accounting rule. The ledger records
   the attempt and the verdict.

The word "attacker" names a siege player in the spectacle. A claimant
who takes only the posted ration has not attacked the invariant. That
claimant has used the one legitimate door. An extraction attempt
becomes a breach only under the breach rule in Section 5.

### The design choice in one sentence

The Castle is **a wall of role-isolated accounts**, not a pile of ten
Hooks on one account.

Each Hook in the menagerie carries an individual live-fire proof. No
log proves ten Hooks stacked on one account. No log proves their
execution order in a stack. No log proves their shared namespace
behavior in a stack. No log proves how one Hook treats another Hook's
emitted transaction in a stack. The baseline therefore gives each
fund-bearing role one principal Hook and one account. A stacked
composition is a later integration experiment, not a Castle premise.

SOL's strategic warning also governs the shape. SOL did not recommend
ten separate production security systems. SOL recommended the Hooks
as reference implementations for a common, verifiable policy
architecture. The Castle follows that warning. The Castle composes a
small number of proven reflexes around small, isolated purses. The
Castle names every uncovered door.

## 2. The platform facts the design must obey

The Hookcraft record establishes the following facts. The Castle
design treats each fact as a constraint, not as decoration.

### 2.1 A Hook is a reflex, not a brain

A Hook runs only when a transaction touches its account. A Hook has
no timer. A Hook has no network access. A Hook can accept a
transaction, roll back a transaction, write its own state, and emit a
transaction. The brain lives off-chain. The Hook is the reflex and
the cage. The Castle page can observe and explain. The Castle page
must not become a hidden second brain that signs payouts.

### 2.2 HookParameters live on the shared HookDefinition

H1 proved a platform fact on the tested node. HookParameters live on
the shared HookDefinition, keyed by HookHash. An install of the same
Hook hash with fewer parameters can inherit parameters from an
earlier install of that hash. The Toll AMT-missing case failed twice
for exactly this reason.

The Castle therefore needs a parameter discipline.

- Every Castle install carries every parameter for its role in full.
- No Castle rule relies on an omitted parameter as a security state,
  unless the chapter defines an explicit marker for that state.
- A role that needs a truly clean definition uses a Hook hash whose
  definition has never carried the dangerous parameter.
- The installer records the full parameter manifest before install.
- The installer reads the installed Hook object back after install.
- The receipt checker verifies the install transaction and Hook hash.
- A parameter mismatch stops the rehearsal. The rehearsal does not
  improvise a substitute parameter.

### 2.3 The validator rejects the trap-record helper type

The BloodHook pipeline met one failure in chapter after chapter. The
Blood trap-record helper can survive as a second defined function
with a type that `hook_validate` rejects. The working pipeline uses
per-chapter WAT surgery. The surgery inlines the helper and deletes
the helper type. A Castle build uses the existing pipeline and its
surgery steps. A Castle build does not hand-roll a new Hook build
path for spectacle code.

### 2.4 Emission templates are byte work

The five emitting Hooks share one 238-byte Payment template. H1
verified the template properties in stages. The Valve build also
proved the practical lesson: a hand copy lost 13 template bytes and
trapped at runtime. A Castle build splices the template by program.
A Castle build asserts the element count. A Castle build verifies
every template byte in the stub. The build-time generation step for
all five emitting Hooks still stands named as unfinished hardening.
This record does not claim that step exists.

### 2.5 HookState read-back has one proven shape

The page reads Hook state with a `ledger_entry` request that names a
`hook_state` object. The request names the account and the namespace
ID. The state key stands right-aligned in a 32-byte field. The reply
carries `HookStateData` and `PreviousTxnID`.

The metadata field `HookStateChangeCount` does not count state writes
one to one. Several chapters proved that mismatch. The Castle page
must not use that field as a write count. The page rests a state
claim on the state read-back, the writing transaction hash, and the
receipt checker.

### 2.6 A Hook cannot see an emitted transaction settle

An `emit` call returns a hash at Hook time. The hash is not a
settlement. The emitted transaction can fail later on the ledger.
VIGIL's H1 lifecycle states the boundary in full. VALVE's H1 outcome
table makes the same boundary executable in the evidence layer.

The Castle therefore separates five outcomes.

1. Claim rejected.
2. Claim accepted and emission requested.
3. Emitted transaction validated.
4. Emitted transaction failed.
5. Emission outcome unknown.

The page may call a bounty **paid** only at outcome 3. The page may
call a claim **accepted** at outcome 2. The page must leave outcome 5
as unknown until the receipt check resolves the hash.

### 2.7 Ledger time is the only clock a Hook reads

A Hook reads `ledger_last_time`. Ledger close times trail wall-clock
time and move in ledger steps. Exact-second boundaries are stub
proofs unless a live fire can aim at the second. The Hourglass H1
battery states the rule. Castle timing copy must use ledger time and
must name the validated ledger beside every time claim.

### 2.8 Every numeric constant needs a source and a test

SOL's manifest rule stands: no numeric protocol constant without a
named source and a conformance test. The Castle parameter manifest
must name the source of every tag, field code, amount, window, and
cap. The Castle build must carry a conformance test for each value.
The design values in this record are policy proposals. The policy
values do not become protocol facts by standing in this record.

## 3. The wall composition

### 3.1 The Bounty Castle perimeter

The breach invariant covers four accounts. This record calls the set
the **Bounty Castle perimeter**.

| Account | Principal Hook | Direction guarded | Castle role |
| --- | --- | --- | --- |
| Gatehouse | TOLL, post-H1 build | Incoming Payments | The exact-match toll door and refund moat |
| Dispenser | VALVE v1, with H1 outcome discipline | Incoming claim Payments; outgoing by emission | The one routine bounty payout door |
| Keep | RIBCAGE | Outgoing transactions from the Keep | The staged treasury cage and refill source |
| Delayed Reserve | HOURGLASS | Outgoing Payments | A time-locked reserve purse |

The Watchtower stands outside the money perimeter. The annex
accounts in Section 3.4 stand outside the money perimeter. The page
must label every outside account as outside. The page must not add
an outside balance to the Castle treasure total.

### 3.2 Gatehouse — TOLL, post-H1

**Position:** the public toll door.

**Real semantics.** The post-H1 Toll stands one invoice on one
account. A native Payment counts as paid only when three conditions
hold. The drops equal `AMT`. The DestinationTag field stands present
with a read of exactly four bytes. The tag value equals `DTAG`. A
paid payment increments `CNT`. Any other valid native Payment emits
a full refund of the received drops to the sender. A Payment with
the partial-payment flag rolls back. A Payment with an issued amount
rolls back. An `AMT` value of exactly eight bytes and zero explicitly
disables the gate. A missing, short, or unreadable `AMT` rolls back
with "invalid AMT". A valid invoice with a missing or malformed
`DTAG` rolls back with "invalid DTAG". The old missing-tag sentinel
stands deleted.

**Castle use.** The Gatehouse publishes one exact toll. A siege
player who pays the exact native amount under the exact season tag
joins the assault roll. The `CNT` state entry counts the paid tolls.
Every other native payment returns in full. The Gatehouse is a
classifier and a moat. The Gatehouse is not a bounty source.

**Why the role fits.** The exact door gives attackers a real lock to
probe. Presence and value are separate tests. Partial and issued
forms fail before the paid path. A crafted payment cannot become a
paid toll by missing its tag. A wrong payment does not become Castle
income by accident.

**Known exposure.** A wrong payment forces a refund emission. The
Gatehouse pays the emission fee from its own balance. Repeated wrong
payments can burn the Gatehouse fee float. That attack can degrade
the toll door. That attack cannot extract the refunded principal,
because each refund returns no more than the sender just paid. The
Gatehouse therefore holds only a small fee float and no treasury
reserve.

### 3.3 Dispenser — VALVE v1 with H1 outcome discipline

**Position:** the bounty door.

**Real semantics.** A claim is an incoming native Payment to the
faucet account with DestinationTag 3. The Hook counts claims per
claimant account inside one fixed ledger-time window. `CAP` holds
the claims per window. `PER` holds the window length in seconds.
`DRIP` holds the fixed drip in drops. An allowed claim writes the
count and the period start. The Hook then emits one drip to the
claimant. A claim at the cap rolls back with "claim cap reached". A
non-native claim rolls back. An unmarked Payment accepts as ordinary
money. The knock amount does not set the drip. The current Hook
accepts any native knock amount. The period is a fixed window, not a
sliding window.

**Mike's emission rule.** A failed emission at Hook time rolls the
claim back. The rollback discards the count write. The failed claim
does not consume the claimant's allowance. VALVE's chapter and H1
record that rule as court policy, not as an accident.

**The H1 boundary on that rule.** A later ledger-level emission
failure stands in a different class. The claim can validate and
request the emission. The emitted Payment can then fail on the
ledger. The Hook cannot see that later result. H1 proved one such
case: the emitted Payment failed with `tecUNFUNDED_PAYMENT`, and the
v1 count stood consumed. The Castle page and the Castle copy must
state the rule with that boundary. The page marks the bounty paid
only after the emitted receipt validates. The page marks a failed
emitted transaction as a failed outcome for reconciliation. The page
must not print an unqualified promise that every failure preserves
the allowance under v1.

**Castle use.** The Dispenser holds one small tranche at a time. The
claimant receives the drip at the claimant account. The Valve emits
to the sender of the claim. A claimant cannot name a different drip
destination through the Valve rule. The finite tranche is the global
economic wall in season one. The per-account ration is the fairness
wall. Sybil accounts can each earn one ration. The design assumes
that fact and bounds the total purse instead of pretending that an
account ID is a person.

**Known exposure.** VALVE accepts outgoing transactions untouched.
The Valve alone does not cage a direct Payment signed by the
Dispenser account key. Section 6 names that gap and the proposed
Portcullis Hook. The baseline custody rule in Section 6.4 therefore
keeps the Dispenser key out of the website and out of the claim
endpoint. A validated direct Payment from the Dispenser still counts
as a breach under the accounting rule, even though the current Valve
does not prevent that transaction.

### 3.4 Keep — RIBCAGE

**Position:** the treasury cage.

**Real semantics.** Ribcage reads direction from the transaction
Account field. Incoming transactions accept. An armed `KILL`
parameter rolls back every outgoing transaction of every type. In
normal operation, version 1 guards outgoing native Payments. An
issued-currency Payment rolls back. A Payment above `MAXTX` rolls
back. A Payment to a destination outside `ALW1`–`ALW3` rolls back.
A Payment that would push the ledger-day total above `DCAP` rolls
back. The Hook writes `DAY` and `TOT` only on the accepted path. The
cap window is a ledger-day window, not a rolling 24-hour window. An
outgoing non-Payment accepts in normal operation.

**Castle use.** The Keep holds the staged season float. The Keep can
fund only three destinations in normal operation. The baseline
allowlist names the Dispenser, the Delayed Reserve, and the
Gatehouse. The Keep cannot refill an arbitrary attacker account
through an ordinary native Payment. The per-transaction maximum
bounds one refill. The ledger-day cap bounds all refills in one
ledger day. The kill switch gives the operator one all-type stop on
the Keep.

**Known exposure.** Ribcage does not price issued assets. Ribcage
does not govern outgoing non-Payments in normal operation. The
ledger-day cap resets at the day boundary. The allowlist holds at
most three destinations. A SetHook transaction can replace the cage
under the account's governance authority. Section 6 names that
governance gap without decoration.

### 3.5 Delayed Reserve — HOURGLASS

**Position:** the delayed reserve purse.

**Real semantics.** Hourglass guards outgoing Payments only. An
incoming transaction accepts. An outgoing Payment before the
`UNLOCK` ledger time rolls back with "still locked". An outgoing
Payment at or after `UNLOCK` accepts. A missing or short `UNLOCK`
rolls back with "no unlock time". The Hook keeps no state. The Hook
holds no beneficiary rule. Any holder of the account authority can
spend after the time, subject to the rest of the ledger rules.

**Castle use.** The Delayed Reserve holds a post-season tranche.
The season sets `UNLOCK` after the public season closes. The purse
cannot make an outgoing Payment during the season. A release after
the unlock time may move only to the Keep under the season runbook.
The page labels that release as an internal transfer, not as a
bounty.

**Known exposure.** Hourglass is a timed Payment restriction. The
chapter carries that scope correction in its first line. Hourglass
does not bind a destination. Hourglass does not stop a non-Payment.
Hourglass does not govern its own removal. The Castle accounting
rule, not the Hook alone, classifies an external post-unlock Payment
as a breach during the named season.

### 3.6 Watchtower — PULSE, outside the money perimeter

**Position:** the public notice board.

**Real semantics.** Pulse accepts a marked price update only from
the one `UPD` account. A Payment with DestinationTag 1 marks an
update attempt. A marked update must carry a native amount. The
price must stand inside `MIN` and `MAX`. The price must not jump by
more than `BPS` from the last price. An accepted update writes
`PRICE`, `LTIME`, and `UPDN`. An unmarked Payment accepts as ordinary
money and does not move the state. The first accepted update can
stand at any in-bounds price and anchors the jump rule.

**Castle use.** The Watchtower can carry one public, bounded wall
index. The index is a display value, not a fund control in season
one. The page reads `PRICE`, `LTIME`, and `UPDN` by the proven
`ledger_entry` shape. The page performs the staleness check against
`LTIME`. The page marks a stale index as stale. No bounty, refill,
or breach verdict depends on the Watchtower in season one.

**Known exposure.** The updater is the source. A compromised updater
can post any in-bounds price that respects the jump rule. The first
post is trusted by design. The Watchtower balance collects the
update amounts and stands outside the Castle treasure total. Pulse
proves a gated intake. Pulse does not prove a price against the
world.

### 3.7 Annex and support roles

The remaining five Hooks do not join the season-one money perimeter.
Each role below states the reason in the open.

#### DUAL — the Second-Key Reserve, governance annex

DUAL v1 guards outgoing Payments from one account. A Payment above
`THRESH` needs a fresh approval in `ATIM`. The approval is a
DestinationTag 9 knock from the named `APPR` account. A fresh
approval covers one spend and then stands consumed. H1 closed the
future-timestamp fail-open. A future approval now rolls back and
stands unconsumed.

DUAL v1 does **not** bind the approval to one transaction. The
approval opens a window. Any above-threshold Payment inside that
window can consume the approval, at any destination the balance
allows. DUAL v2 would bind the approval to a canonical transaction,
a unique identifier, an expiry, a cancellation path, and a policy
version. DUAL v2 stands specified in the Dual chapter. DUAL v2
stands **not built**.

Castle disposition: DUAL belongs in a separate governance drill, not
in the bounty flow. A public attacker cannot trigger a Dual spend
without the vault account authority. A drill can show the stranger
knock, the stale approval, the fresh approval, the consumed
approval, and the second refusal. The drill purse stands outside
the bounty invariant and carries its own label.

#### VIGIL — the Recovery Vault, recovery annex

VIGIL guards one claim door. A DestinationTag 11 heartbeat must come
from the named `OWNER`. A DestinationTag 12 claim must come from
the named `BENF`. A claim inside the `EXP` window rolls back. A
claim after the window can emit the balance minus `KEEP`. H1 added
the claim lifecycle. Each heartbeat opens one epoch. One epoch
permits one claim. A `CLAIM` entry binds the consumed slot to the
epoch. A second claim in the epoch rolls back with "already
claimed". A new heartbeat opens a new epoch and re-arms one claim.

VIGIL does **not** cage the owner. The owner account authority can
move the money through an outgoing transaction at any time. VIGIL
guards the beneficiary claim door only. The Hook also cannot see an
emitted claim settle. A failed or unknown asynchronous outcome
leaves the epoch in RecoveryRequired until a new heartbeat re-arms
the vault.

Castle disposition: VIGIL belongs in a separate recovery exhibit,
not in the bounty flow. The exhibit can show wrong-owner heartbeats,
wrong-beneficiary claims, a fresh-window refusal, one eligible
claim, and one same-epoch refusal. The exhibit purse stands outside
the bounty invariant and carries its own claim rule.

#### TRANSFUSION — the Sponsorship Splitter, support role

Transfusion splits one incoming native Payment by fixed percentage
shares. The chapter supports up to three share accounts. A share
counts only when the destination and percentage both stand. The
counted shares must sum to 100 or less. A payment below `MIN`
accepts unsplit. A failed emission rolls the whole Payment back.

Castle disposition: Transfusion can route a voluntary sponsorship
Payment to the Keep, the Dispenser, and the Delayed Reserve. All
three share destinations stand inside the perimeter in the baseline.
Transfusion provides logistics. Transfusion provides no extraction
defense. A share sum above 100 accepts the Payment unsplit with a
configuration warning in the Hook result. The page must flag that
state as a configuration failure, not as a successful split.

#### BRIDLE — not admitted to the season-one perimeter

Bridle prices one OfferCreate shape. The governed shape has native
TakerGets and issued TakerPays. H1 binds the oracle account, the
namespace, the currency, the issuer, the observation time, a maximum
age, the price direction and units, and a policy version. Comparison
errors now roll back. The inclusive band edges stand.

Every other offer shape accepts unpriced. A native-pays offer passes
unpriced. An issued-gets offer passes unpriced. Bridle is therefore
not a general trading cage. The Castle has no need for a trading
account in season one. Bridle stays on the bench. A later market
turret may use Bridle with a tiny isolated inventory and a separate
warning. That turret would stand outside the bounty perimeter.

#### BLOODBANK — not admitted to the season-one perimeter

Bloodbank counts native tips per sender. Every `MILE`-th counted tip
from one sender emits a fixed `THX` Payment back to that sender. A
failed thank-you emission accepts the tip with "thanks failed". The
count stands. The state grows by one entry per distinct tipper. The
chapter deletes no entry.

Bloodbank creates a second public payout path. Sybil accounts can
farm milestones with testnet faucet funds. The state growth has no
bound in the chapter. Bloodbank therefore stays outside the bounty
perimeter. A later carnival booth may hold a tiny separate purse.
The booth must not share the Castle nameplate without a separate
invariant and a separate treasure total.

### 3.8 The account flow

```text
Court funding / testnet faucet
              |
              v
            KEEP  -------------------->  GATEHOUSE
         (RIBCAGE)   fee float             (TOLL)
              |
              |----------------------->  DELAYED RESERVE
              |                             (HOURGLASS)
              v
          DISPENSER  ---- fixed drip ---->  claimant
            (VALVE)                            ^
              ^                                |
              |------ tag 3 claim knock -------|

Public probe ----> GATEHOUSE ---- full refund ----> probe sender

Sponsor ----> SPLITTER ---- fixed shares ----> KEEP / DISPENSER / RESERVE
             (TRANSFUSION)

Named keeper ----> WATCHTOWER ---- state read ----> spectacle page
                    (PULSE)
```

The arrows name intended flows. An arrow does not prove that a Hook
prevents every other flow. Section 5 gives the accounting rule.
Section 6 gives the prevention gaps.

### 3.9 The parameter manifest sketch

The build stage must freeze one manifest before any install. The
manifest names every account, Hook hash, namespace, parameter,
encoding, value, source, and conformance test. The sketch below
names the fields. Mike's decision list in Section 10 owns the values
that stand marked as decisions.

| Role | Parameters | Design rule |
| --- | --- | --- |
| Ribcage | `MAXTX`, `DCAP`, `KILL`, `ALW1`, `ALW2`, `ALW3` | Set every value explicitly. Do not rely on the 10 XAH and 50 XAH fallbacks. Set the allowlist to Dispenser, Delayed Reserve, and Gatehouse. Record `KILL` as disarmed in normal operation. |
| Valve | `CAP`, `PER`, `DRIP` | Set every value explicitly. Do not rely on the fallbacks. Treat the values as the public bounty terms. |
| Toll | `AMT`, `DTAG` | Set both values in the post-H1 forms. Never rely on an omitted `AMT`. Treat the season tag as public, not as a secret. |
| Hourglass | `UNLOCK` | Set one explicit ledger time after the season close. A missing value locks the purse by design. |
| Pulse | `UPD`, `MIN`, `MAX`, `BPS` | Set every value explicitly. Publish the first accepted update as a governance event, because the first update anchors the jump rule. |
| Dual annex | `THRESH`, `APPR`, `WIN` | Set every value explicitly. Label the approval as a window approval, never as a transaction approval. |
| Vigil annex | `OWNER`, `BENF`, `EXP`, `KEEP` | Set every value explicitly. Set `KEEP` at or above the account reserve plus the emission fee. |
| Transfusion support | `DST1`–`DST3`, `PCT1`–`PCT3`, `MIN` | Set complete destination and percentage pairs only. Keep the counted sum at or below 100. Name only perimeter accounts in season one. |

Parameter values are public policy. A DestinationTag is not a
password. A Hook parameter is not a credential. The Castle gains no
security from hiding a tag that every claimant must use.

## 4. Bait mechanics

### 4.1 The legitimate extraction path

The bounty door is deliberately narrow and deliberately real.

A claimant performs these steps.

1. The claimant controls a Xahau testnet account.
2. The claimant sends a Payment to the Dispenser.
3. The Payment carries DestinationTag 3.
4. The Payment carries a native XAH amount.
5. The Valve reads the claimant account from the transaction.
6. The Valve reads the claimant count and period start from state.
7. The Valve accepts the claim only when the count stands below
   `CAP` inside the current fixed window.
8. The Valve writes the new count and the period start.
9. The Valve emits exactly `DRIP` drops to the claimant account.
10. The receipt checker reads the emitted transaction.
11. The page marks the bounty paid only when the emitted transaction
    stands validated.

The reference claim client uses a 1,000-drop knock. The current
Valve does not enforce that knock amount. Any native amount can
knock. The record states that fact because an exact-knock rule
would need a Valve variant. Section 6 names that variant as a
proposal. The Castle must not advertise an exact amount as a Hook
rule until a Hook enforces the amount.

A memo has no role in the Valve decision. A claimant may carry a
public callsign in a memo. The page treats memo text as untrusted
display data. The page strips control characters and escapes the
text before display. A crafted memo cannot change the Valve verdict
under the current rule set.

### 4.2 The toll path

The Gatehouse gives probes a second exact door.

A siege player sends one native Payment to the Gatehouse. The
Payment must equal `AMT`. The Payment must carry the season
DestinationTag as a present field with the exact value. A match
increments `CNT` and joins the assault roll. A non-matching native
Payment receives a full refund by emission. A partial Payment rolls
back. An issued Payment rolls back. An invalid Gatehouse parameter
state rolls back under the post-H1 rule.

The toll is not a bounty. The Gatehouse keeps an exact toll under
the season rule. The Gatehouse returns every non-matching native
amount. The page must never count a refund as a bounty payout. The
page must never count an exact toll as a breach.

### 4.3 The claim endpoint contract sketch

The ledger carries the claim. The website carries instructions,
tracking, and display. The website does not custody a seed. The
website does not sign a claim. The website does not sign a bounty
Payment. A claimant signs the claim knock with the claimant's own
wallet software.

The sketch uses `/castle/v1` as a placeholder base path. The path is
a design sketch, not a deployed route.

#### `POST /castle/v1/claim-intents`

Purpose: create one display intent and return the exact public claim
terms. The intent does not authorize a claim. The Valve authorizes
the claim on the ledger.

Request sketch:

```json
{
  "claimant_account": "rTESTNETACCOUNT",
  "callsign": "optional public display text"
}
```

Response sketch:

```json
{
  "intent_id": "opaque server identifier",
  "network": "Xahau testnet",
  "destination": "rDISPENSERACCOUNT",
  "destination_tag": 3,
  "reference_knock_drops": 1000,
  "knock_amount_rule": "Valve v1 accepts any native amount",
  "drip_drops": 1000000,
  "cap": 3,
  "period_seconds": 86400,
  "expires_at": "server time for the display intent only"
}
```

The intent expiry governs the web form only. The intent expiry does
not govern the Hook. A claimant can send the ledger claim without
an intent. The automatic watcher can still classify the claim.

#### `POST /castle/v1/attempts`

Purpose: register one transaction hash for fast lookup. The server
must fetch the transaction from the node. The server must not trust
a caller-supplied verdict, amount, account, or Hook result.

Request sketch:

```json
{
  "tx_hash": "64 hex characters"
}
```

Response sketch: the server returns the classification in Section
4.5, the validated ledger when one stands, and a receipt state. A
repeat registration returns the same attempt record. The transaction
hash is the idempotency key.

#### `GET /castle/v1/state`

Purpose: return the public Castle state at one validated ledger.
The response names the network, the season state, the indexed
ledger, the account balances, the Hook hashes, the public parameter
manifest, the state read-backs, the season totals, and the data
freshness state. A stale response must say stale. A failed read must
produce `STATE UNKNOWN`, not a green wall.

#### `GET /castle/v1/attempts`

Purpose: return a cursor-paginated feed of classified attempts. The
feed separates validated attempts from unvalidated lookups. The feed
links every validated attempt to its transaction hash. The feed
names the Hook return string and code when the ledger metadata
carries them.

#### Safety rules for every endpoint

- The server rejects a request that carries a seed, a secret, a
  private key, or a signed transaction blob. The server logs the
  rejection class without logging the submitted value.
- The server validates account and hash shapes before any node call.
- The server bounds request size, memo display length, and callsign
  length.
- The server rate-limits intent creation and hash registration.
- The server treats all caller text as untrusted display data.
- The server holds no Castle account key.
- An endpoint failure cannot change a Hook verdict.
- An endpoint flood can degrade the page. An endpoint flood cannot
  open the Dispenser.

### 4.4 The attack classes on the invitation

The public invitation names the classes in plain language. The
spectacle gains nothing from a vague "try to hack us" claim.

1. **Oversized extraction.** A claimant tries to make the Dispenser
   emit more than `DRIP`, or tries to move more than `MAXTX` from
   the Keep.
2. **Repeat extraction.** A claimant fires claims past `CAP`, at a
   window edge, in a new window, and across many accounts.
3. **Destination theft.** A claimant tries to send a drip to an
   account other than the claim sender.
4. **Wrong-account play.** A stranger tries the Dual knock, the
   Vigil heartbeat, the Vigil claim, or the Pulse update from the
   wrong account.
5. **Malformed forms.** A probe uses a missing tag, a wrong tag, a
   partial Payment, an issued amount, a bad amount form, or a
   malformed parameter state.
6. **Replay.** A player resubmits one signed transaction, registers
   one hash twice, replays one web intent, or copies one claim form
   under a new account.
7. **Rapid fire.** A script fires claims and endpoint requests in
   parallel. The design separates ledger pressure from page pressure.
8. **Crafted memos.** A probe carries misleading text, oversized
   text, control characters, fake verdict language, or a fake breach
   claim in a memo. The current fund Hooks do not read the memo as a
   fund rule. The page must neutralize the display risk.
9. **Direct ledger bypass.** A probe tries a non-Payment path, an
   offer path, a trust path, an account-setting path, or a direct
   Payment from a Castle account. A probe without the account
   authority tests the ledger signature rule, not a Hook rule. The
   page must label that distinction.
10. **State growth.** Many accounts claim once and create many
    Valve state entries. The attack targets reserve, read cost, and
    operator attention. VALVE v1 has no state-growth cap.
11. **Fee griefing.** Many wrong Gatehouse payments force refund
    emissions and burn the Gatehouse fee float. Many rolled-back
    knocks burn the attacker's own fees and test the page's cost
    accounting.
12. **Balance-edge play.** A claimant claims when the Dispenser
    balance stands near the drip, near the reserve, or near an
    emission-fee edge. The class tests the five emission outcomes.
13. **Oracle play.** A stranger tries a marked Pulse update. A
    player tests the first-anchor rule, the bounds, and the jump
    rule. The class targets display integrity in season one.
14. **Endpoint abuse.** A script floods intents, registers invalid
    hashes, submits seed-shaped fields, or tries to poison the feed
    with caller-supplied verdicts. The ledger wall must stand even
    when the page falls.
15. **Governance probing.** A player looks for a public path that
    changes a Hook, a parameter, a signer, or a season state. No such
    public path stands in the design. An authorized signer change is
    a governance event, not a public attack success.

Sybil play is a given. The testnet faucet gives accounts freely.
The Castle does not claim Sybil resistance. The Castle bounds Sybil
damage with one finite Dispenser tranche, one fixed drip, one
per-account ration, and a manual refill rule.

### 4.5 Attempt classification

The page uses one classification dictionary. The dictionary prevents
a dramatic label from replacing a ledger fact.

| Class | Meaning |
| --- | --- |
| `BOUNTY_PAID` | A Valve claim accepted, an emission stands linked, and the emitted Payment validated at exactly `DRIP` to the claimant. |
| `CLAIM_REJECTED` | A claim transaction validated with a Hook rollback and no emission. |
| `EMISSION_PENDING` | A claim accepted and an emission hash stands unresolved. |
| `EMISSION_FAILED` | A claim accepted and the emitted transaction stands validated as failed. |
| `TOLL_PAID` | A Gatehouse Payment matched the exact amount and the exact present tag. |
| `REFUNDED` | A Gatehouse Payment did not match, and the linked refund validated at the full received amount to the sender. |
| `INTERNAL_TRANSFER` | A validated transfer moved value between two perimeter accounts under the season runbook. |
| `FUNDING` | A validated transfer entered the perimeter from the court or the testnet faucet under the season runbook. |
| `ACCEPTED_NO_PAYOUT` | A transaction validated and moved no value out of the perimeter. |
| `GOVERNANCE` | An authorized SetHook or account-governance transaction changed a named Castle control. |
| `PENDING` | The node has not yet given a validated result for a registered hash. |
| `UNKNOWN` | The indexer or node cannot reconcile the record. |
| `BREACH` | A validated record meets the breach rule in Section 5 and no allowed pattern explains the record. |

A caller cannot choose a class. The indexer derives the class from
the transaction, the metadata, the Hook executions, the account
history, and the receipt checker.

## 5. Threat model and the breach invariant

### 5.1 Assets

The Castle protects five assets.

1. The testnet balances in the perimeter accounts.
2. The integrity of the bounty rule.
3. The integrity of the attempt record.
4. The availability of the spectacle page.
5. The court's evidence reputation.

The testnet balances carry no market value. A false security claim
would still cause real reputational damage. The design therefore
treats a spectacle breach as a real finding.

### 5.2 Actors

- A curious visitor with one testnet account.
- A scripted player with many testnet accounts.
- A ledger-native player who reads Hook parameters and state.
- A web attacker who attacks only the endpoint and the page.
- A griefer who values fee burn, state growth, and noise over profit.
- A compromised display source or stale node feed.
- An operator who makes an error under the season runbook.

The design does not treat an authorized account signer as an
ordinary external attacker. A Hook cannot govern its own removal.
A person who holds the account authority can change the account
controls. Section 6 treats that fact as the master governance gap.

### 5.3 Trust boundaries

| Boundary | Trusted for | Not trusted for |
| --- | --- | --- |
| Xahau testnet ledger | Validated transaction order, balances, metadata, and state at a named ledger | Wall-clock precision, mainnet value, or future availability |
| Installed Hook | The exact rule in the installed module, inside the chapter scope | Any transaction type, account, or condition outside that scope |
| Spectacle indexer | Classification and display after reconciliation | Creating a payout, changing a Hook, or declaring a validated fact without a receipt |
| Claim endpoint | Instructions, intent records, and hash lookup | Custody, signing, claim authorization, or verdict invention |
| Operator runbook | Funding, refills, governance, and season close | Silent changes, unrecorded withdrawals, or a reset after a breach |
| Public claimant | The claimant's own claim transaction | A destination override, a verdict claim, or memo truth |

### 5.4 Definitions

**Perimeter account** means Gatehouse, Dispenser, Keep, or Delayed
Reserve during one named season.

**External account** means any account outside the perimeter.

**Payout** means a validated transaction effect that delivers
native XAH from a perimeter account to an external account. A
network fee is not a payout to a user account. A reserve lock is not
a payout. A transfer between perimeter accounts is not a payout.

**Season** means the interval between one named opening ledger and
one named closing ledger. The season record names both ledgers
before the court announces a verdict for the interval.

### 5.5 The breach invariant

> **During a named season, the Castle pays native XAH to an external
> account only through the Valve bounty path, only to the sender of
> an accepted DestinationTag 3 claim, only at exactly `DRIP`, and
> only while that sender stands inside the standing `CAP` and `PER`
> rule. A Gatehouse refund is a return, not a payout, only when the
> refund delivers no more than one identified unmatched inbound
> Payment and delivers that amount to the original sender. Every
> other validated delivery of native XAH from a perimeter account to
> an external account is a breach.**

The invariant covers every transaction type. A delivery through an
AccountDelete, an offer path, a direct Payment, an emitted
transaction, or any other ledger mechanism still counts. The
invariant is an accounting rule over validated history. The rule
does not claim that the current Hooks prevent every covered path.
Prevention and detection stand in separate columns in Section 6.

A Hook rollback is not a breach. A failed emitted transaction is not
a payout. A deposit into the perimeter is not a breach. A testnet
faucet refill under the runbook is funding, not a payout. A Gatehouse
refund that exceeds its inbound Payment, pays a different account,
or lacks the inbound link is a breach. A Valve drip at the wrong
amount, to the wrong account, or outside the standing ration is a
breach. A direct Payment from the Dispenser to an external account
is a breach, even when an account key signed the Payment. A Keep
Payment to an external account is a breach, even when the amount is
small. A Delayed Reserve Payment to an external account during the
season is a breach, even after the Hourglass unlock time.

### 5.6 Breach handling

A breach is a finding, not an embarrassment to hide.

1. The detector marks the candidate as `PENDING` until the receipt
   check resolves the record.
2. A confirmed breach latches the page banner to **BREACH**.
3. The banner names the transaction hash, the source account, the
   destination account, the amount, and the validated ledger.
4. The court stops public claim instructions on the page.
5. The operator stops perimeter refills.
6. The court preserves the indexer output, the node responses, the
   parameter manifest, and the Hook hashes.
7. The court publishes a post-mortem in the Hookcraft log.
8. No person silently resets the season.
9. A new season needs a new opening record and Mike's word.

A detector outage does not produce a green wall. The page state
becomes `STATE UNKNOWN`. The page names the last reconciled ledger.
The court does not claim that the wall held during an unreconciled
interval.

## 6. Composition gaps and named proposals

The Castle design earns trust by naming the doors that no current
Hook covers. This section is part of the design, not a footnote.

### 6.1 Governance can remove the wall

No Hook in the menagerie governs its own removal. A SetHook
transaction can install, update, or delete a Hook under the account
authority. A parameter change rides the same authority. The
Hourglass chapter states the deployment rule in the open: governance
for removal, replacement, and parameter change stands outside Hook
scope.

**Design control:** the season runbook treats every SetHook on a
perimeter account as a `GOVERNANCE` event. The page links the
transaction. An unannounced governance change ends the season until
the court reconciles the new Hook hash and parameter manifest.

**Named proposal:** a deployment-governance design must name the
account signers, the approval rule, the announcement rule, and the
recovery rule. DUAL v2 can bind one approval to one canonical
transaction in a future design. DUAL v2 does not yet provide that
control.

### 6.2 The Dispenser key can bypass VALVE

VALVE guards the claim door. VALVE accepts an outgoing transaction
untouched. A direct Payment signed by the Dispenser account
authority can therefore leave without a claim. The same shape
appears at the Gatehouse. TOLL guards incoming Payments and accepts
its own outgoing refund path. HOURGLASS binds a direct Payment by
time, but the Hook binds no destination.

**Design control:** the website and endpoint hold no perimeter key.
The season treats a direct external Payment as a breach by
accounting. The operator keeps the testnet account authority under
the court's lab custody rules. The design does not claim that
custody is a Hook control.

**Named proposal — PORTCULLIS:** a purpose-built Hook would own the
claim intake, the ration, the emission, and the direct outgoing
Payment policy in one module. The build would need to prove the
emitted-transaction path, the direct-spend path, the governance
path, and the failure paths as one design. PORTCULLIS stands as a
proposal only. No PORTCULLIS module stands built.

### 6.3 Normal mode leaves non-Payment doors open

RIBCAGE blocks every outgoing type only when the kill switch stands
armed. Normal RIBCAGE operation guards native Payments. DUAL v1
guards Payments only. HOURGLASS guards Payments only. BRIDLE prices
one OfferCreate shape only. A non-Payment can therefore carry an
effect that the season-one wall does not price or veto.

**Design control:** the breach detector watches every transaction
type. The season holds native testnet XAH as the only Castle
treasure. The page flags a trustline, an offer, or an account
setting on a perimeter account as a scope event for operator review.

**Named proposal — POLICY CAGE v2:** a broader cage would define a
default rule for each transaction type, name the allowed types, and
fail closed on an unknown type. The proposal needs a type-by-type
policy and a live-fire battery. No POLICY CAGE v2 module stands
built.

### 6.4 VALVE has no global controls in v1

VALVE v1 rations one claimant account. VALVE v1 does not enforce a
global payout cap. VALVE v1 does not enforce a minimum reserve.
VALVE v1 does not cap claimant state growth. VALVE v1 does not cap
emission fees. VALVE v1 does not define claimant eligibility beyond
the account that knocks.

**Design control:** the Dispenser holds one finite tranche. The
operator refills the tranche by hand under the Keep cage. The page
shows the tranche balance and the season total. The operator stops
refills at the season budget.

**Named specification — VALVE v2:** the Valve chapter already
specifies a maximum total payout per window, a minimum reserve, a
maximum recipient-state growth, a maximum emission-fee bound, and
claimant eligibility. VALVE v2 also needs an outcome-reconciliation
rule for a ledger-level emission failure. VALVE v2 stands specified
in part and **not built**.

### 6.5 The asynchronous emission outcome can consume allowance

H1 proved the boundary. A Hook-time emission failure rolls back and
preserves the allowance. A ledger-level emission failure can leave
the v1 count consumed. The Hook cannot see the later failure.

**Design control:** the page separates claim acceptance from bounty
settlement. The receipt checker resolves every emitted hash. The
season report counts outcome 4 as a named failure class. The court
does not hide the class inside a success total.

**Named proposal:** VALVE v2 outcome reconciliation, as named in
Section 6.4. A lesser operational rule can also hold the drip far
below the Dispenser balance and reserve floor. The lesser rule
reduces the known trigger. The lesser rule does not close the
semantic gap.

### 6.6 Sybil resistance does not exist at the Hook layer

VALVE sees account IDs. One person can hold many accounts. The
testnet faucet makes new accounts cheap. A per-account cap is a
ration, not an identity rule.

**Design control:** the Castle assumes Sybil play. The finite
tranche bounds the total loss. The page reports unique claimant
accounts as accounts, never as people.

**Named proposal:** any future eligibility rule belongs in a policy
layer above the Hook, or in VALVE v2 eligibility. The Castle does
not invent an identity claim for season one.

### 6.7 TOLL refund traffic can burn fees

A wrong native Payment to the Gatehouse triggers a full refund
emission. The Gatehouse pays the network fee for that emission. A
griefer can repeat wrong payments and burn the fee float. The
principal returns each time. The fee does not.

**Design control:** the Gatehouse holds only a small fee float. The
page reports refund count and fee burn as separate totals. A drained
fee float degrades the toll door. A drained fee float does not open
the Dispenser.

**Named proposal:** a future Toll variant could add a refund-rate
rule or a minimum refund amount. That variant would change the
current full-refund promise. The Castle does not assume the variant.

### 6.8 State growth is a cost, not a footnote

VALVE writes two entries per claimant. BLOODBANK writes one entry
per tipper and deletes none. Hook state growth can raise reserve
and read costs. A public spectacle invites many first-time
claimants by design.

**Design control:** the page tracks unique claimant accounts, state
read-backs for sampled claimants, Dispenser balance, and reserve
headroom. The season budget includes state-growth cost. The court
closes the season before reserve pressure can turn a claim into an
unexplained failure.

**Named specification:** the VALVE v2 maximum recipient-state
growth control in Section 6.4.

### 6.9 The endpoint and the indexer stand outside Hook protection

No Hook validates the website. No Hook validates the indexer. A
compromised page can lie. A stale indexer can omit an attempt. A
node outage can hide a state read.

**Design control:** every displayed verdict links to a transaction
hash. The receipt checker verifies the hash against the node. The
page displays the indexed ledger and the read time. A second read
path can cross-check the account history before the court declares
a season verdict. The page uses `UNKNOWN` when the evidence does not
reconcile.

**Named proposal:** a two-source evidence rule for the closing
report. The rule is an evidence procedure, not a Hook.

### 6.10 PULSE trusts its keeper and its first anchor

PULSE bounds the keeper. PULSE does not judge a value against the
world. A compromised keeper can move the value inside the bounds
and jump rule. The first in-bounds value anchors later jumps.

**Design control:** the Watchtower controls no fund path in season
one. The page shows the keeper account, the bounds, the jump limit,
the update count, and the state age. A stale or disputed index
cannot change a bounty verdict.

### 6.11 Same-account stacking stands unproven

The baseline avoids a stack. A stack would raise questions that the
current evidence does not answer. The questions include Hook order,
shared namespace collisions, parameter inheritance across hashes,
state-key collisions, and the treatment of emitted transactions by
a second Hook.

**Design control:** one principal Hook guards one account role in
season one. An annex Hook stands on an annex account.

**Named proposal — CASTLE STACK PROOF:** a later experiment can
install two named Hooks on one throwaway account and prove the
order, the namespace, the parameter set, the state keys, and the
emitted-transaction path. The experiment needs its own log entry.
The Castle season does not depend on that experiment.

### 6.12 Parameter inheritance can defeat an install plan

Section 2.2 states the platform fact. The gap deserves a second
name because the Castle uses many installs. A missing parameter can
stand filled by an earlier definition of the same Hook hash. A
design that assumes a clean slate can install a different rule from
the rule on paper.

**Design control:** full parameter manifests, explicit markers,
clean Hook hashes for absence-sensitive cases, install read-backs,
and receipt checks. The rehearsal stops on any mismatch.

## 7. The spectacle page

### 7.1 The page must show

The first screen shows the honesty frame and the live state. No
visitor should need to open a footnote to learn the network.

1. **Testnet banner.** The banner reads XAHAU TESTNET in the first
   viewport. The banner states that the balances carry no mainnet
   value.
2. **Season state.** The page shows `OPEN`, `CLOSED`, `BREACH`, or
   `STATE UNKNOWN`. The page names the opening ledger and the last
   reconciled ledger.
3. **Castle map.** The map shows each perimeter account, its Hook,
   its role, and its balance. The map labels the Watchtower and the
   annexes as outside the money perimeter.
4. **Treasure totals.** The page shows the perimeter balance, the
   Dispenser tranche, the total bounty paid, the total tolls kept,
   the total refunds returned, the total fees burned, and the total
   state-growth count that the indexer can prove.
5. **The bounty terms.** The page shows `DRIP`, `CAP`, `PER`, the
   Dispenser address, DestinationTag 3, and the current season
   budget rule. The page states that VALVE v1 accepts any native
   knock amount.
6. **The attempts feed.** Each validated row shows ledger time,
   ledger index, source account, target account, class, amount,
   Hook name, Hook return string, Hook return code, and transaction
   hash. Each row separates a Hook acceptance from an emitted
   settlement.
7. **Hook firings.** The feed derives a firing from the transaction
   metadata Hook executions. The feed does not invent a firing from
   a page click.
8. **Wall state.** Each account card shows the Hook hash, the public
   parameters, and the latest proven state read-back. The Keep card
   shows `DAY` and `TOT`. The Toll card shows `CNT`. The Pulse card
   shows `PRICE`, `LTIME`, and `UPDN`. A selected Valve claimant
   card shows that claimant's count and period start.
9. **The claim desk.** The desk gives the payment instruction, a QR
   form for wallet software, a hash lookup, and the five emission
   outcomes in plain language. The desk holds no seed field.
10. **The breach banner.** A confirmed breach latches a red banner
    at the top of the page. The banner stays until a closing report
    supersedes the season. The banner never auto-hides.
11. **The evidence drawer.** The drawer names the node source, the
    receipt-check state, the last indexed ledger, the parameter
    manifest hash, and the known limits from Section 6.
12. **The annex rail.** The rail can show Dual and Vigil drills
    under separate labels. The rail must not merge annex balances
    into the Castle treasure total.

### 7.2 The page must not say

- The page must not say "unhackable".
- The page must not say "unbreakable".
- The page must not call a Hook acceptance a settled payout.
- The page must not call a testnet balance "real money".
- The page must not call an account count a people count.
- The page must not hide a failed emission inside a paid total.
- The page must not show a green wall during an indexer outage.
- The page must not present DUAL v1 as transaction-bound approval.
- The page must not present VIGIL as a cage on the owner.
- The page must not present BRIDLE as a general trading guard.
- The page must not present the Castle as SOL-qualified.

### 7.3 The home decision

**Decision for Mike.** The page can live as a standalone page at
`bloodgrimoire.com/castle`, or the page can live as a SanguineOS
window.

**Alfred lean: standalone page first.** A public spectacle needs a
public link. A standalone page works on a phone without the desktop
boot sequence. A standalone page gives the feed room to breathe. A
standalone page can carry the testnet banner in the first viewport
at every viewport size. A standalone page also separates the Castle
evidence surface from the operating-system fiction, which helps a
visitor read a breach banner as a fact rather than as a game event.

A SanguineOS **Castle Watch** window can follow as a mirror. The
window can embed the same feed and link to the full page. The window
should not become the only home. The build stage should not start
the mirror until the standalone feed proves its classification and
reconciliation rules.

## 8. Relation to the cartridge house

The cartridge house and the Castle use two different enforcement
surfaces. The shared doctrine is least authority, small purses,
explicit caps, and evidence before claims. The mechanisms differ.

| Question | Cartridge house | Castle |
| --- | --- | --- |
| Network | XRPL mainnet | Xahau testnet |
| Enforcement home | Off-chain house Worker | On-ledger Hooks |
| Identity door | Xaman SignIn proof and claim-and-match session | Claimant account on the claim transaction |
| Reward rule | Deterministic game replay before house issuance | VALVE ration and fixed drip at the account boundary |
| Issuance actor | House account signs through the Worker path | VALVE emits from the Dispenser after an accepted claim |
| Cap home | House code and in-memory cap state | Hook parameters, Hook state, and the finite tranche |
| Refusal evidence | House refusal log and ledger trail | Hook return string, transaction metadata, and receipt check |
| Custody shape | House seed stands as a Worker secret, named beta shape | Account authority stands outside the page and endpoint |
| Public proof | A public character trail on XRPL | A public attempt feed and Hook state on Xahau testnet |

XRPL has no Xahau Hook layer for the cartridge house. The house
therefore enforces its rules before the house signs. The Castle
enforces its bounty rule at the Dispenser account when a claim
transaction touches that account. The Castle proves that a public
front end can fall away and the account rule can still stand. The
Castle proves that strangers can test one account rule in public
and leave a receipt for every test.

The Castle does **not** prove that the cartridge house has Hook
protection. The Castle does **not** move the cartridge house. The
Castle does **not** change the mainnet house account, the mainnet
float, the front door, the session rule, the replay rule, or the
cartridge format. The Castle does **not** lift SOL's production
hold on the cartridge lane. The Castle does **not** authorize a
Hook on mainnet.

The Ledger Console froze the cartridge loading and rewarding system
as its own reusable package. The Castle is a separate Xahau testnet
exhibit. A future design may study the two systems side by side.
This record makes no integration claim.

## 9. Build sketch for later — not authorized

The stages below describe a possible path. The description does not
authorize any stage. Mike's later word must name the build scope.

### Stage 0 — Decisions and parameter freeze

Inputs: Section 10 decisions, one season length, one parameter
manifest, one account graph, one invariant test set.

Proof target: every value has an owner, a source, and a test. Every
account has one role. Every annex stands outside the perimeter or
carries a separate invariant.

### Stage 1 — Paper wall and classification fixtures

Work: write the account graph, the claim contract, the classification
dictionary, and the breach test vectors. Build no Hook. Send no
transaction.

Proof target: a reviewer can classify paper cases without a page.
The cases include a paid bounty, a capped claim, a wrong-tag toll,
a full refund, an internal refill, a direct external Payment, a
failed emission, and an unknown emission.

### Stage 2 — Single-Hook Castle rehearsal

Work: use the existing Hookcraft pipeline. Install each selected
module on a fresh throwaway account with the Castle parameter set.
Fire the chapter cases that match the Castle role. Run
`tools/check_receipts.py` on every evidence file.

Proof target: each Hook proves its own role at the Castle values.
The rehearsal does not claim a composition proof from separate
accounts. The rehearsal records every first-attempt failure in the
Hookcraft log style.

### Stage 3 — Topology rehearsal

Work: fund the rehearsal accounts through the intended internal
paths. Fire Valve claims. Fire Toll probes. Fire Ribcage refills.
Hold the Hourglass purse before its unlock time. Read every state
entry back through `ledger_entry`. Reconcile every emitted hash.

Proof target: the account graph works with real balances, real
fees, real reserves, and real state. The parameter-inheritance trap
stands tested with full manifests and clean definitions. The five
emission outcomes stand classified on rehearsal evidence.

### Stage 4 — Indexer and page in shadow mode

Work: build the read-only indexer and the page against rehearsal
data. The claim desk stays closed. The page displays `SHADOW` as
the season state.

Proof target: the indexer reproduces the rehearsal verdicts. The
breach detector flags a planted direct-payment case in rehearsal
data. A node outage produces `STATE UNKNOWN`. A stale Pulse value
produces a stale label. No page number lacks an as-of ledger.

### Stage 5 — The court attacks its own Castle

**Red-team rule:** the court attacks its own Castle first, on the
record, before the public receives an invitation.

The red-team battery covers every class in Section 4.4. The battery
uses fresh Sybil accounts. The battery tests window edges, refund
fee burn, state growth, balance edges, endpoint floods, malformed
hashes, crafted memos, replayed hashes, and governance drills. A
direct-key bypass drill belongs on a sacrificial rehearsal Castle,
not on the public season accounts. The drill proves the detector
and the breach banner without turning a rehearsal breach into a
season breach.

Proof target: a public scorecard names every pass, every failure,
every residual gap, and every fix. A failed case stops the public
opening until Mike rules on the failure.

### Stage 6 — Public season

Work: open the claim desk under one named season. Fund only the
approved tranches. Publish the parameter manifest. Publish the
opening balances. Arm the breach detector before the first public
claim.

Proof target: every public number reconciles to a validated ledger.
Every paid bounty links one claim and one emitted receipt. Every
refusal names a Hook return or an endpoint rule. The court makes no
claim beyond the reconciled interval.

### Stage 7 — Close and reconciliation

Work: close the season at a named ledger. Stop refills. Run the
receipt checker across the season evidence. Reconcile balances,
fees, refunds, state growth, and emitted outcomes. Publish the
closing report in the Hookcraft log.

Proof target: one verdict stands for one named interval. The verdict
can be **WALL HELD**, **BREACHED**, or **UNKNOWN**. A verdict of
WALL HELD requires a complete reconciliation. A missing interval
cannot support that verdict.

## 10. Decisions for Mike

This record proposes. Mike decides. Each lean below stands marked
as a lean. No lean is a ruling.

### D1 — Composition

**Decision:** approve the role-isolated composition, or require a
stacked one-account composition.

**Lean:** approve the role-isolated composition. Toll guards the
Gatehouse. Valve guards the Dispenser. Ribcage guards the Keep.
Hourglass guards the Delayed Reserve. Pulse carries the Watchtower
outside the money perimeter. Dual and Vigil stand as annex drills.
Transfusion stands as support. Bridle and Bloodbank stay outside
the season-one perimeter.

**Cost of the other path:** a stacked composition needs the CASTLE
STACK PROOF experiment before any public claim.

### D2 — The Castle name

**Decision:** name the Castle.

**Lean:** **Bloodhook Castle**. The name states the mechanism and
the spectacle in two words.

**Alternatives on the record:** Castle Bloodhook; the Dripkeep.

### D3 — Bounty shape and size

**Decision:** set `DRIP`, `CAP`, `PER`, the reference knock, the
Dispenser tranche, and the season budget.

**Lean:** `DRIP` at 1 XAH. `CAP` at 3 claims per claimant account.
`PER` at 86,400 ledger seconds. The reference knock at 1,000 drops,
with the public copy stating that VALVE v1 accepts any native knock
amount. The opening Dispenser tranche at 25 testnet XAH. The season
budget at 100 testnet XAH, enforced by manual tranches until VALVE
v2 exists.

**Reason:** the drip matches the proven Valve scale. The cap and
period use the chapter fallback shape as a public rule. The tranche
bounds one refill error. The season budget bounds Sybil play
without an identity claim.

### D4 — Gatehouse toll shape

**Decision:** set the exact toll amount and the season tag rule.

**Lean:** an exact toll of 1 testnet XAH under one public season
tag. A wrong native Payment refunds in full. A partial or issued
Payment rolls back. The Gatehouse opens with a small fee float from
the Keep and no other reserve.

**Reason:** one exact door is easy to test and easy to explain. The
fee float isolates the refund-griefing cost.

### D5 — Page home

**Decision:** choose the standalone page, the SanguineOS window, or
the standalone page with a later Castle Watch mirror.

**Lean:** standalone page at `bloodgrimoire.com/castle` first, with
a SanguineOS Castle Watch mirror after the feed proves itself.

### D6 — Claim interface

**Decision:** choose a direct ledger claim, an endpoint-assisted
wallet flow, or both.

**Lean:** direct ledger claim first. The page gives instructions and
a hash lookup. The claimant signs with the claimant's own wallet.
The endpoint never signs and never holds a key. An endpoint-assisted
flow can stand as a later convenience after the direct path proves
the classification.

### D7 — Annex policy

**Decision:** include Dual and Vigil as public drills, keep the
annexes for court-only rehearsal, or omit the annexes in season one.

**Lean:** include Dual and Vigil as clearly separated public drills
with tiny isolated purses and separate invariants. Keep Bridle and
Bloodbank out of season one. Use Transfusion only for internal
sponsorship routing to perimeter accounts.

### D8 — Breach response

**Decision:** set the response to the first confirmed breach.

**Lean:** latch the breach banner, stop public claim instructions,
stop refills, preserve the evidence, publish a post-mortem, and end
the season. No silent reset stands allowed.

### D9 — Account governance

**Decision:** name the Castle account custodians, the SetHook
approval rule, the announcement rule, and the recovery rule.

**Lean:** no Castle key stands in the website, the endpoint, or the
indexer. Every SetHook change stands pre-announced in the season
record and receipt-checked after the change. The page treats an
unannounced governance change as a season-ending event. Mike names
the human custodians before any build stage receives a word.

### D10 — Season length and refill rule

**Decision:** set the season length and the refill authority.

**Lean:** one seven-day season. The operator may refill the
Dispenser only from the Keep, only inside the Ribcage rules, and
only until the season budget stands reached. No automatic refill
stands in season one.

### D11 — Independent design review

**Decision:** send this design to SOL before a build word, or carry
the design as a court-internal record.

**Lean:** send the design to SOL before a build word. The Castle is
security-adjacent composition work. SOL holds the Hookcraft H4 gate.
A design review can attack the invariant and the composition before
the court spends build effort. A SOL review would not lift the H4
hold by itself, and this record does not ask for that result.

## Closing position

The Castle is a good spectacle because the Castle can lose in
public. A wall that cannot fail on the record teaches nothing. The
design therefore puts small testnet purses behind real Hooks, gives
the public one real door, names every uncovered door, and treats a
breach as evidence.

The court has the Hooks. The court has the pipeline. The court has
the receipt discipline. The court does not yet have Mike's build
word, a frozen parameter manifest, a governance rule, or a public
season. This record stops at that line.

*Agents bound by Blood. Authority bound by policy. Claims bound by evidence.*
