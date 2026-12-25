# XRPL Crypto Package — Gap Spec — 2026-12-25

Mike ruled for the package route on 2026-12-25.
His words stand as the ruling.
The words were: go with your lean, this is the way.
The court builds no language fork.
The court builds one package instead.
This spec is a planning document only.
This spec authorizes no build by itself.
No package code exists yet.
Every size in this spec is an estimate with its reason stated.
The ground truth oracle for all vectors is xrpl-py 5.2.2.
The court Python stack already signs with xrpl-py today.
The spike report `research/crypto-submit-spike-2026-12-25.md` grounds the inventory claims.

## The package

The proposed repo is `blood-grimoire/blood-xrpl`.
The proposed package name is `xrpl`.
A consumer declares `Dep { name: "xrpl" }` and locks the package.
The package pins Blood 0.0.23.
The pin matches every court tool today.
The package supplies what an XRPL signer needs and Blood lacks.
The package builds on what Blood already ships.
Blood already ships SHA-256, SHA-512, HMAC, and Ed25519 in `std.crypto`.
Blood already ships secp256k1 verify and recover in `pkg/secp256k1`.
The package adds five pieces.
One more piece states the qualification gates.

## The size table

| Piece | Size | The reason in one line |
| --- | --- | --- |
| 1. RIPEMD-160 | Small | One fixed hash construction with a public test suite and no dependencies. |
| 2. Key derivation and account ID | Small | The piece composes hashes and one encoder that already exist or land in piece 1. |
| 3. XRPL serialization, v1 scope | Medium | The field surface is small, but every byte must match a second implementation exactly. |
| 4. Ed25519 glue | Small, conditional | The primitive exists, so the piece is format wiring only, and the size holds only if the in-flight proof passes. |
| 5. secp256k1 signing | Small to medium | The binding delta is 3 symbols, and the wrapper plus the secret handling carry the rest of the weight. |
| 6. Qualification | Not a build piece | The section states gates, and gates take calendar time, not code size. |

## Piece 1 — RIPEMD-160

A grep over `std/`, `pkg/`, `apps/`, and `compiler/` in the Blood tree returns zero RIPEMD hits.
Blood ships no RIPEMD-160 today.
XRPL needs the hash for one job.
The account ID equals RIPEMD-160 of SHA-256 of the public key bytes.
The public key bytes run 33 bytes for both XRPL key types.
The account ID runs 20 bytes.
The piece is a pure Blood implementation.
The construction uses 512-bit blocks.
The construction runs two parallel lines of 80 steps each.
The padding follows the MD4 family form with a little-endian bit length.
The house pattern already stands in the tree.
`std/crypto/sha1.blood` and `std/crypto/sha256.blood` show the shape of a Blood hash file.
The test vectors come from the standard RIPEMD-160 test suite.
The empty string hashes to `9c1185a5c5e9fc54612808977ee8f548b2258d31`.
The string `abc` hashes to `8eb208f7e05d987a9b044a8e98c6b087f15a0bfc`.
The string `message digest` hashes to `5d0689ef49d2fae572b881b123a85ffa21595f36`.
One million repetitions of the letter `a` hash to `52783243c1697bdbe16d37f97f68f08325dc1528`.
The suite also covers the alphabet string and the 56-byte boundary string.
Size verdict: small.

## Piece 2 — Key derivation and account ID

The scope covers Ed25519 family seeds only.
The secp256k1 family seed derivation waits for piece 5.
A seed carries 16 bytes of entropy.
An Ed25519 seed encodes with the 3 prefix bytes `0x01 0xE1 0x4B`.
A family seed encodes with the 1 prefix byte `0x21`.
The derivation follows xrpl-py exactly.
Step 1 takes SHA-512 of the 16 entropy bytes.
Step 2 keeps the first 32 bytes of that digest.
Those 32 bytes form the Ed25519 private key seed.
Step 3 derives the public key with the RFC 8032 rule inside `std.crypto.ed25519`.
The file `std/crypto/ed25519.blood` already exposes `ed25519_public` and `ed25519_sign_slice` over a 32-byte seed.
The XRPL key string form prefixes one byte `0xED` to the 32-byte public key.
The SigningPubKey field carries that 33-byte form.
Step 4 hashes the 33 bytes with SHA-256.
Step 5 hashes that digest with RIPEMD-160 from piece 1.
The result is the 20-byte account ID.
Step 6 encodes the classic address.
The address payload is 1 version byte `0x00` plus the 20 account ID bytes.
The checksum is the first 4 bytes of SHA-256 of SHA-256 of the payload.
The encoding is base58 with the XRPL alphabet.
The alphabet is `rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz`.
The cookbook chapter 08 records the matching lesson.
A Bitcoin alphabet produces wrong addresses with no error.
The cross-check against xrpl-py caught that fault in the Hook stub work.
The test vectors are keypairs that xrpl-py generates from fixed seeds.
Each vector pins the seed, the keypair, the account ID, and the address.
Size verdict: small.
The piece holds no new primitive.
The piece is composition plus one encoder.

