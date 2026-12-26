# The Toll — the Invoice Gate (backlog build 8)

Family: the exact-match gate — `otxn_field`, `hook_param`, `state`, `state_set`, and the emission set. Proof level: live-fired.

## What the Hook does

The Invoice Gate stands one invoice at the gate account. The backlog names the shape: a payment gate that takes the exact invoice amount under the exact invoice mark, and sends everything else back. A payment that matches on both axes passes and counts. Every other payment to the gate returns to its sender in full, by emission. The gate keeps nothing it did not invoice. A seller can publish one address for one invoice and let the gate sort the money.

## The rule set, in the order the Hook runs it

1. Scope. A transaction that is not a Payment accepts at once.
2. Arrival. A Payment that names another account as destination accepts. The Hook guards payments that arrive at the gate account. An outgoing payment accepts untouched. The Hook own emitted refund names the payer as destination, so an emission accepts too.
3. The self door. A Payment from the gate account itself accepts.
4. The invoice amount. AMT holds the invoice amount in drops, plain big-endian. A missing or short AMT means no invoice stands, and the gate accepts every payment as ordinary money. The chapter states the choice in the open: an installer who sets no amount builds an open gate, not a sealed one. A zero AMT stands as an invoice of zero drops. No payment can match it, so every payment refunds.
5. The invoice mark. DTAG holds the invoice mark, a DestinationTag value, plain big-endian. A missing or short DTAG falls back to 4294967295, the largest tag value. No sane invoice carries that mark, so a gate with an amount and no mark refunds every real payment until the installer sets the mark. The chapter states the trap in the open.
6. The sender. A failed Account read rolls back with "account read failed" and code 5. A refund needs a named payer.
7. The amount form. An incoming Payment with a non-native amount rolls back with "not native XAH" and code 2. The refund template is a native payment. The Hook cannot refund an issued amount in kind, and the chapter does not pretend otherwise.
8. The match test. The drops equal AMT and the DestinationTag equals DTAG. A payment with no DestinationTag field carries no mark and cannot match. A match accepts with "paid" and increments the CNT state entry. The CNT value is the count of paid invoices, 8 bytes, plain big-endian. A failed state write rolls back with "state failed" and code 6.
9. The refund. A non-match emits a full refund of the received drops to the sender and accepts with "refunded". The gate keeps nothing. The payer pays the network fee on the wrong payment. The chapter states the cost in the open.
10. Emission failure policy: a failed emission step rolls the payment back with "refund failed" and code 3. On a rollback the sender keeps the money, because the payment never lands. The protection is equivalent. The rollback is the honest signal that the refund machinery itself failed.

## The parameter layout

- `AMT` — 8 bytes. The invoice amount in drops, plain big-endian. A missing or short value means no invoice stands and the gate accepts all payments.
- `DTAG` — 8 bytes. The invoice mark, a DestinationTag value, plain big-endian. A missing or short value falls back to 4294967295.

## The state layout

- `CNT`, 3 bytes — the value is the count of paid invoices, 8 bytes, plain big-endian.

A missing key means no invoice has been paid at this gate yet.

## Module facts

