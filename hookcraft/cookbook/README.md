# The Hook API Cookbook

The cookbook holds one Blood spell per Hook API function family. Stage S4 proved one Hook with one rule. The cookbook maps the rest of the API surface. Each chapter reuses the BloodHook pipeline from Stage S2. Each chapter states its proof level in the open. A validated module is not a live-fired module. A stub-checked module is not a live-fired module. The cookbook never upgrades a claim in the telling.

## The chapters

1. `01-accept-rollback/` — the decision pair, `accept` and `rollback`. Proof level: validated and stub-checked. The S4 log entry proves the same rule live.
2. `02-otxn-inspection/` — transaction reads, `otxn_type` and `otxn_field`. Proof level: validated and stub-checked.
3. `03-hook-param/` — install-time parameters, `hook_param`. Proof level: live-fired.
4. `04-state-counter/` — Hook state, `state` and `state_set`. Proof level: live-fired. The chapter includes a state read-back from the ledger.
5. `05-amounts-float/` — issued amounts, `float_sto_set`, `float_one`, `float_set`, and `float_compare`. Proof level: validated and stub-checked.
6. `06-hook-account-keylet/` — identity and indexes, `hook_account` and `util_keylet`. Proof level: validated and stub-checked.
7. `07-etxn-emit/` — emitted transactions, `etxn_reserve`, `etxn_details`, `etxn_fee_base`, and `emit`. Proof level: live-fired. The first live attempt failed, and the chapter records the failure and the fix.
8. `08-util-conversions/` — address conversions, `util_accid` and `util_raddr`. Proof level: validated and stub-checked.

## Beyond the eight

- `ribcage/` — the Cage, backlog build 1. A guard Hook over outgoing transactions: a per-transaction maximum, a destination allowlist, a daily cap in state, and a kill switch, all set by parameters. Proof level: live-fired. Log entry 0007 records the build.
- `pulse/` — the Oracle Keeper, backlog build 2. A validated price intake: one authorized updater posts a price in a marked payment, the Hook checks the sender, the sanity bounds, and a max change per update, and writes price, ledger time, and update count to state for any website to read. The chapter holds the reader script. Proof level: live-fired. Log entry 0008 records the build.
- `transfusion/` — the Splitter, backlog build 3. An incoming native payment splits by percentage shares from parameters, one emitted payment per share account, under a MIN floor and a sum rule. The chapter writes the EmitDetails in place through a slice view, where Chapter 7 copied the field in a stride walk. Proof level: live-fired. Log entry 0009 records the build.
- `bloodbank/` — the Tip Jar with Memory, backlog build 4. Tips count per sender in Hook state, one entry under each sender account ID, with a running total under TOT. Every MILE-th tip from a sender emits a THX thank-you payment back. A failed thank-you accepts the tip with "thanks failed", because a courtesy does not sink a sound tip. Proof level: live-fired. Log entry 0010 records the build.
- `bridle/` — the Offer Guard, backlog build 5. The Hook reads the Pulse price from a foreign account through `state_foreign` and rolls an OfferCreate back when the implied price stands outside a parameter band. The chapter records the `float_sto_set` header finding: the conversion expects the field header byte in front of the amount. Proof level: live-fired. Log entry 0011 records the build.
- `hourglass/` — the Time Vault, backlog build 6. Outgoing payments roll back until a parameter ledger time, read with `ledger_last_time`. The Hook keeps no state. The parameter is the whole lock. Proof level: live-fired. Log entry 0012 records the build.
- `valve/` — the Faucet Guard, backlog build 7. A claim is a DestinationTag 3 knock. Claims count per claimant in state inside a ledger-time period, and an allowed claim emits one drip. A claim at the cap rolls back. Proof level: live-fired. Log entry 0013 records the build.
- `toll/` — the Invoice Gate, backlog build 8. One invoice stands by amount and mark. The exact payment counts in state. Every other payment to the gate refunds in full by emission. Proof level: live-fired. Log entry 0014 records the build.
- `dual/` — the Two-Key Rule, backlog build 9. A spend above a threshold needs a fresh approval in state, written by a DestinationTag 9 knock from a named second account. The spend consumes the approval. Proof level: live-fired. Log entry 0015 records the build.
- `vigil/` — the Heartbeat Vault, backlog build 10. A DestinationTag 11 heartbeat from the named owner writes the ledger time to state. A DestinationTag 12 claim from the named beneficiary rolls back while the heartbeat is fresh. After the window the claim reads the vault balance through the slot API and emits the balance minus a kept reserve. Proof level: live-fired. Log entry 0016 records the build.

## The shape of a chapter

Each chapter folder holds five files. The file `main.blood` holds the Blood source of the spell. The file `package.blood` holds the package declaration. The file `module.wasm` holds the built module after the pipeline. The file `hook-validate.json` holds the validator result from the public testnet. The file `README.md` holds the write-up. A live-fired chapter also holds a `live-evidence.json` file. The evidence file holds addresses, transaction hashes, and balances. The evidence file holds no seeds.

## The law of the run

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. No account of Mike took part. No key of Mike took part. The seeds sit in JSON files in the spike folder with mode 600. No seed appears in this repository. No seed appears in the log. Log entry 0006 records the full run, with every failure the run met.

*Agents bound by Blood.*

## The receipt rule (standing rule, added 2026-12-26, Hardening Pass H1)

A live-fire result counts as accepted evidence only when `tools/check_receipts.py` passes on it. The tool stands in the grimoire repository at `tools/check_receipts.py`. The tool queries the Xahau testnet node for every claimed transaction in the chapter evidence file. The tool verifies the hash, the validated flag, the ledger index, the result code, and the Hook executions against the ledger. A result with no passing receipt check stands as a claim, not as evidence. Run the tool on the chapter evidence file before the lane calls a live fire accepted.
