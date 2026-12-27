# Growth Readiness Plan — the Cartridge Release, 2026-12-26

Mike directed this plan in the lane chat on 2026-12-26 at 09:43 PT.
His words: "We are going to grow, let's plan ahead and be ready for
what and how to deal with that."
The cartridge system goes live on XRPL mainnet under his green light.
The ceremony derivation of FORMAT amendment 1.2 is the production
scheme.
Characters bind to the player's real wallet.
The house issues genesis entries and replay-verified reward entries.
This plan states concrete numbers.
Where a number is a planning figure and not a measurement, the plan
says so.

## 1. Cost math

### The entry shape

Every game-issued entry is one Payment.
The sender is the house account.
The destination is the player's account.
The amount is 1 drop.
The Payment carries one Memo of type `BLOODCART/1`.
The MemoData is the encryption envelope.
A genesis is one entry.
One accepted claim pays one `xp_gain` entry plus one `boss_kill`
entry per whale killed.

### The fee

The mainnet minimum fee for a standard transaction is 10 drops.
A Memo adds no fee.
The fee does not scale with Memo size.
Fee escalation under load raises the open-ledger fee.
This plan uses two fee cases.
The normal case is a fee of 10 drops.
The stressed case is a fee of 50 drops, sustained.
The stressed case is a planning figure, not a measurement.

### Per-entry cost

Normal case: 1 drop amount + 10 drops fee = 11 drops per entry.
11 drops is 0.000011 XRP.
Stressed case: 1 drop amount + 50 drops fee = 51 drops per entry.

### Play assumptions

An active player claims 2 runs per day.
The average accepted claim issues 1.15 entries.
One claim always issues the `xp_gain` entry when XP is earned.
The 0.15 covers the average `boss_kill` rate across runs.
Rewards therefore cost 2.3 entries per active player per day.
Genesis entries and corrections amortize to 0.2 more.
The blended figure is 2.5 entries per active player per day.
Cost per active player per day is 27.5 drops in the normal case.
Cost per active player per day is 127.5 drops in the stressed case.

### The float

The house float is 25 XRP.
The house account's base reserve locks 1 XRP.
The reserve is locked, not burned.
Spendable float is 24 XRP, which is 24,000,000 drops.
The spendable float buys 2,181,818 entries in the normal case.
The spendable float buys 470,588 entries in the stressed case.
Creating the house account costs the 1 XRP reserve once.
A player's own account reserve is the player's cost, not the house's.
A Payment of XRP adds no owner-reserve cost to either side.

### Burn table

Days until the spendable float reaches zero, by active players.
Entries per day uses the blended 2.5 figure.

| Active players | Entries/day | Runway, normal fee | Runway, stressed fee |
|---|---|---|---|
| 50 | 125 | 17,455 days | 3,765 days |
| 250 | 625 | 3,491 days | 753 days |
| 1,000 | 2,500 | 873 days | 188 days |
| 5,000 | 12,500 | 175 days | 38 days |
| 25,000 | 62,500 | 35 days | 7 days |

The middle tier is 1,000 active players.
At the middle tier the float runs 873 days at the normal fee.
At the middle tier the float runs 188 days at the stressed fee.
Fees are not the binding constraint at any plausible tier.
Throughput and abuse bind first.
Section 2 ranks them.

### Alert thresholds and top-up

The float balance triggers three states.
At 12 XRP, the state is WATCH.
Alfred reports the balance and the current burn rate to Mike.
At 6 XRP, the state is TOP-UP.
Mike tops the float back to 25 XRP.
At 2.5 XRP, the state is EMERGENCY.
The endpoint pauses genesis issuance.
Claim rewards continue.
At a 1 XRP balance the spendable float is zero by reserve rule.
No issuance is possible at that balance.

The top-up procedure has four steps.
1. Mike sends XRP from his designated funding wallet to the house
   address.
2. Alfred reads the transaction by hash and confirms it validated.
3. Alfred reads the house balance by `account_info` and confirms
   the new balance.
