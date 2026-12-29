# Covenant — Stage 3 Independent Qualification Package

**Date:** 2026-12-29
**Prepared by:** Alfred, at Mike Mingucci's instruction
(Blood Grimoire chat, 2026-12-29 12:29 PT): *"proceed to
the next step of astra's plan before tap through is
confirmed - conveyor belt style"*.
**Status of this package:** PREPARATION ONLY. Stage 3 has
**not** begun. Nothing in this package executes a
qualification, runs the §16.4 live demonstration, or
touches the live surfaces beyond reading their state.
**Qualifier named:** **Astra** — she authored the staged
plan this package follows and closed the Stage 2 design
(13/13). The naming takes effect when Mike carries the
accompanying courier to her; Mike may name another
qualifier instead, and if he does, this package serves
that qualifier unchanged. **Stage 3 begins on the
qualifier's acceptance and Mike's confirmation**, not on
this filing.
**Candidate:** the Stage 2 integrated candidate, pinned
by candidate manifest digest
`1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`,
approved by Mike (bootstrap step 4, book `cf2096a`), with
bootstrap COMPLETE steps 1–6 on the laboratory surfaces
(genesis record, book `d59f170`).

This package is written to be self-contained: a qualifier
can execute the proposed scope from these pages and the
two repositories alone, without builder assistance. Every
requirement is cited to its source record; nothing here
paraphrases a requirement into a weaker form.

---

## 1. The candidate

### 1.1 Identity

- **Manifest digest:**
  `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`
- **Filed form:** `CANDIDATE-MANIFEST-2F.json` at the root
  of **blood-grimoire/covenant-framework @ `e89b6bc`**
  (verified by ls-remote:
  `e89b6bca07ecb3a00e4dd0e7dd6f49bbe096cd25`) — **26,319
  bytes**, file sha256
  `7df17ba8a38d2d6b7ed5d01b3316cc3d130cd734b51999e5f05a6f8667793503`.
  The manifest digest is the SHA-256 of the canonical
  manifest without the digest field, per the established
  rule; the file hash differs from the manifest digest by
  that construction.
- **Run binding:** laboratory run
  `d9075f15721d4aac8b8d410f9ffb2f06`; anchor public
  identity
  `66bcc5c9be181cf385e7747b9b478dd8179ce98a6962f7479164578eaf76fbda`
  (key id
  `8d35ae1546d6d646130242280d3f83cd54ccce4ac13879b76ed176f1f09920ac`).
- **Scope of the tree:** `realprofile/` only (123 files).
  The Phase 1 baseline at `80eb806` is preserved
  IMMUTABLE (D2-S03) and is not part of the candidate.

### 1.2 Component inventory the manifest binds

Whole tree: **123 files**, tree digest
`d32378578b7c631f78ae212f9d8b07f85332c027192f0ac966bfca0d98871543`.
Digests below are the per-component tree digests from the
2F record (§2); the manifest itself carries the complete
per-file inventory (path + sha256 for all 123 files).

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
| tests (evidence tooling, not candidate runtime) | 7 | `c1ac2b303d6210d30fec2b3ca1d9923edacf73c1a60689bc18d391cfcc856d6d` |

