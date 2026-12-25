# Crypto and Submit Spike — 2026-12-25

Mike authorized this spike in the main chat.
The spike answers two questions.
The first question asks which crypto primitives Blood 0.0.23 actually ships.
The second question asks whether a Blood program can carry a pre-signed blob to an XRPL testnet node.
The bounds held for the whole run.
The spike used the XRPL testnet only.
The spike used throwaway faucet accounts only.
No seed or private key entered a Blood program.
No mainnet call happened.
No Xaman credential took part.

## Part 1 — The crypto inventory

The inventory reads source code only.
The inventory trusts no README claim.
Every crypto file header in the tree carries the same warning.
The warning reads early pre-alpha and unaudited.
The warning says do not use in production.

| Primitive | Status | Where it lives | Owner | Test evidence |
| --- | --- | --- | --- | --- |
| SHA-256 | Exists | `std/crypto/sha256.blood` in `std.crypto` | Anomaly, first-party | `sha256_tests.blood` holds 10 test blocks. `pkg/tls/sha2_tests.blood` holds 19 test blocks. A Wycheproof CI workflow covers `std/crypto`. |
| SHA-512 | Exists | `std/crypto/sha512.blood` in `std.crypto` | Anomaly, first-party | The file also provides SHA-384. `sha512_tests.blood` holds 6 test blocks. `sha512_hw_tests.blood` covers the hardware path. |
| Ed25519 | Exists | `std/crypto/ed25519.blood` in `std.crypto` | Anomaly, first-party | The file provides sign, verify, public key derivation, and key generation. `ed25519_tests.blood` holds 20 test blocks. The tests cover the RFC 8032 section 7.1 vectors. The tests also cover Wycheproof edge cases. |
| secp256k1 | Partial | `pkg/secp256k1` in the Blood repo | Anomaly, first-party package | The package binds 14 symbols of the system `libsecp256k1`. The bindings cover verify and recover only. The bindings carry no signing symbol. `secp256k1_tests.blood` holds 14 test blocks. |
| HMAC | Exists | `std/crypto/hmac.blood` in `std.crypto` | Anomaly, first-party | The file provides HMAC over SHA-256, SHA-384, and SHA-512. `hmac_tests.blood` holds 16 test blocks. The TLS hash tests cover the RFC 4231 vectors. |
| Cryptographic random | Exists | The `std.sys.Random` host service | Anomaly, first-party | The Live provider calls the operating system `getentropy` function. `std/rand.blood` also holds a SplitMix PRNG. The PRNG takes a caller seed and stays deterministic. The PRNG is not a cryptographic source. |

The TLS stack adds no second crypto home.
The lock file for `pkg/http` names `pkg/tls` and `pkg/tls/io`.
Both packages live in the same Anomaly repo.
No separate blood-tls package stands in the lock.
`pkg/tls/sha2.blood` delegates SHA-2 and HMAC work to `std.crypto`.
`pkg/tls` carries its own P-256 ECDSA code for the TLS handshake.
The HTTP client reaches TLS through `pkg/http/tls/native_tls.blood`.
That file bridges the client onto `pkg/tls/io` and `pkg/tls`.

The community shelf adds little.
The crypto module of `blood-kit` by monikalnbo ships one primitive.
The module ships a pure Blood SHA-256.
The module header calls the code a teaching implementation.
The module header says the code is not constant-time.
The module also ships FNV-1a and CRC-32 checksums.
The module ships no SHA-512.
The module ships no Ed25519.
The module ships no secp256k1.
The module ships no HMAC.
Inline tests inside `crypto.blood` cover the SHA-256 vectors.
The kit declares the APACHENC-1.0 source-available license in its agent guide.

One contrast line closes the inventory.
The tree ships XXH64 in `std/hash.blood` and XXH32 in `pkg/lz4`.
No XXH3 implementation stands in the source.
Both XXH variants are checksums.
Neither XXH variant is a cryptographic hash.

## Part 2 — The node submit test

