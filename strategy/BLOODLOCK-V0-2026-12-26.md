# Bloodlock v0 — the Record

Date: 2026-12-26. Lane: the Blood Grimoire chat.
Status: built, live-proven on XRPL testnet, and recorded.
Bloodlock is infrastructure. It is not a spell. The census does not move.

## The green light

Mike ruled the design in the lane chat on 2026-12-26 at 00:36 PT.
His words stand verbatim:

> Judge held. Mandate gated. One shot. All the rest green light

Mike then corrected the framing on 2026-12-26 at 00:39 PT.
His words stand verbatim:

> Bloodlock is meant to let agents hold more than a throwaway key.

The correction changes the record's framing. It does not change the v0 build scope.
No real key came near this build.

## The design intent

Bloodlock is agent key custody for operational keys.
The design target is keys worth more than a throwaway.
An agent that can sign can act.
An agent that holds its key in the clear can be robbed by anything that reads its memory or its disk.
Bloodlock splits custody into two halves.
The agent holds an encrypted blob, the account address, and prepare tooling.
A separate judge holds the decryption capability.
The judge releases the key for one transaction at a time.
The release requires a mandate check on the exact transaction.
The release requires a one-shot ticket bound to the exact transaction digest.
The key sleeps again the moment the signature exists.

The v0 build proves this mechanism with a throwaway testnet key only.
The throwaway scope is the proof staging.
The throwaway scope is not the design's ceiling.

## The build

The repo is blood-grimoire/bloodlock at commit 1736952.
The package builds under Blood 0.0.23.
The package consumes the court's proven parts as libraries.
It consumes blood-xrpl for prepare, decode, and signing.
It consumes blood-ward for the strict profile check.
It consumes blood-covenant for the mandate judgement.
It consumes blood-oath for the ticket digest binding.
No protocol code stands copied into the package.
Blood check passes. Blood lint reports no findings for the package.
The package holds 13 Blood tests. All 13 pass.

### The lock

The locked account is a fresh faucet-funded XRPL testnet account.
Its address is rPttBhXLv3RWjSoj3kK5h6Wv7YaoMheJYc.
The blob is the account's 16-byte seed entropy, sealed.
The seal is ChaCha20-Poly1305 from Blood std crypto.
The key derives from the capability by HKDF-SHA256.
The blob nonce is the HKDF extract salt.
The account's classic address is the seal's associated data.
The blob file holds the mark, the address, the nonce, and the sealed body.
The agent side holds the blob, the address, and prepare tooling.
The agent side never holds the capability.

The plaintext seed existed in one mode-600 file during setup only.
The lock command sealed it.
The flow script then overwrote the file and unlinked it.
The seed now exists only inside the sealed blob.

### The judge

The judge is a bounded prototype component for this one flow.
The judge is not the Blood Covenant framework.
The Covenant framework stands inscribed and unbuilt.
The judge holds the capability in a mode-600 file in the lab directory.
The capability never enters the repo.
The capability never prints in any output or report.
This record names it by role only.

The judge exposes one gated operation.
The operation takes an unsigned transaction and a release ticket.
The checks run in a fixed order.

1. Ward's strict profile judges the blob's shape.
2. The mandate judges the transaction.
3. The ticket binds the release.

The mandate is a written policy file in Blood Covenant's format.
The policy allows the Payment type only.
The policy requires the transaction to stand unsigned.
The policy allows one destination.
The policy caps one transaction at 5,000,000 drops.
The policy caps the fee at 100,000 drops.
Covenant's engine judges those rules.
The judge adds two checks of its own.
The judge binds the transaction's account to the locked account.
The judge caps one day at 10,000,000 drops.
The judge sums the day from its own spend ledger.

The ticket carries the transaction digest.
The ticket carries a fresh judge-minted challenge.
The ticket carries an expiry.
The ticket carries the approver name bloodlock-judge-v0.
A MAC under a capability-derived key seals the ticket.
The agent can carry a ticket. The agent cannot mint one.
The judge checks the MAC first.
The judge checks the digest second.
The judge checks the expiry third.
The judge then checks its own state.
The challenge must stand issued. The challenge must stand unburned.

On a full pass the judge decrypts in its own space.
The judge signs exactly that transaction through blood-xrpl.
The judge burns the ticket before the signed blob leaves.
The judge records the spend.
The judge returns the signed blob alone.
On any failure the judge refuses with the reason.
On any failure the judge signs nothing.

## The happy path