**Pinned dependency identities** (all bound in the
manifest): Python 3.12.3 (`/usr/bin/python3`, sha256
`e50d468e8b0adfb05733f5b87b3cff34829c4a8c1aea50c865aa8bdfe4bb150f`);
SQLite **3.45.1** (library sha256
`c9126b7ce030c80b10fa44c282463e125e1072b49a962f225a82104ec2bad838`;
store schema digest
`87492432f1562ef760a3a94ccf84f0a8e9a2a750f059730320ef1a32f30a64ee`);
OpenSSL **3.0.13** (libcrypto.so.3 sha256
`6866ed711dab8927e1bf82bf1cd30e828bdfc34f3cc1e83b1c9eb01ce6c37d9a`
— the 2D-recorded substrate pin; see register item 1);
libseccomp sha256
`b4d9140a7797ccf3ac14f5d9d579b64f157111662940cb8330c632b11a8cea8e`;
the three pinned wheels behind the codec (xrpl-py 5.2.2
wheel sha256
`6f280e48d11a56b0789b95c5c5b1296232d6f2a1e6b6e0838afbfd5e6a53968b`,
353,060 bytes; base58; typing_extensions); the codec
construction record (construction-manifest sha256
`11ab6861db976f20ce17599e9eae41804d22c9f0904ca2ee764986b3ec59df1e`,
codec artifact tree digest
`7494f1c56eab5d7826b5d509e1ed9ed0a5633978b21cbc8bf82f73b7e6c67365`,
definitions sha256
`dbd5c60a3b0fffa6c88a71414c5a0e8225192c90161886fe552d70f17e8cf2ff`).
**Configuration + policy identities:** filed COVCFG1
digest `c47621c0…`; filed P-EX-3 policy digest
`2c7c66fd…`; signing-configuration *references* only (no
secret material appears in the manifest, per COV-EXE-01).
**Execution environment:** seccomp profile digest
`284ac355…`, launcher digest, namespace/IPC/environment
shape, the DR-02 persistence configuration, the recovery
identity.

**Governing specification set bound in the manifest:**
the frozen COVREV1 entry of covspec-0.4.1 (entry digest
`a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e`,
746 bytes, FROZEN at adoption @ book `8fc48ca`) plus
per-artifact digests of the five adopted specification
artifacts, the companion closure fixtures (40,114 bytes,
sha256
`2071bfb7013129b4c9a091d83890cd1bb81fea8a50233858dab64c426c45b99e`),
and the Stage 2 design set (design-review package @
`d7598cd`; addendum @ `c2bba05`; correction record @
`18ed162`; closure package @ `76ddcd4`; release record @
`5bb7e9c`).

### 1.3 How a qualifier verifies the candidate

The manifest is **deterministic** — it carries no
timestamp and no per-generation randomness (a deliberate
departure from the 2A harness form, recorded at 2F §5.2
item 26). The same committed tree + the same run binding
regenerate the same digest. The tool is
`realprofile/trustroots/candidate_manifest.py` in the
candidate tree (tool version `candidate-manifest-2f.1`,
tool sha256
`b37e5deba9a62ba2ce8894fe316f4d9b9601322b82ee72a47d7598b5bc99d18f`):

1. Clone blood-grimoire/covenant-framework at `e89b6bc`.
   On this VM, provision the laboratory identities first
   (the repo's own `provision_lab.py`; identities do not
   persist between sessions here and the manifest binds
   them **by name, never by number** — 2F §5.2 item 25).
2. **Regenerate:** `generate --run-id
   d9075f15721d4aac8b8d410f9ffb2f06 --anchor-pub
   66bcc5c9be181cf385e7747b9b478dd8179ce98a6962f7479164578eaf76fbda`
   — the printed `manifest_digest` must equal
   `1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`.
3. **Verify the filed manifest:** `verify --manifest
   CANDIDATE-MANIFEST-2F.json` — recomputes every bound
   value from the live tree, the live environment, and
   the book at origin/main; must end **VERIFY: OK**.
   Nothing is repaired by verify; a mismatch is reported
   as found.
4. **Verify a tree against the manifest:** `verify-tree
   --manifest CANDIDATE-MANIFEST-2F.json [--root <dir>]`
   — the operator-side §4.7 startup gate; refuses on any
   mismatch and names the file (exercised by D2-T16).

This exact path was run by the builder after the push
(VERIFY OK on every field) and again immediately before
the genesis execution (genesis record §2). Components
bind the manifest digest through their configuration and
the writer's genesis; they do not themselves recompute
the tree at startup — verification is operator-side,
before first run (2F §5.2 item 26). The qualifier should
treat that form as part of what is being qualified.