- Size: 4,317 bytes. The cap is 65,535 bytes.
- Static instructions: 1,645. The validator counts a worst case of 54,877. The cap is 65,535. The margin is 10,658.
- Imports: 14, all from `env`. The set joins the state pair and the emission set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard. The surviving loop is the Blood runtime byte scan. The guard maximum is 4096, the cookbook standard for this loop.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.
- `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests, as the cookbook chapters hold none. The Node stub check and the live fire carry the behavior proof.
- A per-chapter WAT surgery inlines the Blood trap-record helper at its three call sites and deletes the helper. The record base in this build is 1048928. The surgery file sits in the spike folder beside the build. The 238-byte emission template entered the source by program splice from the Bloodbank chapter, not by hand. The Valve chapter records why: a hand copy lost 13 bytes and trapped at runtime.

## Evidence

A Node check with stub imports passes 11 cases of 11. The stub keeps a persistent state store for the CNT entry and captures every emission, verifying all 238 template bytes. The cases cover the exact payment, a wrong amount with the mark, a wrong mark at the exact amount, an untagged payment at the exact amount, an IOU rollback, a non-payment, a payment elsewhere, a self payment, the open gate with no AMT, a refund emission failure, and a second exact payment counting to 2.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record.

- Gate account: `rndbsufUHGuqPp1dmw74sTsiSfkXpvgbvM`. Payer account: `r3bWZabC9swmQoT9HppMsebkYRQZxQD3bF`. The faucet funded both accounts.
- The Toll installed on the gate in transaction `800523F9A40D707113730BE1FDD1197A7DB4FDD4C480F310AC3FEFF2FD25200E`. Parameters: AMT 2000000 drops, DTAG 4242.
- Payment (a), the exact invoice, 2000000 drops with tag 4242: `DAC5A61B3BB73230A40175C5DD2D6BE85C4B6BD89A1476683205587630ACC72E`. Result: tesSUCCESS. The Hook returned "paid". A state read after the payment returned CNT 1.
- Payment (b), a wrong amount with the mark, 1500000 drops with tag 4242: `711D40A3F0CF31B8988C6929A2A6BAA856975B337CDCC488D46F6FF8A70F02FA`. Result: tesSUCCESS. The Hook returned "refunded" with 1 emission. The payer balance moved from 997945113 to 997890226 drops across the payment. The delta is the network fee alone. The full 1500000 drops came back.
- Payment (c), the exact amount with a wrong mark, 2000000 drops with tag 999: `3748483727FEBF522D7C3C8329F505362F2EF1AC5D886EC3E0C4A19FD8BAD751`. Result: tesSUCCESS. The Hook returned "refunded" with 1 emission.
- Payment (d), the exact amount with no mark, 2000000 drops untagged: `09D15108938507990F8DE711124F768B21ED679081C445E54942CE1E9F313B26`. Result: tesSUCCESS. The Hook returned "refunded" with 1 emission.
- A state read at the end returned CNT 1. The three wrong payments did not count.

## Limits

- The gate stands one invoice at a time. AMT and DTAG ride in the SetHook transaction. A new invoice is a reinstall, or a second gate account. A multi-invoice gate needs an invoice table in state, keyed by mark, and the chapter names the shape as future work.
- A refund costs the payer the network fee on the wrong payment. The gate returns the drops in full. The fee is gone. A payer who fat-fingers an amount pays the fee for the lesson. The chapter states the cost in the open.
- The gate refunds everything that is not the exact invoice payment, including donations and gifts. An untagged thank-you payment to the gate address goes back. An operator who wants a tip jar beside the gate runs the Bloodbank on a second account. One account, one rule.
- The refund template is native only. An issued-amount payment to the gate rolls back instead of refunding. The sender keeps the money on a rollback, so the protection holds, but the signal differs: a rollback is a refusal, not a return. The chapter states the difference.
- The count is a count, not a receipt. CNT proves how many invoices were paid. CNT does not name the payers. A payer who needs proof holds the transaction hash, as always on this ledger.
- The metadata HookStateChangeCount reported 0 on the paid transaction, while the CNT read-back proves the write landed. The Valve chapter records the same behavior. The change count is not a write count on this node. The chapter rests its state claims on read-backs.

## H1 hardening pass — HC-05 and HC-06 (2026-12-26, SOL-directed)

This section is appended under the Hookcraft Hardening Pass H1. It does not rewrite the record above. Two findings from SOL's Hookcraft review of 2026-12-26 (§1.4) are corrected in the source that now sits in this folder.

### HC-05 — tag presence and tag value are separate conditions

The first build initialised the payment tag to 4294967294 when the DestinationTag field was absent. That value is itself a valid tag, so a missing field could in principle collide with an invoice mark of the same value. The hardened build keeps presence and value separate. A payment counts as paid only when all three conditions hold: the drops equal AMT, the DestinationTag read returned exactly 4 bytes (the field is present), and the tag value equals DTAG. No valid tag value serves as a missing-field sentinel. Tag values 0 and 4294967295 are ordinary marks: the stub pays an exact payment carrying tag 0 under a mark of 0, and an exact payment carrying tag 4294967295 under a mark of 4294967295. The stub also refunds an untagged exact payment whose invoice mark is 4294967294, the old sentinel value.

### HC-06 — accepted Payment forms and the AMT states

The paid path now accepts only Payment forms whose delivered amount the Hook can establish from `sfAmount`:

- A Payment with the partial-payment flag (`tfPartialPayment`, 0x00020000 in `sfFlags`) rolls back with "partial payment" and code 7. The flag check runs before the amount-form check, so a partial issued-currency payment names the partial reason.
- A Payment with a non-native (issued-currency) amount rolls back with "not native XAH" and code 2, as before.

The AMT parameter states are now distinct, and the old open-gate behaviour is retired:

- Explicitly disabled: AMT is present, exactly 8 bytes, with value 0. This is the DISABLE marker encoding chosen for this chapter. The gate accepts ordinary payments with no refund machinery and no counting.
- Valid invoice: AMT is present, exactly 8 bytes, with a value greater than 0. The gate enforces the invoice rule.
- Invalid configuration: AMT missing, the wrong length, or a read error rolls the payment back with "invalid AMT" and code 8.
- When a valid invoice stands, DTAG must also be present at exactly 8 bytes and fit in an unsigned 32-bit tag; any other DTAG state rolls back with "invalid DTAG" and code 9. The old DTAG fallback to 4294967295 is gone.

### H1 module facts

- Size: 4,440 bytes. Static instructions: 1,688. The validator counts a worst case of 54,920. The cap is 65,535. The validator returns `valid: true`; `hook-validate.json` in this folder holds the full result.
- WASM SHA-256: `56a6d799e476d5053050126293d621634ced94410ada613d30258fb47d82c23d`.
- Hook hash on the testnet gate: `888FF031FADD764826ACDADCE490FB3BF26F0B32E9861A01F2104C46BF8B7D24`.
- `blood check` passes. `blood lint` reports 0 findings.
- The Node stub check passes 19 cases of 19: the exact payment, a wrong-amount refund, a wrong-mark refund, an untagged refund, an IOU rollback, a non-payment, a payment elsewhere, a self payment, AMT missing, AMT wrong length, the AMT disabled marker, the partial-payment flag, tag 0, tag 4294967295, the absent tag under mark 4294967294, a missing DTAG, an absent Flags field, a refund emission failure, and a second exact payment counting on.

### H1 live fire

The file `live-evidence-h1.json` in this folder holds the full record of the H1 run. The original `live-evidence.json` is unchanged. Gate account `rndbsufUHGuqPp1dmw74sTsiSfkXpvgbvM`, payer account `r3bWZabC9swmQoT9HppMsebkYRQZxQD3bF`, fresh issuer `rhagKhmZiUyBbY998iib2JhKT7JXt4RF4V`, fresh second gate `rpMeaWJE2B7KJohFpLhhNp5wdnvMYxT1Wf`. All accounts are throwaway testnet accounts.

- The hardened Toll installed on the gate in transaction `3CA6A512BE4A7F20C6D044994042190921173ED0C4BB5AAEC711F2DA35063978`, AMT 2000000 drops, DTAG 4242. CNT stood at 2 from the earlier runs on this gate, so the counts below continue from there.
- Exact payment, 2000000 drops with tag 4242: `D3C94EBD6CB7D8E5740CE48827CE1B0E99082FC23EB06E1E11709F9C54CA6E1A`, tesSUCCESS, "paid". CNT read 3 after it.
- Absent-tag payment, 2000000 drops untagged: `836041DF14AC997CD84F5FBAE035C8C3FD7DFC8756124C296294D69DCC39FE45`, tesSUCCESS, "refunded". Its emitted refund is recorded separately: hash `F4321AC8560B457E7AF08547B60E759F3E360F0EC41F4FCC02B1715259591724`, amount 2000000 drops, tesSUCCESS, ledger 15252824. The payer balance moved 993505802 → 993450872 drops across the payment and refund; the effect is the fees alone.
- Wrong amount, 1500000 drops with tag 4242: `1BC3E5F935499030C5866BE367AACC5FACC39A81A32B2167FF744B7FB16845AB`, tesSUCCESS, "refunded". Emitted refund `0B6C3002B2F331280465C21D68B0FDCB2584FFC1B0627EB976156B66A5969D31`, 1500000 drops, tesSUCCESS, ledger 15252827. Payer 993450872 → 993395942.
- Wrong tag, 2000000 drops with tag 999: `CC36317E4FD0DCEBB5026270C0E745FCC6565A43800DFA8FD18B0E2E4F46F5BE`, tesSUCCESS, "refunded". Emitted refund `D0A8028704E04F71293E027579DAB694771CE11BDE898167F21D2F52E92ABBF2`, 2000000 drops, tesSUCCESS, ledger 15252830. Payer 993395942 → 993341012.
- Partial payment: a native partial payment never reaches the Hook — the ledger rejects it as malformed (`temBAD_SEND_NATIVE_PARTIAL`) before validation; the first H1 live attempt stopped on exactly that result. The partial form that can reach the Hook is an issued-currency partial payment. With a throwaway USD trustline in place (TrustSet `8CBB392FAB5FEB28999CB0A424A81C329BE4E58398BA0A8179400023148FFBE5`, issuance `4F456AD6EC816F8F65549D90BBA054FDEB6984A8292C177D199C88A7C5F9B6B8`), the payer paid 5 USD under `tfPartialPayment` with tag 4242: `DA5B14424FD6D5EAB0E8D48EC4DBB5A8B4CF5D8C16673628E4CF60B2D3A46B61`, tecHOOK_REJECTED, the Hook returned "partial payment" with code 7.
- AMT missing: two honest failures stand before the pass. A DTAG-only SetHook on the existing gate (`4D007B589C0A2212EE1E57926B59E16CAFA222813BFFA2373B0C32FA36032087`) left the prior AMT in force and the test payment paid (`B5FAD261D4F20A4512D3C316131B56DE43298CC909EA22D8C5E786D47E55712E`); a DTAG-only install of the same build on the fresh second gate (`8D10334A6D37488915E90062D8515CD305A55D6A65D998CFA3BAF28FE3727634`) also paid (`F46D82161EBB707CCAC4000E1DDED1E63462A0EFF939C57237442A1EF4CB4EF2`). The cause is ledger behaviour, found by these runs: HookParameters are stored on the shared HookDefinition for a HookHash, so a definition that has ever carried AMT keeps it for later DTAG-only installs. The passing run therefore used a variant build that differs from the main build only in the DTAG rollback code (10 in place of 9), giving a HookHash whose definition has never carried AMT. Installed on the fresh second gate with DTAG only in `B96B102979DEEB8D07D2A4573ADD2D8D821B98215555C6E20E40A93A06C44F3E` (variant Hook hash `7B7B77C3E6179DDE53C645DFB3517C041CCCCB7022E1741E8D9CA362DDD2D24B`), the exact payment rolled back: `C64F8A9A707D070358BC2363EF245E95B8D45B8C424A74636A2A62E0223B0886`, tecHOOK_REJECTED, "invalid AMT" code 8.
- AMT disabled: the gate reinstalled with AMT 0 (the DISABLE marker) in `F1CB4B5072FF89CA982E328022413EDE67FA7433643F6A25B53B1E8AFA81B391`; an ordinary 2000000-drop payment with tag 4242 accepted with "ok", no emission, no count: `1AE404C832A4DA1EE07EEBF7617801D7C2441F0858B04E52EBEB8DB2FB50F1BB`. The main install was then restored in `2D4757C539D021EC8FAB12FA099E0AF0D07646627E47F4511D29A3CAB4620211`. CNT at the end read 4, the extra count being the superseded AMT-missing attempt that paid on the existing gate.
