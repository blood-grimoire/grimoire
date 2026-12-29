# Covenant Stage 2 — Milestone 2D Completion Record

**Date:** 2026-12-29
**Milestone:** 2D — codec artifact + policy/approval tool + strict layer
**Authorization:** Mike Mingucci, Blood Grimoire chat, 2026-12-29 09:49 PT —
"Start milestone 2D — codec artifact, approval tool + strict layer", under
the Stage 2 release recorded at book `5bb7e9c` (confined offline profile;
laboratory credentials only; no live signing, no ledger submission, no
operational credentials, no network clients or live endpoints, no
deployment, no MCP changes, no specification-byte changes).
**Code:** blood-grimoire/covenant-framework @ `7870adf` (on `5c91ee4`;
changes confined to `realprofile/`; Phase 1 tree at `80eb806` untouched,
verified from the commit). Pushed over SSH; verified by ls-remote
(`7870adfc22b11d2f977f88813d5261353a5fa855`).

**Result: Milestone 2D COMPLETE.** The codec-only artifact is constructed
from the pinned wheel and verified by rebuild; the approval tool runs the
COV-ATH-07 sequence through the commitment boundary; policy evaluation is
the writer's recorded act; the COV-ENV-16 strict acceptance layer and the
full COV-ENV-10 envelope payload are in force on the issuance path. No
signer exists in 2D and nothing in 2D signs a transaction: the approval
sequence stops at the commitment boundary, and the covsig/1 signatures in
the exercised flows are custody-produced over COVSIG1-SIGN payloads under
the enrolled laboratory credential, exactly as in 2C.

## 1. What was built

