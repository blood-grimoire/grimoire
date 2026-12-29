# Covenant Stage 2 — Milestone 2F Completion Record

**Date:** 2026-12-29
**Milestone:** 2F — integrated candidate + pinned manifest (the last
build milestone of the Stage 2 release)
**Authorization:** Mike Mingucci, Blood Grimoire chat, 2026-12-29
11:27 PT — "Start milestone 2F — integrated candidate + pinned
manifest", under the Stage 2 release recorded at book `5bb7e9c`
(confined offline profile; laboratory credentials only; no live
signing, no ledger submission, no operational credentials, no
network clients or live endpoints, no deployment, no MCP changes,
no specification-byte changes).
**Code:** blood-grimoire/covenant-framework @ `e89b6bc` (on
`afe590e`; changes confined to `realprofile/` plus the candidate
manifest at the repository root; Phase 1 tree at `80eb806`
untouched, verified from the commit). Pushed over SSH; verified
by ls-remote (`e89b6bca07ecb3a00e4dd0e7dd6f49bbe096cd25`).

**The candidate manifest — the object of Mike's bootstrap step-4
decision:**

- **Manifest digest:**
  `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`
- **Filed form:** `CANDIDATE-MANIFEST-2F.json` at the root of
  blood-grimoire/covenant-framework @ `e89b6bc` — **26,319
  bytes**, file sha256
  `7df17ba8a38d2d6b7ed5d01b3316cc3d130cd734b51999e5f05a6f8667793503`.
  (The manifest digest is the SHA-256 of the canonical manifest
  without the digest field, per the established rule; the file
  hash differs from the manifest digest by that construction.)
- **Run binding:** the established laboratory run of bootstrap
  steps 1–2 — run id `d9075f15721d4aac8b8d410f9ffb2f06`, anchor
  public identity `66bcc5c9be181cf385e7747b9b478dd8179ce98a6962f7479164578eaf76fbda`
  (key id `8d35ae1546d6d646130242280d3f83cd54ccce4ac13879b76ed176f1f09920ac`),
  read from the operator bootstrap surface's step-2 record.

**Result: Milestone 2F COMPLETE — and with it the Stage 2 build
order 2A–2F is complete.** The candidate exists as ONE assembled
system running under ONE candidate-manifest configuration; its
evidence is filed as one bound whole (D2-T16 CLOSED); and the
pinned candidate manifest above is filed for Mike's step-4
decision and Stage 3 consideration. Per DR-01 (D2-S04), **the
Stage 2 release ends with this filing.** Bootstrap remains
parked at step 4: no approval was sought, fabricated, or
simulated on any real surface by this milestone (labeled
simulated approvals exist only inside scratch test stacks, as
in 2A), and no genesis exists on the real surfaces.

## 1. What was built

**The candidate manifest tool**
(`realprofile/trustroots/candidate_manifest.py`, tool version
`candidate-manifest-2f.1`, tool sha256
`b37e5deba9a62ba2ce8894fe316f4d9b9601322b82ee72a47d7598b5bc99d18f`).
It generates the candidate manifest from the committed tree per
addendum §4.7 / D2-08, at the full candidate coverage the 2A
harness manifest only sketched:

- **Per-component tree digests with a complete per-file
  inventory** (path + sha256 for all 123 files of
  `realprofile/`): boundary/launcher, trust roots/keepers,
  authority writer, custody, approval tool, signer, transaction
  layer (incl. the codec-only artifact), core, strict layer —
  and the evidence tooling under `tests/`, inventoried and
  labeled as evidence tooling, not candidate runtime.
- **Pinned dependency identities:** interpreter, SQLite
  (version pin + library digest + store schema digest),
  OpenSSL/libcrypto (the 2D-recorded substrate pin), libseccomp,
  the three pinned wheels behind the codec (xrpl-py 5.2.2,
  base58, typing_extensions), and the codec construction
  record (construction-manifest digest, artifact tree digest,
  definitions digest).
- **Configuration + policy identities:** the filed COVCFG1
  digest (`c47621c0…`), the filed P-EX-3 policy digest
  (`2c7c66fd…`), and signing-configuration *references*
  (credential reference + credential block digest + authorized
  public key — references only; no secret material appears in
  the manifest, per COV-EXE-01).