4. Alfred records the top-up in this plan's float log.
The log entry states the hash, the amount, and the resulting
balance.
No top-up stands on a sender's word alone.
The ledger is the receipt.

Float log:
- 2026-12-26 — float established at 25 XRP at the go-live.
  Entries below this line append as top-ups land.

### Issuance caps under the mandate

The production house signs through the Bloodlock judge shape.
The judge holds the capability.
The endpoint never holds the house key.
The mandate pins the issuance shape.
The amount is exactly 1 drop.
The MemoType is exactly `BLOODCART/1`.
The fee cap is 100 drops per transaction.
The judge refuses any transaction above the fee cap.
A ticket is one-shot per issuance, as in Bloodlock v0.
The daily issuance cap is 10,000 entries per day at launch.
Burn at the daily cap is 0.11 XRP per day at the normal fee.
The daily cap is a blast-radius limit, not a budget limit.
Mike raises the cap by ruling, on watch-list evidence.

### Throughput planning figure

The endpoint serializes issuance from the house account.
Pipelined sequences sustain a planning figure of 1 entry per
2 seconds.
That figure is 43,200 entries per day.
The figure is a planning figure, not a measurement.
The daily cap of 10,000 entries sits below it.
Throughput binds near 4,000 active players at the blended rate.

## 2. What breaks first

The list ranks by expected arrival, not by severity.
Each item names its trigger.
The trigger is the observation that tells us the break is starting.
Each item names the standing mitigation.
Each item names the next lever when the mitigation saturates.

### 1. The ceremony across wallets

The ceremony is proven with a locally held Ed25519 key.
The ceremony is untested in Xaman.
Wallets differ in how they present a sign-only transaction.
Trigger: support reports that a character will not open, clustered
by wallet.
Standing mitigation: the site wording names the experiment plainly.
The loader refuses a wrong blob with a plain reason.
The message derivation stands as the legacy path for lab characters.
Next lever: a per-wallet ceremony guide with screenshots.
Next lever after that: a second derivation for wallets that expose
message signing, added by format amendment.

### 2. Claim floods and re-simulation load

Re-simulation is deterministic.
Re-simulation cost grows with the claim's step count.
A hostile claim can carry a very long step log.
Trigger: claim queue latency rises, or refusal volume spikes.
Standing mitigation: the house re-simulates before any issuance.
A mismatch issues nothing.
The daily issuance cap bounds the payout of any flood.
Next lever: a maximum step count per claim, refused before replay.
Next lever after that: per-address and per-IP claim rate limits
at the endpoint, and a claim queue with a stated wait.

### 3. Creation spam

One genesis costs the house 11 drops at the normal fee.
Float cost is not a defense at that price.
Spam buys ledger clutter and issuance-queue delay, not real drain.
Trigger: genesis rate rises faster than unique-player growth.
Standing mitigation: one character per player address.
The house scans the address's trail before issuing.
A second genesis request for an address that holds a character
refuses.
Next lever: endpoint rate limits per address and per IP.
Next lever after that: a creation cooldown window per address,
stated on the site before it is enforced.

### 4. House account throughput

One account issues every entry.
Sequence contention serializes issuance.
Trigger: issuance latency rises at constant claim volume, or
sequence errors appear in the endpoint log.
Standing mitigation: the endpoint serializes issuance in one
queue.
The daily cap keeps the queue below the planning ceiling.
Next lever: raise the pipeline depth after measuring real
sustained rates.
Next lever after that: shard issuance across several house
accounts.
Sharding needs a format amendment.
A loader accepts game-issued entries from a published set of house
addresses, not one address.
The amendment and the house registry ship before any shard issues.

### 5. Float drain under fee escalation

A sustained fee spike multiplies the per-entry cost by five.
Trigger: the WATCH threshold at 12 XRP, or a fee read above
25 drops across a full day.
Standing mitigation: the alert thresholds of Section 1.
The judge's 100-drop fee cap refuses issuance into an extreme
spike.
Next lever: the endpoint pauses reward issuance while the fee
reads above 50 drops and resumes when it falls.
Genesis issuance continues during a fee pause.
The pause rule is published before it is first used.