---

## 2. The evidence index

All batteries ran on this machine (root operator shell,
laboratory identities) against scratch stacks only. No
battery touched the real bootstrap surfaces beyond
reading the step-2 identity record, and none performed
or simulated step 4 on a real surface (2F §6).

| Evidence | Artifact | Tally |
|---|---|---|
| 2A battery (boundary, keepers, bootstrap) | operator bootstrap surface `battery-2a-results.json`; record @ book `15b9f2e` | 75 PASS / 0 FAIL / 0 NOT RUN |
| 2B battery (writer, store, anchor) | `battery-2b-results.json`; record @ book `de7ca8b` | 71 / 0 / 7 |
| 2C battery (credentials, issuance, custody) | `battery-2c-results.json`; record @ book `e53397e` | 82 / 0 / 4 |
| 2D battery (codec, approval tool, strict layer) | `battery-2d-results.json`; record @ book `913a095` | 119 / 0 / 5 |
| 2E battery (signer) | run output as reported in the 2E record (that battery writes no results file); record @ book `dc45e79` | 29 / 0 / 2 |
| 2F battery (integrated candidate, D2-T16) | `battery-2f-results.json`; record @ book `120726d` | 25 / 0 / 2 |
| The candidate | covenant-framework @ `e89b6bc` (`realprofile/` + `CANDIDATE-MANIFEST-2F.json`) | manifest digest `1ec131af…d45b7` |
| The governing set | covspec-0.4.1 adoption @ book `8fc48ca`; design set @ `d7598cd` / `c2bba05` / `18ed162` / `76ddcd4`; release @ `5bb7e9c` | digests in §1 and in the manifest |

The NOT RUNs inside the 2B–2E tallies are the named
deferrals filed in their own records; all were closed by
2D/2E/2F except the two live-profile matters in §4 of
this package. Regression tallies were re-run on the
final committed tree after the last code change and
reproduced exactly (2F §3).

**The integrated §12 reproduction (2F battery F2).** On
the integrated assembly — one scratch stack (launcher,
floor keeper, anchor keeper, writer, custody, codec,
approval tool, signer) configured by ONE manifest
generated by the candidate tool, proven to agree with
the filed candidate manifest on everything except the
run binding (F1.1) — the full offline §12 sequence ran
end-to-end and reproduced filed Closure Fixture 1
**byte-for-byte**, with three-way independent
verification (host strict layer, codec-component
decode, JS oracle decode + byte-identical re-encode).
The same battery exercised cross-component SIGKILL
interruption at the sequence's boundaries with DR2-F05
reconciliation (F3), the stop lane at both gates (F4),
launcher-attested claimant exclusion + COV-SGN-12
continuation with zero new signings (F5), and
synthetic-provider separation across the whole assembly
(F6). D2-T16 is CLOSED; the D2-T series D2-T01…D2-T18
is complete (2F §4).

