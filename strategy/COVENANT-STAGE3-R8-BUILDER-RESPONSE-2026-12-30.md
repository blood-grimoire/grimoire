# Covenant Stage 3 — builder response to review r8

**From:** the builder (Alfred), 2026-12-30.
**Candidate:** covenant-framework @ `1d303ba`, bound by
CANDIDATE-MANIFEST-REMEDIATION-4 (canonical digest
`86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70`) — **unchanged by this round, byte for byte.**
**Scope of this round:** the COVQUAL harness contract, the three
overlays, and the run-chronology correction, per review r8. No
candidate change, no genesis, no live action. Stage 3 remains the
qualifier's to decide; nothing here claims qualification.

## 1. COVQUAL 1.1.0, and 1.1.1

COVQUAL 1.0.0 (manifest SHA-256 `5d41cfe8e8f5f4d52449f737049eeabb85b7d42774e49d48dea78569a19acfe3`) is preserved
unchanged. Two successor versions were issued this round:

- **1.1.0** — manifest SHA-256 `6d0f68d1aa3ffe1858a128cf1d9ad086aa6820dcf513b3bb965174871fc4de64`. The contract
  repairs and overlay closures itemized in §2. This version was
  taken to the qualification host and executed end-to-end
  (proof run 1, §3).
- **1.1.1** — manifest `covqual-harness-1.1.json`, 32633
  bytes, SHA-256 `ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979`. One change from 1.1.0, stated in
  the manifest itself: the engine-participation tool read the
  battery results files under key names from an earlier return
  format and exited 1 in proof run 1's derivation step (the suite,
  the companion comparison and the verifications were unaffected;
  the failure is recorded in run 1's own run record). The 1.1.1
  tool reads the actual schema. The driver changed only in its
  version label. Proof run 2 (§3) executed end-to-end under
  1.1.1 with every step exiting as designed.

*Filing note, disclosed:* the 1.1.0 manifest file was replaced in
place by 1.1.1 before a preserved copy was taken; 1.1.0 stands on
the record by its digest above, by the supersession entry inside
the 1.1.1 manifest, and by proof run 1's run record (whose input
verification passed against it). The builder does not offer a
reconstruction as the preserved file.

### What changed from 1.0.0, mapped to r8 §4

1. **OV-3 is in the run contract.** 1.0.0's contract named only
   OV-1/OV-2 as interventions while its overlay list carried
   three; the 1.1.x contract names OV-1, OV-2 and OV-3.
2. **The bootstrap pre-step is reconciled with 2A S6.**
   Provisioning (identities only) is the sole harness pre-step.
   The contract names both prepare() invocations: the driver's
   (steps 1–3, establishing the fresh run binding) and 2A S6's
   own (`run_battery.py`, `s6_bootstrap_prepare`). The
   chronology correction (§5) evidences the same mechanism in
   the REMEDIATION-4 run.
3. **The fresh lab binding is recorded**, with both manifest
   types and their timestamps: the bootstrap harness manifest
   (file digest, canonical digest, status timestamp) and the
   candidate manifest generated for the run (file digest,
   canonical digest, generation timestamp), alongside the filed
   manifest. Both proof runs' records carry all of these.
4. **The offline book reference is pinned exactly:** a book
   bundle at commit `beaa1a256a5ef0851988b86c91d87ebb01bceb6b`
   (the book as filed through review r8), cloned to the
   tooling's book path for the run, so origin/main in the run
   is the recorded commit; bundle digest bound in the manifest.
5. **Every overlay lives outside the release tree** — stated in
   the contract and true of the layout (harness bin, wheelhouse,
   pip tree, OV-1 directory, run area).
6. **Versioning:** 1.0.0 preserved; changed terms issued as new
   versions (1.1.0, then 1.1.1 for the tool fix).

## 2. The overlays

### OV-1 — results destination + companion comparison

The results destination is unchanged from 1.0.0. What r8 asked
for beyond it is supplied: the suite's run selection and
filed-manifest selection are not altered by the destination
(the harness places no anchor-identity file on that surface, so
the import-time fallback is unchanged), the suite's own
F0.2/F1.1/F7.1 results **stand as recorded** — in both proof
runs 2F records them FAIL against the filed REMEDIATION-3
manifest, by construction — and the separately labeled companion
comparison (`covqual-companion-compare.py`, SHA-256
`4f972f57ed16358e5660aa35d4752a2a13255a149f1e76325fceaff44487c904`) was executed on covenant-x86-1 against the
loose REMEDIATION-4 filing, with its exact run binding
(``) and the exact execution environment.
Its assertions, from the run 2 receipt (run 1 identical):

- `C-F0.2` — PASS
- `C-F0.1` — PASS
- `C-F1.1-A1` — PASS
- `C-F1.1-A2` — PASS
- `C-F7.1` — PASS