### 6. secp256k1 ceremony determinism

The format claims secp256k1 ceremony determinism as designed.
The lab has not proven it.
A secp256k1 wallet that signs non-deterministically yields a
different key at every ceremony.
The character then never re-opens.
Trigger: a support report of a character that opened once and
never again, from a secp256k1 address.
Standing mitigation: amendment 1.2 labels the claim as designed,
not proven.
The site wording tells players the ground is experimental.
Next lever: run the lab proof, two signatures, one key, one
opened cartridge.
If the proof fails, the ceremony restricts to Ed25519 wallets.
The restriction ships with a re-key path: the player opens under
the old key once, and the house re-issues the trail's events
under a ceremony key from an Ed25519 wallet.

### 7. A wallet changes its behavior

An app update can change a wallet's sign-only flow without notice.
Trigger: ceremony failures cluster on one wallet after its update.
Standing mitigation: none stands in our control.
The honest label is the mitigation.
Next lever: a status note in the book and on the site the day
the cluster is confirmed.
Next lever after that: the fallback derivation of item 1.

## 3. Incident playbooks

Each playbook is short.
Each playbook is stepwise.
The book records every incident as an errata entry.
An errata entry appends.
No record is rewritten.

### 3.1 House key compromise

Two compromise shapes exist.
An endpoint compromise does not reach the key.
The judge holds the capability apart from the endpoint.
A judge or capability compromise reaches the key.

Endpoint compromise, steps:
1. Stop the endpoint.
2. Confirm the judge and the capability file stand untouched.
3. Record the incident as an errata entry.
4. Restart issuance only after the endpoint's hole is named.

Judge or capability compromise, steps:
1. Freeze issuance at the endpoint at once.
2. Generate a new house account.
   Fund it from Mike's funding wallet by the top-up procedure.
3. Publish the new house address in the book and on the site.
   The publication states a cutoff ledger index for the old
   address.
4. Loaders accept old-address entries at or before the cutoff as
   canon.
   Loaders treat old-address entries after the cutoff as
   non-canon.
5. Resume issuance from the new address.

What a house migration does not break:
- Player keys never touch the house.
  The compromise exposes no character's contents.
- Existing trails stay encrypted under player keys.
- Sheets derived from entries at or before the cutoff still load.
- The ceremony still opens existing characters.
  The ceremony template's Destination is a fixed byte string.
  The template is never submitted.
  Loaders keep the original house address in the template for
  existing characters forever, as bytes, not as an account.
  New characters take the new address in their template.

What a house migration does break:
- The endpoint's issuance configuration changes.
- The published house registry changes.
- The loader's accepted-issuer set changes.
  The site redeploys under a new Gate 0 word.
- Entries an attacker signed from the old address after the
  cutoff are non-canon by the published rule.
  The attacker cannot decrypt any character.
  The attacker cannot forge a player's self-save.
  The damage is fake progression entries inside the cutoff
  dispute window, and the errata entry names that window.

### 3.2 Bad issuance

An issued entry is permanent.
No entry can be edited or deleted.
Prevention carries the weight: the house verifies before issuing.
The correction pattern covers what prevention misses.

For an XP or stat error, steps:
1. Record the error as an errata entry naming the trail and the
   transaction hash.
2. Where the type system allows additive compensation, the house
   issues a compensating entry.
   A shortfall takes a compensating `xp_gain` or `item_found`.
3. An over-grant has no clawback in format 1.2.
   XP values are non-negative by the format.
   The character keeps the over-grant.
   The errata entry discloses it in full.

For a bad genesis, steps:
1. Record the error as an errata entry at once.
2. State the limit plainly: format 1.2 defines genesis at `seq` 0
   only.
   A trail with a bad genesis does not load a correct sheet.
3. The remedy is a new character.
   The house issues a fresh genesis to a new player address, or
   under a supersede rule if a format amendment adds one.
4. The amendment that adds a supersede rule is the named fix.
   Until it ships, no loader improvises one.

### 3.3 Endpoint outage

The loader reads the ledger directly.
Reads do not pass through the house.
An outage stops issuance only.