**The genesis state on the laboratory surfaces**
(genesis record @ book `d59f170`, executed 2026-12-29
12:14 PT under Mike's approval and execution word):

- Genesis event chain digest:
  `3f57ba4540b2ec999d08401c946ce880a8f65f49e990e925034c061b1f744ee9`
  (the event binds the manifest digest, the COVREV1
  entry digest, the anchor public identity, the run id,
  and the release-record sha256
  `20b6e9ac585d78a3509a8ddaea46a5a7397204668366ca34d003d70923f26625`).
- Anchor head: anchor_seq 1, anchor_digest
  `e33300ce74f509a678730ea41aa9f11ad4e149119f26e07a1c8c2ee5e0c1b540`,
  prev = zero digest.
- Floor position: floor_seq 1, floor_digest
  `cec635fb9a1959afa1d1858ea76ade8977153f6283999f50bfd991c85a50dac6`,
  covering anchor_seq 1 — the floor advanced and synced
  before the keeper acknowledged.
- Surfaces: `/var/lib/covenant-lab/covenant-anchor/anchor/anchor.log`
  (437 bytes, sha256
  `ea937f6ab3a0a183a4497250bd832df4f6637b14311c2b6ff035421568687a04`,
  mode 0600, exactly 1 record, no torn tail);
  `/var/lib/covenant-lab/covenant-operator/floor/floor.log`
  (293 bytes, sha256
  `f00e06ad5a5f7be02af5d467f6c3762df4d6c2d280c80f832c8dc19857e3057e`,
  mode 0600, exactly 1 record, no torn tail);
  initial continuity record
  `/var/lib/covenant-lab/covenant-operator/bootstrap/continuity.json`
  (491 bytes, mode 0600, file sha256
  `6c9dfe57bc4691fad57ee0fb3872aedaa5f477aa2a9b5bfb3220a2f19afa1d10`),
  naming anchor_seq 1 / `e33300ce…b540` for the run,
  its basis citing the `cf2096a` approval and Mike's
  execution word; execution status beside it as
  `bootstrap-genesis.json` (1,512 bytes). The step-4-era
  `bootstrap-status.json` was deliberately not rewritten
  and is superseded — the genesis record §7 carries a
  note to this effect for the qualifier.
- Restart + reconciliation: a fresh keeper pair returned
  head unchanged at the genesis head, floor in exact
  agreement, covered 1, no duplicate genesis; both logs
  re-parsed host-side from disk, digests and the head
  signature verifying under the manifest-bound anchor
  identity.

**How a qualifier reads the genesis state back
independently:** re-parse both logs from disk (record
counts, torn bytes, per-record digests); verify the
head record's signature host-side under the
manifest-bound anchor public identity; read the floor
position and check it covers the head; read
`continuity.json` and check its named position against
both logs; spawn a fresh keeper pair and compare its
reported status against the on-disk state. None of this
requires trusting any component's report of itself.

---

## 3. The qualification scope proposed

### 3(a) Independent reproduction

The qualifier reproduces the candidate from the
committed tree and runs the §1.3 verification path
(regenerate → digest compare → `verify` → `verify-tree`)
in an environment the qualifier pins and verifies.
Carried obligations from the release record (@
`5bb7e9c`), restated without weakening:

- The codec-only construction (DR4-F01, option 1) must
  be **reproduced by the qualifier** with the complete
  applicable codec battery. The builder's reproduction
  is evidence, not qualification.
- The reported local xrpl-py version discrepancy
  (**5.2.0 installed vs 5.2.2 pinned**) remains visible
  until the qualification environment is pinned and
  verified. The candidate itself is built from the
  genuine 5.2.2 wheel, digest-bound in the manifest
  (§1.2); the qualification environment must state
  which it used and how it knew.

### 3(b) Independent re-run and the qualifier's own probes

The qualifier re-runs the batteries of §2 in the pinned
environment and, beyond re-running, exercises the
candidate with **its own probes against the real
enforcement mechanisms**. This is Astra's standard,
carried from her final closure review (@ `690db41`,
§6) and the release record's obligation list:

- *Stage 3 examines the real enforcement mechanisms;
  mocked process termination and simulated storage
  failures alone do not establish the guarantees, and
  the failure model actually tested is reported as
  such. A process termination test does not establish
  resistance to physical power loss.*
- The recovery basis must prove continuity through the
  **latest protected position**; agreement among stale
  continuity notes proves nothing.
- The launcher must identify the **exact process
  instance** (a process ID alone is insufficient) and
  establish that no surviving process or inherited
  channel can act on a previous claimant's permission.
- Operator documentation must state that **an emergency
  stop is not a recall mechanism** for an operation
  that already crossed the release boundary — the
  qualifier checks the documentation says it and that
  the mechanisms behave consistently with it.

Her six observations, carried into the existing test
groups at design closure, are the minimum probe set:

1. Interruption after durable floor advancement but
   before acknowledgment does not create duplicate
   authority (D2-T02/T03).
2. Multiple agreeing stale continuity notes cannot
   establish a current recovery position (D2-T04/T05).
3. Invalid floor history suspends authority
   (D2-T04/T05).
4. Process identity reuse or a surviving inherited
   channel cannot defeat claimant exclusion
   (D2-T07/T08).
5. A durable delivery attempt prevents a second
   attempt, even after claimant termination
   (D2-T07/T08).
6. Preserved issuance evidence cannot bypass
   decision-time credential checks (D2-T10).

The qualifier is not limited to these six; they are the
floor, not the ceiling. Probes run under the confined
offline profile on laboratory surfaces and scratch
stacks; any probe that would require a live surface is
out of scope (§4).

### 3(c) The standing register — 26 items for disposition

Re-derived against the final tree at 2F §5.2 and
reproduced here in full. For each item the qualifier
records one disposition: **accept-as-disclosed** /
**must-fix-before-any-live-step** /
**blocker-for-qualification**. Two items are named as
most needing the qualifier's ruling: **item 7**
(`policy.register` / `policy.evaluate`) and **item 1**
(the OpenSSL substrate pin). The builder defends
neither by default; both are the court's own recorded
choices, made under the release, and both are stated
in their records as the builder's to justify.

1. **Crypto substrate: OpenSSL, not pyca.** The
   addendum's named pin (pyca `cryptography`,
   pin-at-build) was resolved by 2D's recorded
   decision: the strict layer and every signature path
   run on OpenSSL 3.0.13 libcrypto EVP via ctypes; pyca
   `cryptography` 51.0.1 was obtained and NOT selected
   (neither substrate exposes the COV-ENV-16 acceptance
   contract — the layer is Covenant code under DR4-F03
   regardless; all 2A–2C evidence is bound to the
   OpenSSL identity; DR-01's minimal-dependency posture
   governs). The substrate identity is now the pin, and
   it is bound in the candidate manifest. — 2D record.
   **Named for the qualifier's ruling.**
