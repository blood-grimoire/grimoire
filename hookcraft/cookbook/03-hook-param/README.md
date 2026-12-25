# Chapter 3 — hook_param

Family: `hook_param`. Proof level: live-fired.

## What the family does

A HookParameter is a name and a value that an installer sets inside the SetHook transaction. The `hook_param` function reads a parameter value by name at run time. A parameter name holds at most 32 bytes. A parameter value holds at most 256 bytes. One Hook carries at most 16 parameters. The function returns the byte count on success. The function returns a negative error code when the name is absent.

## The pattern

The Hook reads a parameter named "LIMIT" before it judges a payment. The value is 8 bytes. The bytes hold a drop count in plain big-endian form. The installer and the Hook agree on the plain form. The serialized amount form carries flag bits and does not apply here. A missing or short parameter falls back to a default limit of 100 XAH. The fallback stands in the source as a named pattern, not a silent choice. The rule then matches Chapter 1 with the read limit in force. Only incoming payments face the rule.

## Module facts

- Size: 2,102 bytes. The cap is 65,535 bytes.
- Static instructions: 823.
- The validator counts a worst case of 54,055. The cap is 65,535. The margin is 11,480.
- Imports: 7, all from `env`. The imports add `hook_param` to the Chapter 2 set.
- Defined functions: 1. Loops: 1. The pipeline inserts 1 guard.
- The validator returns `valid: true`. The file `hook-validate.json` holds the full result.

## Evidence

A Node check with stub imports passes 7 cases of 7. The cases cover the parameter at 50 XAH and the fallback at 100 XAH.

The chapter then fired live on the Xahau testnet. The file `live-evidence.json` holds the full record.

- Hooked account: `rEnuFGHj5HUsV29EyEUDFP2cdxzVZkN3N3`. Payer account: `rKZbtHhmk7rbxP5W41CvpX8TE9GUUuCf3e`. The faucet funded both accounts.
- The install set the parameter "LIMIT" to 50,000,000 drops. Install transaction: `46912B5D714CDA39C31DCFB93FD3D7ED6945198216212609F0EEA0ECE7DB6E50`. Result: tesSUCCESS.
- A payment of 10 XAH passed. Transaction: `0869C5503A2B88A1B957107823BD3A687F0FC6026EB41F07452B71AC2F578FFA`. Result: tesSUCCESS. The Hook returned the message "ok" and code 0.
- A payment of 75 XAH rolled back. Transaction: `F52F1E7F95E050FD48BF9BBA7AC796D07F2D44467543EBCE3354023761CA9E33`. Result: tecHOOK_REJECTED. The Hook returned the message "over the blood limit" and code 1.
- The 75 XAH payment proves the parameter governs. The payment sits under the fallback limit of 100 XAH. Only the parameter limit of 50 XAH rejects the payment.
- A payment of 200 XAH also rolled back. Transaction: `250B95E8653B1ED801D4E502A2B4D9760BC60430AD302D970BBB6CBC20F698BA`.

## Limits

The Hook reads the parameter on every firing. The API offers no install-time read event. A parameter change needs a new SetHook transaction. The Hook trusts the installer to send 8 bytes. A longer value fails the length check and the fallback governs.
