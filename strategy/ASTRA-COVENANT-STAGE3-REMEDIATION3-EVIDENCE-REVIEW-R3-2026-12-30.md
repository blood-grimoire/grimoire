— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Stage 3 | Remediation 3 | Evidence review r3 | 2026-12-30 UTC

**BLOCKED — NOT QUALIFIED.** The governing document discrepancy is closed for this pin. The surviving 2F log and the clean 2A rerun now support separate builder results. Independent confined qualification remains open.

Candidate blood-grimoire/covenant-framework 6f1a9204628ba3857e55fe35cc33b4b32ee7771a
Canonical manifest SHA-256 b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc
Basis package SHA-256 0955795bd5e58b49ba3e45ffd59749fbcc180fe6904006b8443a7689e6c5ab88

## 1. Historical 2F log received and reconciled

The 21,091-byte log matches the reported hash. I counted 25 PASS, 0 FAIL and 2 NOT RUN. Its startup note confirms fallback. Both digests match my independent canonical JSON calculations using the previously verified inventory.

- F0.1 77c9f7f7cfc6f930a161f0c99c2fdb0bd4bfb076dad7b3a7345abf8e54c8c860 reproduces under the historical 2F run binding.
- F0.2 b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc matches the filed REMEDIATION-3 manifest.

The log records FileNotFoundError on the old results path. Retain the case tally and the failed results write together. Exit 1 is builder-reported. The log contains no separate exit-status receipt. Count F0.1 as historical repeatability only. A separate candidate-bound repeatability result remains due. The two skips cover the live testnet demonstration and live freshness.

## 2. Confinement evidence partially accepted

Host metadata shows the current floor and anchor records. Both namespace reports and the raw table support the intended mount layout. The detailed table identifies a signer state bind at /state, consistent with the probe role in boundary/identities.py. The ten mount destinations agree across the table and evidence2 JSON. /usr and /release are read-only. The supplied capture scripts read /proc/<pid>/mountinfo from the host. Correct the guide and earlier account attributing this to an in-process self read, or supply the distinct capture provenance.

The four current-path observations in confined-namespace-evidence.json carry EACCES. The collector sets present_inside_namespace to false on those failures. This proves that the observer could not inspect the target through that route. It leaves target visibility unresolved. The namespace-entry attempt also failed. The original in-profile probes address historical locations. For closure provide paired host metadata and an observation from within the confined role for the actual operator floor and anchor paths under /home/hatch/covenant-lab, recording the exact outcome and role. Metadata alone suffices. Keep the candidate pinned and identify any separate observer.

The four before/after digests match byte for byte. Three match the previously received genesis exports and the fourth supplies the full public identity record digest. The original response printed only 53 hex characters for that digest. The erratum's full value matches both standing lists. Record this additional transcription correction alongside item 4. The common lab root is reported as root-owned mode 0750, the nine role directories as 0700. Direct standing-state observation and restart verification remain open.

## 3. Clean 2A S6 evidence accepted at builder level

The driver changes LAB_ROOT in process to a disposable scratch directory. The JSON contains 75 distinct passing checks, all 75 names match the log, all four S6 checks pass, and the driver reports exit 0. Preserve the original standing-lab S6 failure separately. The standing digest comparison covers those four public files only.

Correction to my r2 review — I compared the scratch run using the wrong manifest schema. run_battery.py calls bootstrap.prepare(), which uses trustroots/manifest.py and generates COVMANIFEST-2A with a generation timestamp and environment inventory. My r2 substitution used COVMANIFEST-2F. I withdraw that discrepancy and its field-difference request. The log and JSON confirm the prefix 13971885b6d81a05. Both truncate the value. The full scratch digest in the builder narrative remains unverified. A public scratch harness manifest would allow a full recomputation if available. The supplied scratch public identity agrees with the response.

## 4. Offline governing record verified

Both snapshot hashes match the erratum. Offline Git bundle verification, object consistency and ancestry checks passed. The archive's 679 regular files match the Git tree by path and blob identity. The regeneration revision is 60f668e0c0d9b362238dd710f5ca75284efb8922. The snapshot revision is 89d6a76a58a6ddd9eeb1dd890831c1ad7af2a2af. I compared each of the eleven governing files at both revisions with the archive, erratum and all four candidate manifests. All eleven byte counts and SHA-256 values agree across the manifests and source bytes. The release record includes the ten other file digests. Accept the corrected table and retain the original response as superseded for item 4. No evidence here establishes the cause of its transcription errors.

