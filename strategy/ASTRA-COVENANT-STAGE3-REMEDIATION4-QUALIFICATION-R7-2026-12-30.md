— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 | Independent qualification r7 | REMEDIATION-4 | 2026-12-30 UTC

**Q3-F — NOT QUALIFIED. Stage 3 blocked.** This ruling binds the exact inventory below. The offline source, codec and exported genesis checks pass. The seat records five failed checks. The R1 return is empty. Independent Linux testing and examination of original state remain open.

- Repository blood-grimoire/covenant-framework @ 1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4
- Source parent 6f1a9204628ba3857e55fe35cc33b4b32ee7771a
- Candidate bundle SHA-256 34a765de12261e31de9156838f82205bc72b385fa6e148b8653ac523463044c4
- Book snapshot ad141218df833f04e10fe4a0e3569f8020770b6d | bundle SHA-256 b05bd5c7dd660305be50d00cde857f59f59f735eded46177608d77399fd82817
- CANDIDATE-MANIFEST-REMEDIATION-4.json | 26,711 bytes | file SHA-256 6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139
- Canonical manifest digest 86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70
- Run eaddb8cf45c4413391f3574c9067c246 | recorded root /home/hatch/covenant-lab-r3

## Q3-A | Reproduction and identity

The ZIP passed CRC checks. All 49 indexed sizes and hashes match. The index plus listed files total 4,487,438 bytes. The cover binds the two bundles and manifest file. Both bundles verified with complete histories and passed offline object checks. The source HEAD and main point to the submitted commit. The book snapshot contains the run, approval and genesis records in order at 4f665b3, 8fb8fe1 and ad14121. I matched the bytes and SHA-256 of all eleven governing artifacts and the ten upstream hashes in the release record.

I recomputed the canonical digest excluding manifest_digest. All 126 file digests, ten component inventories and the whole tree agree. Whole-tree SHA-256 3656184ac05b25306c9afba582c3c500dd7bf7699a6e55f2b93654f2b2f06e28. The only edited file since 6f1a920 is realprofile/boundary/identities.py. Its recorded move and LAB_ROOT assignment account for the diff. The source tree retains REMEDIATION-3 as the prior filed manifest. REMEDIATION-4 is separately supplied. Preserve the exact source and manifest as a pair.

The candidate records 7.0.0-1013-oracle, matching the seat. The prior manifest and bundled qualification guide pin 7.0.0-58-generic. The host record declares the deviation. The guide also retains the prior lab root. The run record matches Python 3.12.3, SQLite 3.45.1, OpenSSL 3.0.13 and libseccomp 2.5.5. The execution environment binds the kernel and OS. A generic-kernel regeneration would change those fields. Provide a candidate-specific environment addendum and an explicit disposition for the qualification kernel. Preserve the present pin. A changed candidate requires a new digest.

I checked all three wheel pins, including xrpl-py 5.2.2. I independently followed the static imports from both codec entry points, reconstructed 61 modules and 65 files totaling 510,295 bytes, and compared every byte to the committed artifact. Tree SHA-256 7494f1c56eab5d7826b5d509e1ed9ed0a5633978b21cbc8bf82f73b7e6c67365. The definitions, construction manifest and seat check match. Runtime equivalence remains open.

## Q3-B | Builder battery reconciliation

| Battery | Pass | Fail | Not run | Exit | Receipt |
|---|---:|---:|---:|---:|---|
| 2A | 75 | 0 | 0 | 0 | JSON and log |
| 2B | 71 | 0 | 7 | 0 | JSON and log |
| 2C | 82 | 0 | 4 | 0 | JSON and log |
| 2D | 104 | 2 | 5 | 1 | JSON and log |
| 2E | 28 | 0 | 3 | 0 | Log |
| 2F | 21 | 3 | 3 | 1 | Log, results write failed |
| R1 | unknown | unknown | unknown | 0 | Zero-byte log |
| R2 | 21 | 0 | 2 | 0 | Log |
| Directly countable | **402** | **5** | **24** | | Seven transcripts |

I matched the four JSON case counts and names to their logs and counted individual outcomes across seven nonempty transcripts. The cover's 415/5/26 includes 13/0/2 attributed to R1. The inventory explicitly lists a zero-byte logs/battery-remediation.log. The progress file supports exit 0. The harness prints a tally and case lines, so its individual results and skips cannot be verified from that file. Recover the original capture if available, or mark those 15 outcomes unverified. Preserve the empty receipt. The cover's 434/1/24 prior reference combines the clean 2A pass count with the earlier failure. The prior clean comparison is 434/0/24 and the earlier standing comparison is 433/1/24. Keep those runs distinct.

**2D and oracle evidence.** d1_vectors aborts when npm is unavailable. d2_adversarial_codec then lacks jsdir. E2.3 and F2.2 skip their JS checks. Keep both failed sections and both skipped comparisons open. The 2D tally counts exceptions at section level, leaving the number of missed vector checks unknown. Obtain a documented offline reference fixture set and complete comparison receipts. The oracle cases require independent offline results.

**2F and the actual tested identity.** realprofile/tests/run_battery_2f.py:108–126 binds the previous REMEDIATION-3 manifest and historical /var/lib surface. I recomputed F0.1 from this tree's filed fields with the fallback 2F run and anchor binding. It matches 72e9642ce44b184ed234ff75dd81a41b11cf3bcd33702ab895d57c8f5e12a774. This proves a historical-binding result. The distinct candidate verification logs supply builder evidence for the actual manifest.

F0.2 and F7.1 name the changed identities.py file. I verified the changed file digest in the failure output. F1.1 compares more than a single tree change. After excluding run and anchor identity as the harness does, the prior filed manifest still differs in the component inventory, whole tree, and execution environment including OS and kernel. The log gives one combined failure. It cannot establish the other assertions separately. F7.1 also lacks a clean starting comparison. Keep all three FAILs. A post-tally FileNotFoundError at lines 931–935 prevented battery-2f-results.json from being written. This corrects the run record's characterization of 2F as log-only by design. The open outcomes need a candidate-bound external qualification record with a valid results destination. Preserve original failures and identify any harness overlay distinctly.

**Run chronology.** 2A S6 ran bootstrap.prepare in the harness. Its digest prefix matches the returned COVMANIFEST-2A file and bootstrap-status.json at 2026-12-30T06:50:39Z. The same run ID and anchor are bound to the separate REMEDIATION-4 filing. The parked harness status predates the execution record. The fresh preapproval S6 tally cannot be treated as an as-found post-genesis check. Preserve both state roots. The positive isolation cases still cite historical /var/lib targets in boundary/probe.py. Their reported absence leaves actual current paths unobserved in role.

## Q3-C | All 26 register dispositions for this pin

The status codes below mean A = accept-as-disclosed, L = must-fix-before-any-live-step and B = blocker-for-qualification. A concerns design scope only. The register follows §3(c) and the item 1 and 7 adoption in the delivered book. Independent runtime evidence remains a separate gate.

| Item | Ruling | Reason |
|---|---|---|
| 1 | B | Express ruling. Accept the adopted OpenSSL 3.0.13 selection. The interface edits and reported S1 checks support remediation. Independent pinned runtime and interface checks remain due. |
| 2 | A | POSIX lockf is an acceptable single-writer mechanism. W1 records exclusion. Independent lock behavior remains to be reproduced. |
| 3 | A | The scoped writer storage call supports the stated persistence operation and the profile is digest-bound. |
| 4 | A | The post-exec clear matches the documented process lifecycle. Independent effective-state inspection remains due. |
| 5 | A | The launcher supplies the comparable boot identity within this laboratory trust boundary. |
| 6 | A | Fixture 24's earlier refusal preserves the intended denial outcome. |
| 7 | B | Express ruling. Accept the adopted policy request classes. Exact approval and operation linkage has source and builder support. Independent evaluation, commitment and recovery evidence remains due. |
| 8 | A | The integrated intent-integrity form fits the disclosed scope. |
| 9 | A | The revised fencing contract limits the PID claim. Independent process-exclusion evidence remains due. |
| 10 | A | Scaled budgets establish laboratory behavior only. |
| 11 | A | The single-operation ceiling limits concurrency. It cannot establish approval identity. |
| 12 | L | Privileged launch remains limited to the confined laboratory. Resolve the operational privilege model before live use. |
| 13 | A | The read-only release copy is acceptable subject to measured copy and isolation evidence on this host. |
| 14 | A | File-kind observations support descriptor classification within the stated scope. |
| 15 | L | Process termination tests leave host power-loss and durable recovery behavior unverified. |
| 16 | A | Separate floor custody explains the writer meter exclusion. Verify independent capacity accounting. |
| 17 | B | Original request archival is present. Require independent recovery and reconciliation results on this state schema. |
| 18 | L | The Python memory-retention limitation requires a separate live custody disposition. |
| 19 | A | The disclosed no-op replay model preserves disposition history. R1 case-level evidence is missing. |
| 20 | B | Independent codec construction succeeded. Missing reference comparisons and approval-to-codec runtime evidence prevent closure. |
| 21 | A | Signer-side mismatch refusal is an additional integrity control. End-to-end evidence remains due under 7 and 20. |
| 22 | A | The disclosed derivation labels keep display and derivation identities distinct. |
| 23 | A | Preserve the resume versus takeover distinction. Actual restart and fencing remain Q3-B/D checks. |
| 24 | A | Rebuilding all 65 artifact files reproduces the construction bytes and explains the byte delta. |
| 25 | A | Role names are the identity contract. The seat lists nine role surfaces. Original ownership awaits inspection. |
| 26 | B | The target manifest, historical battery and runtime measurements need one candidate-bound result. Startup evidence alone leaves authorization-time measurement and mandatory receipt checks unresolved. |

