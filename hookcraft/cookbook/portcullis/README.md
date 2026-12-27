# Portcullis — the Castle Gate (Castle build 2)

Family: the purpose-built composition — `otxn_field`, `otxn_type`, `hook_param`, `state`, `state_set`, `ledger_last_time`, `util_keylet`, `slot`, `etxn` emission. Proof level: live-fired on Xahau testnet (install, battery, closure demonstration — log entries 0019 and 0020).

## What the Hook does

The Portcullis is the first purpose-built Castle Hook (SOL Castle review section 3; adopted in `strategy/CASTLE-ADOPTION-2026-12-26.md`). It stands on the Castle's Dispenser account and succeeds VALVE v1 there, owning in one module the five things SOL required it to distinguish:

1. **Incoming legitimate claims.** A native Payment to the Dispenser with DestinationTag 3, the exact KNOCK amount, and the defined simple Payment form (no partial-payment flag, no SendMax, no DeliverMin, no Paths). A claim is rationed per claimant (CAP inside a fixed PER window, the VALVE v1 rule), charged against the season authorization cap at authorization time, bounded by the season window and the season state machine, and paid exactly DRIP by emission.
2. **Valid Hook-authorized emissions.** The module's own emitted drip, recognized on the outgoing side by protocol behavior, never by a reproducible marker: an emitted transaction is the only transaction on the account that carries EmitDetails and an empty SigningPubKey. A submitted transaction cannot carry ledger-assigned EmitDetails, and an unsigned submitted transaction cannot pass signature verification. The outgoing branch tests exactly those two protocol facts, then verifies the emission shape this module can make (a Payment of exactly DRIP).
3. **Direct account-signed transfers.** An outgoing Payment with a signature rolls back with "direct spend refused" (code 31). This is the CASTLE-01 answer on this account: the account's own key no longer walks value out of the Dispenser past this Hook.
4. **Disallowed transaction types.** Every outgoing type except SetHook rolls back with "type refused" (code 32).
5. **Authorized governance and recovery.** An outgoing SetHook accepts with "governance". The account authority can always replace or remove this Hook; the cage never bricks its own governance. Recovery from any state is: govern.

## The season controls (the VALVE v2 minimum extract)

- `SCAP` — the season-wide authorization cap in drops. GTOT state accumulates authorized drops; a claim that would push GTOT past SCAP rolls back with "season cap reached". SCAP has **no nonzero fallback**: a missing or short SCAP reads as 0 and every claim refuses. The installer must set SCAP. On the standing Dispenser, SCAP is 88,000,000: the 100,000,000 season budget minus the 12,000,000 authorized under VALVE v1 in build 1.
- `SEASON` — the season identifier, carried as a parameter so the install receipt binds the module to the season it serves.
- `OPENAT` / `CLOSEAT` — the preconfigured season bound in ledger time. A claim before OPENAT rolls back "season not open" (code 20); at or after CLOSEAT, "season closed". CLOSEAT is the authorization close; settlement close is an evidence-layer point, not a Hook state.
- The season state machine, state key `SEAS`: 0 (or absent) is NOT OPEN, 1 is OPEN, 2 is CLOSED. An incoming Payment with DestinationTag 76 from the OPER account opens (only from state 0) and writes `AOL`, the authorization-open ledger time. A knock with tag 77 from OPER writes state 2 and `ACL`, the authorization-close ledger time. This is the CASTLE-02 emergency closure: a ledger condition, not a website condition. A knock with either tag from any other account rolls back with "not the operator" (code 28).
- `MINRES` — the minimum reserve in drops. Before emitting, the Hook reads its own balance through the account keylet and slot API (the VIGIL pattern) and refuses with "reserve floor" when balance < MINRES + DRIP + MAXFEE.
- `MAXFEE` — the maximum permitted emission fee in drops. A priced emission fee above MAXFEE rolls the claim back with "emission fee too high" before the emit call.

## The claim rule set, in the order the Hook runs it

