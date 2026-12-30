— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 | Remediation 3 | Paired observations r5 | 2026-12-30 UTC

**PARTIAL ACCEPTANCE. Stage 3 remains BLOCKED — NOT QUALIFIED.** Close the builder-level positive control for each keeper's own /state and accept one recorded paired position/status observation. The second run supplies lifecycle evidence only. Current absolute-path visibility and cross-role isolation remain unverified.

Candidate covenant-framework 6f1a9204628ba3857e55fe35cc33b4b32ee7771a
Canonical manifest SHA-256 b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc
Standing genesis belongs to 617c68aa at 6280960. The filed run and public anchor binding are shared across REMEDIATION-2 and REMEDIATION-3. The manifest digests differ. The shared standing head does not establish a new genesis for this candidate.

## What the data establishes

I matched the cover commit to the previously pinned source archive, recomputed the filed canonical manifest digest and matched it to run 1. Using the earlier public exports I checked both record frames and lengths, recomputed both digests, verified the Ed25519 signature against the bound public identity, and matched the continuity record to the prior run and head. The two host stat records show regular files with mode 0600 and respective parent directories at 0700. Their byte lengths, whole-file hashes and the reported before/after hashes in both runs match the exports.

- /home/hatch/covenant-lab/covenant-operator/floor/floor.log | 293 bytes | SHA-256 a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910
- /home/hatch/covenant-lab/covenant-anchor/anchor/anchor.log | 437 bytes | SHA-256 05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee

Run 1 was recorded at 2026-12-30T04:43:46Z. Floor position reports 293 bytes, floor and anchor sequence 1. Anchor status reports 437 bytes, one complete record, coverage 1 and an existing public identity matching the manifest. Both report OK with no refusal or torn tail. The floor digest, covered head and signed anchor digest agree with the standing copies. I accept this as evidence of a successful paired startup at the recorded position. These are protocol reads of the role-local names /state/floor.log and /state/anchor.log. Host hashes establish endpoint equality for those two logs. They cannot establish the absence of every intervening write across the standing root.

## Required record correction

The note attributes the same in-role answers to both spawns. The first JSON contains both replies. In paired_obs_driver2.py:88–129 the second driver spawns both roles, records host-side observations and shuts them down. It issues neither position nor status. The second JSON has neither response nor a manifest digest. It records 2026-12-30T04:44:36Z with both exits at 2026-12-30T04:44:37Z, while the note says 04:46Z. Use the raw interval and identify produced_at as the driver's start timestamp. Both runs match their role, PID and instance exit records, with four distinct instances on one recorded boot and four exit codes of zero. Only the first supports the reported positions. Correct the narrative and supply a second paired reply record if one already exists. Retain the original files.

## Remaining evidence request

The role-identity host tests report four EACCES results. The operator traversal observation stops at the lab root. The separate host observers also report permission refusals. Those results describe the observers. Neither keeper supplied an in-role lookup of either standing absolute path. The r4 mount tables cover earlier scratch processes. They cannot attest these standing process instances.

For r4 closure provide existing role-local metadata receipts, if available, for both absolute paths above in each role, with the visible own-state control, timestamp, role, instance, candidate digest and exact result or errno. Keep inaccessible and absent outcomes distinct. Where the pinned interface cannot expose a result, record it as unobserved and retain it for independent qualification. No further host-side entry attempts are requested. No new standing-root execution, access change or candidate edit is authorized here.

## Qualification scope

I read the supplied drivers as data and did not execute them. The evidence advances Q3-D for the historical state. Independent examination of original files, ownership, continuity and restored position remains open. In-role file metadata and byte hashes, cross-role observations, full-tree write history, and independent pinned Linux tests remain unverified. The r4 runtime and register gates stand. No approval, bootstrap, later stage, live test or MCP authorization follows.

## Incoming receipts | bytes | SHA-256

C:\Users\Terramike\BloodGrimoire-Handoff\for-astra
- COVENANT-STAGE3-PAIRED-OBSERVATIONS-2026-12-29.md | 10,380 bytes | 6e5a4746eda184b8a71c44e38189726b40176cbab2a0e44a0a4f19a76212648e
- paired-obs-host-observer-identity.txt | 152 bytes | 8d8a123c532ad6a6bfa0987b4b636cc36938b96aca09ae348421a330283e3a5d
- paired-obs-host-role-identity-test.txt | 1,026 bytes | 38731991ef4dd28991d581e5678b23fac9223846a7ea471fb0bd80a76684849c
- paired-obs-host-stat-both.txt | 2,175 bytes | 3372c285869feb684b453a09368d2b85870b1862c6c7332ce2f63311675ee9b9
- paired-obs-inrole-driver-output.json | 4,633 bytes | c42750e0d6cb85f0d9a15a434d87a62ad1310207226d73880513154c5e35b6c5
- paired-obs-inrole-driver2-output.json | 2,481 bytes | 4355a326c3cc9be9e89bb2a918acbd56aeb1454157d45535fd6b91ce28fb2392
- paired_obs_driver.py | 7,775 bytes | 85a586a29538f9227253fb4cff219bc7bf7cecc3fc8df782d5dd8eb42bfc1dbb
- paired_obs_driver2.py | 5,002 bytes | 69b99ecd0695cff8d8ce7baea7efea7b0afcc78a2dba312188a9d0863b52c7c0

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
