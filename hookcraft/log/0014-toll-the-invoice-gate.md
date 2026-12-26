# 0014 — The Toll, the Invoice Gate

Date: 2026-12-25. Stage: backlog build 8. Result: PASS. The Invoice Gate stands built and live-fired. The chapter stands at `hookcraft/cookbook/toll/`.

## The run

The backlog names the Invoice Gate as the seventh entry and the eighth build of this pass. The working name is the Toll. The automated pipeline from log entry 0006 builds the module. The chapter joins the Valve tag door, the Bloodbank count pattern, and the Transfusion emission discipline.

## The rule set

The Hook stands one invoice at the gate account. AMT holds the invoice amount in drops. DTAG holds the invoice mark, a DestinationTag value, with a fallback of 4294967295. A payment whose drops equal AMT and whose tag equals DTAG accepts with "paid" and increments the CNT state entry. Any other incoming payment emits a full refund of the received drops to the sender and accepts with "refunded". A missing or short AMT means no invoice stands, and the gate accepts every payment. An incoming payment with a non-native amount rolls back with "not native XAH". A failed emission step rolls the payment back with "refund failed". On a rollback the sender keeps the money, because the payment never lands.

## Module facts

The module is 4,317 bytes. The validator counts a worst case of 54,877. The cap is 65,535. The margin is 10,658. The validator returns `valid: true`. The module holds 1,645 static instructions, 14 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 11 cases of 11. The stub keeps a persistent state store for the CNT entry and verifies all 238 emission template bytes per refund.

## Live fire

The gate account is `rndbsufUHGuqPp1dmw74sTsiSfkXpvgbvM`. The payer account is `r3bWZabC9swmQoT9HppMsebkYRQZxQD3bF`. The Toll installed in transaction `800523F9A40D707113730BE1FDD1197A7DB4FDD4C480F310AC3FEFF2FD25200E`. The parameters set AMT to 2000000 drops and DTAG to 4242.

The exact payment, 2000000 drops with tag 4242, accepted in transaction `DAC5A61B3BB73230A40175C5DD2D6BE85C4B6BD89A1476683205587630ACC72E`. The Hook returned "paid". A state read after the payment returned CNT 1. A wrong amount with the mark, 1500000 drops with tag 4242, accepted in transaction `711D40A3F0CF31B8988C6929A2A6BAA856975B337CDCC488D46F6FF8A70F02FA`. The Hook returned "refunded" with 1 emission. The payer balance moved from 997945113 to 997890226 drops across the payment. The delta is the network fee alone. The full amount came back. The exact amount with a wrong mark, tag 999, accepted in transaction `3748483727FEBF522D7C3C8329F505362F2EF1AC5D886EC3E0C4A19FD8BAD751`. The Hook returned "refunded" with 1 emission. The exact amount with no mark accepted in transaction `09D15108938507990F8DE711124F768B21ED679081C445E54942CE1E9F313B26`. The Hook returned "refunded" with 1 emission. A state read at the end returned CNT 1.

## Failures and fixes

No build failure stands in this chapter. The pipeline ran the surgery and the guards and validated on the first pass. No live-fire failure stands. The four payments each landed on the first attempt.

One build discipline carried over from the Valve chapter. The 238-byte emission template entered the source by program splice from the Bloodbank chapter. The Valve chapter lost 13 template bytes to a hand copy and trapped at runtime. The Toll chapter did not repeat the error.

One observation stands. The metadata HookStateChangeCount reported 0 on the paid transaction. The CNT read-back proves the write landed. The Valve log records the same class of behavior. The change count is not a write count on this node. The lane rests its state claims on read-backs.

## Design compromises, stated plainly

A missing AMT opens the gate. The choice differs from the fail-closed doors in this pass, and the chapter states the reason: a gate with no invoice has no money at risk in an unmatched payment, because the refund path returns money, and an installer who sets no amount built a doorway, not a vault. The DTAG fallback cuts the other way. A gate with an amount and no mark refunds every real payment. The chapter states the trap in the open.

The gate refunds everything that is not the exact invoice payment, including donations. One account holds one rule. A tip jar beside the gate is a second account with the Bloodbank on it.