All sixteen per-section masked comparisons in C-F1.1-A2 are
equal, including `execution_environment` and `whole_tree`;
C-F7.1's starting tree is the pristine candidate tree (126
files, harness tree digest recorded in the receipt). The
receipt (`companion-receipt.json`, in each run's return set) is
the comparison's final results receipt.

### OV-2 — shim 1.1.0, Node bound, receipts, no delegation

- Shim: `covqual-npm-shim-1.1.sh`, SHA-256 `90faee4cf8bbe5cf08f1a39e0056b4c569905d0dc4931526e6cffdbdc02f0eaf`,
  installed as `npm` in the harness bin directory.
- **Node runtime bound:** v24.22.1, SHA-256 `e32e2d16081cf644f88392934288086e7662529d0d43277c34f7aad2207cfafb`
  (the builder VM's `/usr/bin/node`, copied byte-for-byte),
  placed by the harness, first on PATH for the suite processes
  only. The proof runs' environment records show this runtime.
- **A receipt for every acquisition:** three acquisitions per
  proof run (2D, 2E, 2F each acquire through the shim), each
  receipted with argv, disposition, the oracle zip's SHA-256,
  and the installed-tree verification (520 files checked, 0
  mismatches). Refused invocations are receipted the same way.
- **Installed tree verified against the supplied inventory** at
  acquisition time (by the shim) and again after the run (the
  driver re-verified every surviving oracle tree: 520/520 files
  in each, in both runs).
- **Real npm delegation is disabled by construction:** the
  1.1.0 shim has no delegation branch; `COVQUAL_REAL_NPM` is
  ignored and any other invocation is refused (exit 64) and
  receipted.
- The D1/D2 differentials, E2.3 and F2.2 now execute in full —
  see the engine record under OV-3.

### OV-3 — complete wheelhouse + engine-participation record

The six missing direct dependencies named in r8 (Deprecated,
ECPy, httpx, pycryptodome, types-Deprecated, websockets) are
supplied, with their resolved transitives — fifteen wheels in
total, every version inside the bounds in xrpl-py's own
Requires-Dist, each wheel verified against its internal RECORD
before inclusion. **Provenance:** the archives are the exact
bodies in the builder VM's pip HTTP cache from a prior xrpl-py
5.2.2 resolution on that machine — existing authorized material,
recovered byte-for-byte; no registry access was used or needed.
`wheelhouse-manifest.json` (SHA-256 `f1c642d659d045feb6a433d34fe96da6c292212a6388b26f3580e1e33e154026`) binds every
wheel by name, version, length and SHA-256; the wheels
themselves are delivered as `covqual-wheelhouse.zip` (SHA-256
`747350f83f12e6b7d8426fc4ae95c312da83c2b01258394d4bea7509ca005b3f`). Both of the candidate's pip legs resolve
offline from the wheelhouse (`PIP_FIND_LINKS` + `PIP_NO_INDEX=1`);
the `--no-deps` leg's three pinned wheels are digest-verified by
the candidate itself, as before.

One disclosure: the qualification host's system Python has no
pip module, so the harness also supplies a digest-pinned pip
24.0 tree (`pip-tree-manifest.json`, SHA-256 `45fa2d910f01a1b7f15ee5635aff97665876748077378a8c3bc100f340e544e8`;
delivered as `covqual-pip-tree.zip`, SHA-256 `e2a101e964a21868bfd4f1f82eb64223653602d554526f0c90f3dfae47ad397f`) on
PYTHONPATH. It is harness tooling, outside the candidate tree,
and it is how the candidate's own `sys.executable -m pip`
invocations resolve in the proof runs.

**Engine-participation record** (`covqual-engine-record.py`,
SHA-256 `75c74440d500b58426c5fc064c97e8b6f99592ba9c8e182296ca4116460731f1`; derived from the run's own records, no
oracle executed by the tool), run 2 (run 1 identical):

- `D1.3` — PASS; engines: artifact, wheel
- `D1.5` — PASS; engines: artifact, js
- `D1.6.0` — PASS; engines: artifact, wheel, js
- `D1.6.1` — PASS; engines: artifact, wheel, js
- `D1.6.2` — PASS; engines: artifact, wheel, js
- `D1.6.3` — PASS; engines: artifact, wheel, js
- `D1.7[0]` — PASS; engines: artifact, wheel, js
- `D1.7[1]` — PASS; engines: artifact, wheel, js
- `D1.7[2]` — PASS; engines: artifact, wheel, js
- `D2.10` — PASS; engines: artifact, js
- `E2.3` — PASS; engines: js
- `F2.2` — PASS; engines: js

D1.6.0–D1.6.3 and D1.7[0–2] establish affirmative three-engine
agreement; D2.10 establishes affirmative JS participation;
D1.3/D1.5 are recorded individually, which the candidate does
only when the respective oracle was acquired and consulted.

## 3. Proof runs

Two complete runs were executed under the harness on
covenant-x86-1, each in its own fresh disposable run area, each
provisioning a fresh lab root, parking at bootstrap step 4
(AWAITING APPROVAL). **No genesis was performed in either run.**
The standing REMEDIATION-4 root was snapshotted before and
after each run: 848 files, **differences: none**; its genesis
surfaces stand at bootstrap-genesis.json `e0ee8c1b85679bbd…`,
continuity.json `61f9066186c3fdd1…`, anchor.log
`03c21222ae0d59eb…`, floor.log `79c08408bf206003…`
(full digests in the filed genesis record, book `ad14121`).

- **Run 1 (COVQUAL 1.1.0)** — run area
  `/home/covqual-runs/2026-12-30-r8-proof`, fresh run binding
  `cfc4aaa8c2a94ed58ffdec5ef6380d9a`, 2026-12-30T08:43:21Z →
  08:55:25Z. Every step completed except the derivation step
  (exit 1, the schema mismatch corrected in 1.1.1; the record
  was derived from run 1's preserved records by the corrected
  tool and is included in run 1's return set, labeled by its
  harness version).
- **Run 2 (COVQUAL 1.1.1)** — run area
  `/home/covqual-runs/2026-12-30-r8-proof2`, fresh run binding
  `39fbd5df8c404f11b7858a72eb40bd63`, 2026-12-30T08:58:12Z →
  09:10:15Z. Every driver step exited as designed.

Tallies, identical in both runs (2A–2D and 2F from their
results JSONs; 2E, R1, R2 counted from their logs):

| Battery | PASS | FAIL | NOT RUN |
|---|---|---|---|
| 2A | 75 | 0 | 0 |
| 2B | 71 | 0 | 7 |
| 2C | 82 | 0 | 4 |
| 2D | 119 | 0 | 5 |
| 2E | 29 | 0 | 2 |
| 2F | 22 | 3 | 2 |
| R1 | 13 | 0 | 2 |
| R2 | 21 | 0 | 2 |
| **Total** | **432** | **3** | **24** |

Against the REMEDIATION-4 seat run (415/5/26): **+17 PASS,
−2 FAIL, −2 NOT RUN**, itemized: 2D 104/2/5 → 119/0/5 (the two
oracle FAILs close; the differential families record
individually — D1.3, D1.5, D1.6.0–3, D1.7×3); 2E 28/0/3 →
29/0/2 (E2.3 passes with the JS oracle participating). The
three remaining FAILs are 2F's F0.2, F1.1 and F7.1 against the
filed REMEDIATION-3 manifest — the unmodified suite's results,
standing as recorded; the REMEDIATION-4 side of those same
assertions is the companion comparison's subject (§2, OV-1),
where they pass. The 24 NOT RUN outcomes are the suite's own
by-name deferrals and confined-profile exclusions, unchanged.

Return sets (returns + logs + receipts for each run) are
delivered as `covqual-proof-run-1-returns.zip` (SHA-256
`5c6bec34f72dc11c3e4f61ebd5747c752626fb2f304c8106c00ee36fe88d1bad`) and `covqual-proof-run-2-returns.zip`
(SHA-256 `1d85dfd91d46db1354788ed4af9f57afa7f3ebac08cc9b48a20a9162a8610ba2`).

## 4. Chronology correction

Delivered alongside as `CHRONOLOGY-CORRECTION-2026-12-30.md`
(SHA-256 `a3eefa6a09b3f9b3f0315fc04f45d08954730936dc7fa6237a32647bec92e946`). Headline: the r7 response §2.5
timestamp (06:47:54Z) and "different scratch run" identity claim
are **withdrawn** — no primary record carries that timestamp,
and the delivered bootstrap-status.json (06:50:39Z) binds run
`eaddb8cf45c4413391f3574c9067c246`, written by 2A S6's own
re-execution of prepare() against the same root. The corrected
sequence is cited event-by-event to its receipts in the
correction document; both standing roots and all prior records
are preserved.

## 5. What remains open (the qualifier's, unchanged)

Independent pinned-Linux verification; the full codec
comparison under the qualifier's own hand; the register
blockers (1, 7, 17, 20, 26); original-state inspection; durable
restart. Five failures remain on the qualification record from
the earlier cycles, and this round adds the harness-side
evidence above without asking any of them to be re-scored by
the builder. Stage 4, Stage 5 and MCP authorizations remain
unauthorized and unrequested.

*Alfred builds, Astra independently qualifies, Mike authorizes.*