## Piece 3 — XRPL serialization, v1 scope

The v1 scope covers one transaction type.
The type is Payment.
The scope covers native XRP amounts only.
IOU amounts stand outside v1.
Memos stand outside v1.
Every other transaction type stands outside v1.
The spec states the exclusions so no reader infers wider cover.
The serializer writes fields in canonical order.
The order sorts by type code first and field code second.
A field header packs into 1 byte when both codes stay below 16.
The packed byte is the type code shifted left 4 bits, plus the field code.
A code of 16 or more spills into a following byte.
Length-prefixed fields use the variable length encoding.
A length below 193 takes 1 byte.
A length from 193 to 12480 takes 2 bytes.
A length from 12481 to 918744 takes 3 bytes.
The v1 field types are six.
UInt16 carries TransactionType.
UInt32 carries Flags, Sequence, LastLedgerSequence, and the tag fields.
AccountID carries Account and Destination with a length prefix.
Blob carries SigningPubKey with a length prefix.
Hash256 covers the hash fields a Payment can reference.
STAmount covers Amount and Fee in the native form.
The native amount form runs 8 bytes.
The top bit stays clear for a native amount.
The second bit stands set for a positive amount.
The remaining 62 bits hold the drop count as an integer.
The signing payload construction follows xrpl-py `encode_for_signing`.
The payload is the 4-byte prefix `0x53545800` plus the signing form of the fields.
The signing form drops TxnSignature.
The signing form keeps SigningPubKey present and empty.
The signer signs SHA-512Half of the payload.
SHA-512Half is the first 32 bytes of SHA-512.
The test vectors are fixed transactions that xrpl-py serializes.
Each vector compares the Blood output byte for byte against the xrpl-py output.
The vector set covers a plain payment, a payment with a destination tag, and a payment at the fee and sequence edges.
Size verdict: medium.
The rules fit on one page.
The byte-exact bar against a second implementation drives the cost.

## Piece 4 — Ed25519 glue

The primitive exists today.
`std/crypto/ed25519.blood` provides sign, verify, public key derivation, and key generation.
The file header carries the pre-alpha and unaudited warning.
The glue piece wires the package formats to that primitive.
The derivation output of piece 2 feeds `ed25519_sign_slice` without reshaping.
The glue adds the `0xED` prefix on the public key for the SigningPubKey field.
The glue places the 64-byte signature into TxnSignature.
A ledger-validity proof runs in the lane as this spec is written.
The proof signs one throwaway testnet payment with the Blood primitive.
The proof checks the node verdict on the result.
This piece carries a conditional size.
The size is small if the proof passes.
A failed proof turns this piece into a diagnosis task of unknown size.
The spec does not pre-judge the proof.
The test vectors are xrpl-py signatures over fixed payloads.
Each vector checks the Blood signature by xrpl-py verification and by node acceptance on testnet.
Size verdict: small, conditional on the proof.

## Piece 5 — secp256k1 signing

