# Confined Design Disposition — Register Item 1 (OpenSSL substrate)

**Status: DRAFT — AWAITING MIKE'S ADOPTION. This disposition is not adopted, not authorized, and changes nothing until Mike adopts it and Astra examines it.**

**Date:** 2026-12-29
**Register item:** 1 — OpenSSL substrate
**Candidate:** blood-grimoire/covenant-framework @ `a53cd43279d2abade40993ae19b4e948887f525a`
**Candidate manifest:** `CANDIDATE-MANIFEST-REMEDIATION-1.json`, canonical manifest digest `d14854cd96a6cfb70839868bb4eea7d77c4ac8e3ab66e1dbbdb1d49b75bc4d1c`
**Authorization record for the remediation round:** `strategy/COVENANT-REMEDIATION-AUTHORIZATION-2026-12-29.md` @ book `b25fd44`
**Astra's report:** `strategy/ASTRA-COVENANT-STAGE3-QUALIFICATION-REPORT-2026-12-29.md` @ book `ad10806`

## Framing

Astra's express ruling (Stage 3 report §4) held OpenSSL eligible, but the substitution of DR-04 §4.1(b)'s selected pyca `cryptography` requires an authorized design disposition plus independent primitive evidence. This draft is that confined disposition. It does not reopen the specification.

## Decision proposed

Retain OpenSSL EVP via ctypes (`libcrypto.so.3`, system OpenSSL 3.0.13, library pinned by digest in the candidate manifest: libcrypto sha256 `6866ed711dab8927e1bf82bf1cd30e828bdfc34f3cc1e83b1c9eb01ce6c37d9a`) as the Ed25519 substrate for non-strict paths.

Integration points:

- `realprofile/trustroots/ed25519.py` — anchor keeper signing, custody production signing via `custody.py`; writer / signer / harness verification.
- `realprofile/strictsig/strictsig.py::substrate_identity` records the substrate identity.

The strict acceptance layer (COV-ENV-16) is pure-Python exact arithmetic and relies on no library result.

## Astra's six assurance obligations — answered with the implementation's actual mechanisms

### 1. Function / argument definitions

Explicit `restype` declarations at module load in `ed25519.py`:

- `EVP_PKEY_CTX_new_id`, `EVP_PKEY_new_raw_private_key`, `EVP_PKEY_new_raw_public_key`, `EVP_MD_CTX_new` as `c_void_p`;
- `EVP_PKEY_keygen_init`, `EVP_PKEY_keygen`, `EVP_PKEY_get_raw_private_key`, `EVP_PKEY_get_raw_public_key`, `EVP_DigestSignInit`, `EVP_DigestSign`, `EVP_DigestVerifyInit`, `EVP_DigestVerify` as `c_int`.

The algorithm is pinned by the constant `EVP_PKEY_ED25519 = 1087`.

**NAMED GAP (stated plainly, not hidden):** no `argtypes` prototypes are declared; arguments are passed as explicit ctypes values / `byref` at each call site. This is recorded as a known limitation for the qualifier's examination.

### 2. Buffer lengths / ownership

- Seed / public inputs are length-checked (`len != 32` → `ValueError`) before `EVP_PKEY_new_raw_*`.
- Raw-key extraction goes into fixed 32-byte buffers with `c_size_t(32)` length in/out.
- Signing goes into a fixed 64-byte buffer with siglen in/out.
- Every `EVP_PKEY` / `EVP_MD_CTX` / `EVP_PKEY_CTX` is freed in `finally` blocks.

### 3. Return-value handling

- Every EVP call is compared `!= 1` → `RuntimeError` naming the call.
- `verify()` returns `False` on signature length `!= 64`, on `DigestVerifyInit` failure, and unless `EVP_DigestVerify == 1`.

**NAMED GAP:** no `ERR_get_error` error-queue draining; failures surface as exceptions / `False` only.

### 4. Provider selection

None explicit — the system OpenSSL 3 default provider, via `ctypes.CDLL("libcrypto.so.3")`. The library identity is pinned by digest in the candidate manifest (recomputed in the remediation manifest).

### 5. Error paths

As (3): exceptions at construction / signing, `False` at verification; no silent success paths.

### 6. Strict Ed25519 acceptance

**NOT delegated to OpenSSL.** COV-ENV-16 is implemented in full in `strictsig.verify()`: canonical `y < p` decode, prime-order subgroup membership for key and R, `S < L` never reduced, cofactorless equation `[S]B = R + [k]A` over exact presented encodings; any unperformable check refuses. OpenSSL EVP verify is used only for non-strict paths (request / read authentication, fencing attestations).

## Primitive evidence

- **2A battery S4** — RFC 8032 known-answer vector (seed `9d61b19d…e7f60` → public key `d75a9801…707511a`, empty-message signature `e5564300…7a100b`, byte-exact) plus sign/verify round-trip, **PASS** (2A battery 75/0/0 on the remediation candidate).
- **2D battery D4** exercises the strict layer against filed malformed-signature cases including Ed25519ph-form constructions, **PASS** (2D 119/0/5).

The strict acceptance contract remains Covenant's responsibility regardless of substrate (per Astra).

## What adoption would do / not do

Adoption makes the substrate choice an authorized design disposition under DR-04. It does **not** qualify the candidate (Astra's independent examination still governs), does **not** authorize any live step, and the two named gaps travel with it for the qualifier's disposition.

---

*Draft only. Not adopted, not authorized, and changes nothing until Mike adopts it and Astra examines it.*