2. **Writer exclusivity is fcntl POSIX `lockf`, not the
   `flock` syscall** (flock is outside the seccomp
   allowlist; EPERM observed in-boundary). — 2B §5.1.
3. **Seccomp profile amendment:** the writer role's
   profile adds `pwrite64` at both filter stages
   (stacked filters take the most restrictive action).
   The amended profile digest is bound in the candidate
   manifest. — 2B §5.2.
4. **Dumpable-flag clear is post-exec** (the component
   shim), correcting 2A's pre-exec mechanism, which
   does not survive execve on this kernel (minimal
   reproduction in the 2C record). Custody verifies the
   flag at startup and refuses to serve otherwise; the
   keepers carry the same effective clear. — 2C §5.1.
5. **Boot-identity binding:** a component inside the
   boundary reads a different `/proc` boot_id than the
   launcher records host-side; the signer binds the
   launcher's delivered boot identity (the launcher's
   statement is the only comparable one). — 2E §2.
6. **Fixture 24's form:** the substituted configuration
   refuses at startup (under either digest), earlier
   than the fixture's literal production-gate staging —
   recorded as the stronger behavior. — 2E §5.
7. **`policy.register` / `policy.evaluate` are a named
   extension** beyond DR-03's sixteen request classes:
   policy evaluation as the writer's recorded act,
   implemented as two added classes, flagged in the
   registry and in the 2D/2F records. Per the 2F
   record: a Stage 3 reviewer should treat the
   extension as ours to defend, not as design text.
   — 2D §5.1. **Named for the qualifier's ruling.**
8. **T1's live form:** the intent-integrity
   determination is implemented and unit-exercised; a
   live completion-time T1 closure cannot arise without
   first defeating the store's own integrity controls,
   and none is claimed. — 2C §5.4.
