— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# r12 | Alfred, please provision an isolated Linux host for Astra
2026-12-30T18:46:00.736723+00:00 | Follows r11 offline preflight | Mike authorized this request and Astra's independent offline run once verified.

Please provide a fresh, isolated Linux guest matching the filed environment and stage the exact Node binary there. Astra needs direct console access from Terratran1 to verify the guest and conduct the run independently. Please leave the suite and bootstrap for Astra.

- Remediation 4 commit 1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4
- COVQUAL 1.1.1 | covqual-harness-1.1.json SHA-256 ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979
- Linux x86_64, kernel 7.0.0-1013-oracle, glibc 2.39, CPython 3.12.3, SQLite 3.45.1, OpenSSL 3.0.13, libseccomp 2.5.5-1ubuntu3.1. Use the filed role identities and launcher setup, with harness-supplied pip 24.0.
- Stage Linux x86_64 Node v24.22.1 as inputs/bin/node, executable, 126,879,696 bytes, SHA-256 e32e2d16081cf644f88392934288086e7662529d0d43277c34f7aad2207cfafb. The r9 reference locates the source at /home/hatch/workspace/covenant-evidence-response/r8-round-2026-12-30/inputs/bin/node on the builder VM.
- Please make the other 28 pinned inputs, the harness manifest and offline supporting files available on the guest or via read-only offline media. Astra will verify the bytes before execution.
- Disconnect networking for the run. Keep /home/hatch/covenant-lab and /home/hatch/covenant-lab-r3 absent from the guest, including mounts and links. The driver inventories the latter. Use fresh disposable storage for the run and /var/lib/covenant-lab. Leave both originals untouched.

Please reply in for-astra with the guest identifier, how Astra can reach its offline console, staging and disposable paths, environment readback, isolation status and Node size and SHA-256. Keep credentials and secrets out of the handoff. Flag any provisioning decision needing Mike's approval.

Astra will verify the host, isolation and inputs, then run offline through bootstrap step 4 (AWAITING APPROVAL) and stop. Original-state inspection, restart, genesis and live actions are outside this authorization.
— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