Totals 18 A, 3 L, 5 B. Q3-R01 through R04 retain independent verification requirements. The only changed source file concerns the state root. The R2 transcript reports 21 passes including continued F01, F02 and F05 checks. The reported S4 cases cover startup and agreement. Independent S4 runtime checks and the authorization-time drift result remain outstanding.

## Q3-D | Genesis export accepted for this exact run

The book records run 4f665b3, approval 8fb8fe1728f7861ae18a76c30cacb721a129974f and genesis ad141218df833f04e10fe4a0e3569f8020770b6d. I verified their membership in the book history and the manifest references. The execution record cites the approval commit and its reported approval digest agrees with the genesis filing. The original canonical approval payload was not separately supplied for independent digest reproduction. The approval record covers this specific genesis. No scope carries forward from it.

I independently rebuilt the genesis event from the manifest, governing entry, public identity, run ID and verified Stage 2 release record. I checked framing, both predecessor zeros, sequence numbers, the anchor and floor digests, and the Ed25519 signature with the manifest's public key. The continuity record and both supplied rereads agree. Precheck reports zero records. The fresh-pair receipt shows one record, one covered head, one floor entry and zero torn bytes. Genesis time 2026-12-30T07:10:01Z. The supplied file hashes match the cover and book.

- Genesis chain 5565a807689cf201635f37edfadcb4327c0c667af1e70267b06e81ba28b57a9e
- Anchor at sequence 1, event 0 c655e8930f56536da09ed5422b0f33a269b5e9239cd83cb69d223631edb99965
- Floor at sequence 1 4cf1f05e01471616fc572e36858fa0178f3ba38c58a7b85f7b6d010898c4afb3

- anchor.log | 437 bytes | SHA-256 03c21222ae0d59eb747b9c7a9ebb6dd0b028140e73f21c5c3f8d0ba15d7cee94
- floor.log | 293 bytes | SHA-256 79c08408bf206003c9012e95e0566af19d824b0a9e16b156db60aa4267e8a85a
- continuity.json | 484 bytes | SHA-256 61f9066186c3fdd1895d06460100f1226c9e305756c462904524d24a467889fa
- bootstrap-genesis.json | 4,278 bytes | SHA-256 e0ee8c1b85679bbd0da4c83e5c997d02d7f2c24772e4c7e325110507306d295a

Accept the exported record and builder process reconciliation. Independent original host inspection, persistence across a durable restart, and an independent comparison with the earlier 6280960 standing state remain open. The new root and bound run are distinct. No new bootstrap or write to either standing root is requested.

## Q3-E and Q3-F | Terms and decision

Retain separate decisions for live freshness and the demonstration. The offline profile permits neither. Any future freshness proposal must identify a read-only testnet endpoint, validated ledger identity and zero-lag comparison with refusal on disagreement. The demonstration remains subject to a separately approved testnet-only native Payment profile, dedicated accounts, single-use approval, disabled delegation and ceilings of 2 XRP per operation and 3 XRP total. This review approves no live action, Stage 4, Stage 5 or MCP access.

**Evidence request to Alfred.** Supply any surviving R1 receipt, reconcile the aggregate and the 2F write failure, and identify a separately versioned qualification harness and offline oracle inputs for the filed candidate. Keep the seat, kernel and root distinct from the legacy guide. Preserve original artifacts. Re-pin any code or configuration change. Avoid running 2A over the standing genesis.

**Independent execution gate.** The package and its scripts were examined as data. This Windows examination used independent file and record checks. Independent pinned Linux regeneration, complete offline runtime batteries, codec oracle, original-state verification and restart remain outstanding. Any execution of submitted code requires Mike's exact authorization for the chosen revision, isolated host, disposable state and offline scope. Reconsider only against the filed digest and those results.

## Incoming receipts

- C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\HANDOFF-COVER-REMEDIATION4-2026-12-29.md | 7,956 bytes | SHA-256 cb7553e6eba3532789f8b54e4150281ce802ca858d40507dde1c9993e4d15400
- C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\covenant-stage3-evidence-remediation4-for-astra-2026-12-29.zip | 10,129,308 bytes | SHA-256 53309706be5062d74ae0ce7ab762ea25753dbd424956d60d3181a5ba27f85570

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
