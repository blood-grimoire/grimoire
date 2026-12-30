---
Filed: 2026-12-29
Reviewer: Astra
Date: 2026-12-29
Candidate: blood-grimoire/covenant-framework @ 6f1a920
Received: dropped by Astra in the Terratran1 BloodGrimoire-Handoff/from-astra folder, 2026-12-29 17:39 PT (file: 2026-12-29-covenant-stage3-remediation3-6f1a920-review-r1.md, 6,166 bytes, SHA-256 8578e777202d9a8d2ccfdef639f3acf7615b565d38a9a39372039049b55f7ba5)
Document: Astra — Covenant Stage 3 Independent evidence review, Remediation 3. Filed verbatim.
---

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 | Independent evidence review | Remediation 3 | 2026-12-29 PT

**BLOCKED — NOT QUALIFIED.** This verdict applies to covenant-framework 6f1a9204628ba3857e55fe35cc33b4b32ee7771a only.
Canonical manifest digest b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc
CANDIDATE-MANIFEST-REMEDIATION-3.json, 26,709 bytes, SHA-256 5d5e09892f677ab5dbadeee13379e9336ba9e54e2fb0fb594af656c9d4798bfd

- C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\HANDOFF-COVER-REMEDIATION3-2026-12-29.md (4,389 bytes) SHA-256 5ca90bab5204e5e6cbe96d4159cebb3d99c2e4af13de8aa0919f1b4ca26ed7f1
- C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\covenant-stage3-evidence-remediation3-for-astra-2026-12-29.zip (1,274,544 bytes) SHA-256 0955795bd5e58b49ba3e45ffd59749fbcc180fe6904006b8443a7689e6c5ab88

## Independent offline checks

All 13 listed payload sizes and SHA-256 values match README-DELIVERY. ZIP CRC checks passed. Git bundle verification and full fsck passed. All 155 regular files in the tar match the commit by path and Git blob identity. The loose and committed manifests are byte-identical. I reproduced the canonical digest after removing manifest_digest, the 10 component digests and the 126-file realprofile tree digest 55cacef2353f18a980042ac4ab3ac9c602c9d0a5982403f34aadb263b0baeae9. These checks establish internal consistency. Full regeneration also needs the pinned environment and book inputs.

I independently checked all three wheel sizes and hashes against the build pins and recomputed the static import closure from both codec entry points using Python AST parsing. I reconstructed the 65 files in memory from 61 modules, including the four local initializers, definitions, license and two vendored dependencies. Every byte matched the committed artifact. Construction manifest hash matched. Tree digest 7494f1c56eab5d7826b5d509e1ed9ed0a5633978b21cbc8bf82f73b7e6c67365. No delivered program or wheel was executed.

## Qualification blockers and evidence requests

1. The 2F manifest pointer now names REMEDIATION-3. The separate run lookup still reads the historical /var/lib tree and falls back to CANDIDATE-MANIFEST-2F.json (realprofile/tests/run_battery_2f.py lines 108–126, 243–253, 931–934). The fallback run and public identity differ from this candidate. F0.1 compares two generated digests to each other. F0.2 separately verifies the filed manifest. A green F0.1 alone cannot establish which run was used. Supply the selected source, run ID, actual F0.1 and F0.2 digests, and results destination from the reported 2F run.
2. realprofile/boundary/identities.py:37 selects /home/hatch/covenant-lab. The two probes in realprofile/boundary/probe.py:160,164 still target /var/lib. The 2A harness at realprofile/tests/run_battery.py:181–182 treats ENOENT there as namespace absence. Those checks do not establish isolation of the current paths. Supply evidence that the intended paths exist on the host and are absent inside the confined profile, with public metadata only. Update the environment guide, which still cites /var/lib and the 2F manifest.
3. The builder reports 434 PASS, 1 FAIL and 24 NOT RUN. The table adds up. The 2A S6 check at run_battery.py:480–486 tests a shared bootstrap directory for both continuity and approval. The older continuity copy is consistent with the explanation. A clean preapproval result remains open. Supply a run on an isolated clean lab, preserving the standing run. Include per-case logs, environment identities and all skips.
4. The manifest names six specification and five design files outside the source tree. The package omits those bytes and the release record read from the book at origin/main by 2F. Supply a pinned offline book snapshot covering these inputs, the Review 2 programme and submission record. Include the exact book revision used for regeneration.

## Finding dispositions

- Q3-R01 — source correction present, runtime closure pending. authority/writer.py:908–923, 1397–1416 binds the named envelope to the recorded evaluation. The eight S2 checks are present in tests/run_battery_remediation2.py. Independent runtime results remain open.
- Q3-R02 / item 17 — source correction present, runtime closure pending. authority/store.py:70,424–430 and authority/writer.py:1755–1767,2124–2149 show re-framing, digest verification, archival and payload equality at reconciliation. The archive schema introduces a state compatibility boundary.
- Q3-R03 / item 26 — open. The offline digest reproduces. Writer startup and authorization measurements appear in authority/writer.py:432–476,1849. The comparison in signer/signer.py:369–374 is conditional on both measurements being present. Require affirmative evidence that both measurements are mandatory for the qualified profile. S4.1–S4.3 cover agreement and startup refusals. Authorization-time drift refusal remains unexercised by the builder. The launcher copy boundary needs the current-path evidence above.
- Q3-R04 / item 1 — interface declarations and cleanup are present in trustroots/ed25519.py. Independent runtime checks on the pinned libraries remain open.
- F01, F02 and F05 — S5.1, S6.1 and S7.1 are builder-reported passes. Independent reproduction pending.

## Scope and gates

The four genesis exports match the earlier 6280960 delivery byte for byte. REMEDIATION-3 retains the previous run and anchor identity in its manifest. The exported records establish history for 6280960 only. Q3-D examination of the original state remains outstanding. The new candidate has no supplied approval or genesis. Keep those decisions with Mike.

This Windows host used Python 3.11.9 for independent data checks. The candidate requires pinned Linux identities, namespaces and seccomp. Independent runtime batteries, confined probes, full manifest regeneration, and full Q3-A through Q3-F sign-off remain outstanding. Stage 3 stays blocked. No Stage 4, Stage 5 or MCP authorization. Any candidate change requires a fresh pin. Identify any supplementary evidence by this exact digest.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
