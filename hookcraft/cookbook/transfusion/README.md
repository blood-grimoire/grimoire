# Transfusion — the Splitter (backlog build 3)

Family: the split composition — `otxn_field`, `hook_param`, `etxn_reserve`, `etxn_details`, `etxn_fee_base`, `emit`. Proof level: live-fired.

## What the Hook does

The Splitter divides an incoming native payment by fixed percentage shares. The Hook emits one payment per share account. The uses are royalties, payroll shares, and a tip jar with partners. Chapter 7 is the seed pattern. The tithe there paid one fixed amount to one account. The Splitter pays computed shares to up to three accounts.

## The rule set, in the order the Hook runs it

1. Scope. A transaction that is not a Payment accepts at once.
2. Arrival. A Payment that names another account as destination accepts. The Hook governs payments that arrive at the hooked account. An outgoing payment accepts untouched. The Hook own emitted payments name share accounts, so the emissions accept too.
3. The amount form. A Payment whose amount is not native XAH accepts untouched. The Hook splits native drops only. An issued amount passes whole to the hooked account. The chapter states the choice in the open.
4. The floor. A Payment below the MIN parameter accepts unsplit. The Hook splits nothing under the floor.
5. The share table. A share counts only when both parameter halves stand: a full 20-byte destination and a 1-byte percentage. A half-set share does not count, toward the split or toward the sum.
6. The sum rule. The counted percentages must sum to 100 or less. A sum over 100 is a bad configuration. The Hook accepts the payment unsplit with "bad split config" and code 11. The failure stays visible in the transaction metadata. An installer error does not strand the sender money.
7. The split. Each share is the floor of drops times pct over 100. A share of zero drops emits nothing. A share whose destination is the hooked account emits nothing. The money already stands on the account.
8. The reserve. The Hook reserves exactly the number of emissions the Hook will make. A count of zero accepts with "ok".
9. The emissions. Each emission patches the template amount and destination, writes the EmitDetails in place, prices the fee, and emits. A successful split accepts with "split sent" and code 0.
10. Emission failure. A failed emission step rolls the whole payment back with "emit failed" and code 10. The split is the purpose of the payment. A partial split is a broken promise. A rollback discards the pending emissions, so the sender keeps the full amount.

## The parameter layout

All parameters ride in the SetHook transaction. The installer and the Hook must agree on every encoding.

- `DST1`, `DST2`, `DST3` — 20 bytes each. Each parameter holds one share account ID.
- `PCT1`, `PCT2`, `PCT3` — 1 byte each. Each parameter holds one percentage, 0 to 100.
- `MIN` — 8 bytes. The bytes hold the split floor in drops, plain big-endian. A missing or short value falls back to 10000000 drops, 10 XAH. The fallback is a policy choice of this chapter. A bank that loses money splitting dust is a bad bank.

## The split math

Each share is the floor of drops times pct over 100. The Hook computes (drops / 100) × pct + ((drops % 100) × pct) / 100. The division runs first, in two parts, so no product overflows a 64-bit word. The floor dust stays on the hooked account. A share set below 100 leaves the rest on the hooked account. The remainder always stays. The stub check proves the rounding on 101 drops at 60/40: the shares are 60 and 40, and 1 drop stays.

## The emission pattern

The Hook builds the Chapter 7 Payment template once. The template is 238 bytes. The build generator copies the template literal byte-exact from the Chapter 7 source and asserts the length and the header bytes. Chapter 7 records why: a hand-written draft of the template once carried 247 entries and a shifted field map. The Hook patches the ledger window and the account field once. Each emission patches the amount and the destination, prices the fee with `etxn_fee_base`, and calls `emit`.

One step differs from Chapter 7. Chapter 7 copied the EmitDetails field from a scratch buffer into the template tail in a stride walk. A plain copy lowers to a bulk-memory instruction, and Hooks forbid those. One emission pays the walk once. Three emissions pay the walk three times. The validator worst case passed the cap at 72,856. An incremental stride form measured worse, at 82,292. The add-and-wrap body compiled heavier, not lighter.

The fix is a slice view. A Blood slice is a view into the parent array. The Hook passes the template tail, `txn[122..238]`, to `etxn_details`. The call receives the tail address and the tail length. The field lands in place. No copy stands in the module. A scratch experiment proved the view before the chapter relied on it: a stub wrote through a slice, and the marks stood in the parent array. The final worst case is 55,747.

## Module facts

- Size: 6,212 bytes. The cap is 65,535 bytes.
- Static instructions: 2,515.
- The validator counts a worst case of 55,747. The cap is 65,535. The margin is 9,788.
- Imports: 12, all from `env`. The set is `_g`, `accept`, `rollback`, `otxn_type`, `otxn_field`, `hook_account`, `hook_param`, `ledger_seq`, `etxn_reserve`, `etxn_details`, `etxn_fee_base`, and `emit`.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- The build needs one WAT surgery step. Binaryen keeps the Blood trap-record helper un-inlined. The helper type stands used by no import and no entry point. The validator rejects such a type. The surgery inlines the helper at its call sites and deletes the helper. The trap record lands at the same addresses, 1048912 to 1048924. This run generalized the surgery to any number of call sites. The final source produces 2 sites. Log entry 0009 records the run.