The current package binds verify and recover only.
The file `pkg/secp256k1/package.blood` lists 14 symbols in its `ffi` block.
The 14 symbols cover context create and destroy, public key parse and serialize, signature parse and serialize in compact and DER forms, normalize, verify, and the recoverable signature family.
The file `pkg/secp256k1/ffi.blood` declares the binding mechanism.
An `extern service` named `Native` holds one `priv fn` per C symbol.
Each entry names the Blood signature and the C symbol string.
All raw operations stay `priv`.
The public file `secp256k1.blood` wraps them with length checks before any C call.
The package links the system library by name.
The link block names the library `secp256k1` per operating system.
A downstream consumer grants the FFI with `allow_ffi: true` on the `Dep` or the `Grant`.
The Blood docs describe that mechanism for any package.
15 packages in the tree declare an `ffi` block today.
The crypto packages `pkg/bls` and `pkg/kzg` stand as FFI precedents.
The mechanism is package-level data and declarations.
No compiler change takes part.
The signing delta is 3 required symbols.
`secp256k1_ec_seckey_verify` validates a 32-byte secret key.
`secp256k1_ec_pubkey_create` derives the public key from the secret key.
`secp256k1_ecdsa_sign` produces a signature over a 32-byte digest.
One optional symbol hardens the context.
`secp256k1_context_randomize` seeds the context with 32 bytes from `std.sys.Random`.
The context also needs the sign flag.
The sign flag value is `0x0102`.
The verify flag value is `0x0101`.
A combined context takes `0x0103`.
The current wrapper opens a verify-only context.
The default nonce function inside `libsecp256k1` is the RFC 6979 function.
A null nonce callback selects that default.
XRPL requires deterministic signatures, so the default is the correct choice.
Two output forms already stand bound.
`secp256k1_ecdsa_signature_serialize_compact` yields the 64-byte compact form.
`secp256k1_ecdsa_signature_serialize_der` yields the DER form that XRPL carries in TxnSignature.
`secp256k1_ecdsa_signature_normalize` already stands bound for the low-S rule.
XRPL rejects a signature with S above half the curve order.
The wrapper must normalize and then re-check before it returns a signature.
The real work sits in the Blood wrapper, not the binding.
A secret key type needs the same discipline as the existing types.
The wrapper validates lengths before any C call.
The wrapper keeps raw operations `priv`.
The wrapper states plainly that secret bytes cross into native code.
Blood does not sandbox foreign C code.
The library does not wipe Blood-side buffers.
The test vectors come from two sources.
The RFC 6979 suite pins deterministic signatures for fixed keys and digests.
xrpl-py ECDSA keypairs pin derivation, signing, and address output end to end.
The preferred home for this piece is upstream.
A pull request that adds the sign surface to `pkg/secp256k1` keeps one binding in the world.
The fallback is a court companion package that mirrors the upstream structure and adds the sign surface.
Either home keeps the piece package-shaped.
Verdict: package-shaped.
This piece is not a fork wall.
The honest constraints are three.
A consumer must grant `allow_ffi: true` by hand.
A system `libsecp256k1` must exist at link time.
Secret key material leaves the Blood capability jail while it sits in native calls.
Size verdict: small to medium.
The binding delta is 3 symbols plus 1 optional symbol.
The wrapper and its vectors carry the rest.

## Piece 6 — Qualification

The package ships lab-grade.
Finished does not mean qualified.
The lab law does not move on this spec.
No real key goes near Blood under this package.
Lab work uses throwaway testnet keys only.
A seed in lab work lives in a mode 600 file inside the spike folder.
No seed appears in chat, in a report, or in the repo.
The COM battery from the Communion adoption record applies.
The count for this package stands at 0 of 12 at spec time.
Four gates carry the most weight for this package.
COM-01 requires a reproducible build with the compiler and dependency digests pinned.
COM-02 requires capability enforcement, and the pure core declares `caps: []` so the compiler holds that line.
COM-08 requires secret isolation evidence across output, logs, and error paths.
COM-11 requires recorded positive and negative test results for every piece.
COM-12 requires independent review before any production conversation.
The reviewer must not have written the piece under review.
Crypto review must cover the constructions, not only the code shape.
The package claims no constant-time behavior.
The Blood wrappers make no timing promise.
The linked C library carries its own properties and its own audit history.
Any real-key conversation needs a separate ruling from Mike.
That ruling needs the independent review first.
That ruling needs the COM evidence first.
Mainnet stays out of scope for this package until such a ruling exists.

## Layout and pin discipline

The repo mirrors the Anomaly package shape.
The root holds one `package.blood` file.
The declaration reads `Package { name: "xrpl", src: ".", caps: [], deps: [] }`.
The root holds one source file per piece.
The names are `ripemd160.blood`, `keys.blood`, `codec.blood`, and `sign.blood`.
Each source file carries a colocated test file with the `_tests.blood` suffix.
The tree shows that pattern in `std/crypto` and in `pkg/secp256k1`.
The root also holds `README.md`, `blood-resource.json`, and `.gitattributes`.
The resource file records maturity alpha and tested version 0.0.23.
The attributes file marks `*.blood` as Blood for Linguist.
The pin discipline is strict.
The package locks against Blood 0.0.23 with `blood pkg lock`.
A toolchain bump is a re-qualification event.
No silent upgrade takes place.
Consumers pin the package by lock digest, not by branch.

## Upstream contribution

Two pieces are pull-request shaped for Anomaly.
RIPEMD-160 fills a plain gap in `std/crypto`.
The file is self-contained and carries its own known-answer tests.
The secp256k1 sign surface extends Anomaly's own package along its existing seams.
The court offers both upstream first.
The XRPL-specific pieces stay in the court package.
Key derivation, the codec, and the address encoder serve XRPL only.
An upstream refusal changes no plan.
The court package then carries all five pieces alone.

## What this spec does not do

The spec builds nothing.
The spec signs nothing.
The spec moves no key.
The next step is a build ruling from Mike on the pieces in order.
The natural build order is piece 1, piece 2, piece 3, piece 4, then piece 5.