The test program uses `pkg/http` from the Anomaly repo.
The package lock verified 5 dependencies.
`blood check` passed.
`blood test` passed 1 of 1.
`blood build` produced a 1,717,176-byte native binary.
The program posts JSON-RPC to `http://s.altnet.rippletest.net:51234/`.
The endpoint speaks plain HTTP.
The program claims no TLS.
`pkg/tls` is unaudited, so the plain form is the honest form.
The data is public testnet data and one pre-signed blob.
The program holds no key at any point.

The node answered the read calls.

- The `server_info` call returned HTTP status 200.
- The response named build version 3.5.0.
- The response named host `MUFF`.
- The response reported validated ledger sequence 792191.
- The `account_info` call returned HTTP status 200.
- The response reported balance 100000000 drops for account A.
- The response reported sequence 792137 for account A.
- The response carried ledger index 792192 and the validated flag true.

xrpl-py 5.2.2 signed the payment offline.
The signing used the existing Python stack only.
The payment sends 1,000,000 drops from account A to account B.
The fee is 10 drops.
The sequence is 792137.
The last ledger sequence is 792251.
The signed blob runs 354 hex characters.
The blob entered the Blood program as a command line argument.
The blob is public signed data.
The blob carries no secret.

The node answered the submit call.

- The `submit` call returned HTTP status 200.
- The response field `accepted` reads true.
- The response field `applied` reads true.
- The response field `broadcast` reads true.
- The response field `engine_result` reads `tesSUCCESS`.
- The response field `engine_result_code` reads 0.
- The response message reads: The transaction was applied. Only final in a validated ledger.
- The transaction hash is `1D862674D8B59B4DD26B20147035D42236948BDFF2B154953F61F0755C29DC79`.
- A curl `tx` lookup then confirmed the outcome.
- The lookup reported validated true.
- The lookup reported ledger index 792194.
- The lookup reported delivered amount 1000000.

## Failures and limits, stated plainly

The first signing attempt failed.
xrpl-py 5.2.2 `to_dict()` returns snake_case keys.
The binary codec rejects those keys with a `KeyError`.
The `to_xrpl()` method returns the canonical form.
The second attempt signed cleanly.
The failure sits in our tooling layer.
The failure does not touch Blood.

The expected WAN failure did not happen.
The earlier HTTP probe failed against `example.com` and `info.cern.ch` from this VM.
This run reached the testnet node directly from the same VM.
The curl control and the Blood call hit different backends behind one name.
The control named host `CURD`.
The Blood call named host `MUFF`.
This report offers no theory for the difference.
Both facts stand as measured.

The spike ran no signing proof in Blood.
The bounds forbid that proof in this run.
The inventory alone speaks for the signing question.

## The verdict

**PREPARE stands close.**
Blood ships the hash and MAC primitives that preparation needs.
`std.crypto` provides SHA-256, SHA-512, and HMAC today.
This spike did not test XRPL binary serialization in Blood.
No Blood code in this spike built a transaction or encoded a blob.
That codec work stays unproven.

**SUBMIT stands proven on testnet.**
A Blood program carried a pre-signed blob to a public testnet node.
The node accepted the blob.
The node applied the transaction.
The ledger validated the transaction.
The proof covers plain HTTP to one public testnet endpoint from this VM.
The proof covers no HTTPS path.
The proof covers no mainnet path.

**SIGN stands unproven and out of bounds.**
The Ed25519 primitive exists in `std.crypto`.
The primitive provides sign, verify, and key generation.
The code carries pre-alpha and unaudited warnings.
No signing proof ran in this spike.
A throwaway-seed signing proof is a separate question for Mike.
The secp256k1 bindings cannot sign at all.
XRPL ECDSA accounts have no Blood signing path even at the primitive level.
Ed25519 accounts hold the primitive and nothing more.

The working files live in `~/workspace/blood-deep-dive/crypto-spike/`.
The full transcript lives in that folder as `transcript.md`.
The seeds stay in that folder under mode 600.
No seed appears in this report.