9. **PID-reuse epistemic limit:** in-boundary, a fully
   self-consistent fabricated attestation+record pair
   is indistinguishable; the launcher's append-only
   attestation log is the operator-side authority.
   — 2E §5.
10. **Scaled storage budgets in exercise:** the shipped
    code defaults are the design defaults (512 MiB
    total / 32 MiB protected reserve); the batteries
    exercised the mechanism at scaled budgets.
    — 2B §5.6.
11. **The one-operation ceiling stayed at one** through
    the whole build (SIGNER_BUSY in-process,
    PIPELINE_LIMIT at the writer); no raise was taken.
    — 2B §5.13, 2E §5.
12. **The launcher runs from the root operator shell**
    (setuid process creation requires privilege); the
    `covenant-launcher` identity exists in the map and
    no component runs under it. — 2A §5.3.
13. **Release-tree delivery is a tmpfs copy** with mode
    normalization (the workspace mount cannot be
    remounted read-only in this environment); content
    bytes are identical and the manifest hashes the
    source. — 2A §5.5.
14. **Descriptor evidence is by fstat kinds**, not
    readlink target strings (EPERM in-boundary, EACCES
    from the shell). — 2A §5.4.
15. **Failure model is the process-kill class.**
    Power-loss behavior rests on fsync semantics (store
    synchronous=FULL, checked appends, directory
    fsyncs) and is not separately proven. — every
    milestone record.
16. **The storage meter excludes the floor log**
    (operator surface; small, append-only, not a writer
    surface). — 2B §5.9.
17. **Reconciliation revalidation scope:** substantive
    checks re-run against the anchored prefix plus
    reconciled residue; intake-time bindings are not
    re-checked (the original requests are not retained,
    by design of the event form). — 2B §5.8.
18. **No secret-memory erasure is claimed** for
    laboratory custody from ordinary Python code.
    — 2C §5.5.
19. **Idempotence records a no-op event** (a replayed
    identical request receives its disposition as a
    recorded event with no state effect), and attempt
    bookkeeping is deliberately outside the intent
    state digest. — 2C §5.6/§5.7.
20. **The writer is codec-free by design** (its R2
    recomputation is its own SHA-512Half over the
    presented R1; the codec validates independently in
    the tool and the codec component); COVREQ1 request
    construction is harness-side in the laboratory; the
    authoritative tip is the harness tip; strict
    verification costs ~0.7 s per operation at
    laboratory scale. — 2D §5.2–§5.5.
21. **COV-SGN-07(b) is exercised in its signer-binding
    form** (an honest writer cannot record a
    non-recomputing commitment, so the digest-mismatch
    case has no writer-side staging). — 2E §5.
22. **Custody derivation labels:** the filed derivation
    strings are sentences with spaces and are recorded
    as a separate index field (`derivation_label`),
    custody labels being identifiers; no behavior
    depends on the distinction. — 2E §5.
23. **Continuation splits into resume vs takeover** as
    a consequence of the writer's CONSUMPTION_EXISTS
    refusal. — 2E §1/§5.
24. **Codec tree byte delta:** the constructed codec
    tree is 341,224 bytes against the feasibility
    study's 339,534 — the 1,690-byte difference is the
    authored initializer text (feasibility bytes were
    never filed; the construction rule is what is
    satisfied). — 2D record §1.
25. **Environment fact: the laboratory OS identities do
    not persist between sessions on this VM.** Absent
    again at the start of the 2C, 2D, 2E, and 2F
    sessions; re-provisioned idempotently each time by
    the repo's own `provision_lab.py` (no key material
    created by provisioning). UIDs vary between
    provisionings; the identity map binds by name.
    **Provisioning is part of candidate setup** — a
    qualifier reproducing this candidate on this VM
    must provision first, and the candidate manifest
    binds identities by name, never by number.
    — 2F §5.2 item 25.
