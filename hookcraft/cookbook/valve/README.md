# The Valve — the Faucet Guard (backlog build 7)

Family: the claim ration — `state`, `state_set`, `ledger_last_time`, `hook_param`, and the emission set. Proof level: live-fired.

## What the Hook does

The Faucet Guard rations claims on a faucet account. The backlog names the shape: a faucet that answers claims, and a guard that keeps one claimant from draining the faucet in a burst. A claim is an incoming Payment that carries the claim mark, DestinationTag 3. The Hook counts claims per claimant inside a time period. An allowed claim receives one emitted drip. A claim past the cap rolls back. The faucet key never moves. The ration lives in Hook state, and the drip leaves by emission, the Chapter 7 way.

## The rule set, in the order the Hook runs it

1. Scope. A transaction that is not a Payment accepts at once.
2. Arrival. A Payment that names another account as destination accepts. The Hook guards payments that arrive at the faucet account. An outgoing payment accepts untouched. The Hook own emitted drip is outgoing, so an emission accepts too.
3. The self door. A Payment from the faucet account itself accepts. The faucet does not claim from itself.
4. The mark. A claim carries DestinationTag 3, a constant of this chapter. The Pulse chapter sets the precedent for tag doors. A Payment without the mark, or with another tag, accepts as ordinary money. The faucet takes donations untagged.
5. The knock form. A claim with a non-native amount rolls back with "not native XAH" and code 2. A knock must be a plain native payment. The knock amount itself does not matter. A claim is the mark, not the money.
6. The sender. A failed Account read rolls back with "account read failed" and code 5. The Hook cannot ration a claimant the Hook cannot name.
7. The parameters. CAP holds the claims per period. PER holds the period length in seconds. DRIP holds the drip size in drops. All three are plain big-endian. A missing or short value falls back: CAP to 3, PER to 86400, DRIP to 1000000. A value of 0 reads as the fallback in all three. A zero cap would seal the faucet. A zero period would never hold a window. A zero drip is not a valid payment.
8. The clock. A failed `ledger_last_time` read rolls back with "no ledger time" and code 4. A guard that cannot read the clock fails closed.
9. The period. State holds two entries per claimant. The count entry stands under the claimant account ID as its key. The period entry stands under the claimant account ID plus the byte 0x50, the letter P. Both values are 8 bytes, plain big-endian. A claim with no period entry, or with a period that PER seconds have passed, opens a new period: the count restarts at zero and the start is the current ledger time. The expiry test runs by subtraction, so no sum can overflow.
10. The cap. A claim at a count that already stands at CAP rolls back with "claim cap reached" and code 1. The state stays untouched, so the period ages on its own clock.
11. The drip. An allowed claim increments the count, writes the count and the period start, and emits one drip of DRIP drops to the claimant. A failed state write rolls back with "state failed" and code 6. A failed emission step rolls the claim back with "drip failed" and code 3. The drip is the purpose of the claim. Transfusion set the same policy for the same reason: a partial performance is a broken promise. A rolled-back claim discards its count write, so a failed drip never consumes allowance.
12. A successful claim accepts with "dripped". Any other accepted transaction accepts with "ok".

## The parameter layout

- `CAP` — 8 bytes. The claims allowed per claimant per period, plain big-endian. A missing, short, or zero value falls back to 3.
- `PER` — 8 bytes. The period length in seconds, plain big-endian. A missing, short, or zero value falls back to 86400.
- `DRIP` — 8 bytes. The drip size in drops, plain big-endian. A missing, short, or zero value falls back to 1000000.

## The state layout

- The claimant account ID, 20 bytes — the value is the claims count in the current period, 8 bytes, plain big-endian.
- The claimant account ID plus the byte 0x50 — the value is the period start in ledger time, 8 bytes, plain big-endian.

A missing key means no claim from that claimant stands in any period yet.

## Module facts

- Size: 4,810 bytes. The cap is 65,535 bytes.
- Static instructions: 1,868. The validator counts a worst case of 55,100. The cap is 65,535. The margin is 10,435.
- Imports: 15, all from `env`. The set joins the state pair, the clock pair, and the emission set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- A per-chapter WAT surgery inlines the Blood trap-record helper at its three call sites and deletes the helper. The record base in this build is 1048960. The surgery file sits in the spike folder beside the build.

## Evidence

A Node check with stub imports passes 12 cases of 12. The stub keeps a persistent state store across firings and captures every emission, verifying all 238 template bytes. The cases cover two drips to the cap, the capped third claim, an independent second claimant, an untagged donation, a wrong-tag payment, an IOU claim rollback, a non-payment, a payment elsewhere, a self payment, a new period after PER, and an emission failure. One stub limit stands in the open: the stub store keeps a count write that a live rollback discards, so the failure case checks the rollback verdict and the emission count, and the chapter states the on-ledger count behavior as a protocol fact, not a stub result.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record.