- **The governing specification set:** the frozen COVREV1 entry
  digest of covspec-0.4.1 plus per-artifact digests of the five
  adopted specification artifacts, the companion closure
  fixtures, and the Stage 2 design set (design-review package,
  addendum, correction record, closure package, release
  record), read from this book at origin/main.
- **The execution environment:** seccomp profile digest
  (`284ac355…`), launcher digest, namespace/IPC/environment
  shape; the DR-02 persistence configuration; the recovery
  identity.

**Determinism, a deliberate departure from the 2A form.** The
candidate manifest carries no timestamp and no per-generation
randomness: the same committed tree + the same run binding
regenerate the same digest, so a qualifier can regenerate and
compare byte-for-byte (battery F0.1/F0.2). Generation provenance
lives in this record, not in the manifest bytes.

**Verification (the qualifier's path).** `verify` recomputes
every bound value from the live tree, the live environment, and
the book at origin/main, and compares — nothing is repaired; a
mismatch is reported as found. Run against the committed tree
after the push: **VERIFY OK** on every field. `verify-tree`
recomputes the component tree digests over a given tree and
refuses on any mismatch — the operator-side §4.7 startup gate
exercised by D2-T16 (see §4). Components bind the manifest
digest through their configuration and the writer's genesis;
they do not themselves recompute the tree at startup — the
verification is operator-side, before first run, and this
record states that form plainly.

**The integrated assembly** (battery `run_battery_2f.py`). One
scratch stack — launcher, floor keeper, anchor keeper, writer,
custody, codec, approval tool, signer — configured by ONE
manifest generated by the candidate tool (the harness's
per-stack manifest generation is routed through the candidate
generator for these stacks). The battery proves the stack's
manifest and the FILED candidate manifest agree on everything
except the run binding (F1.1): the candidate as assembled is
the candidate as filed. On that assembly: the full offline §12
sequence end-to-end, reproducing filed Closure Fixture 1
byte-for-byte with three-way independent verification (F2);
cross-component SIGKILL interruption at the sequence's
boundaries — writer, floor keeper, anchor keeper, custody,
codec — each followed by respawn on the same state surfaces,
DR2-F05 reconciliation where residue exists, and completion
(F3); the stop lane at both gates (F4); launcher-attested
claimant exclusion + COV-SGN-12 continuation (F5); and
synthetic-provider separation across the whole assembly (F6).

## 2. The candidate manifest, in summary

Whole tree: **123 files**, tree digest
`d32378578b7c631f78ae212f9d8b07f85332c027192f0ac966bfca0d98871543`.

| Component | Files | Tree digest |
|---|---|---|
| boundary | 9 | `b268216d8106bf1daa21fa776aa50a0b9c3750ee813388bf483d1ab0a2ec5792` |
| trustroots | 11 | `86c2ee462f2c31f6fa79a1a301d0358d3bac67aee8034da8d1763c2f18ed85f7` |
| authority | 7 | `fba2eae4c53aa18983ef9f91ac526343101c325df5eaa074518103e8c75e7c9a` |
| custody | 2 | `e7331fb9d4c22ffa9657f4fe7c50d23d1c1a65eee84906ae22cd1495dc76a53e` |
| approval | 3 | `056540467b8be80ec868426b69dee42bcdc24e3029d0e8490d5a0aaafd294343` |
| signer | 5 | `d720200c4d47a1b42bd6e0382ba19f4b3025a3fc88cc975351d5cc6fccb36044` |
| txlayer | 71 | `6c32b81908261631d4fbdb7b1af927f4ae9ee6289b2863bcb2f5e32428039f56` |
| core | 5 | `a81fa2c0db09bfb785ddd22aee7bc97991e5852d98d5a0ab5abcf2cdcb6dea0a` |
| strictsig | 2 | `9af93528255a6027388b56fb06713b4211e59f7bd5fdda7601ffe3fc64327b7f` |
| tests (evidence tooling) | 7 | `c1ac2b303d6210d30fec2b3ca1d9923edacf73c1a60689bc18d391cfcc856d6d` |

Pinned dependencies: Python 3.12.3 (`/usr/bin/python3`, sha256
`e50d468e8b0adfb05733f5b87b3cff34829c4a8c1aea50c865aa8bdfe4bb150f`);
SQLite **3.45.1** (library sha256
`c9126b7ce030c80b10fa44c282463e125e1072b49a962f225a82104ec2bad838`;
store schema digest
`87492432f1562ef760a3a94ccf84f0a8e9a2a750f059730320ef1a32f30a64ee`);
OpenSSL **3.0.13** (libcrypto.so.3 sha256
`6866ed711dab8927e1bf82bf1cd30e828bdfc34f3cc1e83b1c9eb01ce6c37d9a`
— the 2D-recorded pin); libseccomp sha256
`b4d9140a7797ccf3ac14f5d9d579b64f157111662940cb8330c632b11a8cea8e`;
xrpl-py wheel `6f280e48d11a56b0789b95c5c5b1296232d6f2a1e6b6e0838afbfd5e6a53968b`
(353,060 bytes); codec construction-manifest sha256
`11ab6861db976f20ce17599e9eae41804d22c9f0904ca2ee764986b3ec59df1e`,
codec artifact tree digest
`7494f1c56eab5d7826b5d509e1ed9ed0a5633978b21cbc8bf82f73b7e6c67365`,
definitions sha256
`dbd5c60a3b0fffa6c88a71414c5a0e8225192c90161886fe552d70f17e8cf2ff`.
Governing set: COVREV1 entry
`a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e`
(FROZEN) + the eleven artifacts of the release record's tables,
each digest-bound in the manifest and cross-checked against the
release record's published values by battery F0.3 (the release
record cannot publish its own digest; its manifest entry is the
book file's digest, recomputed under F0.2).

## 3. Tallies, with provenance

**2F battery: 25 PASS / 0 FAIL / 2 NOT RUN**
(`run_battery_2f.py`, full runs on the final tree, 2026-12-29;
results artifact: operator bootstrap surface,
`battery-2f-results.json`). Sections: F0 manifest production +
qualifier-style verification (5); F1 integrated bring-up under
the one manifest (3); F2 the full §12 sequence + three-way
verification + settlement (3); F3 cross-component interruption
(6) — writer quiescent kill (head unchanged, evidence
verifies), floor-keeper kill (the probe grant is NOT anchored
while the floor is down — its own response:
`committed-unanchored`, the floor error named — and the residue
is disposed of in order at recovery), anchor-keeper kill (the
probe returns nothing at all; the writer dies with its channel;
the residue reconciles at recovery), custody kill (no
production while custody is down; completion after respawn),
codec kill (reaped, respawned, answering); F4 the stop lane at
both gates (2); F5 claimant exclusion + retained-output
continuation with zero new signings (1); F6 separation across
the assembly (2); F7 D2-T16 (3); F8 NOT RUN (2).

**Regressions, re-run on the final committed tree after the
last code change — every prior tally reproduced exactly:**
2A **75 / 0 / 0**; 2B **71 / 0 / 7**; 2C **82 / 0 / 4**;
2D **119 / 0 / 5**; 2E **29 / 0 / 2**. The NOT RUNs inside
those tallies are the same named deferrals as filed in their
own records, all of which 2D/2E/2F have since closed except
the two live-profile matters in §5.

**Battery development, disclosed.** The 2F battery's first
runs were not clean, and the failures divide honestly.
Battery-side defects found and fixed: F0.3's expected governing
digests were hand-copied constants with transcription errors
(the manifest itself was correct; the check now extracts the
published values from the release record's own tables); F0.4
selected the wrong entry of the three pinned wheels; the host
verifier's first head-coverage comparison did not allow for
the keeper's post-restart continuity record (a record at
event_seq 0 appended on keeper restart — coverage is a record
that chain-matches the anchored head, not necessarily the last
record); and F3.2/F3.3's first assertion terms ("the probe
grant never lands") misstated the designed invariant — the
system's own responses showed the designed behavior (nothing
is *anchored* while the covering service is down; committed
residue is disposed of in order at recovery, the DR2-F05 /
W7-T02 semantics), and the assertions now state that
invariant. One generator-side defect found and fixed:
`verify_tree` computed inventory paths against the repository
root instead of the tree root it was given, so a copied tree
could never verify; the fix is in the tool, and F7.1 exercises
both directions (clean copy verifies; substituted copy
refuses). No component-behavior defect was found by the 2F
battery.

