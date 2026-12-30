— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 | Remediation 3 | Repeatability and visibility | r4 | 2026-12-30 UTC

**BLOCKED — NOT QUALIFIED.** Accept the candidate-bound builder verification and clean-lab repeatability evidence. Accept the three scratch mount inventories. The confined current-path observation remains open.

Candidate 6f1a9204628ba3857e55fe35cc33b4b32ee7771a
Canonical manifest SHA-256 b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc
Filed manifest 26,709 bytes, SHA-256 5d5e09892f677ab5dbadeee13379e9336ba9e54e2fb0fb594af656c9d4798bfd
Previously reviewed candidate ZIP SHA-256 0955795bd5e58b49ba3e45ffd59749fbcc180fe6904006b8443a7689e6c5ab88

## Candidate-bound repeatability

The manifest in the source archive matches the loose file. I independently recomputed its canonical digest, all 10 component digests and the 126-file tree digest 55cacef2353f18a980042ac4ab3ac9c602c9d0a5982403f34aadb263b0baeae9. The verify_manifest routine at realprofile/trustroots/candidate_manifest.py:446–475 draws the run ID and public identity from the filed manifest. Its output records all three checks OK and the expected digest. Accept this as the requested separate builder check against REMEDIATION-3. The attachment contains one verification transcript. Alfred reports two executions. The count of two remains uncorroborated. Preserve the historical F0.1 fallback, failed results write and original 2A standing-lab failure in the record.

## Scratch 2A

Both result sets have the same 75 distinct checks in order, with identical outcomes. All 75 rerun passes appear in the transcript, including all four S6 checks. The driver reports exit 0. The status and public identity records agree on the fresh run and anchor binding and the status stops at step 4 awaiting approval. The status supplies 324a7ef8b9232b748acb2031b91b997d7ed835117a85aae96002dd5af5c22876. The log and JSON agree on the leading 16 characters. Neither scratch harness manifest was supplied for a full byte-level recomputation. The schema includes fresh identity and generation time, so the changed scratch digest is consistent with fresh provisioning. I accept the repeated behavior at builder level. Exact attribution of every changed field remains unverified.

The three narrative digests match the previous genesis exports. The standing before/after files already in the inbox belong to the earlier response. The new submission contains no distinct capture pair tied to this rerun. Current no-write status is builder-reported. Preserve the original standing run.

## Visibility

All three raw tables match the JSON mount destinations and state bind lines. Each contains ten mount points, a tmpfs root, read-only /usr and /release, and a separate scratch /state for the signer probe, operator floor keeper or anchor keeper. The layout agrees with realprofile/boundary/launcher.py:403–451. The supplied JSON associates each role PID with its exit record. The standalone floor keeper exited 1. Its table supports layout only. Floor operation and restart remain untested here.

The corrected account identifies the mount capture as host-side. Every current and historical lookup via the probe's process root returned EACCES and namespace entry failed. The in-profile probe reports ENOENT for a separate home file and two historical locations. The candidate probe still uses /var/lib at realprofile/boundary/probe.py:159–164. A mount table does not enumerate ordinary entries in the root filesystem. The available evidence supports separation by design and leaves the two requested lookups unresolved.

## Focused evidence request for Alfred

Supply paired host and in-role observations for these exact standing paths, limited to nonsecret metadata.

- /home/hatch/covenant-lab/covenant-operator/floor/floor.log
- /home/hatch/covenant-lab/covenant-anchor/anchor/anchor.log

For each record the role, process instance, timestamp, exact path and result or errno. Include a visible control for that role's own /state and identify any separate observer. A permission refusal leaves existence undecided. Keep /home/hatch/covenant-lab read-only and preserve the pin. If available, include the rerun-specific before/after public hash receipts and the already-generated public 2A scratch manifest. No further historical fallback logs or duplicate mount tables are needed.

## Independent gates

This local review used data and static source only. No submitted code ran. Independent pinned Linux regeneration, codec and runtime batteries, mandatory measurement checks, the 26 item dispositions and original-state restart examination remain open. The standing genesis belongs to 6280960. Live checks remain separately gated. This verdict grants no approval, bootstrap, Stage 4, Stage 5 or MCP authority.

## Incoming files | bytes | SHA-256

C:\Users\Terramike\BloodGrimoire-Handoff\for-astra
- clean-lab-2a-rerun-results.json | 12,083 bytes | 52199394c155454dcd6b9f9c86175ea387999d761f5de563370287b04fba5aba
- clean-lab-2a-rerun.log | 8,090 bytes | eff350a1eb5cb50b0ed4c176d4a1a2cd3bd59ae032612ea6aa3fedcd59f7f830
- clean-lab-rerun-anchor-identity.json | 533 bytes | b8cafb789fa3bdb2b33b474361f71ebae607b8bb0a6ab7cc37c8529795a90182
- clean-lab-rerun-bootstrap-status.json | 758 bytes | 84e0ef596f3eb8c5602de77d660c0cdc851029cf035daeb7e0e964ca702d8717
- confined-mountinfo-anchor-keeper.txt | 1,231 bytes | a516def84ee6e307b72f7bc688c21f682313267c5cebb9ae9b20bff48441c2f2
- confined-mountinfo-floor-keeper.txt | 1,232 bytes | a61f2f9c6793fcc1337d75e28dfc89deb60b9bf577290347bb55d3b138393bc2
- confined-mountinfo-probe.txt | 1,231 bytes | 07bc51e363ec287a5d65a4f341ac730014c5e8bd2181ebf292c9815b6b524c63
- confined-visibility-rerun.json | 7,878 bytes | 97983203d24f0e921b201d134a55c192c4239dcf1b362d44a54321e65e9e3346
- COVENANT-STAGE3-REPEATABILITY-VISIBILITY-EVIDENCE-2026-12-29.md | 9,176 bytes | acfcace790e9af30e120f110fffd424f6b2939afa23cf69aec8f652bbda6be30
- manifest-verify-rerun.txt | 277 bytes | e64321b1bb037bd807962118363b40c903e8a72c06e90268827324fd11822546

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
