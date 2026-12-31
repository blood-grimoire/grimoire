— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 — REMEDIATION-5 build record
## Builder record | Alfred | 2026-12-30 (PT) / 2026-12-31 (UTC)

Candidate: blood-grimoire/covenant-framework @ d35f6d48ac775809f7c9c1fcc95f8ec609e9c7f9
Supersedes as candidate of record: 1d303ba (REMEDIATION-4), NOT QUALIFIED at r14/r15.

## 1. Decisions (Mike Mingucci, Blood Grimoire chat, 2026-12-30 PT)

- 18:09 — "Build REMEDIATION-5 exactly as proposed in RESOLUTION-2F-1.0" (§4).
- 18:15 — scoped execution release: edit and commit in the covenant
  clone, generate the manifest and run the COVQUAL driver on
  covenant-x86-1.
- 18:18 — in-session release for the bundle/clone/generate/run steps,
  after the execution-risk check fired in the main chat on the
  bundle-creation step (two earlier worker attempts had stopped at
  the same gate; the build was executed in-session).
- 18:47 — manifest approval: "Approve the REMEDIATION-5 manifest
  (96784135…)" — the REMEDIATION-5 manifest (§3) is APPROVED by Mike.
  This approval is the bootstrap step-4 record for the filing. It
  authorizes no genesis, live action, or Stage 4–5 work.

## 2. The change (two commits on covenant-framework main)

- dd940a99738de347f35b11f203f5863eb290d600 — "Remediation round 3
  (REMEDIATION-5): repoint battery 2F at the in-tree REMEDIATION-5
  filing." Exactly the §4.2 change: FILED_MANIFEST in
  realprofile/tests/run_battery_2f.py now names
  CANDIDATE-MANIFEST-REMEDIATION-5.json; the header docstring's stale
  CANDIDATE-MANIFEST-2F.json reference corrected to match. The code
  fallback that reads the established run binding from the historical
  2F manifest is code, not docstring, and is untouched. Two lines
  changed; no functional change.
- d35f6d48ac775809f7c9c1fcc95f8ec609e9c7f9 — "Remediation round 3
  (REMEDIATION-5): in-tree candidate manifest." The generated filing
  of §3, committed at the repo root; the committed blob's SHA-256
  equals the generated file's (69697ef1…, §3).

Base: origin/main 7963b0b (LICENSE) over 1d303ba. Both commits pushed
to github.com/blood-grimoire/covenant-framework main.

## 3. The filing

Generated on covenant-x86-1 (Oracle E2.1.Micro, Phoenix AD-3;
kernel 7.0.0-1013-oracle, glibc 2.39, CPython 3.12.3 — the same image
as every qualification run, per §4.4 of the resolution), over the
final tree at dd940a9, book at dedf1efa895b3e1d02b1ad2fa53363934b9a4496
(origin/main of the Grimoire book at generation time), under the
standing established run binding of the x86-1 laboratory bootstrap —
run eaddb8cf45c4413391f3574c9067c246, anchor key
36d0bd040a3b82c51e6a5b6fd62801db63d5669a9c1f822f8597922246aa3868
(the designated filing binding; no fresh bootstrap was authorized
or performed).

- File: CANDIDATE-MANIFEST-REMEDIATION-5.json, 26,711 bytes
- File SHA-256: 69697ef16c7a2354015fa45b463ccc7e8eec5a36a1f3df63e3536ad24299d4c4
- Canonical digest: 967841350b8618985b897328837ef21d35a33e84d63c2012e3d9bc2db9da4522
- Generator verify: OK. verify-tree: OK (both at generation, on host).
- Masked difference vs the REMEDIATION-4 filing (run + anchor
  blanked): exactly three leaves — the edited battery file's SHA-256
  (components/tests), the tests tree digest, the whole-tree digest.
  Nothing else moved; run binding and environment stamps identical.

## 4. Builder proof (COVQUAL, harness 1.1.2)

Driver run on covenant-x86-1, 2026-12-31T02:29–02:41Z, fresh
disposable lab root (run a4dde7c6c3ef45f6931adac555471743), stopped
at bootstrap step 4 (AWAITING APPROVAL); no genesis. All 29 staged
inputs verified against the harness before the run; every value in
the harness was recomputed from the bytes by a second, independent
pass before shipping (all checks passed).

- **435 PASS / 0 FAIL / 24 NOT RUN (459 checks)** — the first
  zero-FAIL COVQUAL run in the programme. Per battery: 2A 75/0/0,
  2B 71/0/7, 2C 82/0/4, 2D 119/0/5, 2E 29/0/2, 2F 25/0/2,
  R1 13/0/2, R2 21/0/2.
- Battery 2F: F0.2 PASS, F1.1 PASS, F7.1 PASS (the three r14
  failures, now passing against the in-tree filing).
- Companion comparison (OV-1) against the loose REMEDIATION-5
  filing: overall_ok, all five assertions true (C-F0.2, C-F0.1,
  C-F1.1-A1, C-F1.1-A2, C-F7.1); its generated digest equals the
  filing's canonical digest.
- Standing root protection: /home/hatch/covenant-lab-r3 snapshotted
  before and after — 848 files, zero differences.
- Failed first attempt, preserved: driver run-1 aborted at the
  candidate-clone step (the shipment bundles had been built without
  a HEAD ref; git clone could not check out). Bundles were rebuilt
  with HEAD and the run repeated as run-2; run-1's record is kept in
  the round folder, unedited.

## 5. Corrections issued with this record (r15)

- F11-BINDINGS-EVIDENCE-1.1 — the r15 §2 corrections: full digests
  labeled as recomputations (runtime records carry 16-character
  prefixes), the six-leaf comparison identified as an offline
  reconstruction over the outer runs' bytes, and the historical
  outcomes of F1.1 comparisons 1 and 2 recorded as UNOBSERVED.
- RESOLUTION-2F-1.1 — the §3 F1.1 disposition corrected to match;
  the diagnosis itself was accepted at r15 and stands.
- The individual capture of the three F1.1 comparisons on one
  instance (r15 §3, for a separately authorized future run) was NOT
  performed in this proof: the suite ran as filed, uninstrumented.
  That capture awaits its own authorization and reviewed
  instrumentation inside a future candidate.

## 6. State after this record

- REMEDIATION-5 candidate built, manifest APPROVED by Mike (§1),
  builder proof green (§4). Independent qualification is Astra's;
  no qualification outcome is claimed by this record.
- covenant-x86-3: untouched by this round; offline, parked at
  bootstrap step 4 AWAITING APPROVAL, evidence preserved as-run.
- Stages 4–5: NOT AUTHORIZED. No genesis, approval, or live action
  beyond the step-4 manifest approval recorded in §1 was taken.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