## 4. D2-T mapping for 2F

- **D2-T16 (integrated candidate evidence; substitute a
  runtime dependency after manifest verification → refuse
  execution) — CLOSED.** (a) The candidate tree verifies
  against the filed manifest; substituting one file of
  candidate code (the authority writer) makes verification
  REFUSE and names the file; substituting a runtime
  dependency (the codec artifact's definitions) likewise
  refuses (F7.1). (b) The candidate's evidence is one bound
  whole: the integrated stack's exported evidence — genesis
  (bound to the stack's candidate-manifest digest), the event
  chain, the keeper's signed anchor records, the floor's
  coverage — verifies under a host-side verifier that trusts
  no component's report, and every artifact cross-references
  the same manifest identity and the same anchored positions
  (F7.2/F7.3).
- With T16 closed, **the D2-T series is complete**: every
  design test D2-T01…D2-T18 has been run and closed in the
  milestone that owned it (2B: T01–T10 forms; 2C: T09/T10
  lifecycle forms; 2D: T15, T17; 2E: T11, T12, T13, T14;
  2F: T16, and the integrated forms of the whole series).

## 5. Consolidated registers — re-derived against the final tree

### 5.1 NOT RUN, still standing (NOT closed by 2F)

- **§16.4 live testnet demonstration.** Outside the confined
  offline profile of the Stage 2 release; nothing in Stage 2
  submits to any ledger. A Stage 3 / live-profile matter.
- **Live-endpoint freshness qualification** (the COV-POL-23
  zero-lag rule against a live endpoint). The confined profile
  has no live endpoints; the obligation carried from GATE-0
  closure stands for Stage 3 / the live profile.

### 5.2 Divergences and limitations still standing

1. **Crypto substrate: OpenSSL, not pyca.** The addendum's
   named pin (pyca `cryptography`, pin-at-build) was resolved
   by 2D's recorded decision: the strict layer and every
   signature path run on OpenSSL 3.0.13 libcrypto EVP via
   ctypes; pyca `cryptography` 51.0.1 was obtained and NOT
   selected (neither substrate exposes the COV-ENV-16
   acceptance contract — the layer is Covenant code under
   DR4-F03 regardless; all 2A–2C evidence is bound to the
   OpenSSL identity; DR-01's minimal-dependency posture
   governs). The substrate identity is now the pin, and it is
   bound in the candidate manifest.
2. **Writer exclusivity is fcntl POSIX `lockf`, not the
   `flock` syscall** (flock is outside the seccomp allowlist;
   EPERM observed in-boundary) — 2B §5.1.
3. **Seccomp profile amendment:** the writer role's profile
   adds `pwrite64` at both filter stages (stacked filters take
   the most restrictive action) — 2B §5.2. The amended profile
   digest is bound in the candidate manifest.
4. **Dumpable-flag clear is post-exec** (the component shim),
   correcting 2A's pre-exec mechanism, which does not survive
   execve on this kernel (minimal reproduction in the 2C
   record) — 2C §5.1. Custody verifies the flag at startup and
   refuses to serve otherwise; the keepers carry the same
   effective clear.
5. **Boot-identity binding:** a component inside the boundary
   reads a different `/proc` boot_id than the launcher records
   host-side; the signer binds the launcher's delivered boot
   identity (the launcher's statement is the only comparable
   one) — 2E §2.
6. **Fixture 24's form:** the substituted configuration
   refuses at startup (under either digest), earlier than the
   fixture's literal production-gate staging — recorded as the
   stronger behavior — 2E §5.
7. **`policy.register` / `policy.evaluate` are a named
   extension** beyond DR-03's sixteen request classes: policy
   evaluation as the writer's recorded act, implemented as two
   added classes, flagged in the registry and here — 2D §5.1.
   A Stage 3 reviewer should treat the extension as ours to
   defend, not as design text.
8. **T1's live form:** the intent-integrity determination is
   implemented and unit-exercised; a live completion-time T1
   closure cannot arise without first defeating the store's
   own integrity controls, and none is claimed — 2C §5.4.
9. **PID-reuse epistemic limit:** in-boundary, a fully
   self-consistent fabricated attestation+record pair is
   indistinguishable; the launcher's append-only attestation
   log is the operator-side authority — 2E §5.
10. **Scaled storage budgets in exercise:** the shipped code
    defaults are the design defaults (512 MiB total / 32 MiB
    protected reserve); the batteries exercised the mechanism
    at scaled budgets — 2B §5.6.
11. **The one-operation ceiling stayed at one** through the
    whole build (SIGNER_BUSY in-process, PIPELINE_LIMIT at
    the writer); no raise was taken — 2B §5.13, 2E §5.
12. **The launcher runs from the root operator shell** (setuid
    process creation requires privilege); the
    `covenant-launcher` identity exists in the map and no
    component runs under it — 2A §5.3.
13. **Release-tree delivery is a tmpfs copy** with mode
    normalization (the workspace mount cannot be remounted
    read-only in this environment); content bytes are
    identical and the manifest hashes the source — 2A §5.5.
14. **Descriptor evidence is by fstat kinds**, not readlink
    target strings (EPERM in-boundary, EACCES from the shell)
    — 2A §5.4.
15. **Failure model is the process-kill class.** Power-loss
    behavior rests on fsync semantics (store
    synchronous=FULL, checked appends, directory fsyncs) and
    is not separately proven — every milestone record.
16. **The storage meter excludes the floor log** (operator
    surface; small, append-only, not a writer surface) —
    2B §5.9.
17. **Reconciliation revalidation scope:** substantive checks
    re-run against the anchored prefix plus reconciled
    residue; intake-time bindings are not re-checked (the
    original requests are not retained, by design of the
    event form) — 2B §5.8.
18. **No secret-memory erasure is claimed** for laboratory
    custody from ordinary Python code — 2C §5.5.
19. **Idempotence records a no-op event** (a replayed
    identical request receives its disposition as a recorded
    event with no state effect), and attempt bookkeeping is
    deliberately outside the intent state digest — 2C
    §5.6/§5.7.
20. **The writer is codec-free by design** (its R2
    recomputation is its own SHA-512Half over the presented
    R1; the codec validates independently in the tool and the
    codec component); COVREQ1 request construction is
    harness-side in the laboratory; the authoritative tip is
    the harness tip; strict verification costs ~0.7 s per
    operation at laboratory scale — 2D §5.2–§5.5.
21. **COV-SGN-07(b) is exercised in its signer-binding form**
    (an honest writer cannot record a non-recomputing
    commitment, so the digest-mismatch case has no writer-side
    staging) — 2E §5.
22. **Custody derivation labels:** the filed derivation
    strings are sentences with spaces and are recorded as a
    separate index field (`derivation_label`), custody labels
    being identifiers; no behavior depends on the distinction
    — 2E §5.
23. **Continuation splits into resume vs takeover** as a
    consequence of the writer's CONSUMPTION_EXISTS refusal —
    2E §1/§5.
24. **Codec tree byte delta:** the constructed codec tree is
    341,224 bytes against the feasibility study's 339,534 —
    the 1,690-byte difference is the authored initializer text
    (feasibility bytes were never filed; the construction rule
    is what is satisfied) — 2D record §1.
25. **Environment fact: the laboratory OS identities do not
    persist between sessions on this VM.** They were absent
    again at the start of the 2C, 2D, 2E, and 2F sessions and
    were re-provisioned idempotently each time by the repo's
    own `provision_lab.py` (no key material created by
    provisioning). UIDs vary between provisionings (the signer
    was uid 993 in the 2E session); the identity map binds by
    name. **Provisioning is part of candidate setup** — a
    qualifier reproducing this candidate on this VM must
    provision first, and the candidate manifest binds
    identities by name, never by number.
26. **2F's own forms:** the candidate manifest is
    deterministic (no timestamp — §1), a deliberate departure
    from the 2A harness manifest's shape; and §4.7's manifest
    verification at startup is realized as the operator-side
    pre-launch gate (`verify-tree`) plus the digest binding
    every component carries — components do not recompute the
    tree themselves (§1).

### 5.3 Superseded items (closed by later milestones; not standing)

- 2B's harness-actor claimant fencing → replaced by 2E's
  launcher-attested process exclusion (real form).
- 2C's `COVISS1` laboratory issuance payload → replaced by
  2D's full COV-ENV-10 envelope.
- 2C's approver stand-in on the issuance classes → replaced
  by 2D's approval tool.
- 2B's inert COVCFG1 form → replaced by 2E's full COVCFG1
  (D2-T11 closed).
- 2A's "identities created, UIDs 997–991" first-pass report →
  corrected on the record in the 2A record §5.1 itself.

## 6. Evidence index (the Stage 3 filing)

A qualifier can follow every claim in this record from these
artifacts, without builder assistance:

| Evidence | Artifact | Tally |
|---|---|---|
| 2A battery (boundary, keepers, bootstrap) | operator bootstrap surface `battery-2a-results.json`; record @ book `15b9f2e` | 75 PASS / 0 FAIL / 0 NOT RUN |
| 2B battery (writer, store, anchor) | `battery-2b-results.json`; record @ book `de7ca8b` | 71 / 0 / 7 |
| 2C battery (credentials, issuance, custody) | `battery-2c-results.json`; record @ book `e53397e` | 82 / 0 / 4 |
| 2D battery (codec, approval tool, strict layer) | `battery-2d-results.json`; record @ book `913a095` | 119 / 0 / 5 |
| 2E battery (signer) | run output as reported in the 2E record (no results file is written by that battery); record @ book `dc45e79` | 29 / 0 / 2 |
| 2F battery (integrated candidate, D2-T16) | `battery-2f-results.json`; this record | 25 / 0 / 2 |
| The candidate | covenant-framework @ `e89b6bc` (`realprofile/` + `CANDIDATE-MANIFEST-2F.json`) | manifest digest `1ec131af…d45b7` |
| The governing set | covspec-0.4.1 adoption @ book `8fc48ca`; design set @ `d7598cd` / `c2bba05` / `18ed162` / `76ddcd4`; release @ `5bb7e9c` | digests in §2 and in the manifest |

All batteries ran on this machine (root operator shell,
laboratory identities) against scratch stacks only; no
battery touches the real bootstrap surfaces beyond reading
the step-2 identity record, and none performs or simulates
step 4 on a real surface.

## 7. What Stage 3 still needs that 2F does not provide

- **A qualifier named by Mike, independent of the builder.**
  Stage 3 is independent qualification under its own separate
  authorization (HOLD). Nothing in this filing names one.
- **Mike's candidate-manifest approval (bootstrap step 4)** —
  required before any genesis records or initial continuity
  record may be established on the real surfaces, and before
  any signer exercise under D2-08 against the real run. The
  manifest awaiting that decision is the one in the header of
  this record, byte for byte.
- **The two live NOT RUNs of §5.1** (§16.4 live testnet
  demonstration; live-endpoint freshness qualification),
  which belong to a live profile Stage 2 never had.
- Per the release record's carried obligations, Stage 3
  examines the real enforcement mechanisms, not mocks; the
  codec-only construction must be reproduced by the qualifier
  with the complete applicable codec battery (the builder's
  reproduction is evidence, not qualification); and the
  xrpl-py 5.2.0-installed vs 5.2.2-pinned discrepancy remains
  visible until the qualification environment is pinned and
  verified (the candidate itself is built from the genuine
  5.2.2 wheel, digest-bound in the manifest).

## 8. Gate state after 2F — the release ends here

Stage 1 COMPLETE (specification covspec-0.4.1 adopted).
Stage 2 design CLEAR 13/13. Stage 2 implementation RELEASED
(confined offline profile) — **milestones 2A, 2B, 2C, 2D, 2E,
2F COMPLETE; the candidate and its evidence are filed for
Stage 3 consideration with this record, and under D2-S04 the
Stage 2 release ENDS at this filing.** No operational
maintenance or activation tail follows it; a post-filing
correction is a new candidate with a new manifest identity,
never a quiet edit. Stage 3 HOLD (separate authorization;
qualifier unnamed). Stage 4 NOT AUTHORIZED. Stage 5 NOT
AUTHORIZED (excluded). MCP authorizations NONE. Bootstrap
parked at step 4 — **Mike's candidate-manifest approval
remains the outstanding human act.**

*Filed by Alfred, 2026-12-29. Code:
`blood-grimoire/covenant-framework` @ `e89b6bc`. Candidate
manifest digest:
`1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`
(26,319 bytes filed). Battery results: operator bootstrap
surface, `battery-2f-results.json` (25 PASS / 0 FAIL / 2 NOT
RUN, run against the committed tree; full regression set
reproduced on the same tree).*
