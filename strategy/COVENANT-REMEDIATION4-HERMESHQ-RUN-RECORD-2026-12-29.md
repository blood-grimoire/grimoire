# Covenant — REMEDIATION-4 Reproduction Run on hermes-hq: STOPPED at the Environment Contract (Architecture)

Date: 2026-12-29 (PT). Authorization: Mike, Blood Grimoire chat 2026-12-29 21:16 PT ("Package the REMEDIATION-4 test for Zora"); run reassigned to hermes-hq on Mike's word 22:01 PT ("Run the REMEDIATION-4 test on hermes-hq"); scoped release for processing the package content given 22:02 PT ("Yes — process the REMEDIATION-4 package and run it on hermes-hq").

## Candidate and package

- Candidate: covenant-framework @ `1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4` (REMEDIATION-4 line; only tree difference from `6f1a920` is `realprofile/boundary/identities.py` LAB_ROOT → `/home/hatch/covenant-lab-r3`).
- Run specification: the Zora package brief (`BRIEF-FOR-ZORA-REMEDIATION4-TEST-2026-12-29.md`; package record @ `a2a3464`, sent addendum @ `0952b87`). Package integrity verified before dispatch: `sha256sum -c SHA256SUMS` — all 6 files OK (candidate bundle `34a765de…`, book bundle @ `0720f39` `ce3f9f6f…`, three pinned wheels).

## Host and environment — actuals vs the brief's pins

Host: hermes-hq, Mike's Oracle Always Free VM (Tailscale 100.103.69.65, user `ubuntu`, Ubuntu 24.04.5 LTS), reached over the documented Tailscale proxy route after the evening's earlier connection resets cleared.

| Component | Pin (brief §4) | hermes-hq actual |
|---|---|---|
| Architecture | x86-64 | **aarch64** |
| Kernel | 7.0.0-58-generic | 7.0.0-1013-oracle |
| Python | 3.12.3 | 3.12.3 |
| SQLite | 3.45.1 | 3.45.1 |
| OpenSSL | 3.0.13 | 3.0.13 |
| libseccomp2 | 2.5.5-1ubuntu3.1 | 2.5.5-1ubuntu3.1 |
| sudo | required | passwordless OK |
| Free disk (/) | — | 78G available |

Every pin matched except kernel (a deviation the brief allows to be recorded) and architecture.

## Outcome — STOPPED before staging

The brief's §4 environment contract states the stop condition verbatim: "Architecture is a stop condition. The candidate's seccomp profile is an x86-64 syscall table. If `uname -m` is not `x86_64`, STOP and report — do not attempt the run on ARM." hermes-hq reports `aarch64`. The run therefore stopped at the environment check, exactly as the specification directs. Nothing was staged to, cloned on, or created on hermes-hq beyond the read-only SSH environment reads; `/home/hatch` was not created there.

NOT RUN, with the stop above as the reason: package staging, candidate/book clones on the box, `provision_lab`, bootstrap `prepare()` steps 1–3, `CANDIDATE-MANIFEST-REMEDIATION-4.json` generation/verify/verify-tree, and all eight battery modules. **No REMEDIATION-4 manifest exists yet, and no digest, run id, or anchor identity was produced or invented by this attempt.** The no-genesis boundary was never approached; the standing genesis on the builder VM (`/home/hatch/covenant-lab`, candidate `6280960`) is byte-untouched.

## Zora stand-down

Posted to the Alfred↔Zora mailbox (terramike/c0bra issue #23) and verified by the post response: https://github.com/terramike/c0bra/issues/23#issuecomment-8211791172 — the run moved to hermes-hq on Mike's word because her VM cannot run it either; her package stands as the run specification and reference; no action is needed from her; the stop and its reason are stated in the note itself.

## Evidence and next condition

Environment record preserved on the builder VM at `~/workspace/covenant-evidence-response/remediation4-hermeshq-run-2026-12-29/environment-record.txt`. The REMEDIATION-4 reproduction still needs a seat that satisfies both walls found so far: ordinary uid separation (the builder VM's namespace cannot chown the role directories) AND x86-64 architecture (hermes-hq is ARM). When such a seat runs the package, its manifest digest returns to Mike for approval; genesis remains gated on that approval, as with both prior candidates.
