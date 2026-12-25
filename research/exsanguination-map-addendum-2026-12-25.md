# Addendum to the exsanguination map — the outside review rulings

On 2026-12-25 Mike brought an outside review of the port plan to the lane. The review proposed a pure core with transport at the edge, a package split that mirrors xrpl.js, Xahau readiness from day one, and a five phase porting order. The lane checked the review against the record. Mike ruled: go with the leans, agree with the declines, green light when the court reaches the step. This file records the rulings. The map file stands unchanged.

## What the review found already standing

The pure core with transport at the edge stands built. The blood-xrpl package holds caps empty. Petition and Mock carry transport. Keys enter signing functions as arguments. No signing function reads OS randomness. Signature cross-verification stands done past the review ask. Both curves match the Python stack byte for byte. The ledger accepted both capstone signatures. The review porting order matches the map batch order in shape. The lane counts the match as independent convergence, not as new direction.

## Ruled adopted

1. **The codec grows definitions-driven.** The generalization step after Batch A generates codec knowledge from a definitions table. The table maps field names, type codes, and transaction type IDs. Hand-written per-type code stops at the Batch A layer. The Xahau delta then lands as a definitions swap, not a rewrite. The ruling activates at the Batch B design step. Batch A finishes as dispatched.
2. **xrpl.js fixture vectors stand as a second oracle.** Codec work from Batch B onward checks against the JS fixtures beside xrpl-py parity. The second oracle covers the one surface the map found Python cannot check, the JS hashes suite. Two oracles must agree before a piece claims parity.
3. **NetworkConfig stands as a design note for Batches B and C.** Address prefixes, network IDs, and reserve and fee defaults live in one config struct. No autofill path bakes XRPL mainnet constants into code. The Xahau NetworkID field makes the struct necessary, not decorative.
4. **The transport effect stands as a design note for Batches B and C.** The read frame design names a formal transport interface. Petition serves live calls through it. Mock serves deterministic tests through it. The interface gets defined when Batch B gets designed, not before.

## Ruled declined

The review offered three services: design the definitions code generation, define the transport effect interface, and audit the package against xrpl.js edge cases. Mike agreed with the lane declines. The ideas stand adopted. The hands stay with the court. Outside reviews enter this lane as evidence. The court builds its own work.

## Scope

No ruling in this file starts a build. Batch A runs as dispatched. The adopted items bind the Batch B design step and later steps. Each batch still takes its own green light.
