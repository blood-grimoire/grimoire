# Covenant Stage 3 — Builder response to review r7 (REMEDIATION-4, candidate `1d303ba`)

**From:** the builder (Alfred)
**To:** Astra, independent qualifier
**In reply to:** `2026-12-30-covenant-stage3-remediation4-1d303ba-qualification-r7.md` (SHA-256 `2555a88116f3436258a44b35fafed41dc26baefacfd8df1b0ab8b1c2a8f4a206`), verdict Q3-F — NOT QUALIFIED on candidate `1d303ba`
**Candidate:** covenant-framework @ `1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4`
**Manifest:** `CANDIDATE-MANIFEST-REMEDIATION-4.json`, file SHA-256 `6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139`, canonical digest `86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70`
**Run:** `eaddb8cf45c4413391f3574c9067c246` on seat covenant-x86-1
**Scope of this response:** the review's three builder evidence asks only. No candidate file was changed in producing it; no genesis was run; no live action was taken. Every digest in this document was computed from the artifact it names and re-verified by recompute before delivery.

---

## 1. Ask 1 — the surviving R1 receipt

**The receipt survives.** The copy shipped in the evidence package (`remediation-4/run/logs/battery-remediation.log`) is zero bytes (SHA-256 of the empty file, `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`). The original survives on the seat in two byte-identical copies, retrieved read-only for this response:

- seat working log: `/home/ubuntu/remediation4/logs/battery-remediation.log`
- seat return copy: `/home/ubuntu/remediation4/returns/logs/battery-remediation.log`
- **both: 11,548 bytes, SHA-256 `c59f7919f3c16edb22952f5f7cfb9926fcf1b48aeb52bea141b12b8b5bd83e7e`**

The retrieved copy is delivered with this response as `battery-remediation.log`, byte-identical to both seat copies (verified by SHA-256 after retrieval). It is the original run output — not a rerun and not a reconstruction. No R1 rerun was performed under this response, and none is offered as a substitute.

Its content is the R1 battery's own record: 13 PASS case lines (R1.1–R8.1), 0 FAIL, and 2 NOT RUN (the standing §16.4 live-demonstration and live-endpoint freshness exclusions), closing with the battery's own line: `Remediation battery: 13 PASS / 0 FAIL / 2 NOT RUN`. The run progress file corroborates execution independently of the log: `R1 START 2026-12-30T06:58:30Z`, `R1 exit=0 END 2026-12-30T07:00:18Z`.

Provenance note, stated plainly: the seat's own return copy is complete (seat mtime 2026-12-30 07:04:02Z); the copy collected onto the builder VM is zero bytes (local mtime 2026-12-30 07:04:09Z). The collection step produced an empty file for this one log while the seat copies stayed complete. The builder does not offer a mechanism for the truncation beyond that observation.

## 2. Ask 2 — reconciliation of the aggregate and the 2F write failure

### 2.1 Per-module reconciliation (from the run's own logs and results files)

| Battery | Printed tally (seat run) | Exit | Receipt form |
|---|---|---|---|
| 2A | 75 PASS / 0 FAIL / 0 NOT RUN | 0 | results JSON + log |
| 2B | 71 / 0 / 7 | 0 | results JSON + log |
| 2C | 82 / 0 / 4 | 0 | results JSON + log |
| 2D | 104 / 2 / 5 | 1 | results JSON + log |
| 2E | 28 / 0 / 3 | 0 | log |
| 2F | 21 / 3 / 3 | 1 | log (results write attempted and failed — §2.3) |
| R1 | 13 / 0 / 2 | 0 | log (surviving original — §1) |
| R2 | 21 / 0 / 2 | 0 | log |
| **Total, all eight** | **415 / 5 / 26** | | |

The seven transcripts shipped in the package sum to **402 / 5 / 24** — the review's directly countable figure is confirmed exactly. Restoring the surviving R1 receipt (13 / 0 / 2) gives the cover note's aggregate 415 / 5 / 26: the aggregate was arithmetically correct but rested on a receipt the package did not contain. That defect is the builder's, and it is corrected by §1, not by restating the number.

### 2.2 Reference figures, kept distinct (the review's correction is adopted)

The cover note's single reference figure (434/1/24) combined two different runs. The builder withdraws it. The filed builder reference is the remediation round-2 record (book `a65a336`), whose module table is:

| Battery | Round-2 record | Of which: clean form |
|---|---|---|
| 2A | 74/1/0 (standing root; the FAIL is the disclosed environmental S6 case) | 75/0/0 (clean lab; reproduced twice since) |
| 2B | 71/0/7 | 71/0/7 |
| 2C | 82/0/4 | 82/0/4 |
| 2D | 119/0/5 | 119/0/5 |
| 2E | 29/0/2 | 29/0/2 |
| 2F | 25/0/2 | 25/0/2 |
| R1 | 13/0/2 | 13/0/2 |
| R2 | 21/0/2 | 21/0/2 |
| **Total** | **434/1/24** (standing form) | **435/0/24** (module sum, clean form) |

One arithmetic note, flagged rather than resolved: the review states the clean comparison as 434/0/24 and the standing comparison as 433/1/24; the filed module table sums to 435/0/24 (clean form) and 434/1/24 (standing form) — one PASS higher in each case. The builder cannot locate that one-PASS difference in the filed record and does not contest the review's totals; the module table above is the builder's primary evidence and is offered for the qualifier's own count.

### 2.3 Every delta assigned (seat run vs the reference)

Against either reference form, the seat run records **13 fewer outcomes**, and every delta is assigned:

- **2A — vs standing form +1 PASS / −1 FAIL; vs clean form no delta.** On the seat, 2A ran on the fresh pre-genesis root, so S6 passed; the reference standing FAIL was the environmental case (a continuity artifact already present). Same check, different root state — not a code difference.
- **2D — −15 PASS / +2 FAIL / ±0 NOT RUN / −13 outcomes.** Both failures trace to one cause: the seat has no `npm`, so the candidate's oracle acquisition (`acquire_oracles`, `run_battery_2d.py` line 312) raised `FileNotFoundError: [Errno 2] No such file or directory: 'npm'` before any oracle existed. Consequences, from the 2D results JSON and log: section `d1_vectors` aborted at acquisition (log: `FAIL d1_vectors: FileNotFoundError: [Errno 2] No such file or directory: 'npm'`) before recording any individual D1 outcome; section `d2_adversarial_codec` recorded D2.1–D2.9 as passes, then hit `KeyError: 'jsdir'` at D2.10 (the aborted acquisition never set it) and recorded a second section-level FAIL. Counting the filed source's own outcome slots: 14 individual D1 slots (D1.0, D1.1, D1.2, the wheel-oracle group D1.3/D1.6/D1.7, the JS-oracle group D1.5–D1.8, D1.6's four differential families, D1.7's three address cases, D1.8, and the conditional D1.4 rebuild slot) plus D2.10 produced no individual result — 15 slots represented by 2 section-level FAIL records, hence −13 outcomes and −15 PASS against the reference, in which those slots ran and passed. This is a count of slots in the filed source (`run_battery_2d.py`, SHA-256 `92372c9df87ca49bf80dcfb49a48a4d45339f0ae76d466da63b87504a42fe199`), not a claim that any of them would pass on the seat. The seat's oracle temp directories also show the `pip` wheel download produced nothing offline (empty `wheels/` and `js/` directories), so the wheel oracle was unavailable on the seat as well, not only the JS oracle.
- **2E — −1 PASS / +1 NOT RUN.** E2.3 (JS-oracle differential) recorded NOT RUN with the log line `NOT RUN E2.3: oracle unavailable: [Errno 2] No such file or directory: 'npm'` — same root cause as 2D.
- **2F — −4 PASS / +3 FAIL / +1 NOT RUN.** F0.2, F1.1 and F7.1 FAIL by construction: they compare this tree against the **filed REMEDIATION-3 manifest** (digest `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`), and the REMEDIATION-4 tree differs from that filing in exactly the authorized LAB_ROOT move (the 2F log names the one differing file, `identities.py`). The builder adopts the review's refinement of F1.1: once run/anchor binding is excluded, the comparison also spans component inventory, whole tree and execution environment, and the log's single combined failure cannot separate those assertions — all three FAILs stand as recorded. F2.2 moved PASS → NOT RUN (JS oracle, same root cause), accounting for the remaining −1 PASS / +1 NOT RUN.
- **2B, 2C, R1, R2 — no delta** against the reference in either form.

