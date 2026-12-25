# Ed25519 Signing Proof — 2026-12-25

Mike ruled on the open question from the crypto and submit spike.
His words were: Let's find out.
This run answers the signing question.
The proof uses Blood 0.0.23.
The proof uses `std.crypto.ed25519` from the Anomaly repo.
Every file header in that tree reads early pre-alpha and unaudited.

## The bounds

The run used the XRPL testnet only.
The run used one fresh throwaway Ed25519 keypair.
The keypair exists for this proof alone.
The faucet funded the account.
No mainnet call happened.
No Xaman credential took part.
No account or key of Mike took part.
The raw 32-byte private key lives in one file only.
The file sits in the spike folder.
The file carries mode 600.
The Blood program reads the key from that file.
The key never appears in this report.
The key never appears in any log or commit.

## Stage 1 — Ground truth from our stack

xrpl-py 5.2.2 generated the keypair.
The account address is `rwE6MJaCHt23qeWLcdNTjgUQPep81LcPZF`.
The public key is `ED48D5EDAECECBD85A11F90733BC858364783F927B68DC38CB81DA5739D0C0D350`.
The testnet faucet funded the account with 100000000 drops.
The account sequence stood at 792278.
The funding stood validated at ledger 792278.
Stage 1 stands complete.

## The Blood program

The program is new work in the spike folder.
The program reads the key file with `std.sys.Fs.read`.
The program reads a message file with the same call.
The program derives the public key with `std.crypto.ed25519_public`.
The program signs with `std.crypto.ed25519_sign`.
The program prints only the public key and the signature.
`blood check` passed.
`blood test` passed 1 of 1.
The one test replays RFC 8032 test vector 1 inside the program.
`blood build` produced a 261424-byte native binary.

## Stage 2 — Public key derivation

The Blood program read the throwaway key from the file.
The program derived a public key.
The derived key reads `48D5EDAECECBD85A11F90733BC858364783F927B68DC38CB81DA5739D0C0D350`.
The Python ground truth carries the same 32 bytes behind its ED prefix.
The two values match byte for byte.
Stage 2 passes.

## Stage 3 — Signature cross-check

The fixed test message runs 69 bytes.
The Blood program signed the message.
The signature reads `21E9DC00D6F9D02BE76170D95639EF601A9C4985C392BB33D1CE03CAA93B5ADB5E6C186F44B147AD83594F2C0C5B7BE28D1158EFB064C5CC699B12E35518E106`.
PyNaCl 1.6.2 verified the signature.
PyNaCl binds libsodium.
Libsodium shares no code with Blood.
Libsodium shares no code with xrpl-py.
Stage 3 passes.

## Stage 4 — The ledger proof

Python built one Payment.
The Payment sends 1000000 drops.
The source is the throwaway account.
The destination is `rGCgaN7YS9w6m1f7RYa2Adn1jSDkFfiXoz`.
The destination is the spike account B.
The fee is 10 drops.
The sequence is 792278.
The last ledger sequence is 792400.
xrpl-py computed the signing payload with `encode_for_signing`.
The payload runs 115 bytes.
The payload opens with the bytes 53545800.
The prefix is the XRPL STX signing prefix.
The Blood program signed that payload.
The Blood signature reads `DF7F9F69A3A1C59EE3ADB7FC7542313770DD9D082F194BD64A44C10F03BCE3A580E1C8AE3C902FEFB7B1C817C1EEE5F3054BA6B063EF1D39D195E4A9E4E61007`.
xrpl-py also signed the same payload.
Ed25519 signatures are deterministic.
The Python signature matches the Blood signature byte for byte.
Python assembled the signed blob.
The blob carries the 0xED-prefixed public key as SigningPubKey.
The blob carries the Blood signature as TxnSignature.
The blob runs 354 hex characters.
The spike Blood submit program carried the blob to the node.
The transaction hash is `B20E7001A6335AEEEC08857DE2B1CE9BF8ECD1E4E69BFBDF22B2921E9F1DE5BF`.
A `tx` lookup confirmed the outcome.
The lookup reported validated true.
The lookup reported ledger index 792303.
The lookup reported TransactionResult `tesSUCCESS`.
The lookup reported delivered amount 1000000.
The source balance moved from 100000000 to 98999990.
The move equals the payment plus the fee.
The destination balance rose by exactly 1000000.
Stage 4 passes.
Ledger acceptance is the decisive evidence.
The Blood signature is not merely self-consistent.
The network validated the signature as XRPL-valid.

## One transport failure, logged openly

The single submit call returned an HTTP client error on our side.
A lookup seconds later found the transaction on the node.
No second submission happened.
The request reached the node.
The response never reached the program.
A later `server_info` call through the same program failed the same way.
The earlier spike run reached the same endpoint cleanly.
This report offers no theory for the difference.
The failure sits in the transport.
The failure does not touch the signature evidence.
The ledger record stands on its own.

## Small build frictions, logged openly

The Blood compiler refused a doc comment that stood alone.
The compiler refused a `.len` field form and asked for the method form.
The compiler refused a missing Stdio capability declaration.
Each refusal named its fix.
Each fix landed before the build.

## Stage 5 — The negative space

The secp256k1 bindings still carry no signing symbol.
The bindings cover verify and recover only.
XRPL ECDSA accounts still have no Blood signing path.
No test ran for this line.
The source inventory from the spike carries the fact.

## The verdict

**SIGN stands proven for one throwaway testnet Ed25519 key.**
Blood derived the same public key as the reference stack.
An independent library verified a Blood signature.
The ledger accepted a Blood signature on a real transaction.
The scope is one key.
The scope is one fixed message and one payment.
The scope is the XRPL testnet.
The code under test is pre-alpha.
The code under test is unaudited.
This proof is a capability proof.
This proof is not a qualification.
The lab law on real keys stands unchanged.
No real key goes near Blood.

## What remains unproven

Blood-side transaction serialization stays unproven.
Python built the transaction and the signing payload here.
Blood signed bytes that Python prepared.
secp256k1 signing stays absent, not merely unproven.
Mainnet stays untouched.
Key custody design stays unaddressed.
Multi-signing stays unaddressed.
Repeated and high-volume signing stays unmeasured.

The working files live in `~/workspace/blood-deep-dive/crypto-spike/`.
The key file stays in that folder under mode 600.
No key material appears in this report.
