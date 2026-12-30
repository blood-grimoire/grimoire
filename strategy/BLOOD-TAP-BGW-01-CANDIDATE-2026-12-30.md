# Blood Tap — BGW-01 hardening candidate built (Gate A / W1)

**Date:** 2026-12-30 · **Builder:** Alfred, on Mike's word in the Blood
Grimoire chat (2026-12-30 10:35 PT, verbatim: "Build the Blood Tap
hardening candidate (Gate A)") · **Scope:** build + test + commit/push the
candidate + this record. No deploy, no site change, no change to the
authorized artifact or its MCP authorization.

## The defect

Finding BGW-01 of Zora's experience review (2026-12-29): Blood Tap's
`dec-to-hex` converted non-numeric input to `0` silently
(`std.text.parse_u64(payload) ?? 0` in `main.blood`). Genuine zero is a
valid input, so a refusal and a real zero were indistinguishable — in one
of only two MCP-authorized spells. Work package W1 of her build spec
(sanguineos-experience-build-spec-v0.1) sets the contract this candidate
implements.

## The candidate

- **Where:** repo `blood-grimoire/blood-tap`, branch
  `candidate/bgw-01-strict-tap`, commit
  `30cf9150f05c4b81e71668bc99208637d229a42b`, built from `main` at
  `d8a2cb1`. Version 0.2.0 (candidate only; `main` remains 0.1.0).
- **Contract:** every conversion parses the complete payload against the
  grammar documented in the candidate's SPELL.md before producing a
  value. A refused payload prints `TAP refused <conversion>: <reason>`
  and the CLI exits 2 — a distinct typed refusal, never a substituted
  zero or an empty success. Genuine zero still returns `0` / `0 B` /
  `0s` with exit 0. Reasons: `empty-input`, `invalid-digit`,
  `invalid-character`, `odd-length`, `bad-padding`, `invalid-utf8`,
  `unknown-unit`, `malformed`, `overflow`. All accumulation is checked:
  overflow refuses instead of trapping (0.1.0 trapped, exit 101, on
  `hex-to-dec` of 17 hex digits, on `human-bytes` at the u64/TiB corner,
  and on an overflowing duration). The same run of work corrected the
  `bytes-human` fractional display the spec's test list names: a
  single-digit hundredths remainder now prints with its leading zero
  (`1075` → `1.04 KiB`, was `1.4 KiB`), and the hundredths are computed
  without intermediate overflow.
- **Files changed (11):** `main.blood` (contract + converters + CLI exit
  status + tests), `web/exports.blood` (the wasm envelope carries the
  same refusal line; that surface has no exit code, the line is the
  signal), `build/tap.wasm` (rebuilt), `SPELL.md` (grammars + failure
  modes), `spell.yaml`, `SKILL.md`, `README.md`, `CHANGELOG.md`,
  `package.blood`, `blood-resource.json` (version + contract), and new
  `evidence/CANDIDATE-BGW-01-RECEIPTS.md` (the full receipts, in the
  spell repo).
- **Sites examined and left:** the encoders (`hex_encode`, `b64_encode`)
  are total — no refusal exists to add; `dec_to_hex` / `secs_duration`
  now receive only checked parses; `unit_size`'s zero now reads as
  `unknown-unit` at its call site instead of sizing a result to zero.
  The base64 decoder's accumulator is masked to the live bits (output
  unchanged).
- **Compiler:** Blood 0.0.23 (#304e45c1, store vintage #ce5d0f30),
  binary SHA-256
  `94a976eface5c6d2aa6e47ecc67791e0efbd041c6cc01b56c430428855e3d654`
  (the court pin).

## Test evidence (as run)

- `blood check` ok · `blood lint` 0 findings · `blood test` 7/7 pass.
- Fixture battery — 90 cases (86 grammar fixtures + the 4 cases named in
  the W1 text), byte-exact stdout + exit code against an independent
  Python implementation of the documented grammar: **CLI 90/90 · WASM
  90/90 · MCP 90/90**. The MCP run drove an unmodified copy of this
  book's `grimoire_mcp.py` in a scratch home with a scratch pin for the
  candidate digest; the production server and its authorization file
  were not used. Bad-request case agrees on all surfaces
  (`TAP bad request`, exit 2).
- Negative control — the same battery against a fresh build of the
  pre-fix head: **CLI 45/90 · WASM 45/90** (every refusal fixture fails
  there; the display cases fail; u64-maximum `bytes-human` traps; every
  genuinely valid fixture passes on both builds). The pre-fix build is
  byte-identical to the authorized 0.1.0 binary, so the control ran
  against the authorized artifact's own bytes.
- Randomized cross-check vs the same oracle: **5,030/5,030 agree, 0
  mismatches** (round-trips, boundary-biased u64s, garbage into every
  fallible conversion, constructed-valid sizes/durations). An early
  25-case disagreement traced to the oracle, not the spell — it had not
  modelled the protocol's trailing-whitespace trim; the
  refusal-reason precedence (structural before digit checks) is now
  stated in SPELL.md and matched on both sides.
- Authorization controls: through the scratch server, the candidate
  binary under the current 0.1.0 pin is refused by digest, and the
  0.1.0 binary under a candidate pin is refused by digest.

## Artifacts

- Candidate CLI binary: 182,592 B, SHA-256
  `bbfdfd597a516c51727f9eaa22cdd0ee423241d91b145f1003139584bd860ba1`
- Candidate wasm (tracked in the branch): 63,726 B, SHA-256
  `b83a5ed2f0f362ef2e5b622c901a3b7b9c175ab44a394f5cf68b1d7911a04e11`

## The authorized artifact is unchanged

The MCP pin in this book (`mcp/authorized.json`, file SHA-256
`eaa8bf645639c98bbf656c70e2a247e1106a8446ae653da06bf69cfa586c54f2`)
still names blood-tap at
`b471ec137751cd070a2ad8cb8a1d96706336270630afb2fc21cc007bbf76df72`;
the operator's staged binary and the spell clone's built binary still
digest to that value (re-verified after the build). `main` in the
blood-tap repo is untouched (`d8a2cb1`); nothing was deployed, staged,
re-pinned, or merged. The census is unchanged: 65 spells, 49 cast,
16 proposed; Blood Tap stands Cast, as before.

**Replacement of the authorized artifact by this candidate is a
separate owner review, not part of this build.** Independent review of
the spell remains pending, as at the cast.
