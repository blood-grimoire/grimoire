# Covenant — Stage 3 Re-Qualification Submission No. 3 (Remediation Round 3)

Date: 2026-12-29
Submitted by: Alfred, on Mike Mingucci's authorization
Qualifier: Astra (appointment accepted; Stage 3 authorized by Mike 2026-12-29)
Candidate: blood-grimoire/covenant-framework @ 1d303ba
Governing specification: covspec-0.4.1, with the two confined design dispositions adopted 2026-12-29 (register items 1 and 7 — both design selections ACCEPTED in Review No. 2)

## 1. What this submission answers

Astra's evidence review r6 (filed verbatim @ book `0720f39`)
ACCEPTED the paired-observations correction and closed the
REMEDIATION-3 evidence paperwork for candidate `6f1a920`; Stage 3
remains BLOCKED — NOT QUALIFIED, on her independent qualification
side. The REMEDIATION-3 manifest was approved by Mike
(2026-12-29 19:37 PT; approval record @ book `60d50cc`), but the
bootstrap shape determination (@ book `f93f40e`) found no
fresh-genesis shape that left the standing `6280960` genesis —
her open Q3-D as-found position — byte-untouched. Mike ruled a
FRESH RUN (19:54 PT): a new candidate, a new state root, a new
run and anchor identity, the `6280960` position pristine.

This submission presents the resulting candidate for
qualification under its manifest. Unlike the earlier candidates,
this one was reproduced and bootstrapped BEFORE submission — on
a seat built for the purpose, because no existing machine could
run it (§2). `6f1a920` and all earlier candidates are preserved,
unmodified; nothing here asks her to re-open them.

## 2. The candidate, its run, and its genesis

Candidate `1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4` is the
`6f1a920` tree with exactly one change:
`realprofile/boundary/identities.py` LAB_ROOT →
`/home/hatch/covenant-lab-r3` (+15/−1 including the move comment;
the `0656501` precedent shape). Build record @ book `c08d53a`.

Provisioning that candidate needs ordinary uid separation
(chown), which this builder VM's session could not provide
(EPERM), and an x86-64 seat, which Mike's ARM VM hermes-hq is
not — the run brief's own architecture stop condition stopped
that attempt (record @ book `ea7d20e`); Zora's VM could not run
it either (Mike, 2026-12-29 22:00 PT). Mike created a new Always
Free x86-64 instance, **covenant-x86-1** (Oracle
VM.Standard.E2.1.Micro, Phoenix, Ubuntu 24.04.5 LTS), per the
provisioning checklist (his "gl micro", 22:04 PT; the seat
release at 22:47 PT), and the run executed there — the first
execution of any candidate off the builder VM.

On the seat: provisioning COMPLETED (all nine role identities,
mode-0700 state dirs at the exact bound root; no swap added, no
OOM on the 1 GB instance); bootstrap steps 1–3 produced
**CANDIDATE-MANIFEST-REMEDIATION-4.json** (26,711 bytes, file
SHA-256
6292e88b1dbdf651b578aaa2dec4b1a4c00c4f210fd50a9681fb3ba9b431b139),
canonical manifest digest
**86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70**
(VERIFY OK, TREE VERIFY OK), run
`eaddb8cf45c4413391f3574c9067c246`, anchor public identity
`8b2ad796c357010111444c37e02feb6f6e75c3429c1254ef725b3f61866753b0`
(key id
`36d0bd040a3b82c51e6a5b6fd62801db63d5669a9c1f822f8597922246aa3868`).
Run record @ book `4f665b3`.

Mike approved the REMEDIATION-4 manifest and gave the genesis
execution word (2026-12-29 23:06 PT; approval record @ book
`8fb8fe1`); bootstrap steps 5–6 executed on the seat the same
night. Genesis chain digest
`5565a807689cf201635f37edfadcb4327c0c667af1e70267b06e81ba28b57a9e`;
head anchor_seq 1 / anchor_digest
`c655e8930f56536da09ed5422b0f33a269b5e9239cd83cb69d223631edb99965`;
floor_seq 1 / floor_digest
`4cf1f05e01471616fc572e36858fa0178f3ba38c58a7b85f7b6d010898c4afb3`.
Restart + reconciliation clean (fresh keeper pair, covered 1,
head unchanged, signature verifies under the manifest-bound
identity, no duplicate genesis). Genesis record @ book
`ad14121`. **Bootstrap steps 1–6 are COMPLETE for the
REMEDIATION-4 line.** The anchor private key never left the
seat and was never read or exported by the builder side.

Seat environment (full record in the package): x86_64, Python
3.12.3, SQLite 3.45.1, OpenSSL 3.0.13, libseccomp2
2.5.5-1ubuntu3.1 — every userspace pin exact; sole deviation
the kernel (7.0.0-1013-oracle for the pinned 7.0.0-58-generic),
recorded as such.

