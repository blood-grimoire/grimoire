# The Pulse — the Oracle Keeper (backlog build 2)

Family: the validated intake composition — `otxn_field`, `hook_param`, `state`, `state_set`, `ledger_last_time`. Proof level: live-fired.

## What the Hook does

The Oracle Keeper holds one price on one account. One authorized updater posts the price. The Hook checks the post before the price lands. The Hook writes the price, the ledger time, and an update count to Hook state. Any website reads the state through the node API. The read needs no key and no signature. The backlog names the shape: the website read is off-chain and free, and the Hook guarantees only authorized, in-bounds updates ever land.

## The encoding

The price rides in the payment Amount. The amount is native XAH. The drops value is the price in micro-units. The encoding is the identity: price_micro equals drops. A price of 2.6 units rides as a payment of 2,600,000 drops. The payment amount is dust. The dust stays on the oracle account. One update adds one price of dust to the oracle balance.

## The update mark

A Payment to the oracle account with DestinationTag 1 is a price update attempt. A Payment without the tag is ordinary money. The Hook accepts the payment and does not touch the price state. An amount alone cannot carry intent. Every payment carries an amount. The tag is the door that marks an update. The design text for this build asks for two behaviors at once: a stranger update rolls back, and a stranger plain payment accepts. The tag separates the two doors. The chapter states the choice in the open.

## The rule set, in the order the Hook runs it

1. Scope. An incoming transaction that is not a Payment accepts at once.
2. Arrival. A Payment that names another account as destination accepts. The Hook governs payments that arrive at the oracle account. A failed destination read rolls back with "account read failed" and code 5. A keeper that cannot tell where a payment lands fails closed.
3. The mark. A Payment to the oracle account without DestinationTag 1 accepts as an ordinary payment. The price state does not move. A tag with any other value is also ordinary money.
4. The keeper. The sender must equal the UPD parameter. Any other sender of a marked payment rolls back with "not the keeper" and code 1. A missing or short UPD parameter means no keeper stands. Every marked payment then rolls back.
5. The amount form. A marked payment whose amount is not native XAH rolls back with "not native XAH" and code 2. A marked payment with an issued amount is a malformed update. The keeper fails closed.
6. The bounds. A price below the MIN parameter or above the MAX parameter rolls back with "price out of bounds" and code 3.
7. The jump. A price that moves more than the BPS parameter allows from the last price rolls back with "price jump too large" and code 4. The first update after install accepts any in-bounds price. No last price stands yet.
8. The write. An accepted update writes PRICE, LTIME, and UPDN. The Hook then accepts with "ok". A failed write rolls back with "state failed" and code 6. A rolled-back transaction discards its state writes. The state therefore holds accepted updates only.

## The parameter layout

All parameters ride in the SetHook transaction. The installer and the Hook must agree on every encoding.

- `UPD` — 20 bytes. The bytes hold the one authorized updater account ID.
- `MIN` — 8 bytes. The bytes hold the lower sanity bound in micro-units, plain big-endian. A missing or short value falls back to 1 micro-unit.
- `MAX` — 8 bytes. The bytes hold the upper sanity bound in micro-units, plain big-endian. A missing or short value falls back to 1000000000000000 micro-units.
- `BPS` — 8 bytes. The bytes hold the max change per update in basis points of the last price, plain big-endian. A missing or short value falls back to 5000, a 50 percent limit. A value above 10000 reads as 10000. The jump rule never allows a move larger than the last price itself.

The allowed jump is the last price times BPS over 10000. The Hook computes the bound as (last / 10000) × BPS + ((last % 10000) × BPS) / 10000. The division runs first, in two parts, so no product overflows a 64-bit word.

## The state layout

Three keys stand under the cookbook namespace.

- `PRICE` — 8 bytes. The bytes hold the current price in micro-units, plain big-endian.
- `LTIME` — 8 bytes. The bytes hold the ledger last time at the last accepted update, plain big-endian. The value is Ripple-epoch seconds.
- `UPDN` — 8 bytes. The bytes hold the count of accepted updates, plain big-endian.

## The read path, for websites

A reader sends one `ledger_entry` request per key. The request names the oracle account, the namespace ID, and the key right-aligned in a 32-byte field. The node returns the HookState object. The field HookStateData holds the 8 value bytes. The field PreviousTxnID names the transaction that last wrote the entry. The file `read-price.mjs` in this chapter is the working reader. The script prints the price in micro-units and in whole units, the ledger time as a raw value and as an ISO date, and the update count. A website runs the same three requests and renders the same fields. Staleness is the reader check: the reader compares LTIME against the current ledger time and decides how old a price it will show.

## Module facts

- Size: 3,955 bytes. The cap is 65,535 bytes.
- Static instructions: 1,603.
- The validator counts a worst case of 54,835. The cap is 65,535. The margin is 10,700.
- Imports: 10, all from `env`. The set matches the Ribcage set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- The first pipeline run failed validation. The module kept a second defined function, the Blood trap-record helper. The helper type stands used by no import and no entry point. The validator rejects such a type. A per-chapter WAT surgery inlines the helper at its two call sites and deletes the helper. The surgery file sits in the spike folder beside the build. Chapter 7 met the same failure first. Log entry 0008 records the run.

## Evidence

