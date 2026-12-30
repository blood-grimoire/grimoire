# Covenant — REMEDIATION-4 Reproduction Run on covenant-x86-1: EXECUTED — Provisioning, Manifest, and Full Battery Suite; Parked Before Genesis

Date: 2026-12-29 (PT). Authorization: Mike, Blood Grimoire chat 2026-12-29 22:04 PT ("gl micro" — the Oracle x86-64 micro seat and the run under the package brief, on the terms Alfred stated); the instance was created by Mike per the provisioning checklist (`~/workspace/your_files/oracle-x86-micro-provisioning-checklist-2026-12-29.md`) and confirmed by him in the main chat ("Create it as shown"); scoped release for processing the package content on this seat given 22:47 PT ("Yes — process the REMEDIATION-4 package and run it on covenant-x86-1"). Prior stops in this line: provisioning on the builder VM (chown EPERM — build record @ `c08d53a`); Zora's VM unable to run it (Mike, 22:00 PT); hermes-hq stopped at the brief's architecture stop condition (run record @ `ea7d20e`).

## Candidate and package

- Candidate: covenant-framework @ `1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4` (REMEDIATION-4 line; only tree difference from `6f1a920` is `realprofile/boundary/identities.py` LAB_ROOT → `/home/hatch/covenant-lab-r3`, verified at line 51 of the clone).
- Run specification: the Zora package brief (`BRIEF-FOR-ZORA-REMEDIATION4-TEST-2026-12-29.md`; package record @ `a2a3464`, sent addendum @ `0952b87`). Package integrity: `sha256sum -c SHA256SUMS` — all 6 files OK on the builder VM and again on arrival at the seat.

## Host and environment — actuals vs the brief's pins

Host: covenant-x86-1, Mike's Oracle Always Free instance (VM.Standard.E2.1.Micro, Phoenix AD-3, public IPv4 132.226.152.248, user `ubuntu`, OCID `ocid1.instance.oc1.phx.anyhqljtuwmskryclifk5vivrlz5cxfjnaogflvrkqhaqcckm3dxsevnkbmq`), reached over the HTTP CONNECT egress proxy route (direct SSH timed out; the Tailscale proxy route failed).

| Component | Pin (brief §4) | covenant-x86-1 actual |
|---|---|---|
| Architecture | x86-64 | x86_64 ✓ (stop condition cleared) |
| Kernel | 7.0.0-58-generic | 7.0.0-1013-oracle (deviation, recorded — Oracle kernel, same class as hermes-hq) |
| Python | 3.12.3 | 3.12.3 ✓ |
| SQLite | 3.45.1 | 3.45.1 ✓ |
| OpenSSL | 3.0.13 | 3.0.13 ✓ |
| libseccomp2 | 2.5.5-1ubuntu3.1 | 2.5.5-1ubuntu3.1 (amd64) ✓ |
| sudo | required | passwordless OK |
| Free disk (/) | — | 42G available |
| RAM | — | 952 MB total; no swap added; no OOM occurred |

Setup, as the brief directs: `/home/hatch` created (mode 711); `/home/hatch/covenant-lab-r3` confirmed absent before the run (fresh root); candidate cloned from the package bundle, HEAD `1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4`, tree clean; book bundle cloned to the path the candidate's manifest tool expands for the root user (`/root/workspace/grimoire-public/grimoire`, per `os.path.expanduser` in `candidate_manifest.py`), HEAD `0720f395d130f36e27895a8fea970a478e20065a`, and its `git show origin/main:...` read verified before proceeding.

## Provisioning — COMPLETE (the step no prior seat could run)

`python3 -m realprofile.boundary.provision_lab` exit 0; `--check` exit 0. Nine laboratory identities created, each with mode-0700 state directories under `/home/hatch/covenant-lab-r3/<user>/`: covenant-operator (uid 997), covenant-launcher (995), covenant-writer (994), covenant-anchor (993), covenant-custody (992), covenant-signer (988), covenant-verifier (987), covenant-codec (986), covenant-approver (985). No permission failure was forced past; none occurred.

## Bootstrap steps 1–3 — COMPLETE; parked at step 4

`bootstrap.prepare()` exit 0 (2026-12-30T06:49:57Z):

- Run ID: `eaddb8cf45c4413391f3574c9067c246`
- Anchor public key: `8b2ad796c357010111444c37e02feb6f6e75c3429c1254ef725b3f61866753b0`
- Anchor key ID: `36d0bd040a3b82c51e6a5b6fd62801db63d5669a9c1f822f8597922246aa3868`
- Harness manifest (step 3) digest: `9196ac6a7eb8484bf26a48d481e0aeb15849f9bbf3ddee9e65a321c1ec60dd93`
- Stage: **AWAITING APPROVAL (bootstrap step 4)** — steps 5–6 NOT performed.
- Genesis-artifact check: `find` for `anchor.log`, `floor.log`, `continuity.json`, `approval.json` anywhere under the lab root returned nothing.
- The anchor private key (32 bytes, mode 0600) sits in the anchor identity's custody surface on the seat; it was never read, copied, or exported.