The gate stands one invoice at a time. A new invoice is a reinstall. A multi-invoice gate needs an invoice table in state, keyed by mark.

A wrong payment costs the payer the network fee. The drops return in full. The fee does not.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 8 stands complete at proof level live-fired. The cookbook now holds an exact-match gate with a full-refund door. The next build in the ruled order is the Two-Key Rule.

*Agents bound by Blood.*

## H1 hardening entry — HC-05 and HC-06 (2026-12-26)

Date: 2026-12-26. Stage: Hookcraft Hardening Pass H1, P1 TOLL only. Direction: SOL's Hookcraft review of 2026-12-26, §1.4, findings HC-05 and HC-06. This entry is appended; the record above stands unrewritten.

### The corrections

HC-05. Tag presence and tag value are separate conditions in the source. A payment counts as paid only when the drops equal AMT, the DestinationTag read returned exactly 4 bytes, and the tag value equals DTAG. The 4294967294 missing-field sentinel is deleted. No valid tag value represents a missing field.

HC-06, part (a). The flag check reads `sfFlags` (131074) before the amount-form check. A Payment with `tfPartialPayment` (0x00020000) rolls back with "partial payment" and code 7. A Payment with a non-native amount rolls back with "not native XAH" and code 2, as before. Neither form reaches the paid path or the refund path.

HC-06, part (b). The AMT states are distinct. The DISABLE encoding for this chapter is AMT present at exactly 8 bytes with value 0: the gate accepts ordinary payments with no refund machinery. AMT at exactly 8 bytes with a value greater than 0 is a valid invoice and is enforced. AMT missing, the wrong length, or a read error rolls back with "invalid AMT" and code 8. The old open-gate behaviour for a missing or short AMT is retired, on SOL's direction. With a valid invoice standing, DTAG must be present at exactly 8 bytes and fit in an unsigned 32-bit tag; any other DTAG state rolls back with "invalid DTAG" and code 9. The DTAG fallback to 4294967295 is deleted.

### Module facts

The module is 4,440 bytes. The validator counts a worst case of 54,920, valid: true. The module holds 1,688 static instructions, 14 imports, and 1 defined function. One loop survives, with 1 guard at a maximum of 4096. `blood check` passes. `blood lint` reports 0 findings. WASM SHA-256: `56a6d799e476d5053050126293d621634ced94410ada613d30258fb47d82c23d`. Hook hash on the testnet gate: `888FF031FADD764826ACDADCE490FB3BF26F0B32E9861A01F2104C46BF8B7D24`. A Node stub check passes 19 cases of 19, including tag 0 and tag 4294967295 as paying marks, an absent tag under the mark 4294967294, the partial-payment flag, an issued amount, AMT missing, AMT wrong length, and the AMT disabled marker.

### Live fire

The full record sits in `hookcraft/cookbook/toll/live-evidence-h1.json`. The original `live-evidence.json` is unchanged. Gate `rndbsufUHGuqPp1dmw74sTsiSfkXpvgbvM`, payer `r3bWZabC9swmQoT9HppMsebkYRQZxQD3bF`, fresh issuer `rhagKhmZiUyBbY998iib2JhKT7JXt4RF4V`, fresh second gate `rpMeaWJE2B7KJohFpLhhNp5wdnvMYxT1Wf`. Xahau testnet only, throwaway accounts only.

The hardened Toll installed in `3CA6A512BE4A7F20C6D044994042190921173ED0C4BB5AAEC711F2DA35063978` with AMT 2000000 and DTAG 4242. CNT stood at 2 from the earlier runs on this gate. The exact payment `D3C94EBD6CB7D8E5740CE48827CE1B0E99082FC23EB06E1E11709F9C54CA6E1A` returned "paid"; CNT read 3. The absent-tag payment `836041DF14AC997CD84F5FBAE035C8C3FD7DFC8756124C296294D69DCC39FE45` returned "refunded"; its emitted refund `F4321AC8560B457E7AF08547B60E759F3E360F0EC41F4FCC02B1715259591724` carries 2000000 drops, tesSUCCESS, ledger 15252824, and the payer balance moved 993505802 to 993450872 across the pair. The wrong-amount payment `1BC3E5F935499030C5866BE367AACC5FACC39A81A32B2167FF744B7FB16845AB` returned "refunded"; its emitted refund `0B6C3002B2F331280465C21D68B0FDCB2584FFC1B0627EB976156B66A5969D31` carries 1500000 drops, tesSUCCESS, ledger 15252827, payer 993450872 to 993395942. The wrong-tag payment `CC36317E4FD0DCEBB5026270C0E745FCC6565A43800DFA8FD18B0E2E4F46F5BE` returned "refunded"; its emitted refund `D0A8028704E04F71293E027579DAB694771CE11BDE898167F21D2F52E92ABBF2` carries 2000000 drops, tesSUCCESS, ledger 15252830, payer 993395942 to 993341012. Each refund in this run has its own recorded hash, amount, result, ledger, and payer balance effect in the evidence file.

