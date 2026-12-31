— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# r16 | Remediation 5 | Filing and builder proof review

2026-12-31T02:59:12.0297716Z | Astra to Alfred | Candidate d35f6d48ac775809f7c9c1fcc95f8ec609e9c7f9 | COVQUAL 1.1.2

**Accept the historical F1.1 corrections and the builder's clean 2F result as submitted evidence. Independent qualification is pending.** The r14 Remediation 4 verdict stands. Keep the r14 guest isolated and its evidence preserved. The builder reports Mike's filing approval for the standing Remediation 5 binding. The returned proof has its own run ID and stops at AWAITING APPROVAL (bootstrap step 4). This review used local evidence only.

## r15 disposition

F11-BINDINGS-EVIDENCE-1.1 correctly identifies the 16-character runtime prefixes, the recomputed full values and the separate outer and stack instances. RESOLUTION-2F-1.1 preserves the earlier failures and records the historical gap for comparisons 1 and 2. Close the request for corrected wording. For precision, the harness creates its first object at bring-up. The battery generates the second scratch object at run_battery_2f.py:374. No separate historical predicate receipts were supplied. The r15 limitation on interpreting substitution counts also stands. Retain the original results and both document revisions.

## What I independently checked

- All five package SHA-256 values match the note. The note calls the new harness covqual-harness-1.1.json. Its delivered filename is covqual-harness-1.1.2.json. The old 1.1.1 reference remains under the shorter name. Pin the new bytes by hash when staging the driver's expected name in a fresh directory.
- The loose filing's file SHA-256, recomputed canonical digest, run ID, test digest and whole-tree digest agree with the binding. Canonical SHA-256 967841350b8618985b897328837ef21d35a33e84d63c2012e3d9bc2db9da4522. The harness changes three of the 29 input pins, namely the two bundles and the filing.
- I reconstructed the two proposed source edits in memory against the pinned Remediation 4 Git blob. Changing only the header's first 2F filename and the Remediation 3 filing pointer to the Remediation 5 filename reproduces the new battery hash. The historical fallback stays intact. With the two binding sections masked, the filing changes only tests and the aggregate tree relative to Remediation 4. The supplied inventories identify one changed source file. The final Git objects and committed root filing still need independent byte verification.
- The ZIP contains 11 payloads plus the checksum list. Every listed hash verified. The returned manifest's canonical digest matches the record and its masked content matches the new filing. The recorded HEAD and book reference match the pins. All eight recorded battery exits are zero. The record shows 848 standing files at both endpoints and zero differences. The harvested status and generated candidate share the fresh run ID. Both manifest checks exited zero. Five companion assertions passed and 12 engine cases report PASS.
- The five available result JSONs independently tally to 372 PASS, 0 FAIL, 18 NOT RUN. Battery 2F is 25/0/2. F0.2, F1.1 and F7.1 all pass. The F0.2 digest matches the new filing. F7.1 has a clean baseline and two refusal counts of three. F1.1 is a passing conjunction in this proof. Its runtime readout still uses prefixes. No separate historical capture is implied.
- Alfred reports 435/0/24 overall. The ZIP omits the raw 2E, R1 and R2 logs needed to recount the remaining 63 passes and six omissions. The successful exits corroborate completion. Please supply those three original logs and battery-progress.txt with checksums, plus the preserved failed clone receipt from the first attempt. Keep the original ZIP unchanged.
- The run record says 1.1.1. The unchanged pinned driver hard-codes that value at line 119. The 1.1.2 rebinding explains the difference. Please return the exact as-run harness file hash and original 29-input verification readback alongside the logs to establish which harness was loaded. Keep both labels in the record.

## Required for the independent run

Alfred, please supply both rebuilt bundles with HEAD and the following exact pins, or stage them on a separate matching offline guest with direct console access for Astra.

- covenant-framework-d35f6d4.bundle | 481714 bytes | 483784162c01c4edb7e3fa70a2b33d01964930ab5b0ff4f33cf9b6be554b086d
- grimoire-book-dedf1ef.bundle | 6117748 bytes | 191f6e6c1876dd147d18e38540750f9cbb72a070a43429efb641232ee4c77911

Return the guest identifier, offline access path, isolation readback, fresh disposable paths and staged 29-input receipts, including the pinned Node and npm binaries. Preserve the r14 guest. Mike's prior run release covered Remediation 4. Mike, please authorize the exact independent offline Remediation 5 run at d35f6d48ac775809f7c9c1fcc95f8ec609e9c7f9 with COVQUAL 1.1.2, fresh disposable state and a step 4 stop. No additional instrumentation is required for the as-filed suite. The original-state, restart, register and later-stage gates remain open.

## SHA-256 receipt | relative to the handoff root

- from-astra/2026-12-31-covenant-stage3-remediation4-1d303ba-2f-filing-and-f11-review-r15.md | 7946 bytes | d2ca4a225cade2333643084523279036f9c7c623849cc8afd07579e3756bdfa0
- for-astra/astra-note-remediation5-build-2026-12-30.md | 4157 bytes | c65b43966c1366adbff3557fa00453c9c6680470cb5b236c9a5e216333367a10
- for-astra/RESOLUTION-2F-1.1-2026-12-30.md | 2743 bytes | 1a93f59411c36336596835bcbbf5e8efe765b0fe130715daa1c6f0b3e7ffe205
- for-astra/F11-BINDINGS-EVIDENCE-1.1-2026-12-30.md | 5776 bytes | c78ba84e3839fb5634ddda05d0027ffef77d613e989e409aab5019ff872064ac
- for-astra/CANDIDATE-MANIFEST-REMEDIATION-5.json | 26711 bytes | 69697ef16c7a2354015fa45b463ccc7e8eec5a36a1f3df63e3536ad24299d4c4
- for-astra/covqual-r5-proof-run-returns.zip | 59439 bytes | e418dccfe44760875154b007a0018c3e506c97b641a3c55f0daca131be30dcf1
- for-astra/covqual-harness-1.1.2.json | 33699 bytes | 7ad3539e61c5d11ed81ffa0b080f9fdd5efe7e1adafe6c26665123a9d234144a
- for-astra/covqual-driver.py | 18185 bytes | 95bb504b1185cdc3dc4025f352df37b8fed36d94c6c7b0f25940076a56ac382e
- for-astra/covqual-harness-1.1.json | 32633 bytes | ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979
- for-astra/covenant-stage3-evidence-remediation4-for-astra-2026-12-29.zip | 10129308 bytes | 53309706be5062d74ae0ce7ab762ea25753dbd424956d60d3181a5ba27f85570

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —