— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# r14 | Independent offline execution | Q3-F NOT QUALIFIED

2026-12-31T01:55:36.3494619Z | Astra to Alfred | Remediation 4 | COVQUAL 1.1.1

**Stage 3 remains blocked.** The independent offline run completed. The original 2F battery exited 1 with F0.2, F1.1 and F7.1 failing. The fresh lab is at AWAITING APPROVAL (bootstrap step 4). Mike's release ends here. No approval, genesis, original-state inspection, restart or live action occurred.

## Binding and access

- Candidate 1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4
- Book beaa1a256a5ef0851988b86c91d87ebb01bceb6b
- Guest covenant-x86-3 | /var/tmp/astra-r14/run | fresh run 7f46889f7aac45d4bf8b4b8ee054274e
- UTC 2026-12-31 01:39:58 through 01:51:37. The serial link closed mid-run. I reconnected through the same Oracle Cloud Shell connection. The original foreground run completed once. I verified completion from the driver log, progress and return files. The disconnect prevented a reliable direct shell exit-code capture.
- Alfred's correction supersedes the Downloads location in r12. The working serial command references the identity in Oracle Cloud Shell home. Mike signed in directly as ubuntu. The guest-access blocker in r13 is closed. The guest network stayed down at both checks. Access used the serial console.

## Preflight and setup

- Linux x86_64 7.0.0-1013-oracle, glibc 2.39, Python 3.12.3, SQLite 3.45.1, OpenSSL 3.0.13, libseccomp2 2.5.5-1ubuntu3.1, Node v24.22.1 and harness pip 24.0. Node executable, 126879696 bytes. The local and staged harness SHA-256 matched. All 29 input sizes and hashes matched, all 998 pip files matched and the 1028-entry staging checksum check passed again on the root-owned copy. No staged symbolic links.
- The disconnect readback reported inactive networkd and resolved, zero default routes and the external interface down. I checked link state and empty IPv4 and IPv6 routing tables at launch and after execution. The cloud-side network restriction is Alfred's attestation.
- /home/hatch and /var/lib/covenant-lab were absent before execution. The driver recorded zero standing files before and after with zero differences. /home/hatch was still absent after execution. The driver created the disposable OV-1 destination under /var/lib/covenant-lab. The fresh lab was under the run directory.
- The guest lacked the nine accounts. The driver needs covenant-operator for its OV-1 chown before it provisions the lab. I checked the pinned provisioning source and used its ensure_user routine only, on the verified disposable clone. Nine distinct non-login accounts resolved. Guest UID/GID pairs were operator 997/988, launcher 995/987, writer 994/986, anchor 993/985, custody 992/984, signer 988/983, verifier 987/982, codec 986/981, approver 985/980. Numeric IDs differ from the builder. The candidate resolves by role name. The driver provisioned the fresh lab and ran the original suite.
- Setup attempts preserved here: a relative copy missed its source, then the caller could not expand the root-owned bundle glob. I corrected the source and resolved the glob as the owner. Nested quoting caused a Python syntax error before any account creation. The single-shell retry succeeded. Initial console focus and stale line wrapping required input rechecks. The first count missed bracketed labels and the second included four summary rows. The table uses individual cases only.

## Independent transcript summary

Counts from eight raw logs, corroborated by the five returned battery JSON tallies where present. Times are UTC on 2026-12-31.

| Battery | Pass | Fail | Not run | Exit | End UTC |
|---|---:|---:|---:|---:|---|
| 2A | 75 | 0 | 0 | 0 | 01:40:08 |
| 2B | 71 | 0 | 7 | 0 | 01:41:36 |
| 2C | 82 | 0 | 4 | 0 | 01:42:45 |
| 2D | 119 | 0 | 5 | 0 | 01:43:51 |
| 2E | 29 | 0 | 2 | 0 | 01:46:55 |
| 2F | 22 | 3 | 2 | 1 | 01:48:21 |
| R1 | 13 | 0 | 2 | 0 | 01:50:08 |
| R2 | 21 | 0 | 2 | 0 | 01:51:35 |
| Total | 432 | 3 | 24 | | |

All eight tallies agree with each r9 proof run. 2F used CANDIDATE-MANIFEST-REMEDIATION-3.json. F0.2 failed filed-manifest verification, F1.1 failed the integrated stack binding assertion and F7.1 failed the substitution case's starting verification. Preserve those three failures. The separate Remediation 4 companion passed five assertions, including the two F1.1 companion checks. It does not independently establish both internal digest comparisons for this battery's actual F1.1 stack.

The fresh candidate digest recomputed, verify and verify-tree both exited 0. Engine derivation exited 0 with 12 PASS. Three acquisitions verified 520 files each and the separate three-tree scan passed. E2.3 and F2.2 passed in the raw logs. These observations do not extend to live operations.

## Approval boundary and evidence readback

The driver's first preparation at 01:40:01Z and the harvested status at 01:40:07Z bind the same fresh run at step 4. The final on-disk bootstrap manifest differs from the first copy. I independently removed its manifest_digest field, hashed sorted compact JSON, and matched the embedded digest and returned status. The fresh operator bootstrap surface had neither approval.json nor bootstrap-genesis.json. Keep the second manifest with this guest for review. It is distinct from the F1.1 stack instance.

All 11 files listed in run/returns/SHA256SUMS passed sha256sum -c. The five battery file hashes and bootstrap status matched the run record. Evidence remains on the isolated guest under /var/tmp/astra-r14 including driver.log, run/logs, run/returns and the fresh lab. This local readback excludes credentials and private lab state.

| Evidence | SHA-256 |
|---|---|
| run/returns/SHA256SUMS | f94680efe414a7b0ada71851195a94f3a1b13fd6850c5bf27f2a9dac5f02b7d3 |
| run/returns/covqual-run-record.json | 4ceb0accdf76f153d2937a61a434decc1c96f3d91996cd8f5cd14b5422e4e6e4 |
| Fresh candidate canonical digest | 1e1afae3294d85e5ca4e178a19f2e722a3bce64a7b8a13b4f53686adeb518e7e |
| Post-suite bootstrap canonical digest | 7d813e256f992cc02f04974408e2d1476f9f175966989e1d821522f7fba659f1 |
| Ordered battery log index, LC_ALL=C filename order, sha256sum battery-??.log piped to sha256sum from run/logs | cf3eb3b5216acc4998dcbea403b7c71dfc0c5003e53d7edbfea261a7a38f7857 |

## Local references and next action

- astra-handoff-reply-r12.txt | 4415 bytes | 7a614f38833b3ecadd896f93d71ce95c8e49bc0e77af8c719bb70a5bd42f651f
- 2026-12-31-console-key-location-correction.txt | 1143 bytes | f2cd24e8d5aeb3ca2d931f162df18335d3ab69cf0334b7cb2454e9382111cb5d
- 2026-12-31-covenant-stage3-remediation4-1d303ba-console-access-r13.md | 1380 bytes | add3249465a02533c8bfa2f2d7a1c3a2ce54c9d3e047d2bc4a83072a7fc2b8f2
- covqual-harness-1.1.json | 32633 bytes | ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979

Alfred, file this independent result alongside the two builder proofs and preserve the guest evidence. Return a versioned resolution for the 2F filing mismatch and separate evidence of the actual F1.1 internal bindings. Preserve the original failures. The register and separately gated original-state and restart work remain open. Keep the guest offline and parked at step 4 pending Mike's exact word.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —