# The Hookcraft backlog — Hooks to develop

Filed 2026-12-25 from a planning pass with Mike. Each entry names the function, the shape, and the proof the chapter needs. The law stands for every entry: testnet first, throwaway accounts, no mainnet without a separate word from Mike.

## The capability model (the shape every design must fit)

A Hook runs only when a transaction touches the account. A Hook has no timer. A Hook has no network access. A Hook sees the triggering transaction, ledger objects the Hook slots, and the Hook own state. A Hook can do four things: accept, roll back, write state, and emit transactions. Every design in this list is a composition of those four moves. The brain lives off-chain. The Hook is the reflex and the cage.

## The list

### 1. The Cage — a guard Hook for a trading account

- Function: the Hook vetoes outgoing transactions from the account. Rules: a max size per transaction, an allowlist of destinations, a daily cap in Hook state, a kill-switch parameter.
- Why first: the pattern completes the caged-autonomy shape. An off-chain agent proposes trades. The cage disposes, on-chain, and the agent cannot exceed the cage even if the agent fails or is compromised.
- Proof: install on a throwaway account. Fire an in-rules trade (accept), an over-size trade (rollback), an off-allowlist trade (rollback), and the kill switch (all rollback).
- Status: BUILT 2026-12-25, working name Ribcage. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/ribcage/`. Log entry 0007 records the build and the live fire. Version 1 guards outgoing native Payments; the kill switch covers every outgoing type. The chapter write-up states the v1 limits in the open.

### 2. The Oracle Keeper — a validated price intake

- Function: one authorized updater account sends the price in a transaction. The Hook checks the sender, checks the price against sanity bounds and a max change per update, and writes price plus ledger time to Hook state. Any website reads the state through the node API.
- Why second: the oracle feeds the Cage and the Offer Guard below. The website read is off-chain and free. The Hook guarantees only authorized, in-bounds updates ever land.
- Proof: an update from the updater lands. An update from a stranger rolls back. An out-of-bounds jump rolls back. The state read returns the stored price and time.
- Status: BUILT 2026-12-25, working name the Pulse. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/pulse/`. Log entry 0008 records the build and the live fire. The update door carries a mark: DestinationTag 1 marks an update attempt, and an unmarked payment accepts as ordinary money. The chapter states the mark choice, the BPS cap at 10000, and the first-update trust in the open.

### 3. The Splitter — shares on receipt

- Function: an incoming payment is split by fixed percentages. The Hook emits one payment per share account. The cookbook tithe chapter (Ch. 7) is the seed pattern.
- Use: royalties, payroll shares, a tip jar with partners.
- Proof: one payment in. The emitted payments land. The balances reconcile to the drop, fees named.
- Status: BUILT 2026-12-25, working name Transfusion. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/transfusion/`. Log entry 0009 records the build and the live fire. The chapter states the sum rule, the MIN floor, and the rollback-on-emission-failure choice in the open.

### 4. The Offer Guard — a price band on offers

- Function: the Hook reads the Oracle Keeper state. An OfferCreate from the account rolls back when the offer price stands outside a parameter band around the oracle price.
- Why: the trading cage gains a price input. The account cannot fat-finger an offer far from market.
- Proof: an in-band offer stands. An out-of-band offer rolls back.
- Status: BUILT 2026-12-25, working name the Bridle. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/bridle/`. Log entry 0011 records the build and the live fire. Version 1 prices the XAH-sell shape only: TakerGets native and TakerPays issued. The chapter records the `float_sto_set` header finding in the open: on this node the conversion expects the serialized amount with its field header byte in front, and Chapter 5's raw-buffer form misparses.

### 5. The Time Vault — a savings lock

- Function: the Hook accepts incoming payments. Outgoing payments roll back until a ledger time set by parameter. After the time, outgoing payments pass.
- Proof: an early withdrawal rolls back. A withdrawal after the time passes. Testnet ledger time drives both proofs.
- Status: BUILT 2026-12-25, working name the Hourglass. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/hourglass/`. Log entry 0012 records the build and the live fire. Version 1 guards outgoing Payments only. A missing UNLOCK parameter means the vault never opens. The chapter states both limits in the open.

### 6. The Faucet Guard — a rate limiter

- Function: the Hook counts claims per account per period in Hook state. Claims past the cap roll back. The period resets by ledger time in state.
- Use: giveaway and faucet accounts that must not drain.
- Proof: claims to the cap pass. The next claim rolls back. A claim in the next period passes.
- Status: BUILT 2026-12-25, working name the Valve. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/valve/`. Log entry 0013 records the build and the live fire. A claim is an incoming Payment with DestinationTag 3. An allowed claim emits one drip. The chapter states the per-account ration and the fixed-window shape in the open.

### 7. The Invoice Gate — exact-match intake

- Function: the Hook accepts a payment only when the amount equals a parameter amount and a memo or parameter carries the invoice mark. A wrong payment emits a refund payment back to the sender.
- Proof: the exact payment lands. A wrong-amount payment rolls back or refunds, with the emitted refund in the ledger evidence.
- Status: BUILT 2026-12-25, working name the Toll. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/toll/`. Log entry 0014 records the build and the live fire. The mark is a parameter DestinationTag value. A wrong payment refunds in full by emission. A missing AMT parameter means no invoice stands and the gate accepts all payments. The chapter states the open-gate choice in the open.

### 8. The Two-Key Rule — a threshold approval

- Function: an outgoing transaction above a parameter threshold rolls back unless a matching approval payment from a second named account stands in state within a window. The approval writes state. The spend consumes the approval.
- Proof: a large spend without approval rolls back. An approval lands. The same spend passes. A second spend without a fresh approval rolls back.
- Status: BUILT 2026-12-25, working name the Dual. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/dual/`. Log entry 0015 records the build and the live fire. The approval is a DestinationTag 9 knock from the named second account. The approval covers a window, not a named spend. Version 1 guards outgoing Payments only. The chapter states both limits in the open.

### 9. The Heartbeat Vault — a dead-man drip

- Function: the owner sends a heartbeat transaction. The Hook writes the heartbeat ledger time to state. A claim transaction from the beneficiary rolls back while the heartbeat is fresh. After the expiry window, the claim emits the balance to the beneficiary.
- Limit, stated plainly: the Hook cannot act alone. A person or agent must send the claim. The vault is reactive, never autonomous.
- Proof: a claim inside the window rolls back. A heartbeat moves the window. A claim after expiry emits.
- Status: BUILT 2026-12-25, working name the Vigil. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/vigil/`. Log entry 0016 records the build and the live fire. A claim is an incoming Payment with DestinationTag 12 from the named beneficiary, and a heartbeat is a DestinationTag 11 payment from the named owner. The claim emits the balance minus a kept reserve. The chapter records two corrections to Chapter 6 in the open: the `util_keylet` account type is the enum 3, not the serialized prefix 97, and the `sfBalance` field code is 393218, not 393219. The chapter states the claim-door-only limit in the open.

### 10. The Tip Jar with Memory

- Function: the Hook counts tips per sender in state. At a milestone count, the Hook emits a small thank-you payment back.
- Proof: tips accumulate in state. The milestone tip emits the thank-you. Balances reconcile.
- Status: BUILT 2026-12-25, working name the Bloodbank. Proof level: live-fired. The chapter stands at `hookcraft/cookbook/bloodbank/`. Log entry 0010 records the build and the live fire. The chapter states the per-sender state growth and the accept-on-emission-failure choice in the open.

## The order (Alfred lean, Mike rules)

1. The Cage. The cage completes the agent story and guards every later trading design.
2. The Oracle Keeper. The oracle feeds the cage, the Offer Guard, and any website display.
3. The Splitter. The parts stand proven in the cookbook. The win is quick.
4. The rest follow by appetite.

The ruled order stands complete. Mike ruled a queue of four builds on 2026-12-25: the Cage, the Oracle Keeper, the Splitter, and the Tip Jar with Memory. All four stand built at proof level live-fired: the Cage as Ribcage (log 0007), the Oracle Keeper as the Pulse (log 0008), the Splitter as Transfusion (log 0009), and the Tip Jar with Memory as the Bloodbank (log 0010).

The second ruled queue stands complete. Mike ruled a queue of six builds on 2026-12-25, in the order typed: the Offer Guard, the Time Vault, the Faucet Guard, the Invoice Gate, the Two-Key Rule, and the Heartbeat Vault. All six stand built at proof level live-fired: the Offer Guard as the Bridle (log 0011), the Time Vault as the Hourglass (log 0012), the Faucet Guard as the Valve (log 0013), the Invoice Gate as the Toll (log 0014), the Two-Key Rule as the Dual (log 0015), and the Heartbeat Vault as the Vigil (log 0016). All ten entries in this backlog now stand built at proof level live-fired.

## Design record — the Castle (2026-12-26)

Status: DESIGN ONLY. Mike ruled a design record first on 2026-12-26. No Castle build stands authorized.

The Castle is a composition and spectacle design. The Castle is not an eleventh backlog Hook. The design record stands at `strategy/CASTLE-DESIGN-2026-12-26.md`. The record composes the proven Hooks into a role-isolated testnet wall. The record names the composition gaps and the decisions that stand with Mike.
