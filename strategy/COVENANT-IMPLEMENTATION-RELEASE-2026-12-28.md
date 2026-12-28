# Covenant — Phase 1 implementation release record (2026-12-28)

## Authorization

Mike Mingucci, in the Blood Grimoire chat, 2026-12-28 13:42 PT,
verbatim:

> "approved for release"

The word was given against Alfred's report naming the decision
exactly: release the first restricted implementation phase, bound
to the accepted v0.3 specification bytes (book `4e0019a`; 107,947
bytes; sha256 `67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f`),
the 34 acceptance groups, the 12 paper scenarios, the 13 approval
fixtures, and the stated model limitations. The gate document is
Astra's closure review #3 (filed at book `9a52ab5`): GATE-0 CLOSED
15/15; the specification-related implementation hold satisfied; the
implementation release eligible for Mike's explicit authorization.
This record is that authorization's execution.

## Phase bounds (the release, in substance)

- NO execution-capable signing service. NO live signing authority —
  including testnet. NO network transaction submission of any kind.
  NO real keys, seeds, or credentials anywhere in the build.
- The synthetic providers (covauth/1 and the synthetic oath/1
  binding substitute) are the ONLY authentication/binding providers
  in this phase, physically separated from anything
  execution-capable: a separate package with no import path in
  either direction between provider code and the core, and no
  signing/submission component exists in this phase at all. A real
  authentication mechanism requires a future spec revision
  (COV-ENV-08); none was invented.
- Mainnet: nothing. Agent-door mainnet: untouched. MCP
  authorizations: none added.
- All ledger interaction is simulated/recorded observations only.
  The §16.4 demonstration profile ran in offline/synthetic mode;
  its live-testnet form is NOT authorized and was NOT RUN.

## What was built

Repository: `~/workspace/blood-covenant/` (local git, main @
`80eb806`), Python 3.12 standard library only. Stack note: Blood
0.0.23 is the house language for spells, but pre-alpha Blood is
impractical for this multi-component deterministic engine
(canonical serialization, a thread-safe commitment boundary,
evidence chains, the conformance harness) within this phase; the
companion Python implementation was chosen for determinism and
reproducibility, as the release permitted, and the choice is stated
in the repo's README and RESULTS.

Components: COVART1 envelope codec; covauth/1 synthetic provider
(physically separated, `synthetic_providers/`); COVPOL1 policy
interpreter (closed format, canonical digest); mandate + lifecycle
engine (three state dimensions, the single commitment boundary,
nonce registration, recovery + stale-record suspension, §11
settlement accounting incl. amendment carryover); observation layer
(COV-POL-23 zero-lag freshness; simulated channels including a
replaying/stale channel); evidence record + local append-only
anchor; independent verifier entry point returning the COV-EVD-12
five-way result from the COV-EVD-11 trust assumption.

## Results (real tallies; reproduce with `python3 tests/run_all.py`)

| Suite | Result |
|---|---|
| Approval fixtures — 13/13 decisions reproduced (1 ACCEPT, 12 REFUSE with the specified rules) | 23 checks pass, 0 fail |
| Lifecycle properties | 16 pass, 0 fail |
| SUB cases | 10 pass, 0 fail |
| COV-A groups | 24 pass, 0 fail |
| Paper scenarios F1–F12 | 12 pass, 0 fail |
| Freshness (COV-POL-23) | 5 pass, 0 fail |
| Verifier five-way (VERIFIED / INVALID / INCOMPLETE / UNTRUSTED / STALE, + SUB-16 substitution) | 6 pass, 0 fail |
| Demonstration profile, offline form | 9 assertions pass, 0 fail |
| Synthetic-provider separation scan | PASS |

Freshness: a replaying channel disagreeing with a live channel is
refused at tip acquisition (COV-POL-23); as the only source it still
cannot produce a grant (the attested decision context no longer
matches, COV-A02). This discharges the OFFLINE part of Astra's
freshness-qualification obligation; the live-endpoint part remains
owed and is recorded NOT RUN in the repo's RESULTS.md, together
with the live demonstration (not authorized) and the §7 binary
codec (live-profile work).

Named limitation: the synthetic transaction codec (`covtxsyn/1`)
derives its digest from the fixtures' labeled string and so binds
the amount only; fee/sequence deviations are refused by the
cap/field validation rules, not by the digest. The §7 binary codec
that binds every field is live-profile work, not built here.

## GitHub

Creation of `blood-grimoire/blood-covenant` was attempted via the
gh-api helper on 2026-12-28 and returned 422: the name already
exists. The existing repository is the original Covenant **spell**
(created 2026-12-25; main @ `6c1e83693d`; `main.blood`,
`covenant.py`, `SPELL.md`) — unrelated history. The Phase 1
implementation was **not** pushed there: forcing an unrelated
history into the spell's repository would collide with it. The
implementation repo remains local pending Mike's word on a
repository name/home. Nothing was forced.

## Standing state after this phase

Execution-capable signing, live signing authority (including
testnet), mainnet Covenant operation, and agent-door mainnet
activation remain NOT AUTHORIZED. Any Phase 2, and any real
authentication mechanism (COV-ENV-08 spec revision), requires
Mike's fresh explicit authorization on exact terms.

## Addendum — GitHub home (2026-12-28)

Mike ruled the implementation's GitHub home the same day: **blood-grimoire/covenant-framework** (the name `blood-covenant` belongs to the original Covenant spell repo and was left untouched). Repo created and the Phase 1 implementation pushed: main @ `80eb806d3a81fdffe7ea5f61ccf702f277942d9f`, verified by ls-remote. https://github.com/blood-grimoire/covenant-framework
