# Covenant Stage 3 — Erratum to the Evidence Response (Remediation-3 Review r1)

**Erratum to:** `COVENANT-STAGE3-EVIDENCE-RESPONSE-REMEDIATION3-2026-12-29.md`
(the evidence response to Astra's Remediation-3 Review r1, produced
2026-12-30 and delivered to the handoff folder as-is).
**Issued:** 2026-12-30, by Alfred (builder), under Mike Mingucci's
authorization (Blood Grimoire chat, 2026-12-29 18:54 PT).
**Candidate:** unchanged — `blood-grimoire/covenant-framework @ 6f1a920`,
manifest `CANDIDATE-MANIFEST-REMEDIATION-3.json`, canonical digest
`b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`.

The response document is **not** modified by this erratum. It stands
exactly as delivered, and this erratum accompanies it.

---

## The error

The governing-artifact digest table in **Item 4** of the response
document ("Their manifest-pinned digests, for offline comparison
against the snapshot") is **incorrect**. All eleven values in that
table are wrong. Each listed value agrees with the true SHA-256 of
the artifact in exactly its first 8 hexadecimal characters and
differs from position 8 onward.

## The correct digests

Verified 2026-12-30 by `git show 89d6a76:strategy/<path> | sha256sum`
against the Grimoire book at the snapshot pin
`89d6a76a58a6ddd9eeb1dd890831c1ad7af2a2af`. The identical values —
and the identical byte counts — are recorded in all four candidate
manifests (`CANDIDATE-MANIFEST-2F.json`,
`CANDIDATE-MANIFEST-REMEDIATION-1.json`, `-REMEDIATION-2.json`,
`-REMEDIATION-3.json`), and the full v0.3 digest below also appears
in earlier book records (e.g.
`strategy/COVENANT-SPEC-V03-ACCEPTANCE-2026-12-28.md`). The book
bytes and the candidate manifests are the authoritative sources,
and they agree with each other.

| Governing artifact (under `strategy/`) | Correct SHA-256 |
|---|---|
| COVENANT-FRAMEWORK-SPEC-v0.3.md | `67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f` |
| COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md | `60ca19b371746b53995ad852d4a6400214d2e957434b0236cacf2af9356a818f` |
| COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md | `6e14fdb4663e2e6e70f51505ad9ce3b10d4792dd9a565305c7c9af128bce5766` |
| COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md | `9532727d0ddb102f9152201932b8650046e92f5de2f38a81f8d330ae9ec52c2a` |
| COVENANT-FRAMEWORK-SPEC-v0.4-CLOSURE-DRAFT.md | `86b0fd1f25f8d9c22eec1f12ee967fb051670f6cd7a56f1a42a385fa8c91bec2` |
| COVENANT-APPROVAL-FIXTURES-v0.4-CLOSURE-DRAFT.md | `2071bfb7013129b4c9a091d83890cd1bb81fea8a50233858dab64c426c45b99e` |
| COVENANT-STAGE2-DESIGN-REVIEW-PACKAGE-DRAFT-2026-12-28.md | `6c774a7091a875f226798e1dfcb4349d5731de49a0f4c8fd8c2d21109015aae3` |
| COVENANT-STAGE2-DESIGN-ADDENDUM-DRAFT-2026-12-28.md | `fb042eb7ec52fd5faed51a3336f66b393b2a114b82b16fde79ec87d267a72651` |
| COVENANT-STAGE2-DESIGN-CORRECTION-RECORD-DRAFT-2026-12-28.md | `b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e` |
| COVENANT-STAGE2-CLOSURE-PACKAGE-DRAFT-2026-12-28.md | `46419faf702ddca5a34c0d9dd9bfc2693498c01464b41d2df513c11335266b35` |
| COVENANT-STAGE2-RELEASE-RECORD-2026-12-28.md | `20b6e9ac585d78a3509a8ddaea46a5a7397204668366ca34d003d70923f26625` |

## How the error is characterized

Established by direct comparison and search on 2026-12-30:

- The eleven incorrect values appear **nowhere else** — not in the
  Grimoire book, not in the covenant repository, not in the evidence
  package, not in saved memory. They occur only in the response
  document's Item 4 table.
- No tested transform of the true artifact bytes or of the true
  digests reproduces the listed values. Tested: SHA-256 of the
  hex-encoded true digest; SHA-256 of the raw true-digest bytes;
  SHA-256 of the git blob form (`blob <len>\0` + bytes); LF→CRLF and
  CRLF→LF conversions; trailing-newline added and stripped;
  base64-of-bytes; path-prefixed and path-suffixed hashing; UTF-8
  BOM prepended; UTF-8 decode/re-encode; SHA3-256; BLAKE2s;
  truncated SHA-512; SHA-256 of the git blob SHA-1 hex. None match,
  for any of the eleven.
- A genuine hash of different bytes would not preserve a 4-byte
  prefix across eleven files. The observed pattern — correct
  8-character prefix, incorrect remainder — is consistent with the
  table having been written from the abbreviated 8-character digest
  prefixes that circulate in the lane's records, with the remaining
  56 characters not derived from the artifacts. Beyond that
  pattern, the origin of the incorrect values is **not determinable
  from the artifacts**, and this erratum does not speculate further.

## What is NOT affected

Each of the following values from the response document was
independently re-verified on 2026-12-30 and stands as reported:

- **Snapshot files:** `grimoire-book-89d6a76.bundle` SHA-256
  `822e1d5b4570312048697de146d411962e21b25a548a8ec425f247b7bd4b3ff7`;
  `grimoire-book-89d6a76.tar.gz` SHA-256
  `6f74e97231d32fac87c8634636fc52bc3f26592babfbd1dcd3bd7afa3f71ca1f`.
- **F0.2 digest** `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`
  — the `manifest_digest` recorded in
  `CANDIDATE-MANIFEST-REMEDIATION-3.json`, and printed in the
  preserved 2F run log.
- **F0.1 digest** `77c9f7f7cfc6f930a161f0c99c2fdb0bd4bfb076dad7b3a7345abf8e54c8c860`
  — printed in the preserved 2F run log exactly as the response
  reports. The log itself (21,091 bytes) hashes to
  `abadecc21d70a401abbf03e0ac215791d6f5a81786bb1e3b855a6f105e8b80dd`,
  as the response states.
- **Genesis surfaces:** `anchor.log`
  `05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee`;
  `floor.log`
  `a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910`;
  `continuity.json`
  `9156fb5ca57234e38625a044d2ef43fe77e5f84f4ea85f250a49bc06f1cc7d25`;
  `anchor-identity.json`
  `7fba2b36751362bba9e60cbe76732d6dd6e58a2a01ea53d4a1f0a1a0484a4e06`
  — all re-hashed from the live files under
  `/home/hatch/covenant-lab` and matching.
- **Clean-lab 2A results:** the results JSON records the tally
  75 PASS / 0 FAIL / 0 NOT RUN and the S6 manifest-digest value
  beginning `13971885b6d81a05…`, as the response reports.

The error is confined to the Item 4 digest table. No other digest
in the response document was found incorrect.

## Standing

The candidate is unchanged. This erratum corrects the builder's
evidence, not the candidate; it requests and implies no Stage 4,
Stage 5, or MCP authorization.