What players see:
- The loader opens existing characters as normal.
- The ceremony runs as normal.
  The ceremony is local to the wallet and the loader.
- Major Blood plays as normal.
- Creation shows the loader's designed offline message.
- Claims cannot submit.
  A run's claim lives in the page session.
  A closed session loses the unsubmitted claim.
  No progression was promised for an unsubmitted claim.
  The player replays the run to claim again.

Steps:
1. Confirm the outage scope: endpoint only, or ledger node too.
2. Post the status in the book as an errata entry if the outage
   passes one hour.
3. Restore the endpoint.
4. Report the outage window and the restored state in the same
   entry.

### 3.4 A derivation or verification bug

A bug in derivation or verification touches every character.
The response is freeze first, explain in the open, fix with proof.

Steps:
1. Freeze issuance at the endpoint at once.
2. Publish an errata entry the same day.
   The entry states what is known and what is not yet known.
3. Enumerate the affected trails.
   Entries stand on the ledger.
   The affected set is countable from the house's issuance log
   and the ledger itself.
4. Fix the core.
   The fix ships with a backward-read proof in the Aldric pattern:
   every unaffected trail derives byte for byte as before.
5. State the affected trails' remedy in the errata entry.
   Remedies follow playbook 3.2 where the type system allows.
6. Resume issuance only after the proof stands in the book.

## 4. The people side

### The PR pipeline

The site wording promises pull requests as the way to help.
This section keeps that promise operational.

PRs land in the blood-grimoire org's public repositories.
The cartridge format and core live in blood-cartridge.
The game lives in bloodhook-defense.
The book lives in grimoire.
Alfred reviews code and format PRs as the court's builder.
Mike merges on his word.
Zee holds owner standing as co-owner of the org.
A first response to a PR or issue lands within 48 hours.
The response states one of three things: accepted for review,
needs a change, or out of scope with the reason.
Merged work that ships is recorded in the book.
The record names the maker, as the site wording promises.
A format change ships as an appended amendment, never a rewrite.
A contributor's spell or fix follows the book's status ladder:
PROPOSED, then CAST on merge and proof, then VERIFIED only by a
reviewer who did not write it.

### The support surface

A stuck player asks in GitHub issues on blood-cartridge or
bloodhook-defense.
Issues are public.
Public questions get public answers with receipts.

What support can do:
- Read a trail from a public address and re-run the derivation.
- Name the exact entry or ceremony step that fails.
- Re-issue a compensating entry under playbook 3.2.
- Publish an errata entry when the fault is ours.

What support cannot do:
- Recover a lost wallet.
- Decrypt a character without the player's own ceremony.
- Edit, move, or delete a ledger entry.
- Move a character to another wallet.
The cannot list is the design's promise, stated kindly.
A character belongs to the player's wallet alone.
Support helps a player re-run the ceremony.
Support never holds a player's key, signature, or seed.
No support channel ever asks for them.

### Announcement cadence

Receipts come first.
An announcement follows a landed proof, never precedes it.
Every claim carries its scope.
Mainnet and testnet are named in every post.
CAST is not VERIFIED.
Numbers come only from records a reader can check.
Failures announce on the same cadence as wins.
The errata entries are the receipts for both.

## 5. The watch list

Five numbers, checked weekly.
Alfred reads them.
The weekly read lands as a dated entry under this section.

1. House float balance.
   Read by `account_info` on the house address.
   Compare against the thresholds of Section 1.
2. Entries issued in the week.
   Count the house account's `BLOODCART/1` Payments in
   `account_tx` for the week.
   Compare against the daily cap and the burn table's tier.
3. Claim refusal rate.
   Read from the endpoint's claim log: refusals over total
   claims.
   A rate above 10 percent in a week triggers a Section 2
   item 2 review.
   A rate near zero across a high-volume week also triggers
   review.
   Perfect acceptance at volume is itself a signal.
4. Unique characters.
   Count distinct destination addresses that hold a genesis
   entry.
   Read from the house issuance log, cross-checked against
   `account_tx`.