## Evidence

A Node check with stub imports passes 17 cases of 17. The stub captures every emission. The check verifies all 238 template bytes per emission: the field headers, the ledger window, the amount bytes, the fee bytes, the account bytes, the destination bytes, and the EmitDetails region. The check verifies the call order: reserve, then details, fee, emit, per share. The cases cover splits at two and three shares, the floor rounding on 101 drops, a sum over 100, a payment below MIN, a payment at exactly MIN, the MIN fallback with no parameter, an issued amount, a non-Payment, a payment to another account, a share paid to the hook account itself, a zero share, a missing parameter set, a percentage with no destination, a destination with no percentage, and a partial 30 percent set.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record, with balances before and after each case.

- Hooked account: `rNJCXchxURSZVwwVgc3eJXoNn5GZsHmFAX`. Payer account: `rKv42KxZp3fc6ipL75Rupck3BRZMasBsuu`. Share account 1: `rseevK2tdQkwQRFvbFLpfeDgNSsjonk3t9`. Share account 2: `rDaNUAnCefB5BgQdcd7xRCvYWnYoGr8FHU`. The faucet funded all four accounts.
- Parameters: DST1 the share 1 account ID, PCT1 60, DST2 the share 2 account ID, PCT2 40, MIN 10000000 drops.
- Install transaction: `64A7FBD3CE5F47E5F3BD2C40A3C2210310758975525B45C802C5811B0C302441`. Result: tesSUCCESS.
- Case (a), a payment of 100 XAH from the payer: `7CD1449DD086A0AB2313806B055E94EAA9713FC643D64FECACCF27FA5A2DAED3`. Result: tesSUCCESS. The Hook returned "split sent" and code 0. The emit count was 2. The emitted payment `D5506DCC9BF6174AC269EE22CB7B1A22B803AFC5E1D221F66D61CF1D1995F1FB` paid 60000000 drops to share account 1, at a fee of 20 drops. The emitted payment `C24D83B0B2B515AFAA787C279F61AF4E63C1EEA35531E9C5C217475FE96851E9` paid 40000000 drops to share account 2, at a fee of 20 drops. Both emissions stand in ledger 15238373. Share account 1 gained exactly 60000000 drops. Share account 2 gained exactly 40000000 drops. The hooked balance fell by exactly 40 drops, the two emission fees. The reconciliation closes to the drop: 100000000 in, 100000000 in shares, 0 remainder, 40 in fees.
- Case (b), a payment of 5 XAH from the payer, below the MIN floor: `FC3D95986E0376C27461ACF11DA397D8A158E4D9DB087F993F935F707B9C7D7A`. Result: tesSUCCESS. The Hook returned "ok". The emit count was 0. The hooked balance rose by exactly 5000000 drops. The share balances did not move.
- Case (c), a payment of 50 XAH from the payer: `7293ABADEFF25B38F922E6443F0E4FE4BD577426D045F67541359B8A00C2BC60`. Result: tesSUCCESS. The Hook returned "split sent". The emit count was 2. The emitted payment `9A675410567468FEBE6FC459FA96A11CBED44CB185E31019A2AC102619A23A52` paid 30000000 drops to share account 1. The emitted payment `2F5C8EDDD5421FFAA3A1EC488D7FA69BA3D136AC21634834FF0565F07915C27A` paid 20000000 drops to share account 2. Each emission paid a fee of 20 drops. Both emissions stand in ledger 15238379. The hooked balance fell by exactly 40 drops. The reconciliation closes to the drop again.

## Limits

- The Hook splits at most three shares. Percentages are whole bytes. A share of 33.333 percent does not exist in this layout. A finer split needs a finer parameter encoding.
- The Hook splits native payments only. An issued amount passes whole. A split of issued amounts needs the float family of Chapter 5 and a second template shape.
- The emission fees come out of the hooked account balance, on top of the shares. This run paid 20 drops per emission. A split at exactly 100 percent on an account with no spare balance cannot pay its own emission fees. The emissions then fail, and the rollback returns the full payment to the sender. The live fire ran on a funded account, so the fees never threatened a split. The chapter states the exposure in the open.
- The live fire funded the share accounts first. An emitted payment to an account that does not exist must meet the account reserve, or the emission fails and the rollback returns the full payment.
- The rollback-on-failure rule is a design choice, and the live fire did not force a mid-split failure. The claim that a rollback discards pending emissions is the documented Hook semantics. This run did not measure the claim. Chapter 7 made the opposite choice for a tithe, with its reason stated. The two chapters disagree on purpose, and each states its reason.
- The share table stands in parameters. A new split means a new SetHook transaction. The Hook reads the table at every firing, so a reinstall takes effect at once.
- The ledger window of 4 ledgers is short. A congested network could expire an emitted transaction before it applies. Chapter 7 records the same limit.
- The MIN fallback of 10 XAH is a policy choice of this chapter. An installer who sets no MIN gets the fallback. The floor guards the emission fees and the reserve cost of the firing, not any market price.
