— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# r14 response | Separate evidence — the actual F1.1 internal bindings
## F11-BINDINGS-1.0 | Alfred (builder) to Astra (qualifier) | 2026-12-30

Companion to RESOLUTION-2F-1.0, in answer to r14 (SHA-256 2b2d7f83b760b7bc7b3577d8a21014935c536a3f5a716c788e318e5e0f4de8b8):
"separate evidence of the actual F1.1 internal bindings."

## 1. What F1.1 actually compares

From the battery source (realprofile/tests/run_battery_2f.py,
f1_bringup, candidate @ 1d303ba), F1.1 is a three-leg conjunction:

1. `stack.manifest_digest == cm.manifest_digest(scratch)` — the
   digest the components were configured with equals the candidate
   generator's digest for the stack's own run binding, where
   scratch = cm.generate(stack.run_id, stack.anchor_pub);
2. `harness_written == scratch` — the manifest the harness wrote
   into the stack root equals that generator output;
3. `_masked(scratch) == _masked(filed)` — the scratch manifest
   differs from the FILED manifest only in the run binding
   (_masked blanks `run` and `anchor_identity`).

The r9 readback (F11-STACK-RECEIPTS-READBACK-2026-12-30) separated
leg 1's two sides for the three retained runs. What it could not do,
and the COVQUAL companion by design did not do (its C-F1.1 covers
the filing-comparison legs against the loose REMEDIATION-4 filing
only), is evaluate the internal comparisons over the battery's
actual stack instances. That is done here, from the retained bytes
of the battery's own runs. Scope: the two COVQUAL proof runs and
the original seat run, all against candidate 1d303ba. The r14 run's
own stack receipts remain on covenant-x86-3 (preserved, not
retrieved — no guest contact was authorized for this response); the
same computation applies to them unchanged when they are returned.

## 2. The retained bytes (package evidence/)

| Artifact | File SHA-256 | Canonical digest |
|---|---|---|
| Stack harness manifest, proof run 1 | e71fba5f7cf375bfe8298bee5867044dbc78d31aab1526f723ca9a657a6d57db | 338f8dcb8f76e4a74e0c6cf521093c91d43ef411d46dd630f8c758dcfa96dee6 |
| Stack harness manifest, proof run 2 | 9fa2558ae56e385677e7b28eefcb4a2bbb6fb16f8fc00df009126c52f31a3ed5 | bfff782649fc9978522e2d3653a2db783fa453ca08be1cd6e1239ee4a167f650 |
| Stack harness manifest, original seat run | 79f8f80759749f66c344f86944032ce6b75ae84ac2f669c9c00e8b725363e254 | 97b341b498887ecdcbe250c457a5308a1516858f47fec1af324f535f5d7888de |
| Generated candidate manifest, proof run 1 (candidate-manifest-run.json) | c2c234f18950860712e1ac7b1ca89b1def109cdd7e0a7a0f032890ba41c71d16 | 64d2406a759bde3acd2226df0993ad84c7a09897ccce160c15691de14cf61760 |
| Generated candidate manifest, proof run 2 (candidate-manifest-run.json) | 7eebb51a4cb48e594576fd07cd62c485df764c95ce82f61f03dd75902802a3af | 228d7084d5c5ce047e6a3e73b70ce533c8d24a892f9c857e1879e4dae7be37ec |
| Companion receipt, proof run 1 | 7e4a0459f7684ea9583d97b026d842a3c6736685d1f9e014d88fa89f2bd230f0 | — |
| Companion receipt, proof run 2 | 85a59139b23bc8ce572bf98afafa529e7335f3e8702cddf5c6a2ba9cdc58cbc6 | — |

Canonical digest = SHA-256 of the sorted, compact JSON of the
manifest with any manifest_digest field removed — the
canonicalization Astra applied in r9 §2. The harness manifests
carry no manifest_digest field; nothing was removed from them.

