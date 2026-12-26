# The Dual — the Two-Key Rule (backlog build 9)

Family: the approval in state — `hook_param`, `state`, `state_set`, `ledger_last_time`, `otxn_field`. Proof level: live-fired.

## What the Hook does

The Two-Key Rule puts a second key on large spends. The backlog names the shape: an outgoing transaction above a threshold rolls back unless a matching approval from a second named account stands in state within a window. The approval writes state. The spend consumes the approval. One person holds the vault key. A second person holds the approval knock. A large spend needs both, in that order, inside the window. Neither key alone moves large money.

## The rule set, in the order the Hook runs it

1. Scope. A transaction that is not a Payment accepts at once. Version 1 guards the payment door only. The chapter states the limit in the open.
2. Direction. The transaction is incoming when its Destination field names the hook account. The transaction is outgoing when its Account field names the hook account and the destination does not. Any other payment accepts. A failed account read rolls back with "account read failed" and code 7. A two-key rule that cannot tell direction fails closed.
3. The approval door. An incoming Payment with DestinationTag 9 is a knock. The mark is a constant of this chapter. The Pulse and Valve chapters set the precedent for tag doors. An incoming Payment without the mark accepts as ordinary money. The vault takes deposits from anyone.
4. The second key test. The sender of a knock must be the APPR account. APPR holds the second account ID, 20 bytes. A knock from any other sender rolls back with "not the second key" and code 4. A missing or short APPR means no approval can ever stand. Every knock then rolls back, and every large spend rolls back for want of an approval. The chapter states the fail-closed shape in the open.
5. The approval write. A valid knock writes the ATIM state entry. The value is the ledger time of the knock, 8 bytes, plain big-endian. The knock accepts with "approved". A failed state write rolls back with "state failed" and code 5. A failed clock read rolls back with "no ledger time" and code 6. The approval is the signed knock. The amount and the amount form of the knock are free. The chapter states the choice in the open.
6. The spend form. An outgoing Payment with a non-native amount rolls back with "not native XAH" and code 3. The cage reads native amounts only. The Ribcage set the precedent.
7. The threshold. A spend at or below THRESH accepts. THRESH holds the threshold in drops, plain big-endian. A missing or short THRESH falls back to 10000000 drops, 10 XAH. A THRESH of 0 reads as the fallback.
8. The approval test. A spend above THRESH reads ATIM. A missing entry, or an entry of zero, rolls back with "no approval" and code 1.
9. The window. WIN holds the window in seconds, plain big-endian. A missing or short WIN falls back to 3600, one hour. A WIN of 0 reads as the fallback. The approval age is the ledger time minus ATIM, by subtraction, so no sum can overflow. An age above WIN rolls back with "approval stale" and code 2. An approval timestamp in the future — ATIM greater than the ledger time at the spend — rolls back with "approval from future" and code 8, and the approval stands unconsumed. Corrected 2026-12-26 under HC-07: the original text read a future approval as fresh; that shape failed open and is superseded by this rule.
10. The consume. A fresh approval is consumed before the spend accepts. The Hook writes eight zero bytes over ATIM. One approval covers one spend. A second large spend needs a second knock. A failed consume write rolls the spend back with "state failed" and code 5. The approval then stands unspent, and the spender may retry.

## The parameter layout

- `THRESH` — 8 bytes. The spend threshold in drops, plain big-endian. A missing, short, or zero value falls back to 10000000.
- `APPR` — 20 bytes. The bytes hold the second account ID. A missing or short value means no approval can ever stand.
- `WIN` — 8 bytes. The approval window in seconds, plain big-endian. A missing, short, or zero value falls back to 3600.

## The state layout

- `ATIM`, 4 bytes — the value is the ledger time of the standing approval, 8 bytes, plain big-endian. A missing entry, or a value of zero, means no approval stands.

## Module facts

- Size: 3,642 bytes. The cap is 65,535 bytes.
- Static instructions: 1,461. The validator counts a worst case of 54,693. The cap is 65,535. The margin is 10,842.
- Imports: 10, all from `env`. The set is the cookbook base set plus the state pair and `ledger_last_time`.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- The build needed no WAT surgery. The step3 build folded to one defined function on its own.