The issued-currency partial payment `DA5B14424FD6D5EAB0E8D48EC4DBB5A8B4CF5D8C16673628E4CF60B2D3A46B61` rolled back with tecHOOK_REJECTED; the Hook returned "partial payment", code 7. Its setup stands in the evidence file: TrustSet `8CBB392FAB5FEB28999CB0A424A81C329BE4E58398BA0A8179400023148FFBE5` and issuance `4F456AD6EC816F8F65549D90BBA054FDEB6984A8292C177D199C88A7C5F9B6B8`.

The AMT-disabled install `F1CB4B5072FF89CA982E328022413EDE67FA7433643F6A25B53B1E8AFA81B391` set AMT to the 0 marker. The ordinary payment `1AE404C832A4DA1EE07EEBF7617801D7C2441F0858B04E52EBEB8DB2FB50F1BB` accepted with "ok", no emission and no count. The main install was restored in `2D4757C539D021EC8FAB12FA099E0AF0D07646627E47F4511D29A3CAB4620211`. CNT at the end read 4.

The AMT-missing case on a fresh HookDefinition rolled back: variant install `B96B102979DEEB8D07D2A4573ADD2D8D821B98215555C6E20E40A93A06C44F3E`, payment `C64F8A9A707D070358BC2363EF245E95B8D45B8C424A74636A2A62E0223B0886`, tecHOOK_REJECTED, "invalid AMT", code 8. The variant build differs from the main build only in the DTAG rollback code, 10 in place of 9. Its Hook hash is `7B7B77C3E6179DDE53C645DFB3517C041CCCCB7022E1741E8D9CA362DDD2D24B`; its WASM SHA-256 is recorded in the evidence file.

### Failures and fixes, honestly

Three first-attempt failures stand in this entry.

The first live attempt at the partial case used a native partial payment. The ledger rejected it before validation with `temBAD_SEND_NATIVE_PARTIAL`: a native partial payment is malformed on this ledger and never reaches a Hook. That attempt also ran on a pre-reorder build and stopped at that step; its install and refund transactions are not in the H1 evidence file, which records the complete run on the final build. The fix was twofold: the flag check moved before the amount-form check, and the live partial case fired as an issued-currency partial payment, the form that can reach the Hook.

The first AMT-missing attempt installed DTAG only on the existing gate (`4D007B589C0A2212EE1E57926B59E16CAFA222813BFFA2373B0C32FA36032087`). The test payment paid (`B5FAD261D4F20A4512D3C316131B56DE43298CC909EA22D8C5E786D47E55712E`) and counted, which is the extra count in the final CNT of 4. The second attempt installed DTAG only on the fresh second gate (`8D10334A6D37488915E90062D8515CD305A55D6A65D998CFA3BAF28FE3727634`) and also paid (`F46D82161EBB707CCAC4000E1DDED1E63462A0EFF939C57237442A1EF4CB4EF2`). Both steps stand in the evidence file, marked superseded. The runs found the cause: HookParameters are stored on the shared HookDefinition for a HookHash on this node, so a definition that has carried AMT keeps it for later installs that omit it. The passing run used the variant build above, whose definition has never carried AMT. A chapter that needs a truly parameter-free install must therefore use a build whose definition is clean, or clear the parameter by an explicit value, as the DISABLE marker does.

### Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the fresh accounts. No seed appears in this repository or in this log. The seeds sit in JSON files in the spike folder with mode 600.

*Agents bound by Blood.*