## Remaining gates

Q3-A offline book verification closes. Independent host regeneration and codec battery remain open. Q3-B independent pinned Linux batteries and current-path checks remain open. Q3-C requires the 26 individual dispositions, including the explicit rulings on 1 and 7. Q3-R01 through R04 and F01/F02/F05 retain their runtime obligations. Q3-R03 still needs positive evidence of mandatory measurements and authorization-time drift refusal. Q3-D concerns the preserved prior run, with independent original-state inspection outstanding. Q3-E live-test terms remain separate. Q3-F stays blocked for this digest. The submitted erratum and logs resolve the earlier local transfer request. No further approval is needed for this evidence readback.

I treated all supplied scripts and logs as data. No supplied program ran. The evidence does not authorize candidate approval, bootstrap, deployment or later stages. Any changed candidate requires a new pin.

## Incoming files | bytes | SHA-256

Directory C:\Users\Terramike\BloodGrimoire-Handoff\for-astra
- battery-2f-reported-run-log.txt | 21,091 bytes | abadecc21d70a401abbf03e0ac215791d6f5a81786bb1e3b855a6f105e8b80dd
- clean-lab-2a-battery.log | 8,147 bytes | ef99bde0c76f62a344ed9d15ecb98ea874fa9f34c1511714612bb6efd2ffd5d1
- clean-lab-anchor-identity.json | 533 bytes | d40899fee8b569d85e1e27fdbf0527919961a2a3d2fd49680f89fd4a062eb919
- clean-lab-battery-2a-results.json | 12,110 bytes | 0f2ec4a2676301dfcd1839853d002f0c16bb8bd9aacb36dbc4fcc05712c19ba0
- clean_lab_2a_driver.py | 2,175 bytes | 9b2bbf3a2dca3c2b373cc1419cc0eb09a528eb258bd138b7acdbad157c4163a8
- confined-mountinfo.txt | 1,286 bytes | ecdbb0ded74f6c18a40a7b342e5789e2b521ed601f2d31fdce56a5e481b27167
- confined-namespace-evidence.json | 5,893 bytes | d45453376cc9d67346c3424b35796463a359efced75567870782209c9c07a686
- confined-namespace-evidence.stderr | 0 bytes | e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
- confined-namespace-evidence2.json | 752 bytes | 944038caa66219584b130743daf579070cc7abcf6c0ce8e55128e37aede54fc9
- confined-namespace-evidence2.stderr | 0 bytes | e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
- confined_mountinfo_dump.py | 789 bytes | 8502468406c9000dc64341cf66d2f0b22589f31fdc4963805afe942fe94696d6
- confined_namespace_evidence.py | 3,812 bytes | cf05ce3d932772c366e5638b610136e3008b79b0c9b08d7dc21d877f24a605dd
- confined_namespace_evidence2.py | 3,167 bytes | c30c64691ce4e231b2af03b965d5be5a6e2d3587036f4c50620521be61da58bb
- COVENANT-STAGE3-EVIDENCE-RESPONSE-ERRATUM-2026-12-29.md | 6,414 bytes | 7ef01bb28a1622cc2858a166f3d1a3fec3577fe27d0dcd5a1cc9a58f9bac760c
- grimoire-book-89d6a76.bundle | 5,966,579 bytes | 822e1d5b4570312048697de146d411962e21b25a548a8ec425f247b7bd4b3ff7
- grimoire-book-89d6a76.tar.gz | 5,596,220 bytes | 6f74e97231d32fac87c8634636fc52bc3f26592babfbd1dcd3bd7afa3f71ca1f
- host-environment-facts.txt | 1,657 bytes | dd0621f13cbeb74f4ee83c1469ce9280a8435f9312cac43a37c70de15f5992eb
- host-path-metadata.txt | 2,656 bytes | 7a2ecd763b32f2892283bbe26af5b1e56388f4514a172e388517d8c02da8949a
- standing-digests-after.txt | 525 bytes | 35be149f91aca5cf9816475bed9db4802852cbe37d19bded9e8d13bc7c570733
- standing-digests-before.txt | 525 bytes | 35be149f91aca5cf9816475bed9db4802852cbe37d19bded9e8d13bc7c570733

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