- Faucet account: `rn4aUFiHx3DyxpENEsoAm7foMSntWDEWuV`. First claimant: `r4Qk7MdgcYqAkfgLx4FAULpyQimzg3R9hA`. Second claimant: `rp272EdRivsTApugZEvPgkG4sUn5CwfHAZ`. The faucet funded all three accounts.
- The Valve installed on the faucet in transaction `E2B372778A483F66DB407F23B6BC32CD278A4D4FA3CFBB1315C25CFF3F954C0D`. Parameters: CAP 2, PER 150 seconds, DRIP 1000000 drops.
- Claim (a), the first claimant knocks with 1000 drops and tag 3: `EEA6DB772B7AA5F09E3627C955FF35523A6DE52F0D33CB45173D711B5BFD70E7`. Result: tesSUCCESS. The Hook returned "dripped" with 1 emission. The claimant balance moved from 1000000000 to 1000943890 drops. The delta is the 1000000-drop drip, minus the 1000-drop knock, minus the network fees.
- Claim (b), the same claimant knocks again: `DC800C18C2DE5FA81414DF0F9F3465ACFA2B6AA3F70493ED32FB05580D1267A0`. Result: tesSUCCESS. The Hook returned "dripped" with 1 emission.
- Claim (c), the second claimant knocks: `508FD9C334E9A774B085E9230EF13F1803DB239A5BA11136CB6C4A9A8941F05F`. Result: tesSUCCESS. The Hook returned "dripped" with 1 emission. The ration is per claimant, not global.
- Claim (d), the first claimant knocks a third time inside the period: `EF956BB6D582F27AF245831A96F8923797D217038550B82FB2DA4B5A8EDF73D8`. Result: tecHOOK_REJECTED. The Hook returned "claim cap reached" with code 1 and no emission.
- A state read after the cap returned count 2 for the first claimant, count 1 for the second claimant, and period start 851584361 for the first claimant.
- Claim (e), the first claimant knocks after the period, at ledger time 851584531, 170 seconds past the period start: `3E9ED0CFB1E235F42D35A2413A75F0B5B9B622DFF57E40B6FFABE9FD26C4AFC0`. Result: tesSUCCESS. The Hook returned "dripped" with 1 emission. A state read after the claim returned count 1 and period start 851584532. The new period stands.

## Limits

- The ration counts claims, not identities. One person with ten accounts holds ten rations. The Hook sees account IDs, and the chapter does not pretend an account ID is a person. Sybil resistance is a policy layer above this Hook, and the chapter names the gap.
- The knock costs the claimant a payment and its fee. A free knock would need a door with no transaction, and a Hook has no such door: a Hook runs only when a transaction touches the account. The 1000-drop knock in the proof is a runner choice. The Hook accepts any native knock amount, including 1 drop.
- The period is a fixed window, not a sliding one. The window opens at the first claim of the period. Claims near the end of a window and claims at the start of the next window can stand close together in time. A sliding window needs a per-claim timestamp ring, and the state cost grows with the cap. The chapter takes the fixed window and states the shape.
- A capped claim still pays its network fee. The rollback rejects the transaction, and the fee is the network price of the knock. The Pulse chapter states the same cost for its refusals.
- The drip draws on the faucet balance. The Hook does not read the balance. A drip against an empty faucet fails at emission, and the claim rolls back with "drip failed". The claimant loses the knock fee and gains nothing. A balance-aware guard is future work.
- The live fire ran in two parts. The first runner proved claims (a) to (d) and crashed on its state read: a helper sent the account ID as comma decimals, and the node answered malformedRequest. A closing runner with the fixed helper read the state and fired claim (e). Both parts stand in the evidence file, and the log entry records the crash in the open.

## Hardening — 2026-12-26 (HC-04, Pass H1)

### The court's policy decision

A failed emission rolls the claim back and does NOT consume the allowance. This is a policy decision of the court, recorded in the Pass H1 brief, not an implementation accident. It holds in two places, and the distinction between them is the substance of HC-04:

- A Hook-time emission failure — `etxn_reserve`, `etxn_details`, `etxn_fee_base`, or `emit` returning an error — rolls the claim back with "drip failed" and code 3. The rollback discards the count write. The allowance stands unconsumed. This path stood in v1 (the Transfusion policy) and stands unchanged.
- A ledger-level emission failure is different in kind: the claim validated, the emission was requested, and the emitted payment then failed on the ledger (for example `tecUNFUNDED_PAYMENT` when the drip exceeds the faucet balance). The Hook cannot see this outcome — it settles after the claim. Under v1 the count write has already committed, so the allowance IS consumed by a claim whose drip never landed. The H1 live fire proved this on the ledger (below). Recording it plainly: the no-consume policy is fully enforceable at Hook time, and only partially enforceable for ledger-level failures under the v1 state design. Closing that gap is v2 work (an outcome-reconciliation step), not a v1 claim.

