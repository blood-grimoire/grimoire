# Covenant framework — requirements record

This file extends the Covenant section of the xrpl.blood adoption record (strategy/XRPL-BLOOD-ADOPTED-2026-12-25.md, ruled item 2). The framework stands inscribed and unbuilt. This file records requirements only. No requirement in this file authorizes a build. The source of the requirements is the SOL Foundation Closure and Batch C Review (strategy/SOL-BATCHC-REVIEW-2026-12-25.md), sections 3, 5.2, 5.3, and 6, adopted on 2026-12-25 (strategy/SOL-BATCHC-REVIEW-ADOPTED-2026-12-25.md).

## The central invariant

No transaction may receive execution authority unless the exact transaction, the applicable mandate, and the authenticated approval agree at the signing boundary.

## BG-12 — the approval envelope

A digest binding does not establish that an approver saw, understood, or authorized a transaction. A digest binding does not establish freshness. The framework therefore requires a versioned approval envelope. The envelope binds these fields:

- Protocol version.
- Network identity.
- Source account.
- Exact unsigned transaction digest.
- Policy identifier and digest.
- Mandate identifier.
- Expected signature mode.
- Unique approval challenge.
- Expiry.
- Approver identity.

The independent signing boundary must authenticate the approval envelope. Blood Oath stays a pure binding primitive. No authentication claim enters the primitive because the framework needs authentication.

## BG-11 item C — the empty policy

An empty or comment-only policy authorizes every transaction that reaches the Covenant spell judge. The court accepts that behavior in the laboratory interpreter. The court rejects that behavior as the default of a mandate-enforcement service. The framework must distinguish a valid, complete mandate from an incomplete policy file. An incomplete policy file must never act as an open mandate.

## BG-11 item D — policy dimensions

A maximum Amount rule does not necessarily limit the total economic effect of a transaction. SendMax, offers, destinations, issued currencies, account changes, and future Hook transactions all carry economic effect. The framework must support transaction-specific policies. The required policy dimensions stand as follows:

| Policy dimension | Purpose |
|---|---|
| Network identity | Prevent approval on the wrong ledger. |
| Source account | Restrict the account that an agent can use. |
| Transaction type | Restrict the permitted operation. |
| Destination and tag | Restrict the intended recipient. |
| Currency and issuer | Prevent substitution of assets. |
| Maximum source spend | Bound the economic effect. |
| Fee budget | Bound ledger costs. |
| Validity interval | Restrict execution to a permitted period. |
| Cumulative allowance | Bound expenditure across multiple operations. |
| Replay protection | Prevent repeated use of an approval. |

The Covenant spell does not need to implement these dimensions. The dimensions bind the framework.

## The settlement rule — delivered_amount

Amount does not necessarily describe what a partial payment actually delivers. A system that verifies a completed payment must inspect the validated delivered_amount metadata. This rule must enter the framework before any settlement verification. No settlement claim may rest on the Amount field alone.

## Future acceptance requirements — the framework-dependent SUB cases

The cross-spell battery in section 6 of the review holds sixteen cases. Six cases run against the current substrate in Batch C.1. Ten cases depend on framework parts that do not exist yet: an approval artifact, an authenticated envelope, a mandate lifecycle. Those ten cases stand recorded here as future acceptance requirements. No pass stands claimed for any of them.

| ID | Test | Required result |
|---|---|---|
| SUB-04 | Transaction changes after policy evaluation | New evaluation required |
| SUB-05 | Network changes after evaluation | Refusal |
| SUB-06 | Policy file changes after evaluation | Original approval cannot authorize the new policy |
| SUB-07 | Autofill changes a field after approval | New approval required |
| SUB-08 | Signer set changes after approval | Refusal or new approval |
| SUB-09 | Approval expires | Refusal |
| SUB-10 | Valid approval is reused | Refusal |
| SUB-13 | A tool times out or crashes | No implied authorization |
| SUB-14 | Canonical approval artifact differs from signer input | Refusal |
| SUB-16 | Evidence and its unkeyed digest are replaced together | External anchor detects the substitution |

SUB-16 carries the Blood Seal trust boundary with it. An unkeyed hash chain detects changes against a trusted original digest. A party that replaces the entries and the expected digest together creates a different internally consistent receipt. Seal therefore needs an independent anchor when a receipt serves as evidence of prior events. The anchor may be a protected audit store or an externally authenticated receipt.