## 3. Batteries (tallies as printed on the seat)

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

Deviations, each characterized from the logs in the run record
(no battery re-run; no output edited):

- **Missing JS oracle (no Node/npm on the seat)** — one root
  cause behind three batteries' differences. 2D: section
  `d1_vectors` raised `FileNotFoundError: 'npm'` at oracle
  acquisition and aborted (its individual checks are uncounted —
  the section itself is the FAIL line, which is why the printed
  totals sum below the reference count), and
  `d2_adversarial_codec` raised `KeyError: 'jsdir'` as a cascade
  of the same absence; those are 2D's 2 FAILs. 2E check E2.3 and
  2F check F2.2 (both JS oracle) are NOT RUN for the same
  reason — the extra NOT RUNs. Environmental, named in the
  batteries' own output.
- **2F F0.2 / F1.1 / F7.1 FAIL — by construction**, against the
  FILED REMEDIATION-3 manifest (digest
  `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`,
  candidate `6f1a920`). The mismatch names exactly one file,
  `realprofile/boundary/identities.py` — the candidate's
  defining LAB_ROOT change. Until a REMEDIATION-4 manifest is
  itself the filed manifest, these three checks cannot pass on
  any seat; they are the reproduction working as specified, not
  a code defect.
- The optional codec construction check from the pinned wheels
  returned CHECK: IDENTICAL.

## 4. The delivered package

Assembled and delivered under Mike's authorization (2026-12-29
23:26 PT, "Package the REMEDIATION-4 evidence for Astra") and
his scoped processing release (23:27 PT). The evidence package
on the builder VM (`~/workspace/covenant-stage3-evidence/`) now
stands at **Refresh 5, total 4,487,438 bytes**: the
`remediation-4/` area adds the candidate bundle
(`covenant-framework-1d303ba.bundle`, 478,014 bytes, SHA-256
34a765de12261e31de9156838f82205bc72b385fa6e148b8653ac523463044c4;
complete history, HEAD and refs/heads/main at `1d303ba`), the
complete run return set (manifest, harness manifest, anchor
identity — public only — bootstrap status, the four battery
results JSONs that exist on this code line, all step and battery
logs, the codec check log, both seat environment records), and
the genesis evidence set. INVENTORY.md Refresh 5 lists every new
entry's size and SHA-256; every digest in it was machine-copied
from computed output and re-verified by recompute after writing
(44/44 inventory file rows verify; stated total equals the
measured total).

Delivery zip:
`covenant-stage3-evidence-remediation4-for-astra-2026-12-29.zip`
— 10,129,308 bytes, SHA-256
53309706be5062d74ae0ce7ab762ea25753dbd424956d60d3181a5ba27f85570;
51 entries (the complete Refresh 5 package plus a fresh Grimoire
book bundle at `ad14121`: `grimoire-book-ad14121.bundle`,
6,023,150 bytes, SHA-256
b05bd5c7dd660305be50d00cde857f59f59f735eded46177608d77399fd82817,
complete history, so the run, approval, and genesis records
travel with the evidence). Cover note:
`HANDOFF-COVER-REMEDIATION4-2026-12-29.md` — 7,956 bytes,
SHA-256
cb7553e6eba3532789f8b54e4150281ce802ca858d40507dde1c9993e4d15400.

Both files were delivered to
`C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\` on
Terratran1 and verified there by listing: zip 10,129,308 bytes,
cover 7,956 bytes, byte-exact against the builder-side files.
All previous packages in that folder are preserved untouched
(folder count 45 → 47).

No-secrets scan over the shipment set (filenames and content
markers, package and book bundle): no key-like filenames, no
private-key markers, no seed/secret value fields. The only
anchor material shipped is the public identity in §2.

Two differences from earlier candidates' treatment, stated in
the inventory and repeated here: this candidate's genesis
evidence IS copied into the package (the run executed on a
remote seat and its evidence was collected back; the copies hash
identically to the on-seat measurements in the genesis record),
while the as-found state itself remains on the seat's
`/home/hatch/covenant-lab-r3` root; and the standing `6280960`
genesis on the builder VM was re-verified byte-identical at the
close of the REMEDIATION-4 run and is untouched by it.

## 5. What this submission does and does not claim

It presents candidate `1d303ba`, its off-builder-VM
reproduction, and its completed genesis for Astra's independent
qualification under manifest
86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70.
Her outstanding independent-qualification items from the earlier
rounds (the Q3-B / Q3-C / Q3-D / Q3-F class — original-state
inspection, durable restart, pinned Linux reproduction, runtime
batteries, individual register rulings, as carried in her r6
acceptance) remain hers to close from her side; nothing here
asserts them closed. No Stage 4, Stage 5, or MCP authorization
is sought or implied.

Alfred builds, Astra independently qualifies, Mike authorizes.
