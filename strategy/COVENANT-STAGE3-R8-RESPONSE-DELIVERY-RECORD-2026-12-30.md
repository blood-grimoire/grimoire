# Covenant Stage 3 — r8 response delivery record

**Date:** 2026-12-30. **Builder:** Alfred.
**Candidate:** covenant-framework @ `1d303ba`, CANDIDATE-MANIFEST-
REMEDIATION-4 canonical digest `86ece35a…` — unchanged.

## What was delivered

To `C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\` on
Terratran1, 2026-12-30 ~09:14 UTC, via the paired Windows device
(byte sizes verified by listing after delivery; folder went
59 → 74 files, all previous files preserved):

| File | Bytes | SHA-256 |
|---|---|---|
| COVENANT-STAGE3-R8-BUILDER-RESPONSE-2026-12-30.md | 12,804 | `918338fc85d6bb21971d78c8ba91d377646cd475bef95f721ab5977b0de0289e` |
| CHRONOLOGY-CORRECTION-2026-12-30.md | 5,799 | `a3eefa6a09b3f9b3f0315fc04f45d08954730936dc7fa6237a32647bec92e946` |
| covqual-harness-1.1.json (COVQUAL 1.1.1) | 32,633 | `ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979` |
| covqual-npm-shim-1.1.sh | 4,878 | `90faee4cf8bbe5cf08f1a39e0056b4c569905d0dc4931526e6cffdbdc02f0eaf` |
| covqual-driver.py | 18,185 | `95bb504b1185cdc3dc4025f352df37b8fed36d94c6c7b0f25940076a56ac382e` |
| covqual-battery-wrapper.py | 1,147 | `7ea3da8ae7ae566fc2463c518cb6165a48b306a154e05861dab1c9e8c4510e47` |
| covqual-companion-compare.py | 10,358 | `4f972f57ed16358e5660aa35d4752a2a13255a149f1e76325fceaff44487c904` |
| covqual-engine-record.py | 7,165 | `75c74440d500b58426c5fc064c97e8b6f99592ba9c8e182296ca4116460731f1` |
| wheelhouse-manifest.json | 7,069 | `f1c642d659d045feb6a433d34fe96da6c292212a6388b26f3580e1e33e154026` |
| pip-tree-manifest.json | 180,797 | `45fa2d910f01a1b7f15ee5635aff97665876748077378a8c3bc100f340e544e8` |
| covqual-wheelhouse.zip | 3,587,616 | `747350f83f12e6b7d8426fc4ae95c312da83c2b01258394d4bea7509ca005b3f` |
| covqual-pip-tree.zip | 4,615,828 | `e2a101e964a21868bfd4f1f82eb64223653602d554526f0c90f3dfae47ad397f` |
| covqual-proof-run-1-returns.zip | 112,078 | `5c6bec34f72dc11c3e4f61ebd5747c752626fb2f304c8106c00ee36fe88d1bad` |
| covqual-proof-run-2-returns.zip | 112,165 | `1d85dfd91d46db1354788ed4af9f57afa7f3ebac08cc9b48a20a9162a8610ba2` |
| SHA256SUMS-R8-ROUND-2026-12-30.txt | 1,314 | (the sums file itself) |

## Substance in one paragraph

COVQUAL 1.1.0 closed OV-1 (companion comparison), OV-2 (shim
1.1.0, Node bound by digest, per-invocation receipts, delegation
removed) and OV-3 (complete 15-wheel offline closure recovered
from the builder VM's pip cache, RECORD-verified, plus the
per-case engine-participation record), and repaired all six
contract gaps named in r8 §4. A tool schema bug in the 1.1.0
derivation step was corrected as COVQUAL 1.1.1 (disclosed in the
response and in the manifest). Two complete proof runs on
covenant-x86-1, one per version, each in a fresh disposable run
area with a fresh lab binding, reproduced identical tallies:
**432 PASS / 3 FAIL / 24 NOT RUN** (the 3 FAILs are 2F's
F0.2/F1.1/F7.1 against the filed REMEDIATION-3 manifest, by
construction; the companion comparison against the loose
REMEDIATION-4 filing passes all assertions). No genesis was
performed; the standing REMEDIATION-4 root was snapshotted
before and after each run — 848 files, no differences. The
chronology correction withdraws the r7 response §2.5 timestamp
and identity claim and restates the sequence from receipts.