A Node check with stub imports passes 15 cases of 15. The stub store persists across Hook calls inside one process. The cases cover the first update, an in-band update, an update at exactly the jump limit, an over-jump rollback, an over-MAX rollback, an under-MIN rollback, a stranger update attempt, a stranger plain payment, an updater plain payment, a payment with a different tag, an issued-amount update attempt, an incoming non-Payment, a payment to another account, and a missing UPD parameter in both doors. The stub check asserts the PRICE, LTIME, and UPDN contents after the cases that write state, and after the cases that must not.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record, with a state read-back after each step that matters.

- Oracle account: `rJDxdW4oex8KsgPbb3bBSd9XwYWGrCCAJR`. Updater account: `rBzGmJLwp6igacbANsyXEG7V9c82fsPNmR`. Stranger account: `rE7pqnwvaFMMDtzNrTA83JXzSXNGvtFgWF`. The faucet funded all three accounts.
- Parameters: UPD the updater account ID `788620687B502E3781731A3BD7B66707FD1D0B35`, MIN 1000000 micro-units, MAX 10000000 micro-units, BPS 1000.
- Install transaction: `28B18257009F7C6287A3CF7C134EC9E07EC99FAB1CDB39630820A39711A01E1D`. Result: tesSUCCESS.
- Update (a), the first update at 2500000 micro-units from the updater: `37C105D0F0FD90C1B695FC64802C93BD68ADF5B86FC1B7F6CC6EBABAF3CC2AE5`. Result: tesSUCCESS. The Hook returned "ok". A read-back then returned PRICE `00000000002625A0`, 2500000. LTIME held 851547803. UPDN held 1. All three entries name update (a) as the previous transaction.
- Update (b), an in-band update at 2600000 micro-units, a rise of 4 percent: `6EC3E5826A94B0734BD7A4FFC7C08E6B329B6D23116D5F69F6FCF29B3B6FB541`. Result: tesSUCCESS. The Hook returned "ok". A read-back then returned PRICE 2600000. LTIME held 851547811. UPDN held 2.
- Update attempt (c), 2600000 micro-units from the stranger with the update mark: `7E9B3671AFB6D4C3F79A174DD5A82276F151A7964941AE21911135B7FC0C75FD`. Result: tecHOOK_REJECTED. The Hook returned "not the keeper" with code 1. A read-back then returned the state unchanged. PRICE still held 2600000. UPDN still held 2. Every entry still named update (b) as the previous transaction.
- Update attempt (d), 20000000 micro-units from the updater, above MAX: `B730F655F87C8FFBCB447FCEF0F50D6E97A9D59D37EF4313D09F77F35BFB2DB9`. Result: tecHOOK_REJECTED. The Hook returned "price out of bounds" with code 3.
- Update attempt (e), 3000000 micro-units from the updater, a rise of 15.4 percent against a 10 percent limit: `F9DD667426FB39B7031ABDC3B67A82FE0A8765D5538BC6EE6842BC1C7A870521`. Result: tecHOOK_REJECTED. The Hook returned "price jump too large" with code 4.
- Payment (g), a plain payment of 1000000 drops from the stranger with no tag: `E3FC86A5F372FE9AB53AB931C0BF374F1E7BF1313CAEE32307CDA37EE1AEDCDE`. Result: tesSUCCESS. The Hook returned "ok". The state did not move.
- Read (f), the reader script against the public API, run standalone after the fire: the script printed price 2600000 micro-units (2.600000 units), last update ledger time 851547811 (2026-12-25T21:03:31.000Z), and updates accepted 2. The final stored price is 2600000 micro-units.

## Limits

- The Hook validates updates. The Hook cannot fetch a price. No network access stands in a Hook. The updater is the price source, and the Hook is the gate on the source. A compromised updater can post any in-bounds, in-jump price. The bounds and the jump rule bound the damage per post. The rules do not judge the price against the world.
- Staleness is the reader check. The Hook writes LTIME at each accepted update. The Hook cannot act on age. A Hook has no timer. A reader that shows a price must compare LTIME with the current ledger time and refuse a price that stands too old for the reader purpose.
- The first update anchors the jump rule. The first update accepts any in-bounds price. A wrong first price inside the bounds stands. Later updates move from the wrong price at most BPS at a time. The installer chooses the updater. The first post is trusted by design.
- The update dust accumulates. Each accepted update pays its price in drops to the oracle account. The balance grows by the price on every update. The amounts are dust by construction. A long-lived oracle still collects the sum.
- One price stands per account. The state holds one PRICE entry. A second asset needs a second oracle account, or a key layout with one key per asset. This chapter keeps one asset.
- The BPS clamp is a policy choice. A BPS value above 10000 reads as 10000. An installer who wants a larger single jump must reinstall with a new module or accept the cap. The chapter states the cap in the open.
- The fallbacks are policy choices, not laws of Hooks. An installer who sets no MIN, MAX, or BPS gets a bound of 1 to 1000000000000000 micro-units and a 50 percent jump limit. An installer who sets no UPD gets a keeper that rejects every update and accepts every plain payment.
- The metadata field HookStateChangeCount does not map one-to-one onto the three state writes. This run observed 2 on the first accepted update, 4 on the second, and 1 on the over-jump rollback, a transaction that wrote nothing. The chapter offers no theory for the counts. The ledger read-back carries the state proof.