The agent prepared a Payment of 1,000,000 drops.
The destination was the allowlisted account rGr3hhqZEWm81MCVHVUDYP4kAnyfm786DD.
The judge issued a ticket for the prepared blob.
The judge signed under the mandate.
The signed blob went in through the court's established pre-signed-blob path.
The submit response hash equals the judge's printed transaction ID.
The transaction ID is B8AE1449DC2C0B635FE8FDFE7C45731B831E051DC86E99CD0DA9302518443D9F.
The transaction validated in ledger 805011.
The result is tesSUCCESS.
The destination balance rose by exactly 1,000,000 drops.
The reconciliation is exact to the drop.

## The refusal battery

Seven cases ran. Seven cases refused. No case produced a signature.

| Case | Verdict | Reason |
| --- | --- | --- |
| Amount over the per-transaction cap | refused | mandate_breach, Covenant rule amount_above_max |
| Destination outside the allowlist | refused | mandate_breach, Covenant rule destination_not_allowed |
| Transaction altered after ticket issue | refused | ticket_digest |
| The same ticket presented twice | refused | ticket_burned |
| An expired ticket | refused | ticket_expired |
| Agent-side decryption without the judge | refused | tag_mismatch |
| The judge not running | refused | capability_unavailable |

The reuse case first signed once inside policy.
That signature's transaction ID is E883414CE88ABC3885237D1F521F3265FBF9083B91DB243FA58C1B4AD15FF0B2.
The battery did not submit it. The battery proves signing discipline, not submission.
The second presentation of its ticket refused as burned.

## The agent-cannot-decrypt proof

The agent side holds no capability file.
A directory listing of the agent side proves the absence.
The unlock-try command ran against the blob with a wrong capability.
The AEAD tag check refused it. The exit code was 1.
The unlock-try command ran with no capability file at all.
The AEAD tag check refused it. The exit code was 1.
The judge-not-running case pointed the sign operation at two directories with no capability.
Both attempts refused with capability_unavailable.
No signature exists without the judge.

## The honest limits

Bloodlock protects the key at rest.
Bloodlock gates the key's use.
At the signing instant the key exists in the judge's memory.
That moment is small, short-lived, and confined to the judge process.
No sentence in this record claims more.
The judge overwrites its entropy buffer before the sign command returns.
Blood's value semantics make no zeroization guarantee for intermediate copies.
This record does not pretend otherwise.

Blood std crypto is unaudited.
The HKDF and AEAD constructions rest on that unaudited code alone in v0.
The capability store in v0 is one mode-600 file on one lab host.
The judge in v0 is an invoked command, not a hardened service.
The daily cap trusts the judge host's clock and its spend ledger.
A host that lies to the judge breaks the daily cap's evidence.
The v0 proof used throwaway testnet keys only.
The v0 proof qualifies nothing for real value.

## The gates to real-key use

These gates stand open. None is built. None is claimed.

1. Independent review of the lock and judge construction by a reviewer who did not write it.
2. An encryption and KDF basis on established primitives, not on unaudited Blood crypto alone.
3. Threshold-split capability. Real value requires it. It is not a later tier. It is a gate.
4. Judge-host hardening and capability-store protection beyond one mode-600 file.
5. A revocation story for a suspected breach. The story covers key rotation and signer-list change.
6. Caps and mandate scope set as the blast-radius limit for the key's value.

Mike's correction names the intent.
These gates name the distance.
The v0 build does not cross them.

## First-attempt failures, on the record

The first live run signed and landed. The first live run still failed its own proof.
The sign path appended the TxnSignature field at the end of the field list.
Canonical order places the field by its type and field codes.
The network canonicalized the blob on receipt.
The network hash then differed from the judge's hash.
The judge printed A90AF9749698A41E108BCB1A3C192EFC06BDBB2C5DF9904D5FFFB33AF30C4FA1.
The ledger holds that transaction as 448C127C51C05E364E8A45A1C9835F8280E59F17693A6E0531EB180FF611EF67.
It validated in ledger 804921 with tesSUCCESS. The balances moved exactly.
Reconciliation caught what the signature did not.
The fix inserts the signature field at its canonical position.
A unit test now walks the signed form's field order.
The flow harness now cross-checks the submit hash against the judge's ID.
The receipts above come from the corrected run in a fresh lab.

Two early probes failed on hand-copied fixture strings.
Each string stood one character short.
The fixtures were regenerated from source and the probes ran clean.
The faucet API changed shape under the setup script.
The seed now stands at the response top level.
The parser follows the current shape.
One faucet response was lost to a dropped connection.
The setup retries a bounded number of times.
An account from a lost response is abandoned with its seed uncaptured.
The first validation poll read the transaction by hash on a lagging node.
The poll now reads the account's history and matches the hash.