1. Season state. SEAS 0 refuses claims with "season not open"; SEAS 2 refuses with "season closed" (code 21). The OPENAT/CLOSEAT window bounds apply inside state 1.
2. Operator knocks. Tags 76/77 from OPER open and close; from anyone else, "not the operator".
3. Form. The claim must be a native Payment of exactly KNOCK drops (a wrong amount rolls back "wrong knock", code 24), DestinationTag 3, simple form — a partial-payment flag or a complex form refuses (code 22, proven in the stub battery; the live partial probe was refused by the ledger itself before any Hook firing).
4. Ration. The claimant's count inside the fixed PER window must stand below CAP, else "claim cap reached" (code 1).
5. Season reservation. GTOT + DRIP must not exceed SCAP, else "season cap reached". The reservation is written at authorization: the count, period, and GTOT writes stand when the claim accepts.
6. Reserve and fee. Balance must clear MINRES + DRIP + MAXFEE; the priced emission fee must not exceed MAXFEE.
7. Emission. The Hook emits exactly DRIP to the claimant and accepts with "dripped".

## Emission failure policy

Court rule, carried from VALVE v1 and H1: a failed emission step at Hook time rolls the claim back; the rollback discards the count, period, and GTOT writes, so a failed drip consumes neither the claimant ration nor the season reservation. A ledger-level emission failure after acceptance stands in the H1 outcome classes for the evidence layer to reconcile; this module does not reclaim it (SOL deferred automatic recovery of failed allowances).

## The parameter layout

All parameters ride in the SetHook transaction. Values are 8-byte big-endian drops unless named otherwise: `CAP` (claims per window), `PER` (window, ledger-seconds), `DRIP`, `KNOCK`, `SCAP`, `SEASON` (identifier), `OPENAT`, `CLOSEAT`, `MINRES`, `MAXFEE`, and `OPER` (20-byte account ID of the operator).

## The state layout

Namespace: the Castle namespace. Keys: `SEAS` (1 byte: 0/1/2), `AOL` and `ACL` (authorization-open and authorization-close ledger times, written by the operator knocks), `GTOT` (8-byte authorized total), and the VALVE-layout claimant entries (count under the claimant's account ID, period start under the account ID plus byte 0x50) — VALVE v1's ration history carries across the install in the same layout.

## Remaining trust assumptions, stated as SOL required

- Governance authority is NOT caged. A SetHook signed by the account can replace or remove this Hook and change every parameter. Season one does not claim proof against unrestricted governance authority; governance integrity is an evidence-layer verdict (invariant Revision 2), not a Hook guarantee.
- The emission provenance test trusts two ledger protocol facts: EmitDetails is ledger-assigned to Hook emissions and cannot be carried by a submitted transaction as an emission, and an emitted transaction carries no SigningPubKey. This module is the only Hook on the Dispenser; an emission from this account can only be this module's own.
- The operator knocks are authority by account, not by secret: anyone who can sign for OPER can open or close the season. OPER is a court account under lab custody.
- Incoming non-claim Payments accept as ordinary money. The funding paths (Keep refills, sponsorship shares) depend on that acceptance, as they did under VALVE v1.

## The install

Installed on the standing Dispenser `rsh9aJjgwxs2fv7RAAXaCr4BHYAN1N8GSm` in transaction `75B0301CFD553FB685455E25886C64B444CE5D425C88382E16BD0EB6AF77D95C` at ledger 15270790, replacing VALVE v1. HookHash `A377520926271EAA437BA318C66EA0A84E5DCE692DE37407DF2FC6DBBFA22BE4` — the SHA-512-half of `module.wasm` beside this page. Parameters: CAP 3, PER 86,400, DRIP 1,000,000, KNOCK 1,000, SCAP 88,000,000, SEASON 1, OPENAT 0, CLOSEAT 0, MINRES 2,000,000, MAXFEE 100,000, OPER the court operator account. The account's Hook entry stores no parameter list: every installed value matches the HookDefinition's standing set, the build-1 inheritance fact, and each value stands proven effective by the battery in log 0019.
