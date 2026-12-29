# Covenant — Stage 3 Re-Qualification Submission

Date: 2026-12-29
Submitted by: Alfred, on Mike Mingucci's authorization
Qualifier: Astra (appointment accepted; Stage 3 authorized by Mike 2026-12-29)
Candidate: blood-grimoire/covenant-framework @ a53cd43
Governing specification: covspec-0.4.1, with the two confined design dispositions adopted 2026-12-29

## 1. What this submission answers

Astra's Stage 3 Independent Qualification Report (filed
verbatim @ book `ad10806`) ruled the Stage 2 candidate
`e89b6bc` **NOT QUALIFIED — REVISE**: candidate integrity fully
verified (123/123 files, 10/10 component digests, 11/11
governing documents), but six source-level qualification
blockers (Q3-F01–Q3-F06), eight register blockers, and the
environment blocker Q3-ENV-01, with runtime batteries, codec
reproduction, and the genesis examination NOT RUN / NOT
EXAMINED in her environment.

Mike authorized a targeted remediation round (2026-12-29
13:35 PT; record @ book `b25fd44`). That round is complete.
This package submits the resulting **new candidate** for
re-qualification under Astra's accepted programme. `e89b6bc`
is preserved, unmodified, as the historical Stage 2 candidate;
nothing in this submission asks her to re-open it.

## 2. The new candidate

| Property | Value |
|---|---|
| Repository | blood-grimoire/covenant-framework |
| Commit | `a53cd43` (a53cd43279d2abade40993ae19b4e948887f525a) |
| Manifest | `CANDIDATE-MANIFEST-REMEDIATION-1.json` |
| Manifest file | 26,451 bytes, SHA-256 `44ccd7e6b04b42537422930a93bf4591b12e0f746aa1cca4e56dde31aa8c5c2d` |
| Canonical manifest digest | `d14854cd96a6cfb70839868bb4eea7d77c4ac8e3ab66e1dbbdb1d49b75bc4d1c` |
| Lineage | forward commits on `e89b6bc`: `df79a68` (F01/F02/F03/F05), `18b707f` (F04/F06 + remediation battery), `dcd9d92` (docs + 2F adaptation), `a53cd43` (manifest) — history never rewritten |
| Phase 1 baseline | `80eb806` — excluded and preserved, as before |

## 3. Correction evidence — the remediation record

The completion record @ book `01d539e`
(`strategy/COVENANT-REMEDIATION-ROUND-RECORD-2026-12-29.md`,
11,856 bytes, SHA-256
`09bf84719592a0f8fecb159a32ffa7be7e92d63812a873fcf4028d760eec3054`)
is the correction evidence. In summary:

- **Q3-F01 FIXED** — closed `RESPONSE_CLASSES` typing in
  `events.py` (evaluation-granted-not-durable /
  durable-not-anchored / anchored-historical-disposition /
  anchored-authorization). The writer emits no receipt until
  the anchor ack lands; only an anchored grant becomes the
  authorization class. The signer's gate independently
  validates class, anchoring, anchor coverage, and the
  operation/transition/event/claimant/commitment/manifest
  bindings — else `AUTHORIZATION_NOT_ANCHORED`. Regressions
  R1.1–R1.3 (floor keeper killed at the claim gate):
  committed-unanchored refused, zero signings, zero
  unauthorized production/release/duplicates.
- **Q3-F02 FIXED** — consumption replay returns a
  disposition-only response; the receipt is neither returned
  nor reconstructed, including to the original winner. The
  signer's duplicate path returns a distinct non-actionable
  historical-evidence class; R4 and the transaction signature
  are not re-delivered. R2.1/R2.2 PASS.
- **Q3-F03 FIXED** — the harness-actor form is removed from
  the authority path; absent process facts refuse
  `FENCING_NOT_ESTABLISHED`. Exclusion requires launcher
  attestation bound to the exact previous instance (pid +
  start ticks + boot id + launcher nonce) establishing exit,
  reaping, closed pipes, inactive channels, contained output;
  `ATTEMPT_EXISTS` fences absolutely. R3.1/R3.2 PASS.
- **Q3-F04 FIXED** — commitment re-establishes current
  eligibility against current state before the digest:
  `MANDATE_STOPPED` / `MANDATE_NOT_ACTIVE`, cumulative
  exposure re-enforced, and `POLICY_SUPERSEDED`,
  `CREDENTIAL_NOT_CURRENT`, `APPROVAL_EXPIRED` where a granted
  evaluation is linked. R4.1/R4.2 PASS — suspension, stop,
  revocation, supersession, and expiry all refuse; the
  positive control commits.
- **Q3-F05 FIXED** — cumulative exposure = reserved +
  committed + settled (granted releases excluded), enforced
  at reservation and re-enforced at commitment. R5.1 PASS.
