# Castle — Season 1 (testnet, SHADOW)

The Bloodhook Castle: the season-1 role-isolated wall from the
design record `strategy/CASTLE-DESIGN-2026-12-26.md`, built under
SOL's adopted review `strategy/SOL-CASTLE-REVIEW-2026-12-26.md`
(PROCEED WITH CONDITIONS). Xahau TESTNET only, throwaway accounts,
faucet-funded. The season stands in SHADOW mode: observation only,
the claim door presented as closed, no invitation. The BAIT opens
only on a later word after the red-team and SOL's before-BAIT
checklist.

Build record: `strategy/CASTLE-BUILD-2026-12-26.md`. Court logs:
`hookcraft/log/0017-castle-wall-and-claim-path.md` and
`hookcraft/log/0018-castle-annex-drills-and-red-team.md`.

## Files

- `manifest.json` — frozen parameters, accounts, Hook hashes,
  opening ledger 15269648, namespace.
- `evidence-wall.json` — wall build: installs, funding through the
  cage, sponsorship split, read-backs (includes the recorded
  first-run crash and resume).
- `evidence-claims.json` — the claim path end-to-end and the first
  Gatehouse toll battery (including the "state failed" exact toll).
- `evidence-gatehouse2.json` — the control experiment and the
  Gatehouse remediation (governance allowlist repoint, fresh
  Gatehouse, standing toll battery).
- `evidence-annex.json` — DUAL and VIGIL drills.
- `evidence-vigil-rearm.json` — the VIGIL re-arm headroom finding
  and cure.
- `live-evidence.json` — the court red-team and the season
  breach-invariant evaluations (first run, corrected run, final
  run, each preserved). Receipt checker: PASS, 112 claims.

## The wall

| Role | Hook | Account |
| --- | --- | --- |
| Keep | RIBCAGE `AE6321FD…` | `rDb7rXfeetnJ5aRCAdgoU6sMFm9B99cSiJ` |
| Gatehouse | TOLL `888FF031…` | `rUQrDcGyDGUT2G6vuWdbDW6Q82kvkcBiCR` |
| Gatehouse (retired) | TOLL | `raG2yv7bs8NgW7x4kkvixYP27HLrXpPxkj` |
| Dispenser | VALVE v1 `6B9F441D…` | `rsh9aJjgwxs2fv7RAAXaCr4BHYAN1N8GSm` |
| Delayed Reserve | HOURGLASS `0CED246D…` | `rEN3mcnWdKGmBLfkxGBZ1Utu1E6GHF4LFw` |
| Watchtower | PULSE `E664FE31…` | `rhoLA1eEDtmwzmbanx5doqtcp8cqGu2beX` |
| Sponsorship Splitter | TRANSFUSION `9026F52E…` | `rBwNN2pEURqq6rMstnXBn3TQwBC3MQgGPm` |

Annexes: DUAL `2368EDEC…` on `r9gmcNhHtFb9vyCoBgAAQ5XPa45iZwSDsZ`;
VIGIL `24F909DB…` on `rLQEWB8YWrsFthE8EzpXnHterWi35DyVP8`.

The spectacle page stands at bloodgrimoire.com/castle (SHADOW,
TESTNET banner), fed by the read-only indexer at
`/castle/v1/state` and `/castle/v1/attempts`. The indexer holds no
key and signs nothing.

## Verifying the verdict

The season's invariant Revision 2 verdict (**WALL HELD**, scoped as
stated in the record) is independently reproducible from this
folder: `VERIFY.md` documents the package — the completed standalone
verifier `verify-castle.mjs` (Node.js ≥ 18, zero dependencies), the
public address manifest `addresses.json`, the preserved evidence set
in `evidence-preserved/`, the regression `fixtures/`, and the
published run results in `results/`. Start at
https://bloodgrimoire.com/developers for the guided reproduction.
