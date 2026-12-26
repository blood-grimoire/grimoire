# 0015 — The Dual, the Two-Key Rule

Date: 2026-12-25. Stage: backlog build 9. Result: PASS. The Two-Key Rule stands built and live-fired. The chapter stands at `hookcraft/cookbook/dual/`.

## The run

The backlog names the Two-Key Rule as the eighth entry and the ninth build of this pass. The working name is the Dual. The automated pipeline from log entry 0006 builds the module. The chapter joins the Valve tag door, the Hourglass clock, and the Bloodbank state pattern. The Dual emits nothing. The Dual is the first build of this pass with no emission template.

## The rule set

An incoming Payment with DestinationTag 9 is an approval knock. The sender must be the APPR account. A knock from any other sender rolls back with "not the second key". A valid knock writes the ATIM state entry with the ledger time and accepts with "approved". An outgoing Payment above THRESH reads ATIM. THRESH holds the threshold in drops, with a fallback of 10000000. A missing entry, or an entry of zero, rolls back with "no approval". An approval older than WIN rolls back with "approval stale". WIN holds the window in seconds, with a fallback of 3600. A fresh approval is consumed: the Hook writes eight zero bytes over ATIM before the spend accepts. One approval covers one spend. An outgoing Payment with a non-native amount rolls back with "not native XAH". Version 1 guards the payment door only.

## Module facts

The module is 3,642 bytes. The validator counts a worst case of 54,693. The cap is 65,535. The margin is 10,842. The validator returns `valid: true`. The module holds 1,461 static instructions, 10 imports, and 1 defined function. One loop survives the Binaryen passes. The loop is the Blood runtime byte scan. The pipeline inserts 1 guard with a maximum of 4096, the cookbook standard for this loop. `blood check` passes. `blood lint` reports 0 findings. The package holds no Blood-level tests. A Node stub check passes 15 cases of 15. The stub keeps a persistent state store for the ATIM entry. The build needed no WAT surgery. The step3 build folded to one defined function on its own.

## Live fire

The vault account is `rwhqs3ueLtXMSTqWvN9FhYuG8i3aspmHhG`. The second account is `rHVoRRHkoshzSkrHGUCV6SYzoF7zGrr6Fr`. The destination account is `rEgcwnvkW7XXxzWDgQrZVBkhUA3S8Uwsnf`. The stranger account is `rHfbKm6MZJMhKh2vio9gJdGUYAe6kxJD8T`. The Dual installed in transaction `571E41F3FBA7CDF72F81551B223461B102671BE6C7BDC73DA4E3671A8F7BA9E5`. The parameters set THRESH to 5000000 drops, WIN to 120 seconds, and APPR to the second account ID.

A big spend of 6000000 drops with no approval standing rolled back in transaction `53FD40453128E9079A4CEB2A3CBF421DC4292C87279D7D2F5C77CB4E2507C30C`, ledger 15250430. The Hook returned "no approval". A tag-9 knock from the stranger rolled back in transaction `42201547DCD92BB7B6C77F24CB0221581C0CB10D5539103AC99F56F0CE8A23E6`, ledger 15250432. The Hook returned "not the second key". A small spend of 1000000 drops accepted in transaction `CF39F17C2950433EC3B5CAFF2B7F5B8036493468D7FB2E256780A9251434E54D`, ledger 15250434. A tag-9 knock from the second account accepted in transaction `AB3306FC05BD0E6B2B795D95BD3E598BA1875FEBF23A74538A3564E76FCE0D9E`, ledger 15250436. The Hook returned "approved". A state read returned ATIM 851584732. The big spend at ledger time 851584871, an approval age of 139 seconds against a window of 120, rolled back in transaction `F325118F08A2807E8AE3BA969A53620B02B6424DE085FFEB5E8B132DA25FECAE`, ledger 15250483. The Hook returned "approval stale". A fresh knock accepted in transaction `A7F3941B8733768804EABAB8DA464D31D32A2E44504C63969CABE8DFF4E48184`, ledger 15250485. A state read returned ATIM 851584881. The big spend inside the fresh window accepted in transaction `77CF0CB0B3C167AE2633C7CF57E5A8A84AF13DE492A44EC5EDC649D94EFEA369`, ledger 15250487. A state read after the spend returned ATIM 0. The approval stands consumed. The big spend again rolled back in transaction `7D10C8440BB943729D3A6DAAA6582B84021FF40B6FDC9CDF5670927791C2E51D`, ledger 15250489. The Hook returned "no approval".

## Failures and fixes

No build failure stands in this chapter. The pipeline ran clean on the first pass. No live-fire failure stands. The eight steps each landed on the first attempt.

One process note stands. The evidence file from a background run can land in the chapter folder after the run reports completion. A first check for the file found nothing, and a later check found the file in place. The lane reads the file from disk before it writes a single number. A truncated progress report is not evidence. The ledger is the evidence, and the file carries the ledger numbers.

## Design compromises, stated plainly

The approval is a knock, not a signature over the spend. The second key approves a window, not a transaction. Any spend above the threshold inside the window passes, to any destination. A stronger rule binds the approval to the amount and the destination. The state entry has room for both. The backlog states the window form, and the chapter builds the window form.

The consume is a zero write. A zero ATIM and a missing ATIM read the same. The state cannot tell a consumed approval from a never-given one.

Version 1 guards outgoing Payments only. Other outgoing types pass without an approval.

An approval from a later ledger time than the spend reads as fresh. The clock skew case fails open by one window at most. The chapter states the shape in the open.

## Boundary

The run used the Xahau testnet only. The run used throwaway accounts only. The faucet funded the throwaway accounts. The run used no account of Mike. The run used no key of Mike. The seeds sit in a JSON file in the spike folder with mode 600. No seed appears in this repository. No seed appears in this log. The run made no TLS claim.

## State of the lane

Backlog build 9 stands complete at proof level live-fired. The cookbook now holds a two-key spend rule: an approval in state, a window on the clock, and a consume on the spend. The next build in the ruled order is the Heartbeat Vault.

*Agents bound by Blood.*

## Hardening addendum — 2026-12-26 (HC-07, Pass H1)

The future-timestamp fail-open recorded in the design compromises above is closed. The original text stated it plainly: an approval from a later ledger time than the spend read as fresh. SOL's review (HC-07) ruled that condition must reject. The spend door now tests ATIM against the ledger time before the age test: an approval timestamp in the future rolls the spend back with "approval from future" and code 8, and the approval stands unconsumed.

Evidence. The Node stub check passes 18 cases of 18: the original 15, plus a knock at T+500, a spend at T+450 rolling back "approval from future" with ATIM unchanged at T+500, and the same approval spending inside its window at T+510. The fixed module rebuilt through the pipeline at 3,684 bytes, validator `valid: true`, and live-fired fresh on the Xahau testnet. The file `hookcraft/cookbook/dual/live-evidence-h1.json` holds the record; the original `live-evidence.json` stands untouched. Install `B2B563D064F99EE807FBFA611F4940A8DFA3C9E5FA8B421ED8596CB893D24438`, tesSUCCESS. Knock `2A1E2659E9B7E1BE689ADD888106C83163ECBD520C03DF2F639A659422080105`, "approved", ATIM 851591831. Big spend `332B27E4EDA5A3D1919973CF041849EE36842C58E41E3C0E089B925C95FF1D58`, tesSUCCESS, ATIM read back 0. Big spend again `8990BFEE267C39FED7AC4F234860E14EE28916951610A404FF5BE82BD475D11E`, tecHOOK_REJECTED, "no approval".

The future case is stub-proven only, stated in the open: a live knock writes ATIM from `ledger_last_time` itself, so no live knock can produce a future ATIM, and forging one would need a Hook-state write no transaction in this shape can make. The chapter also gains a specification-only section, DUAL v2 — transaction-bound approval, which binds approval to a canonical transaction representation through the existing Blood Oath / Blood Tribunal construction. Nothing of v2 is built.