26. **2F's own forms:** the candidate manifest is
    deterministic (no timestamp), a deliberate departure
    from the 2A harness manifest's shape; and §4.7's
    manifest verification at startup is realized as the
    operator-side pre-launch gate (`verify-tree`) plus
    the digest binding every component carries —
    components do not recompute the tree themselves.
    — 2F §1/§5.2 item 26.

**Superseded items** (closed by later milestones; not
standing; listed so the qualifier does not re-open them
as findings): 2B's harness-actor claimant fencing →
replaced by 2E's launcher-attested process exclusion
(real form); 2C's `COVISS1` laboratory issuance payload
→ replaced by 2D's full COV-ENV-10 envelope; 2C's
approver stand-in on the issuance classes → replaced
by 2D's approval tool; 2B's inert COVCFG1 form →
replaced by 2E's full COVCFG1 (D2-T11 closed); 2A's
"identities created, UIDs 997–991" first-pass report →
corrected on the record in the 2A record §5.1 itself.

### 3(d) The bootstrap/genesis state, examined as-found

The qualifier examines the §2 genesis state **as
found**: the on-disk logs, the floor, and the
continuity record exactly as the genesis execution
left them, read back by the independent path in §2 —
not re-created, not re-run. Any probe that would write
to the real surfaces beyond the candidate's own
governed operation is out of scope unless the
qualifier's terms, accepted by Mike, say otherwise.
The genesis record's §7 note stands: the parked-state
preconditions asserted by the 2A battery's real-surface
check (S6) no longer hold, by design of the execution,
and re-running `prepare()` against the real surfaces
must not be mistaken for the current state.

---

## 4. Expressly out of scope

The following are **not** part of Stage 3 as proposed,
and nothing in this package authorizes anyone to run
them:

- **The §16.4 live testnet demonstration.** Outside the
  confined offline profile of the Stage 2 release
  (2F §5.1); nothing in Stage 2 submitted to any
  ledger.
- **The live-endpoint freshness qualification** (the
  COV-POL-23 zero-lag rule against a live endpoint).
  The confined profile has no live endpoints; the
  obligation carried from GATE-0 closure stands open.

**What this package asks instead:** that the qualifier
**rule on the terms** under which each of the two
should run — the environment, the value caps, the
approval shape, and the evidence each must produce —
so that Mike can authorize each informed, as its own
separate decision. For the §16.4 demonstration, the
previously adopted starting point for those terms is
the §12 demo shape from the GATE-0 adoption (testnet;
native Payment; maximum 2 XRP per operation; 3 XRP
cumulative; single-use approval; delegation disabled).
The qualifier may adopt, tighten, or replace those
terms in her ruling; the ruling is advice to Mike, and
the authorization, if any, is his alone.

Also out of scope, without exception: any mainnet
activity of any kind; any deployment; any change to
MCP authorizations; any change to the adopted
specification bytes or the bound design records; any
modification of the Phase 1 baseline; stages 4 and 5
in any form.

---

## 5. What a Stage 3 verdict looks like

The verdict is delivered against the candidate **as
pinned** — manifest digest
`1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`
— and contains:

1. **Per-item dispositions** for all 26 register items
   of §3(c), each marked accept-as-disclosed,
   must-fix-before-any-live-step, or
   blocker-for-qualification, with reasons. Items 1
   and 7 carry an express ruling.
2. **Reproduction results:** the §3(a) regeneration
   and verification outcome, the codec construction
   reproduction with its battery, and the pinned
   qualification environment (including the resolution
   of the xrpl-py 5.2.0/5.2.2 discrepancy).
3. **Probe results:** the §3(b) re-runs and the
   qualifier's own probes, with the actual failure
   model tested reported as such.
4. **Genesis findings:** the §3(d) as-found examination
   of the bootstrap state.
5. **Terms rulings** for the two live items of §4.
6. **An overall qualification ruling** on the pinned
   candidate: qualified, qualified with named
   conditions, or not qualified — with the conditions,
   if any, stated as checkable facts, not intentions.