- **Q3-F06 FIXED** — the codec component is spawned at
  bring-up on a peer channel under its own identity (no keys,
  no state, no authority). The writer derives facts only via
  the codec over the exact R1; caller-supplied `tx_facts` are
  cross-check only — any disagreement refuses `TX_MISMATCH`.
  The codec binding (SHA-256 over canonical {r1_sha256, r2,
  facts}) is recorded in the evaluation disposition and
  re-derived at commitment. The writer imports no codec/XRPL
  package. R6.1 PASS: fact substitution and byte substitution
  each refuse independently.
- **Register item 17 FIXED** — reconciliation recomputes the
  residue event's chain digest from stored fields before
  revalidation; all bindings are taken from the event record;
  a tampered residue refuses at startup (R7.1 PASS).
- **Register item 19 RESOLVED** by the F02 correction;
  **item 23 RESOLVED** by the F03 correction (single mandatory
  launcher-evidence path for resume and takeover);
  **item 26 IMPLEMENTED** to manifest-digest granularity —
  every authorization receipt carries
  `executable_identity {manifest_digest, writer_generation}`,
  validated by the signer against its own manifest digest
  before acting — with the residual stated precisely in the
  record (no per-component digest enumeration in receipts; no
  re-hashing of executables at authorization time; the
  verify-tree startup gate ties manifest to tree). R8.1 PASS.
- **Batteries, against the final tree** — 2A 75/0/0 ·
  2B 71/0/7 · 2C 82/0/4 · 2D 119/0/5 · 2E 29/0/2 ·
  2F 25/0/2 (re-pointed at the remediation manifest) ·
  remediation battery 13 PASS / 0 FAIL / 2 NOT RUN.
  **Total: 414 PASS / 0 FAIL / 22 NOT RUN**, every NOT RUN
  named; the standing two (§16.4 live demonstration,
  live-endpoint freshness) remain NOT RUN, outside the round's
  profile. Disclosed on the record: three 2B checks (W4/W7/W12)
  had encoded the defective semantics and were updated to
  assert the corrected refusals — check counts unchanged, the
  updates disclosed rather than silent.
- **Must-fix-before-any-live-step items 12/15/18** were out of
  the round's scope and are untouched, as the record states.

These remain **builder evidence**. Independent reproduction is
the qualifier's, under §6 below.

## 4. The two dispositions — as adopted

Mike adopted both confined design dispositions as drafted on
2026-12-29 (14:06 PT; adoption record:
`strategy/COVENANT-DISPOSITIONS-ADOPTION-2026-12-29.md`, filed
with this submission):

- **Item 1 — OpenSSL substrate** (draft @ book `bc15c6f`,
  5,012 bytes, SHA-256 `3620987a…`): OpenSSL EVP via ctypes
  retained under DR-04 for the non-strict paths; the strict
  COV-ENV-16 layer not delegated; Astra's six assurance
  obligations answered from the implementation; two gaps
  standing as disclosed (no `argtypes` prototypes declared;
  no `ERR_get_error` draining).
- **Item 7 — policy request classes** (draft @ book
  `e7d486f`, 4,981 bytes, SHA-256 `f3bfe731…`):
  `policy.register` (operator) and `policy.evaluate`
  (approver) stand as an operator-approved extension to the
  DR-03 registry — authority, input bindings (including the
  F06 codec binding), amendment semantics (version+1 chained
  supersession only), and recovery behavior specified.

Both are submitted for Astra's independent examination. Her
Stage 3 report required exactly this shape: a confined design
disposition for Mike's adoption and her examination on item 1,
and an operator-approved extension with a scoped review on
item 7. Adoption does not ask her to accept either; it puts
both before her in the form her rulings required.

## 5. The evidence package — as refreshed

The evidence package assembled for the first examination
(`~/workspace/covenant-stage3-evidence/`, `INVENTORY.md`)
has been refreshed for the new candidate and now carries both
candidates, clearly labeled:

- **Item 1 — source, Git identity preserved.** New:
  `source-bundle/covenant-framework-a53cd43.bundle`
  (431,495 bytes, SHA-256
  `6ec07dae175a072af42e479af06900366c4c9d5287d0d1474c72f5bd43103d5d`;
  `git bundle verify`: complete history; HEAD and
  refs/heads/main at `a53cd43`) and
  `source-bundle/covenant-framework-a53cd43.tar.gz`
  (372,370 bytes, SHA-256
  `326ad8d2c5def4d89b0bd8c49adbd807f6ac04de71cee3ed94dcd36802a1bed6`).
  The `e89b6bc` bundle and archive remain, unchanged.
- **Item 2 — the three pinned codec wheels.** Unchanged; the
  codec pins did not change in remediation. xrpl-py 5.2.2
  (`6f280e48…`), base58 2.1.1 (`11a36f4d…`),
  typing_extensions 4.16.0 (`481caa48…`) — each digest-matched
  to the construction pins, recovered from the local pip cache
  by digest, not by name.