5. Endpoint errors.
   Read the 5xx count and rate from the endpoint host's log
   for the week.
   Any 5xx during an issuance is named in the weekly entry.

Weekly entries:
- 2026-12-26 — the plan stands written at the go-live.
  The first weekly read lands one week after the first mainnet
  genesis.

## Addendum — the alert ladder re-based to actuals, 2026-12-27

Appended under Astra's follow-up review (§5: "Re-base the growth and
alert model now"), adopted by Mike's ruling of 2026-12-27. The body of
this plan is not rewritten. Two of its statements are corrected here:
the float was funded at **3 XRP**, not 25 (the float log's first line
records the plan figure, not the funding; the adoption record of
2026-12-27 states the fact), and the alert ladder of Section 1 —
WATCH at 12 XRP, TOP-UP at 6 XRP, EMERGENCY at 2.5 XRP, top-up target
25 XRP — is **superseded**. Every one of its thresholds sat above the
actual funding and could never fire in its intended order.

### The read (XRPL mainnet, validated ledger 109283179, 2026-12-27)

- House balance: **1,994,152 drops**.
- Incoming, all time: 3,000,020 drops — the 3,000,000-drop funding
  (tx `2E2F7349…`) and two 10-drop payments.
- Outgoing, all time: 59 Payments, 1,000,058 drops in amounts and
  5,810 drops in fees — one 1,000,000-drop payment that activated the
  lab player account (tx `D44DF0E5…`), and **58 one-drop entries**
  (57 to the first player's wallet, 1 genesis to the lab player's).
- The ledger reconciles to the drop:
  3,000,020 − 1,000,058 − 5,810 = 1,994,152.
- Reserve: base reserve 1,000,000 drops; owner count 0; total reserve
  1,000,000 drops. **Spendable: 994,152 drops.**
- Observed cost per entry: 101 drops (the settlement record's figure:
  the 1-drop amount plus the house's fee), consistent with the totals
  above — 58 entries account for ≈5,858 of the 5,868 non-activation
  drops spent.

### The derivation

The ladder is set by **maximum permitted issuance**, not by the
observed rate, so it holds on the day adoption reaches the cap.

- Published caps: 1 creation per address per day; 10 claims per
  address per day; **200 entries per day globally**.
- Maximum permitted daily burn: 200 × 101 = **20,200 drops/day**.
- Current spendable buys 994,152 / 101 = **9,843 entries** —
  49.2 days at the global cap. (At the observed rate — 58 entries in
  the first ~29 hours, ≈48/day — the same spendable covers ≈205 days.
  The ladder does not rely on that rate.)

Thresholds are stated in days of maximum permitted burn, converted to
balances (spendable = balance − 1,000,000):

| State | Spendable below | Balance below | Meaning |
|---|---|---|---|
| WATCH | 606,000 drops (30 days) | 1,606,000 drops | Report balance and burn at every read |
| TOP-UP | 282,800 drops (14 days) | 1,282,800 drops | Mike tops up under the Section 1 procedure |
| EMERGENCY | 60,600 drops (3 days) | 1,060,600 drops | Genesis issuance pauses; claims continue while spendable lasts |

The EMERGENCY margin — 60,600 drops above the reserve — is the
emergency margin: 600 entries of headroom in which a top-up can land
before the reserve strands the account. At a balance of 1,000,000
drops the spendable float is zero by reserve rule and no issuance is
possible, as Section 1 already states.

**Current state: NORMAL.** The balance stands above WATCH, with
49.2 days of maximum permitted burn in hand. The weekly watch-list
reads of Section 5 compare against this ladder from this date.

## Standing limits of this plan

The stressed fee is a planning figure.
The throughput figure is a planning figure.
The claim average of 1.15 entries is an assumption from the
testnet proof shape, not a mainnet measurement.
The first weekly reads replace assumptions with measurements.
Where a measurement contradicts this plan, an errata entry says
so, and the plan's numbers update by amendment.
The plan does not authorize spending.
Mike's green light covers the go-live.
Top-ups follow his word under the procedure of Section 1.