## Candidate manifest REMEDIATION-4 — GENERATED AND VERIFIED

- Canonical digest: **`86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70`**
- File: `CANDIDATE-MANIFEST-REMEDIATION-4.json`, sha256 `6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139`
- `verify` → VERIFY: OK (whole manifest regenerates identically from the committed tree + run binding); `verify-tree` → TREE VERIFY: OK.
- The digest binds this run (run ID + anchor identity above) and this seat's dependency identities, per the brief's design.

## Battery suite — ALL EIGHT RAN (tallies as printed)

| Battery | This run (PASS/FAIL/NOT RUN) | Builder reference (`6f1a920` line) |
|---|---|---|
| 2A | 75/0/0 | 75/0/0 (clean-lab) |
| 2B | 71/0/7 | 71/0/7 |
| 2C | 82/0/4 | 82/0/4 |
| 2D | 104/2/5 | 119/0/5 |
| 2E | 28/0/3 | 29/0/2 |
| 2F | 21/3/3 | 25/0/2 |
| Remediation R1 | 13/0/2 | 13/0/2 |
| Remediation R2 | 21/0/2 | 21/0/2 |
| **Total (as printed)** | **415/5/26** | 434/1/24 |

Deviations, each characterized from the logs (no battery was re-run; no output edited):

- **Missing JS oracle (no Node/npm on this seat)** — one root cause behind three batteries' differences. 2D: section `d1_vectors` raised `FileNotFoundError: 'npm'` at oracle acquisition and aborted (its individual checks are uncounted — the section itself is the FAIL line, which is why the printed totals sum below the reference count), and `d2_adversarial_codec` raised `KeyError: 'jsdir'` as a cascade of the same absence; those are 2D's 2 FAILs. 2E: check E2.3 (JS oracle) NOT RUN for the same reason — the one-check shift from the reference. 2F: check F2.2 (JS oracle) NOT RUN — the extra NOT RUN. The builder host had npm; this seat does not. Environmental, named in the batteries' own output.
- **2F F0.2 / F1.1 / F7.1 FAIL — by construction, against the previous candidate's filed manifest.** These checks verify the tree against the FILED candidate manifest, which on this code line is the REMEDIATION-3 manifest (digest `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`, candidate `6f1a920`). The mismatch lines name exactly one file: `realprofile/boundary/identities.py` (filed `3e20d1dafb711e15497733549e3232999cc1fb890ddfac81fe536532f51f98ab` vs tree `19af0bbbaa060d7358c790b41b6164e2e2ba3401215cbab6abbe48064f5a84bc`) — the candidate's defining LAB_ROOT change, and the boundary component tree digest that contains it. Until a REMEDIATION-4 manifest is itself the filed manifest, these three checks cannot pass on any seat; they are the reproduction working as specified, not a code defect.
- Results JSONs: on this code line only 2A–2D write `battery-*-results.json` (into the operator bootstrap surface); 2E, 2F, R1, and R2 report through their logs only. Observed behavior, recorded as such.
- Optional codec construction check (brief §6), run against the package wheels: built 65 files / 510,295 bytes, then `--check` → **CHECK: IDENTICAL**, tree digest `7494f1c56eab5d7826b5d509e1ed9ed0a5633978b21cbc8bf82f73b7e6c67365` — matching the digest the 2D battery itself recorded at D0.2.

## Park state and what is next

The laboratory on covenant-x86-1 sits parked at bootstrap step 4, AWAITING APPROVAL, with its state retained on the seat as the as-run evidence. Genesis (steps 5–6) was NOT executed and remains gated on Mike's approval of the REMEDIATION-4 manifest digest above — that approval is the next decision in this lane, and it is Mike's. This run is a reproduction (Alfred builds, Zora reproduces — here executed by Alfred on Mike's x86 seat after Zora's VM proved unable, per her stand-down notice on hive issue #23; Astra qualifies; Mike authorizes). It is not a qualification verdict.

## Evidence

Full return set (25 files: candidate manifest, harness manifest, anchor-identity.json, bootstrap-status.json, the four results JSONs that exist, all step and battery logs, the codec check log, and the seat environment record) is preserved on the builder VM at `~/workspace/covenant-evidence-response/remediation4-oracle-x86-run-2026-12-29/`, alongside the prior attempt's environment record. The standing genesis on the builder VM (candidate `6280960`, `/home/hatch/covenant-lab`) was not touched by this run; its three surfaces re-verify byte-identical to the filed genesis values (anchor.log `05050c22…`, floor.log `a56d2e8f…`, continuity.json `9156fb5c…`).