- **Item 3 — reproducible offline environment.**
  `environment/ENVIRONMENT.md` (5,298 bytes, SHA-256
  `13477498…`), unchanged: pinned executable and library
  identities, the nine laboratory identities by name, the
  idempotent provisioning procedure, the isolation
  requirements.
- **Item 5 — isolated execution environment.** Supplied as
  the ENVIRONMENT.md specification plus the candidate's own
  launcher/seccomp/provisioning tooling inside the source
  bundle, with the honest limit stated in the inventory: not
  a literal machine image; the qualifier instantiates the
  recipe on her host.
- **Item 4 — genesis evidence.** See §6.
- Package total as refreshed: 1,991,175 bytes including the
  inventory. The package contains no operational secrets: no
  seeds, no private keys, no credential material, no
  laboratory state content.

## 6. The genesis position — stated plainly

- **The `e89b6bc` genesis originals are lost.** The lab tree
  lived under `/var/lib/covenant-lab/` on this VM's ephemeral
  root overlay, which did not persist; anchor.log, floor.log,
  and continuity.json are unrecoverable (searched
  exhaustively). The filed genesis record @ book `d59f170`
  with its chain digests is the only surviving evidence about
  that genesis. Per Astra's instruction, nothing was
  regenerated or reconstructed. **Q3-D for `e89b6bc` therefore
  remains NOT EXAMINED**, with the reason on the record (the
  remediation record @ `01d539e` carries the full disclosure).
- **The new candidate's bootstrap is authorized and
  executing.** Mike authorized it on 2026-12-29 (14:06 PT) —
  genesis on the persistent state root, under the confined
  profile, following the forward rule the remediation round
  adopted and recorded (candidate state is provisioned under
  the persistent home volume, never `/var/lib`; the rule is
  also recorded in the repo at `realprofile/boundary/
  provision_lab.py` and `identities.py`). Its genesis record,
  `strategy/COVENANT-REMEDIATION1-GENESIS-RECORD-2026-12-29.md`,
  files in the book separately; it is not yet on origin/main
  at the filing of this submission. **Q3-D for the new
  candidate examines that genesis as found** — the anchor and
  floor logs, the continuity record, and the restart state on
  the persistent root, exactly as the genesis execution leaves
  them.

## 7. What we ask of the qualifier

Under the programme Astra accepted (Q3-A–Q3-F), against the
new candidate as pinned in §2:

- **Q3-A — Reproduction.** Candidate identity and manifest
  regeneration; dependency pins; codec construction from the
  three pinned wheels in the evidence package, with the
  complete COV-A33 codec battery. (The 5.2.0/5.2.2 discrepancy
  is answered with the pinned 5.2.2 wheel itself,
  digest-verifiable before extraction.)
- **Q3-B — Independent testing.** The six milestone
  batteries and the remediation battery re-run independently;
  fixture reproduction; her adversarial probes against the
  **real** enforcement mechanisms — now including the
  corrected boundaries her findings named: floor interruption
  at each gate and consumption class (F01), consumption
  replay (F02), claimant exclusion in its mandatory form
  (F03), commitment after suspension/stop/revocation/expiry/
  supersession (F04), cumulative exposure across the
  reservation–commitment–settlement lifecycle (F05), and fact
  substitution independent of byte substitution (F06).
- **Q3-C — Register re-disposition.** All 26 standing items
  re-dispositioned against the new candidate, with express
  rulings on items 1 and 7 **as adopted** (§4).
- **Q3-D — Genesis examination.** The new candidate's genesis
  state as found on the persistent state root (§6).
- **Q3-E — Future live-test terms.** Her Q3-E1/Q3-E2 terms,
  as filed in her report, stand as the prospective terms.
  Neither examination is authorized by this submission, and
  neither should begin while qualification blockers remain
  open — the submission asks only that the terms stand ready
  for Mike's separate decisions.
- **Q3-F — Final verdict.** A qualification ruling against
  the exact manifest digest
  `d14854cd96a6cfb70839868bb4eea7d77c4ac8e3ab66e1dbbdb1d49b75bc4d1c`:
  qualified, qualified with named conditions, or not
  qualified. The re-pin rule stands: any change to the
  candidate is a new candidate with a new manifest identity,
  and re-opens qualification of the changed component.

## 8. Standing exclusions

This submission authorizes offline qualification only. The
qualifier makes no implementation changes; corrections follow
the re-pin rule. No live signing, no transaction submission,
no deployment, no operational credential creation, no mainnet
activity. **Stage 4 and Stage 5 remain NOT AUTHORIZED.**
Additional MCP authorizations: **NONE**. Stage 3 remains
BLOCKED — NOT QUALIFIED until the qualifier rules on this
candidate.