**Codec-only artifact (correction record §9, DR4-F01 option 1).**
`realprofile/txlayer/codec_artifact/`, constructed by
`realprofile/txlayer/build_codec_artifact.py` from the pinned xrpl-py
5.2.2 wheel (353,060 B, sha256
`6f280e48d11a56b0789b95c5c5b1296232d6f2a1e6b6e0838afbfd5e6a53968b`,
matching §9.1). The AST closure with the four eager initializers as leaves
reproduces the accepted construction exactly: 61 modules, external closure
exactly {`base58`, `typing_extensions`}, no dynamic imports; 57 verbatim
module files + `definitions.json` (138,515 B, sha256
`dbd5c60a3b0fffa6c88a71414c5a0e8225192c90161886fe552d70f17e8cf2ff`,
matching §9.1) + LICENSE + the 4 artifact-local minimal initializers + the
2 dependency files vendored under `vendor/` — 65 files in the construction
manifest, tree digest
`7494f1c56eab5d7826b5d509e1ed9ed0a5633978b21cbc8bf82f73b7e6c67365`.
A `--check` rebuild from the pinned wheels reproduces the filed tree
byte-for-byte (CHECK: IDENTICAL). At runtime the artifact loads exactly 59
xrpl modules (§9.1's count), zero forbidden modules. One honest delta:
the codec tree proper is 341,224 B against the feasibility study's
339,534 B; the 1,690 B difference is the authored length of the four
minimal initializers, whose feasibility-stage bytes were never filed and
are not normative — the construction rule (byte-identical modules,
definitions, LICENSE, minimal initializers importing nothing) is what is
satisfied, and the per-file digests are in the manifest.

The three-layer import boundary (addendum DR-04) is enforced as built:
Layer 1 (Covenant code) never imports the SDK surface — an AST source
scan over `realprofile/` refuses any direct `xrpl`/`base58`/
`typing_extensions` import outside the boundary module, and a planted
violation is refused by the same check; Layer 2
(`realprofile/txlayer/boundary.py`) is the only module that loads the
artifact and exposes only the adopted operations; Layer 3 (the artifact)
has no network or dynamic-import capability by construction, re-audited
on the built tree. The artifact runs as its own confined component under
the new `covenant-codec` identity (uid 991); Annex TXN-A representations
R1–R5 are implemented in `realprofile/txlayer/representations.py`, with
`validate_r1` enforcing the closed COV-TXN-05 class as amended.

**Independent oracle agreement.** The JavaScript codec
(`ripple-binary-codec` 3.0.0, with `ripple-address-codec`) serves as the
independent oracle, cross-checked against both the artifact and the full
pinned wheel: Case S6 agrees three ways (R1 116 B; R2
`cc202796bb1d5f9bb2200b5450fb579ad96abd3811f8114a98852c52bcea70e6`; R5
`38cefbabf1e3d9994a522301feed03d24793e28473f3f740c4e6e33779ad7783`), the
six §9.1 differential families agree, and X-address conversion agrees in
both directions. The differential caught one real defect during the
build: xrpl-py's `classic_address_to_xaddress` third parameter is
`is_test_network`, not mainnet — the boundary module's first draft
inverted it; the boundary now exposes the parameter under its true name
and a comment in the code records the catch. The adversarial corpus
(trailing bytes, truncation, bit flips, a present TxnSignature, an
absent SigningPubKey, fields outside the closed class, an unknown field
at encode, an issued-currency Amount, a wrong-type Amount) is refused or
reproduced byte-exactly, with the oracle agreeing in every case; no
divergence was smoothed over.

**Policy + approval tool.** `realprofile/core/` carries the adopted
canon/policy/envelope code as reviewed copies with provenance headers
(each source digest recorded in the file), plus `core/evaluate.py`: the
shared COV-POL evaluation function (policy, body fields, transaction
facts, decision-time state, observation, authoritative tip) returning a
per-dimension outcome record. The P-EX-1 policy parses to its filed
digest `0b8a5bb17d83bb46e7e6a3c0dad596cb51af0a31925f236efd9fc249c6c0b74f`
and P-EX-2's four intersection cases evaluate as filed. Freshness is
COV-POL-23 as adopted: an observation behind the tip refuses
OBSERVATION_STALE in either direction, and an observation whose tip
disagrees with the evaluator's authoritative tip refuses
OBSERVATION_PROVENANCE — one channel cannot supply both the observation
and its own freshness assertion.

Policy evaluation is now the writer's recorded act, under two request
classes added in 2D — `policy.register` (operator) and `policy.evaluate`
(approver) — exercised end-to-end in scratch stacks: registration with
version discipline (first registration is version 1; a successor is
exactly the next version, its body's predecessor digest naming the
policy of record, bound by the request's expected-predecessor), and
decision-time evaluation against the policy of record, refusing
POLICY_SUPERSEDED when the presented body names a superseded policy.
The writer recomputes R2 itself from the presented R1 bytes and refuses
TX_MISMATCH; it holds no codec (see §5).

The approval tool (`realprofile/approval/`, role `approval-tool` under
the new `covenant-approver` identity, uid 990) runs the COV-ATH-07
sequence: strict body parse; R1 validation; R2 recomputation against the
body's tx_id, refusing before display (COV-A25); context records resolved
by digest before use, including SigningPubKey agreement with the resolved
configuration's authorized key (COV-A26); policy pre-evaluation; the
immutable display ceremony — a canonical COVDISPLAY1 document generated
from the exact R1 bytes and the resolved records, carrying the adoption
§4 distinctions (actual fee vs cap; R1 bound vs envelope expiry vs
mandate expiry vs maximum approval age; tag or its absence; R1 key vs
authorized key), its digest bound into the writer's `policy.evaluate`
event and into the decision token before any approval act; decide;
assemble. A post-display input change voids the session and a decide
against the voided session refuses (D2-T17). A reject yields no payload.
`approval.cancel` by the approver and `commitment.record` are exercised
end-to-end with the real tool; the sequence stops at the commitment
boundary — the signing step is 2E's.

**Strict layer (COV-ENV-16) + full envelope (COV-ENV-10).**
`realprofile/strictsig/strictsig.py` is separately rooted Covenant code
implementing the acceptance contract as exact point arithmetic: step 1
(variant) is discharged by construction — no variant parameter exists;
step 2 refuses a non-canonical key encoding; step 3 refuses a key that
is not a prime-order subgroup member or is the identity; step 4 refuses
a signature that is not 64 bytes, an R that is non-canonical or not a
subgroup member, and S outside [0, L); step 5 applies the strict
cofactorless verification equation. Review note, as required: the layer
accepts exactly the presentations passing all five steps under the
COVSIG1-SIGN domain; it refuses everything else by named step, because
each refusal corresponds to a distinct malleability or substitution
class the adopted text excludes — S + L encodings (step 4 range),
small-order and identity keys (steps 2–3), non-canonical point encodings
(step 2/4 decode), cofactored-only constructions whose R carries a
small-order component (step 4 membership), and cross-domain signatures
(step 5). Fixtures 12–16 refuse at exactly their named steps; Fixture 1's
genuine signature accepts; Fixture 17's wrong-domain signature refuses
at step 5; Fixture 18's filed Ed25519ph signature is reproduced
byte-for-byte by the battery's independent construction (dom2 first in
both hashes), confirming the construction the specification adopts. The
writer's enrollment proof-of-possession check and the issuance
completion path now verify through the strict layer, replacing the
OpenSSL-EVP verification 2C inherited.

The laboratory envelope is the full COV-ENV-10 payload: issuance
preservation binds the COV-ENV-12 triple plus the payload hash and the
display digest under the complete envelope (the 2C COVISS1 form remains
accepted for the 2C battery's payloads, branched by form, untouched).
Completion assessment evaluates T1 as in 2C; T2 at the intent's preserved
position (the writer-order correlate of the issuance observation — the
2D form's issuance ledger is a real ledger index, not a writer position,
and the two units are not mixed); a payload-hash mismatch refuses
EVIDENCE_MISMATCH; a display-digest mismatch refuses DISPLAY_MISMATCH as
an attempt (the intent stays open, and the correct digest then
registers); a signature failing the strict layer refuses
SIGNATURE_INVALID. Fixture 1's complete artifact reproduces byte-exactly
(1,205 B; payload 183 B; evidence 317 B).

## 2. Dependency decision (DR-04 pin-at-build), on evidence

The strict layer is built on the OpenSSL-EVP substrate already proven in
2A–2C, and the divergence is hereby recorded as the pin: OpenSSL 3.0.13,
`/usr/lib/x86_64-linux-gnu/libcrypto.so.3`, sha256
`6866ed711dab8927e1bf82bf1cd30e828bdfc34f3cc1e83b1c9eb01ce6c37d9a`,
measured at battery time (D4 checks the digest). pyca `cryptography`
51.0.1 was obtained through the same route as the pinned wheel
(cp311-abi3 manylinux wheel, 4,922,676 B, sha256
`17805e0fa1d90997b0841d4091e7f96b333af9ad5807f6dfee3ea2e630f5ed54`) and
was NOT selected, for three evidenced reasons: (a) neither substrate
exposes COV-ENV-16's acceptance contract — the membership and
canonicality rejections are separately rooted Covenant code under
DR4-F03 regardless of substrate, so the substrate choice changes
nothing on the acceptance path; (b) all 2A–2C signature evidence is
already bound to the OpenSSL-EVP identity, and switching substrates
would force re-verification of that evidence for no acceptance gain;
(c) DR-01's minimal-dependency posture. The substrate performs the raw
Ed25519 operation only; every acceptance rule above it is the strict
layer's own code.

## 3. Tallies, with provenance

All batteries ran on the committed tree (covenant-framework @ `7870adf`),
in scratch stacks, under the confined profile.

- **2D battery** (`realprofile/tests/run_battery_2d.py`, sections
  D0–D10): **119 PASS / 0 FAIL / 5 NOT RUN.** Coverage: construction
  verification against §9.1's digests (D0); codec vectors three-way
  (D1); adversarial codec corpus (D2); import boundary, incl. a planted
  Layer-1 violation (D3); strict layer incl. Fixtures 1, 12–18 (D4);
  envelope corpus (D5); policy field space incl. the three D2-T15 forms
  at unit level (D6); writer policy integration incl. decision-time
  POLICY_SUPERSEDED and D2-T15 at the writer (D7); the end-to-end flow
  incl. §16.4 assertions 1–5 and 8 in their offline form (D8);
  display binding and D2-T17 (D9); NOT RUNs by name (D10).
- **Regressions on the same tree:** 2A **75 PASS / 0 FAIL / 0 NOT RUN**
  (the 2A baseline was 73; the +2 are the state-surface checks for the
  two identities 2D provisions, `covenant-codec` and
  `covenant-approver`, which the 2A battery enumerates generically —
  an explained delta, not drift); 2B **71 PASS / 0 FAIL / 7 NOT RUN**
  (unchanged); 2C **82 PASS / 0 FAIL / 4 NOT RUN** (unchanged; the 2C
  battery's credential/issuance deferral text naming 2D is now
  historical).
- **Battery development, stated plainly:** the first full 2D run was
  53 PASS / 8 FAIL. The failures were diagnosed, not smoothed: one was
  a real defect in the new writer code (the `policy.register` store
  effect read a nonexistent event key and the writer process died on
  the first registration — fixed in the store, and the failure mode is
  why D7/D8/D9 now exercise registration first); the remainder were
  battery-side defects (a fixture constant, an authoritative-tip
  argument, expected-predecessor bindings the harness must supply for
  `issuance.complete`, and two response-shape assertions). Two genuine
  hardening outcomes came out of the failures and are kept: the
  envelope constructor now refuses unknown body fields instead of
  silently dropping them (D5.6), and the version/predecessor chain is
  asserted at the layer that enforces it — the parser refuses a
  version-1 body with a nonzero predecessor (D6.20), the writer refuses
  a successor body carrying the zero predecessor (D7.5b).

## 4. D2-T mapping for 2D

- **D2-T15 — CLOSED** in both readings: the addendum's staleness cases
  at unit level (D6.12–D6.14, incl. the named case — a stale observation
  with a matching stale tip refuses OBSERVATION_PROVENANCE against the
  authoritative tip) and at the writer (D7.6–D7.8: superseded policy,
  stale tip, lagging observation, fresh evaluation granted).
- **D2-T17 — CLOSED**: post-display modification voids the decision and
  a decide against the voided session refuses; a cross-session token
  refuses; a reject yields no payload (D9.5–D9.6).
- **COV-ENV-16 — CLOSED** (D4, incl. the DR4-F03 review note in §1).
- **COV-ENV-10 full envelope payload — CLOSED** (D5, D8, D9).
- Codec construction and differential groups (correction record §9,
  addendum DR-04): D0–D3.

## 5. NOT RUN, limitations, divergences

NOT RUN, by name (the battery's D10): D2-T11 full COVCFG1
signing-configuration form → 2E (the inert configuration identity stands
in 2D, as in 2B); D2-T12/T13 signer forms → 2E; D2-T14 signer-side
synthetic-provider load refusal → 2E (the import-graph fact remains true
and enforced: no 2D component loads the Phase 1 tree); D2-T16 → 2F;
§16.4 live testnet demonstration → outside the confined profile.

Limitations and divergences, plainly:

1. **`policy.register` / `policy.evaluate` are a named extension.**
   DR-03's table fixes sixteen request classes and names no policy
   class; policy evaluation as the writer's recorded act — required by
   the 2D brief, replacing the 2C approver stand-in on the issuance
   classes — is implemented as two added classes, flagged here and in
   the `events.py` registry comment, never silently.
2. **The writer is codec-free, deliberately.** Its R2 recomputation is
   its own SHA-512Half over the presented R1; the destination/tag
   policy dimensions are evaluated on transaction facts bound by that
   R2. The codec's independent validation of the same bytes happens in
   the tool and the codec component (D1–D3, D8.12–D8.13 exercise both
   sides of the split).
3. **The approval tool and the codec component both use the artifact
   through the same Layer-2 boundary** — the tool in-process, the
   component as the confined codec service; both processes' module
   audits are reported by the battery (59 runtime modules, zero
   forbidden, in each). COVREQ1 request construction remains
   harness-side in the laboratory, as in every milestone so far.
4. **The authoritative tip is the laboratory's harness tip.** COV-POL-23
   provenance is exercised against it; live-endpoint freshness
   qualification remains an obligation of a later, separately
   authorized stage, as recorded at GATE-0 closure.
5. **Strict verification costs ~0.7 s per operation** (affine exact
   arithmetic, mirroring the proven credentials code). Extended
   coordinates were considered and rejected on review-ability grounds
   under DR4-F03; the cost is acceptable at laboratory scale and is
   stated so a later stage can revisit it with evidence.
6. The OpenSSL-EVP divergence from the addendum's named pyca pin is
   resolved by §2's recorded decision: the substrate identity is now
   the pin, measured by the battery, not an unexamined default.

## 6. Gate state after 2D

Stage 1 COMPLETE. Stage 2 design CLEAR 13/13. Stage 2 implementation
RELEASED (confined offline profile): **2A, 2B, 2C, 2D COMPLETE.**
Remaining in the released build order: 2E (isolated offline signer),
2F (integrated candidate evidence + pinned manifest). Real-surface
bootstrap remains parked at step 4 — no genesis on the real surfaces;
Mike's candidate-manifest approval remains outstanding as its own
decision. Stage 3 HOLD (separate authorization); Stages 4–5 NOT
AUTHORIZED; MCP authorizations NONE.
