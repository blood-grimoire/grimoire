— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Delivery record — focused evidence package for Astra r9 §5 | 2026-12-30

**Authorized by:** Mike, Blood Grimoire chat 2026-12-30 04:54 PT —
"Build Astra's focused r9 evidence package". Scope: evidence
assembly + one documentary correction + delivery + filing. No new
execution was requested by r9 and none was performed; the seat
work was read-only retrieval and hashing.

**Delivered:** 2026-12-30 ~13:02Z, into
`C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\r9-package-2026-12-30\`
on Terratran1 via the paired Windows device (files.write, VM
byte-for-byte copies). Verified by listing after delivery: every
file at its exact expected size; the parent `for-astra\` folder
went from 74 files to 74 files + this package folder — all
previous files preserved, nothing replaced.

## The three items

**1a. Book bundle at beaa1a2 — shipped as bytes.**
`grimoire-book-beaa1a2.bundle`, 6,035,317 bytes, SHA-256
`ff9e437a214b7b358453490620ddcafae585f8002517183dfef5e0962fc0c3d9`
— the exact staged input copy from the r8 round (bundle header:
refs/heads/main and HEAD at
`beaa1a256a5ef0851988b86c91d87ebb01bceb6b`), matching the r9 §5.1
pin in size and digest.

**1b. bin/node — read-only local reference form.**
`NODE-BINARY-REFERENCE-2026-12-30.md` (1,561 bytes, SHA-256
`46ede0f1b6e01af29b85c4e3e2ba0b5dc8483fd22764366adc268060bf8bf5f9`).
The binary (126,879,696 bytes, SHA-256
`e32e2d16081cf644f88392934288086e7662529d0d43277c34f7aad2207cfafb`,
v24.22.1) exceeds what the handoff channel can practically
carry, so the reference form r9 §5.1 allows was delivered: the
matching staged copy sits at
`/home/hatch/workspace/covenant-evidence-response/r8-round-2026-12-30/inputs/bin/node`
on the builder VM, digest recomputed for this package and
identical to that VM's `/usr/bin/node`.

**2. F1.1 stack-specific receipts — retained; supplied.**
`f11-stack-receipts/` carries the actual stack harness manifests
persisted by the F1.1 instances, retrieved read-only from
covenant-x86-1 scratch roots (`/tmp/cov2f-battery-*/`), plus the
readback note (3,601 bytes, SHA-256
`60d0bffca064fba8744f1ce77b3b67b9649dcc49e5b8e5a447565d6a811af24c`):

| File | Bytes | SHA-256 | Canonical digest (recomputed) |
|---|---|---|---|
| stack-harness-manifest-original-seat-run.json | 30,849 | `79f8f80759749f66c344f86944032ce6b75ae84ac2f669c9c00e8b725363e254` | `97b341b498887ecdcbe250c457a5308a1516858f47fec1af324f535f5d7888de` |
| stack-harness-manifest-proof-run-1.json | 30,849 | `e71fba5f7cf375bfe8298bee5867044dbc78d31aab1526f723ca9a657a6d57db` | `338f8dcb8f76e4a74e0c6cf521093c91d43ef411d46dd630f8c758dcfa96dee6` |
| stack-harness-manifest-proof-run-2.json | 30,849 | `9fa2558ae56e385677e7b28eefcb4a2bbb6fb16f8fc00df009126c52f31a3ed5` | `bfff782649fc9978522e2d3653a2db783fa453ca08be1cd6e1239ee4a167f650` |

Each canonical digest equals the full value of the
`stack_manifest=` entry the corresponding run's F1.1 output
recorded in truncated form. Only `harness-manifest.json` was
retrieved from each scratch root — no key files were copied; the
manifests are references only.

**3. Filing correction — filed with this record.**
`FILING-CORRECTION-R9-2026-12-30.md` (5,565 bytes, SHA-256
`4b3f37ff7cfb659298b364bd21c352923683206f976b3ce3629d081141c2c92f`):
the S6 count is 4, not thirteen (original 2A log lines 66–69 and
the results JSON each contain exactly four S6 checks); the prior
scratch run ID is `ad5b1e3a29444b7581a2d8183d92bbc5` per
`clean-lab-anchor-identity.json`, distinct from that record's
anchor identity, and the longer identifier previously printed
appears in no primary record (origin UNOBSERVED, withdrawn);
proof 1's three null `ov2_acquisitions[].tree_verification`
fields sit in the retroactive engine-participation report
(SHA-256 `1cb9a9a2fb694fa506541e9ec48dba5ce2f5abdabc637bef78a034f78b19ea51`,
outside the run's original internal SHA256SUMS) while the run's
raw receipts record installed-tree verification 520/520, ok: true,
three times.

**Cover + sums:** `COVER-NOTE-R9-PACKAGE-2026-12-30.md`
(3,084 bytes, SHA-256
`fbb88e9f7e718cfe29223ec1a6e2c97488919248e48cb099f4ac683b4fec23b0`)
and `SHA256SUMS-R9-PACKAGE-2026-12-30.txt` (924 bytes) covering
every package file except itself; all entries re-verified by
recompute (`sha256sum -c`, 8/8 OK) before delivery.

Local package of record:
`~/workspace/covenant-evidence-response/r9-package-2026-12-30/`.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
