# Castle refund — decision package (CASTLE-05 tail)

**Status: PREPARED FOR MIKE'S RULING — NOTHING EXECUTED.** Prepared
2026-12-27 as Milestone 4, Package B. No transaction was signed,
submitted, or funded in the preparation of this package. The bait
has never opened; this package does not open it.

## The liability, exactly as preserved

- **Creditor:** the court's own rehearsal attacker account
  `r33GV5U79zU9dfEcEoQofCp79xPz8edwqH` (a throwaway testnet
  account; no third party is out of pocket).
- **Inbound:** `D1492BAA15D8301F900D114F262365087D4B4F34836A321E481DCFD92598B7CB`
  — a Payment of exactly **1,500,000 drops** to the retired
  Gatehouse carrying the correct DestinationTag **20261226** but
  the wrong amount, hence refundable under the toll rules.
- **Debtor:** retired Gatehouse `raG2yv7bs8NgW7x4kkvixYP27HLrXpPxkj`.
  Freeze balance **2,390,009 drops**, OwnerCount **3**, TOLL
  `888FF031…` installed with AMT 1,000,000 / DTAG 20261226 by
  SetHook `E294DE4C…` at ledger 15269659.
- **Verdict state:** the complete-observation verifier (Rev. 2)
  carries the liability as outstanding and preserved:
  principal 1,500,000, refunded 0, outstanding 1,500,000.
  REFUND_SETTLEMENT count over the verified interval: 0.

## Why it has not settled

Two attempts are on the record, both in the build tails:

1. Build 1: the refund emission `41EB97A6…` failed
   **tecUNFUNDED_PAYMENT**.
2. Build 2 tail: a 5,000,000-drop top-up (`207029C0…`) validated
   and was **refunded on sight by TOLL** (refund emission
   `89522D74…`) — TOLL accepts only an exact-amount, exact-tag
   payment as toll income; everything else is a wrong payment and
   is returned. The settlement payment itself (`A06DE574…`,
   exactly 1,500,000, memo-linked) then validated
   **tecUNFUNDED_PAYMENT**.

The arithmetic is the reserve floor, not the balance: floor =
1,000,000 base + 200,000 × OwnerCount 3 = **1,600,000 drops**;
spendable = 2,390,009 − 1,600,000 = **790,009 drops**, short of
the 1,500,000 principal by ≈ **710,091 drops plus the fee**. One
established fact shapes every option below: the retired
Gatehouse's **outgoing signed surface is not caged** (build 2
§1) — the settlement payment reached the ledger's funds check,
so the outgoing path is open the moment the account is funded
past the floor.

## The four candidate mechanisms

### 1. Exact-toll funding (TOLL accepts one tranche)

Send the retired Gatehouse exactly **1,000,000 drops with
DestinationTag 20261226** — the one form TOLL accepts as toll
income. Balance becomes 3,390,009; spendable 1,790,009 ≥
1,500,000 + fee; the settlement payment (exactly 1,500,000 to
`r33GV5…`, memo-linked to the inbound) then validates.

- **Steps:** 2 transactions (funding tranche; settlement).
- **Costs:** fees only (testnet; observed fees on this network
  run to tens of thousands of drops per transaction).
- **Risks/effects on the record:** the tranche is *toll income*
  on the ledger — the Gatehouse's toll count increments and its
  toll total rises by 1,000,000 that was never a visitor's toll.
  The season record needs an addendum naming the tranche as
  settlement funding, or the toll story is misstated. ≈290,000
  drops of spendable residue remain locked in the retired
  account afterward (still above its floor).

### 2. Reserve release alone — CANNOT settle (shown, not assumed)

The shortfall is ≈710,091 drops. The only owner-reserve release
available without governance is deleting ledger objects; the
retired Gatehouse's objects are its Hooks — and deleting a Hook
is a SetHook, i.e. mechanism 3. There is no non-governance
release of the required size. **This mechanism is closed by
arithmetic, and the package records it as closed rather than
leaving it as an unexplored option.**

### 3. Governance act on the retired account

The retired Gatehouse's own signer submits a SetHook clearing
its Hooks array; a plain top-up of the shortfall follows; then
the settlement Payment of exactly 1,500,000 to `r33GV5…`,
memo-linked to `D1492BAA…`; optionally a final SetHook
reinstalls TOLL restating AMT/DTAG (with the build-1
parameter-inheritance caveat attached).

- **Steps:** 3–4 transactions (clear; top-up; settlement;
  optional reinstall).
- **Costs:** fees only.
- **Risks/effects on the record:** the act lands **outside** the
  verified interval (15269649..15281988), so the Rev. 2 verdict
  is neither covered nor disturbed — it stands exactly as
  issued, and the settlement is a post-interval event the page
  classifier's REFUND_SETTLEMENT rule would recognize. The
  retired account's frozen configuration changes: with the
  reinstall it is restored parameter-for-parameter; without it,
  the retired account stands permanently hookless. The standing
  Gatehouse is untouched either way. Governance on Castle
  accounts is uncaged **by design** (the CASTLE-01 claim split:
  the wall claims public-adversary resistance, never
  custody-compromise resistance), so this mechanism uses the
  account exactly as its authority model intends.

### 4. Formal disposition without settlement

Close the item on paper: a disposition recorded in the book
stating that the liability is preserved and covered by the
debtor account's own freeze balance (2,390,009 ≥ 1,500,000),
that the creditor is the court's own throwaway account, that
the value is testnet-only, and that the item is carried as a
**known preserved liability** in any future opening manifest.

- **Steps:** none on the ledger; one book record.
- **Costs:** none.
- **Risks/effects on the record:** the liability never closes
  on the ledger; any future verifier run over a wider interval
  keeps reporting it outstanding. The disposition must never use
  the word "settled" — the honest words are *preserved*,
  *covered*, *disposed*.

## Alfred's lean (stated as a lean)

**Mechanism 3, the governance act.** It closes the liability on
the ledger rather than on paper; the account is retired, so its
governance is housekeeping, not a wall change — the wall that
was tested is the standing configuration, and the verified
interval is already closed. It costs two-to-three testnet
transactions and leaves the record cleaner than it found it.

The counter-consideration, named plainly: if the frozen
configuration of the retired account is itself part of the
exhibit Mike wants preserved untouched, mechanism 4 is the
respectable alternative and this package supports it. Mechanism
1 is the runner-up if TOLL must never be touched — it works,
at the price of the toll-classification wrinkle in the season
record. Mechanism 2 is not a real option (arithmetic above).

**What Mike's ruling would authorize, if given:** exactly the
steps of the chosen mechanism, on Xahau testnet, on the accounts
named above, and nothing else. Until then: nothing moves.