## Evidence

A Node check with stub imports passes 15 cases of 15. The stub keeps a persistent state store for the ATIM entry. The cases cover a big spend with no approval, a spend at the threshold, a small spend, a stranger knock, a valid knock, a big spend inside the window consuming the approval, a second big spend refused, a second knock, a stale spend past the window, a spend at the window edge standing, an IOU spend rollback, an outgoing non-payment, an untagged deposit, an untagged payment from the second key writing no approval, and a final big spend refused.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record.

- Vault account: `rwhqs3ueLtXMSTqWvN9FhYuG8i3aspmHhG`. Second account: `rHVoRRHkoshzSkrHGUCV6SYzoF7zGrr6Fr`. Destination account: `rEgcwnvkW7XXxzWDgQrZVBkhUA3S8Uwsnf`. Stranger account: `rHfbKm6MZJMhKh2vio9gJdGUYAe6kxJD8T`. The faucet funded all four accounts.
- The Dual installed on the vault in transaction `571E41F3FBA7CDF72F81551B223461B102671BE6C7BDC73DA4E3671A8F7BA9E5`. Parameters: THRESH 5000000 drops, WIN 120 seconds, APPR the second account ID.
- Spend (a), 6000000 drops with no approval standing: `53FD40453128E9079A4CEB2A3CBF421DC4292C87279D7D2F5C77CB4E2507C30C`, ledger 15250430. Result: tecHOOK_REJECTED. The Hook returned "no approval" with code 1.
- Knock (b), a tag-9 payment from the stranger: `42201547DCD92BB7B6C77F24CB0221581C0CB10D5539103AC99F56F0CE8A23E6`, ledger 15250432. Result: tecHOOK_REJECTED. The Hook returned "not the second key" with code 4.
- Spend (c), a small spend of 1000000 drops: `CF39F17C2950433EC3B5CAFF2B7F5B8036493468D7FB2E256780A9251434E54D`, ledger 15250434. Result: tesSUCCESS. The Hook returned "ok". Small money needs one key.
- Knock (d), a tag-9 payment from the second account: `AB3306FC05BD0E6B2B795D95BD3E598BA1875FEBF23A74538A3564E76FCE0D9E`, ledger 15250436. Result: tesSUCCESS. The Hook returned "approved". A state read after the knock returned ATIM 851584732.
- Spend (e), the big spend after the window, at ledger time 851584871, an approval age of 139 seconds against a window of 120: `F325118F08A2807E8AE3BA969A53620B02B6424DE085FFEB5E8B132DA25FECAE`, ledger 15250483. Result: tecHOOK_REJECTED. The Hook returned "approval stale" with code 2.
- Knock (f), a fresh knock from the second account: `A7F3941B8733768804EABAB8DA464D31D32A2E44504C63969CABE8DFF4E48184`, ledger 15250485. Result: tesSUCCESS. The Hook returned "approved". A state read returned ATIM 851584881.
- Spend (g), the big spend inside the fresh window: `77CF0CB0B3C167AE2633C7CF57E5A8A84AF13DE492A44EC5EDC649D94EFEA369`, ledger 15250487. Result: tesSUCCESS. A state read after the spend returned ATIM 0. The approval stands consumed.
- Spend (h), the big spend again, with no fresh knock: `7D10C8440BB943729D3A6DAAA6582B84021FF40B6FDC9CDF5670927791C2E51D`, ledger 15250489. Result: tecHOOK_REJECTED. The Hook returned "no approval" with code 1.

## Limits