### The five outcomes, made executable

1. Claim rejected (cap or any rollback).
2. Claim accepted and emission requested.
3. Emitted transaction validated successfully.
4. Emitted transaction failed.
5. Emission outcome unknown.

Outcomes 1 and 2 are Hook observables. Outcomes 3–5 are off-Hook observables: they live in the runner and evidence layer. The H1 runner (`run-live-h1.mjs` in the spike folder) classifies every fired claim by querying the emitted transaction on the faucet's account history and writes an outcomes table into `live-evidence-h1.json`.

### H1 evidence

The Node stub check passes 16 cases of 16, including the fixed-window boundary and the multi-claimant cases below. The live fire (fresh installs on the existing throwaway faucet shape; `live-evidence-h1.json` holds the full outcomes table):

- Install A (CAP 2, PER 600, DRIP 1000000): `0C845C7341AC09CE4DD1E36CC0EEB225D839C8D57540B556F316076CBE99600A`, tesSUCCESS.
- Alice claim 1 `1E4D30DFC0C0D4E64B209AA5B5A78FB3D8EF2FE99CDF92CD482C7EE4C38038F2`: outcome 3 — emitted drip `D66AF95BA58FA666B82912A0A16D503918050C14D3F78D1EFF4DB52E624D9A33` validated tesSUCCESS.
- Alice claim 2 `EAB7DBA65367FCE8957120D82EA492D2C4B48586860C94CA419DCDCCD1AC1F7C`: outcome 3 — emitted drip `B16D6D6B63C3D156FE2F4CBBDDE749394298EA6415D0BF88E6780BACB60FD8E7` validated tesSUCCESS. (The runner's emission search first matched claim 1's identical drip; the hash here is reconciled against the faucet's account history, and the evidence file records the correction.)
- Bob claim 1 `3FB4C391078871B1E23718C66CFD818EF9A6D0E11E7E571EB3D01ADA519C5A7A`: outcome 3 — emitted drip `B3A18641D6736029BBC2F5EE234D5335A75E6E753F2EEF7D1A03FDDD2B98376C` validated tesSUCCESS. The ration is per claimant, live again.
- Alice claim 3 `815646445E128B29A3CE3367A7A1E19D2A1036835F1B8E43B3526E8917EBE729`: outcome 1 — tecHOOK_REJECTED, "claim cap reached". State read-back after the phase: alice count 2, bob count 1, alice period start 851592022.
- Install B (DRIP set far above the faucet balance): `B64B05FF86F38A44294A558F8A6FBC0B8309CA4735DDEB4D40CFB1DB2E3DAB77`, tesSUCCESS. Carol claim `FB48075ADBD7F7F7E8FEBB6B289B1E7DBB44C7C8ED50D1997D45271CE6F22360`: the claim validated and emission was requested (outcome 2 at claim level); the emitted payment `8D173AA888A94A97C2564B51150CF0824E47E9FBD5187343BE1481311F2E5C49` failed `tecUNFUNDED_PAYMENT` — outcome 4. Carol's count read back 1: the ledger-level failure consumed the allowance under v1, as the policy section above states plainly.
- Install C (sane DRIP restored): `B78CC1CBFDF9F4E005B96D62A13A32BB69E5A7461789EF5BE10E39A0F176DBDD`, tesSUCCESS. Carol claims again `ECC4B582EA260D1675494549A589FC45A75F80EC504667BECDFFA06D50AA3704`: outcome 3 — emitted drip `6E4941EC2C5D9267EF5CB554FD9FCE99A94F93BC384A01FC942372AA46F4507F` validated. Her count read back 2.

### The fixed-window boundary, and multiple claimants

Stub-proven (the exact ledger second cannot be aimed live): a claim at exactly period start + PER opens a new period — the window end is exclusive on the inside, inclusive as a fresh start; a claim at start + PER − 1 stays inside the period and counts. Each claimant's window runs on its own start: bob's period expires on bob's clock while alice's stands, and a third claimant (carol) counts independently of both. Live, the original alice/bob fire already proved independent counts; the H1 live fire re-proved them on fresh installs (state read-backs above).

## VALVE v2 — global controls (specification, not built)

A per-account cap is not a global faucet cap. VALVE v2 should add optional global controls. This section is a specification only. Nothing of v2 is built.

- Maximum total payout per window, across all claimants.
- Minimum account reserve: the faucet never drips below a stated balance floor.
- Maximum recipient-state growth: a bound on the number of claimant state entries the Hook will create.
- Maximum emission fees: a bound on what the faucet will spend on emission fees per window.
- Claimant eligibility, where a deployment needs it: an installer-held eligibility rule beyond holding an account.

Each control fails closed, in the chapter's standing shape: a control that cannot be read or enforced rejects the claim.