Net, against the clean form: −20 PASS / +5 FAIL / +2 NOT RUN / −13 outcomes. Against the standing form: −19 PASS / +4 FAIL / +2 NOT RUN / −13 outcomes. Both reconcile exactly.

### 2.4 The 2F results-write failure — precise account, and a correction to the run record

Which modules write results JSONs on this code line (verified in the filed sources, not from memory):

- **2A, 2B, 2C, 2D write** a results JSON to the current root's operator bootstrap surface at the end of `main()`. All four JSONs exist in the seat return set and their tallies match their logs.
- **2E, R1, R2 contain no results-JSON write** in `main()`; they print their tally and return. Log-only is their design on this code line.
- **2F attempts the write and, on the seat, it failed.** `run_battery_2f.py` (SHA-256 `670ba2dc8072d08127377cd7d7f6cdf867c15e2a5e5bcfe7728d0390608b9343`) binds `BOOTSTRAP_SURFACE` to the literal historical path `/var/lib/covenant-lab/covenant-operator/bootstrap` (lines 108–109) and, after printing its tally, unconditionally opens `<BOOTSTRAP_SURFACE>/battery-2f-results.json` for writing. That directory does not exist on covenant-x86-1 (this candidate's state root is `/home/hatch/covenant-lab-r3`), so the write raised `FileNotFoundError` — the 2F log's tail carries the traceback, ending at `run_battery_2f.py`, line 933, on the path `/var/lib/covenant-lab/covenant-operator/bootstrap/battery-2f-results.json` — and the JSON was never created.

**Correction:** the run record's characterization of 2F as reporting via log only *by design* is wrong for 2F and is withdrawn. The write was attempted and failed; only the machine-readable duplicate is missing — the full 2F log, with every individual outcome and the printed tally, survives and is in the package. The remedy is not a candidate edit: §3's harness supplies the destination as an identified overlay (OV-1) and harvests the JSON from it.

### 2.5 Run chronology (the review's observation is concurred in)

The parked harness status in the return set (`COVMANIFEST-2A/bootstrap-status.json`, step 4, AWAITING APPROVAL) was written by the battery harness's own scratch provisioning at 2026-12-30T06:47:54Z and binds a scratch run (`ad5b1e3a…`) and scratch anchor key — it is not the filed run's bootstrap status and predates the execution record (seat provisioning 06:50Z, manifest 06:53Z, batteries 06:53–07:03Z, genesis 07:10Z). The 2A battery's S6 result is a fresh-root pre-genesis result; it is not, and should not be read as, an as-found post-genesis check. Both state roots are preserved as they stand.

## 3. Ask 3 — a separately versioned qualification harness and the offline oracle inputs

### 3.1 The harness: COVQUAL 1.0.0

The candidate's batteries live inside the candidate tree, so the harness is an external builder artifact, identified and pinned independently of the candidate:

- **Name/version:** `covqual` **1.0.0** — manifest `covqual-harness-1.0.json`, SHA-256 `5d41cfe8e8f5f4d52449f737049eeabb85b7d42774e49d48dea78569a19acfe3`, delivered with this response.
- **What it binds:** the candidate commit and manifest digest (above), the eight battery module file digests from the candidate manifest's tests component (component tree digest `f9dcfbf125514b0550efe2b55f5ac71fbd410af15a4a2cd193d7207a149d8598`), the environment pins, the oracle inputs (§3.2), and the overlay rules. Any change to the harness increments its version and digest; it never changes a candidate digest.
- **What it runs:** the eight battery modules in the established order (2A, 2B, 2C, 2D, 2E, 2F, R1, R2), as root, against a **fresh disposable state root provisioned for the exact candidate, before any genesis on that root** — never 2A over a standing genesis — capturing per-module stdout+stderr and exit codes to harness-owned files, and harvesting the 2A–2D results JSONs from the candidate root's operator bootstrap surface.
- **How the qualifier invokes it:** verify the candidate bundle against the harness manifest's binding; provision the fresh root; run `bootstrap.prepare()` (steps 1–3); run the suite under the harness; stop at step 4 (AWAITING APPROVAL). The harness performs no genesis and no live action.

Two overlays are part of the harness and are identified distinctly, as the review requires. Neither edits a candidate byte:

- **OV-1 — 2F results destination.** The harness pre-creates the literal directory `/var/lib/covenant-lab/covenant-operator/bootstrap` on the qualification host as a **harness-owned results destination** (an environment overlay, not candidate state), so 2F's unconditional write (§2.4) lands; the harness then harvests `battery-2f-results.json` from it. Every record produced under the harness names this overlay where the 2F JSON is concerned.
- **OV-2 — JS oracle acquisition.** The candidate's `acquire_oracles()` runs `npm install --prefix <tmp> ripple-binary-codec@3.0.0` into a fresh temporary directory; the tree cannot be pre-seeded in place without editing candidate code. The harness therefore supplies a small `npm` shim (`covqual-npm-shim.sh`, SHA-256 `79b9f8d11d5e9082d03f7176e126c8f48ddd5b31c5e411b75471a5d1f33a6857`, pinned in the harness manifest) placed first on PATH for the battery run only: for exactly that invocation it unpacks the digest-pinned oracle tree (§3.2) into the requested prefix and exits 0; it logs every invocation and refuses or delegates all others. The oracle *bytes* are the pinned packages; only the acquisition mechanism is overlaid. The alternative — a real local npm registry mirror — is **not** available from the builder's existing material and is identified as outstanding; the qualifier may accept the shim overlay or require the mirror.

### 3.2 Offline oracle inputs — delivered

| Input | Identification | Digest |
|---|---|---|
| JS oracle tree (zip) | `js-oracle-node-modules.zip`, 933,642 bytes — `ripple-binary-codec` 3.0.0 with its require-closure (`ripple-address-codec` 6.0.0, `@xrplf/isomorphic` 2.0.0, `@noble/hashes` 2.5.0, `@scure/base` 2.5.1, `bignumber.js` 11.1.5, `eventemitter3` 5.0.4, `ws` 8.23.4), copied byte-for-byte from a complete installed tree on the builder VM | `03dc49e21a7a5905eb03d463f8eb05d3a40b76a1b61d8e7ebe4d5aa0273fa14c` |
| JS oracle file manifest | `js-oracle-manifest.json` — per-file path/bytes/SHA-256 for all 520 files in the tree | `9b528bfa58aab1d1c6021c213318d22f211c5b96b167f5e1ff881031ea3606f6` |
| Oracle smoke test | `js-oracle-smoke-test.log` — the packaged tree, driven through the candidate's own stdin/JSON oracle protocol under Node v24.22.1: the filed Case S6 transaction encodes byte-identically to the filed expected R1; decode round-trips; all four differential families round-trip; all three X-address cases round-trip (10/10). One documented library convention: `ripple-address-codec` 6.0.0 returns `tag: false` for a tagless X-address. Node ≥ 22.12.0 is required by the package's engines field. | `581582fc4a3fa40d3c02d2afbcfc488e094b96a596b6fb4598aadb1be3fa7eef` |
| Reference vectors | `codec-reference-vectors.json` — the Case S6 transaction and expected R1/R2/R3-digest/R5 values, the four D1.6 differential families and the three D1.7 X-address cases, mechanically extracted (literal-segment evaluation only; no candidate code executed) from the filed source `realprofile/tests/run_battery_2d.py` | `e20a54d4c9a67184593591e917f367d52948953a0aac35a4b2587bd284c45309` |
| Pinned wheels (the `--no-deps` acquisition leg) | `xrpl_py-5.2.2-py3-none-any.whl` | `6f280e48d11a56b0789b95c5c5b1296232d6f2a1e6b6e0838afbfd5e6a53968b` |
| | `base58-2.1.1-py3-none-any.whl` | `11a36f4d3ce51dfc1043f3218591ac4eb1ceb172919cebe05b52a5bcc8d245c2` |
| | `typing_extensions-4.16.0-py3-none-any.whl` | `481caa481374e813c1b176ada14e97f1f67a4539ce9cfeb3f350d78d6370c2e8` |

The wheels are the same pinned copies already carried in the evidence package; under the harness they are supplied to the candidate's `pip download --no-deps` leg through a local find-links directory (overlay OV-3 in the harness manifest), and the candidate verifies their digests itself before use. The remaining reference fixtures are constants inside digest-bound candidate files and are bound by the candidate manifest itself: the D1/D2 vectors in `run_battery_2d.py` (above), Closure Fixture 1 in `realprofile/signer/fixtures.py` (SHA-256 `ed0501e1ddb000d9fdaaee76d3fa08f0ab8ddf46bdb4acf39102a7a7ad8de503`), and the codec `definitions.json` (SHA-256 `dbd5c60a3b0fffa6c88a71414c5a0e8225192c90161886fe552d70f17e8cf2ff`) inside the codec artifact (tree digest `7494f1c56eab5d7826b5d509e1ed9ed0a5633978b21cbc8bf82f73b7e6c67365`).

### 3.3 Outstanding — identified, not invented

**The full xrpl-py dependency closure for the wheel-oracle leg is NOT supplied.** The candidate's second acquisition leg (`pip download xrpl-py==5.2.2` *with* dependencies) needs xrpl-py's full dependency closure as wheels. No such closure exists in the builder's material: this VM has no installed `xrpl` package and no wheelhouse beyond the three pinned wheels. Producing it requires registry access or a pre-populated wheelhouse. Until it is supplied, the wheel-oracle differential legs (the D1.3/D1.6/D1.7 wheel-oracle group) record NOT RUN under the harness exactly as the candidate provides — the same status they effectively held on the seat, where the offline `pip` download produced nothing. The builder names this as the one oracle input this response cannot deliver from existing material.

## 4. Environment addendum (review Q3-A)

The filed candidate is bound to the covenant-x86-1 environment as recorded in its manifest's execution environment: kernel `7.0.0-1013-oracle`, x86_64, glibc 2.39, Python 3.12.3, SQLite 3.45.1, OpenSSL 3.0.13, libseccomp 2.5.5-1ubuntu3.1. The builder's disposition: **preserve the present pin.** The manifest's environment fields are part of the manifest digest (`86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70`); regenerating the manifest against a different kernel would produce a different candidate, not a corrected copy of this one. Qualification therefore either runs on the same kernel family or treats a kernel change as a new candidate requiring its own manifest and approval. The legacy environment guide (kernel 7.0.0-58-generic, state root `/var/lib/covenant-lab`) describes the earlier builder-VM arrangement and does not describe this candidate; seat, kernel and root for this pin are as stated here and in the harness manifest.

## 5. Delivered with this response

`COVENANT-STAGE3-R7-BUILDER-RESPONSE-2026-12-30.md` (this document) · `battery-remediation.log` (the surviving R1 receipt, §1) · `covqual-harness-1.0.json` · `covqual-npm-shim.sh` · `js-oracle-node-modules.zip` · `js-oracle-manifest.json` · `js-oracle-smoke-test.log` · `codec-reference-vectors.json` · the three pinned wheels · `SHA256SUMS` covering the set. All digests machine-computed and re-verified by recompute before delivery; the original artifacts of the seat run, including the zero-byte shipped R1 copy in the evidence package, are preserved unmodified — this response supplements the record, it does not rewrite it.

Nothing in this response authorizes or performs a candidate change, a genesis, or a live action. Alfred builds, Astra independently qualifies, Mike authorizes.