- The rule guards outgoing Payments only. A large OfferCreate, TrustSet, or SetHook from the vault passes without an approval. A cage that must hold every door composes this Hook with the Ribcage pattern, and the composition is a different chapter pass.
- The approval is a knock, not a signature over the spend. The second key approves a window, not a transaction. Any spend above the threshold inside the window passes, to any destination, at any amount the balance allows. A stronger rule binds the approval to the spend amount and destination. The state entry has room for both. The chapter takes the window form, as the backlog states it, and names the stronger form as future work.
- One approval covers one spend, and the consume is a zero write. A zero ATIM and a missing ATIM read the same. The Hook cannot tell a consumed approval from a never-given one. The metadata tells the story. The state does not.
- The window runs on ledger time. Ledger close times trail real time by seconds. A window planned to the second is a window planned on the wrong instrument. The live fire kept margins of 19 seconds past the window on the stale side.
- The second key is an account, not a person. Whoever holds the second account seed holds the second key. The Hook enforces the two-account shape. Key custody is a human problem above this layer.

## Hardening — 2026-12-26 (HC-07, Pass H1)

The future-timestamp fail-open is closed. The spend door now tests `ATIM > ledger_last_time` before the age test and rolls back with "approval from future" and code 8. The approval is not consumed by the rejected spend; a later spend inside the true window still stands on it.

Evidence. The Node stub check passes 18 cases of 18, including: a knock at T+500, a spend at T+450 rolling back "approval from future" with ATIM unchanged, and the same approval spending at T+510. The fixed module was rebuilt through the pipeline (3,684 bytes, validator `valid: true`) and live-fired fresh on the Xahau testnet; the file `live-evidence-h1.json` holds the record. Install `B2B563D064F99EE807FBFA611F4940A8DFA3C9E5FA8B421ED8596CB893D24438`, tesSUCCESS. Knock `2A1E2659E9B7E1BE689ADD888106C83163ECBD520C03DF2F639A659422080105`, "approved", ATIM read back 851591831. Big spend `332B27E4EDA5A3D1919973CF041849EE36842C58E41E3C0E089B925C95FF1D58`, tesSUCCESS, ATIM read back 0 — consumed. Big spend again `8990BFEE267C39FED7AC4F234860E14EE28916951610A404FF5BE82BD475D11E`, tecHOOK_REJECTED, "no approval".

The future case itself is stub-proven only, and the chapter says why in the open: a live knock writes ATIM from `ledger_last_time` itself, so no live knock can produce ATIM greater than the current ledger time. Producing it live would need a forged Hook-state write, and no transaction in this chapter's shape can write another account's Hook state. The stub is the honest proof level for that case.

## DUAL v2 — transaction-bound approval (specification, not built)

DUAL v1 authorizes a window, not a transaction. DUAL v2 binds the approval to the transaction itself. This section is a specification only. Nothing of v2 is built, installed, or live-fired.

The binding construction is the existing Blood Oath / Blood Tribunal construction. This chapter invents no new binding algorithm. Where this specification needs a canonical form, a digest, or a verification property, it names Blood Oath as the approval-binding component and Blood Tribunal as the property and lifecycle verifier, and takes their constructions as given.

A v2 approval record carries:

- The canonical transaction representation, as defined by Blood Oath: the exact spend the second key approves — account, destination, amount, and every field the policy treats as material — in the canonical form Blood Oath defines. The spend the Hook releases must be the transaction the approval names. Any material difference is a different transaction and needs its own approval.
- A unique approval identifier, issued under the Blood Oath construction, so two approvals can never be confused, replayed against each other, or consumed twice. Consumption is keyed to the identifier, not to a timestamp.
- An expiry. The approval dies at a stated ledger time. A spend at or after the expiry rejects. A future-dated approval rejects, as v1 now does under HC-07.
- A cancellation path. The approving account can revoke a standing approval before it is spent, by identifier. A cancelled approval rejects every later spend that names it.
- A policy version. The approval names the policy version it was issued under. A policy version change invalidates standing approvals issued under the older version; they do not silently ride into the new policy.
- Consumption. A validated spend consumes exactly the approval it names, once. Consumption, cancellation, and expiry are terminal and mutually exclusive end states for an identifier, and Blood Tribunal verifies the lifecycle properties: no identifier reaches two end states, no spend validates without a standing approval that names its canonical transaction, and no approval validates a second spend.

The v1 window form remains in this chapter as the proven example. The v2 form is a design the court can audit before any build is authorized.