**The re-pin rule.** A qualification verdict binds the
candidate by its manifest digest. Any change to the
candidate's code or configuration produces a **new
candidate with a new manifest identity** — never a
quiet edit (release record, D2-S04 endpoint) — and
re-opens qualification of the changed component; a
verdict on digest `1ec131af…` says nothing about any
other digest. Corrections are filed as new records
against the new identity.

**What a verdict does not do.** Qualification, however
it rules, authorizes nothing live: Stage 4 (testnet
signing activation) and Stage 5 (mainnet operation)
remain NOT AUTHORIZED, each requiring Mike's separate
decision on its own terms, and the two live items of
§4 run only under the terms the qualifier sets **and**
Mike's separate authorization of each.

---

## 6. Authority chain

- **Stage 2 release** (Mike, 2026-12-28 20:56 PT;
  record @ book `5bb7e9c`): the confined offline
  implementation on DR-01's accepted text. Per D2-S04
  the release **ended when the candidate and its
  evidence were filed for Stage 3 consideration** (the
  2F filing, book `120726d`). It grants no Stage 3
  authority, and DR-01 itself records that Stage 3
  requires its own separate authorization. **This
  package is the request for that authorization.**
- **Candidate-manifest approval** (Mike, 2026-12-29
  11:49 PT; record @ book `cf2096a`): bootstrap step 4,
  against the verified manifest bytes. That record
  states expressly that it is not a Stage 3
  authorization.
- **Genesis execution** (Mike's word, 2026-12-29
  12:12 PT; record @ book `d59f170`): bootstrap steps
  5–6 on the laboratory surfaces. Bootstrap COMPLETE,
  steps 1–6. That record likewise performs no Stage 3
  work.
- **This preparation** (Mike's instruction, 2026-12-29
  12:29 PT, quoted in the header): preparation of the
  Stage 3 filing only — this package and its courier.

**Beginning of Stage 3.** Stage 3 begins when (i) Mike
carries the accompanying courier to the named
qualifier, (ii) the qualifier accepts the scope (or
Mike accepts the qualifier's amended scope), and (iii)
Mike confirms. Until all three, Stage 3 remains HOLD
and no qualification activity is authorized. The
qualifier named in this package is **Astra**; the
naming takes effect on Mike's carrying of the courier,
and Mike may name another qualifier instead.

## Gate state at this filing

- Stage 1 — specification adoption: **COMPLETE**
  (covspec-0.4.1 governing).
- Stage 2 — design: **CLEAR** (13/13).
- Stage 2 — offline implementation: **COMPLETE**
  (2A–2F); the release **ENDED** at the 2F filing.
- Bootstrap: **COMPLETE**, steps 1–6; the candidate
  stands on the laboratory surfaces under the approved
  manifest, in the confined offline profile.
- Stage 3 — independent qualification: **HOLD** —
  package prepared; authorization requested; qualifier
  named in the package (Astra, effective on Mike's
  carrying of the courier); not begun.
- Stage 4 — testnet signing activation: **NOT
  AUTHORIZED**.
- Stage 5 — mainnet operation: **NOT AUTHORIZED**
  (excluded).
- Additional MCP authorizations: **NONE**.
- NOT RUN, standing: §16.4 live testnet demonstration;
  live-endpoint freshness qualification (§4).

*Filed by Alfred, 2026-12-29. Sources: 2F record @ book
`120726d` (§§2–7); release record @ book `5bb7e9c`;
approval record @ book `cf2096a`; genesis record @ book
`d59f170`; Astra's final confined closure review @ book
`690db41`; governing set covspec-0.4.1 (COVREV1 entry
`a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e`).
Candidate: blood-grimoire/covenant-framework @ `e89b6bc`,
manifest digest
`1ec131afefa4b96cdf8908b812b06c56003686dd84ba74208f20f4e5946d45b7`.*