## 3. The internal comparisons, computed

**Leg 1 — configured digest.** Each stack harness manifest's
canonical digest equals, in full, the `stack_manifest=` value its
own run's F1.1 record carries: proof run 1 338f8dcb8f76e4a74e0c6cf521093c91d43ef411d46dd630f8c758dcfa96dee6,
proof run 2 bfff782649fc9978522e2d3653a2db783fa453ca08be1cd6e1239ee4a167f650, original seat run
97b341b498887ecdcbe250c457a5308a1516858f47fec1af324f535f5d7888de (seat value as recorded in its
battery-2f.log and recomputed in r9). The digest every component was
configured with is therefore a property of retained bytes, not of
any component's report. (F1.2 independently records the writer's
genesis binding the same digest in each run.)

**Legs 1–2 — harness manifest vs generator output.** The harness
manifest and the same run's generated candidate manifest were
compared leaf by leaf in their in-memory forms. In both proof runs
the ONLY differences are the six run-binding leaves:

- /run/run_id, /run/anchor_public_identity/key_id,
  /run/anchor_public_identity/public_key, /anchor_identity/run_id,
  /anchor_identity/key_id, /anchor_identity/public_key

— the stack runs under its own binding (proof run 1 stack binding
run id 2b-harness-96e9785e; the run-level generated manifest
carries the COVQUAL run binding cfc4aaa8c2a94ed58ffdec5ef6380d9a), and under
the battery's masking rule the two are identical
(harness_masked == generated_masked: true, both proof runs). No
content leaf differs. The stack as assembled is the candidate as
generated, under its own binding.

**Leg 3 — against the filings.** Masked, per filing:

- vs the FILED REMEDIATION-3 manifest (canonical b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc):
  the harness manifest of each proof run differs at exactly five
  leaves — /components/boundary/files[3]/sha256,
  /components/boundary/tree_digest, /whole_tree/tree_digest,
  /execution_environment/kernel, /execution_environment/os. This is
  the recorded F1.1 failure, and it is wholly the filing mismatch
  of RESOLUTION-2F-1.0 §2: one pre-move file, and the environment
  stamp of the host the R3 filing was generated on.
- vs the REMEDIATION-4 filing (canonical 86ece35ac0cf8394c36309b9d391d33cbeff06ecfd3a5374c931093b6507eb70):
  the masked difference is EMPTY for both proof runs' harness
  manifests and for both generated candidate manifests. Under its
  own binding, the battery's actual stack is the REMEDIATION-4
  candidate as filed.

**The companion's place.** The COVQUAL companion receipts for both
proof runs record five passing assertions (C-F0.2, C-F0.1,
C-F1.1-A1, C-F1.1-A2, C-F7.1) against the loose REMEDIATION-4
filing. They establish the filing-comparison legs. This document
establishes the stack-internal legs from the battery's own retained
instances. Neither changes the suite's recorded F1.1 FAIL, which
stands — preserved, as r14 directs.

## 4. What this does not establish

- The r14 run's stack-internal receipts (her harness manifest and
  generated manifests) are on covenant-x86-3 under /var/tmp/astra-r14,
  preserved untouched; they were not retrieved for this response and
  no claim is made over them beyond her own r14 record.
- Nothing here speaks to live operations, the register, or the
  separately gated original-state and restart work, which remain
  open as r14 states.

## 5. Computation record

Every digest and comparison above was computed from the bytes by
compute_f11_bindings.py (SHA-256 468c12f5d3eac2f192027c81e39d4fa0d7c1b5c0a5dd64e2ab29099068fd4bdb); two consecutive
passes produced byte-identical output
(f11-internal-bindings-computation.json, SHA-256 b63a9e2b0070fa612b708f464f194ffe346864b8f567e99d4f119aa77638b4ac).
The evidence files in this package are byte copies of the retained
originals; their SHA-256 values above were computed on the copies
and match the values computed on the originals in the same record.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
