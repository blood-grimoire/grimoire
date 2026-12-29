# Covenant — Adoption of the Two Confined Design Dispositions (Items 1 and 7)

Date: 2026-12-29
Authority: Mike Mingucci
Status: ADOPTED — both dispositions stand as confined design dispositions under the adopted design set

## 1. The adoption

In the Blood Grimoire chat on 2026-12-29 at 14:06 PT, against
Alfred's remediation-round completion report presenting both
drafts, Mike adopted both dispositions as drafted (tap on the
adoption option plus confirming text, verbatim):

> "Adopt both dispositions as drafted"

The two dispositions adopted, exactly as drafted, with no
amendments:

| Disposition | Book file | Filed @ | Bytes | SHA-256 |
|---|---|---|---|---|
| Register item 1 — OpenSSL substrate | `strategy/COVENANT-DISPOSITION-ITEM1-OPENSSL-DRAFT-2026-12-29.md` | `bc15c6f` | 5,012 | `3620987a80a31fcce294cc721dc141b747c515c6afd43592973fcd264b5ad1ca` |
| Register item 7 — policy request-class extension | `strategy/COVENANT-DISPOSITION-ITEM7-POLICY-CLASSES-DRAFT-2026-12-29.md` | `e7d486f` | 4,981 | `f3bfe731e0b4aecf81208164a5c4ea0145a1f414062c51fc5f3a731bf3f09427` |

The drafts were prepared in the targeted remediation round Mike
authorized on 2026-12-29 (13:35 PT; authorization record @ book
`b25fd44`; completion record @ book `01d539e`), in answer to
Astra's express rulings on items 1 and 7 in her Stage 3
Independent Qualification Report (filed verbatim @ book
`ad10806`). The draft files themselves are unchanged by this
adoption; this record is the adopting act.

## 2. Effect — item 1 (OpenSSL substrate)

The disposition stands ADOPTED as a confined design disposition
under DR-04:

- OpenSSL EVP via ctypes is retained as the cryptographic
  substrate for the non-strict paths. The strict COV-ENV-16
  acceptance layer is **not** delegated to OpenSSL; strict
  Ed25519 acceptance remains Covenant's own layer.
- The six assurance obligations Astra listed (function and
  argument definitions; buffer lengths and ownership;
  return-value handling; provider selection; error-path
  handling; strict Ed25519 acceptance behavior) are answered
  from the actual implementation in `trustroots/ed25519.py`,
  as the disposition sets out.
- Two gaps stand **as disclosed**, and adoption accepts the
  disposition with them named, not cured: the ctypes integration
  declares no `argtypes` prototypes, and it does not drain the
  OpenSSL error queue via `ERR_get_error`. Both are recorded in
  the disposition for Astra's independent examination.
- Primitive evidence stands as cited in the disposition: the
  RFC 8032 known-answer vector byte-exact (battery 2A S4) and
  the strict-layer malformed-signature cases (battery 2D D4).
- No mechanical return to pyca `cryptography` is required or
  made. The substitution defect Astra identified — a manifest
  recording what was built without a design disposition
  authorizing the departure — is cured by this adoption: the
  departure now carries its disposition.

## 3. Effect — item 7 (policy request-class extension)

The disposition stands ADOPTED as a confined design disposition:

- `policy.register` (operator class) and `policy.evaluate`
  (approver class) stand as an **operator-approved extension**
  to the DR-03 request-class registry, treated as ordinary
  COVREQ1 classes with the authority, input bindings, amendment
  semantics, and recovery behavior the disposition specifies —
  not as undisclosed additions to a closed registry.
- Input bindings include the F06 codec binding: policy
  evaluation consumes facts derived by the isolated codec
  component from the exact transaction bytes (R1), bound as the
  remediation record describes; caller-supplied facts are
  cross-check only.
- Amendment semantics: version+1 chained supersession only.
  There is no in-place amendment of the policy of record.
- Recovery behavior: the DR2-F05 residue path carries the full
  original authenticated bindings, per the item 17 correction.

## 4. What adoption does not do

- **Adoption is not qualification.** Both dispositions are
  submitted to Astra's independent examination as part of the
  re-qualification of the new candidate; she may rule against
  either, and her ruling governs.
- **The candidate is unchanged.** covenant-framework @
  `a53cd43`, manifest `CANDIDATE-MANIFEST-REMEDIATION-1.json`
  digest
  `d14854cd96a6cfb70839868bb4eea7d77c4ac8e3ab66e1dbbdb1d49b75bc4d1c`,
  stands as pinned. The dispositions are design text; any
  implementation change they might later require follows the
  re-pin rule (a new candidate, a new manifest, re-opened
  qualification of the changed component).
- **No stage moves.** Stage 3 remains BLOCKED — NOT QUALIFIED
  until Astra rules on the new candidate. Stage 4 (testnet
  signing activation) and Stage 5 (mainnet operation) remain
  NOT AUTHORIZED. Additional MCP authorizations: NONE.

## 5. Provenance

Adoption given by Mike in the Blood Grimoire chat, 2026-12-29
14:06 PT, on the two drafts as filed at `bc15c6f` and `e7d486f`.
Filed by Alfred the same day, alongside the Stage 3
re-qualification submission that carries both dispositions to
Astra as adopted.
