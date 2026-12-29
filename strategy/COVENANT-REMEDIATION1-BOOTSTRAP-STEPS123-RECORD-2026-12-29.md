# Covenant — Remediation-1 Bootstrap: The Blocked Attempt and Fresh Steps 1–3

Date: 2026-12-29
Candidate tree: blood-grimoire/covenant-framework @ `a53cd43`
(unchanged throughout; only the run binding and the manifest change)

## §1 — The blocked attempt

Mike authorized the bootstrap of the remediation candidate in the
Blood Grimoire chat on 2026-12-29 at 14:06 PT ("Authorize the new
candidate's bootstrap — genesis on the persistent state root"). The
candidate manifest, CANDIDATE-MANIFEST-REMEDIATION-1.json, was
verified before any write: canonical digest
`d14854cd96a6cfb70839868bb4eea7d77c4ac8e3ab66e1dbbdb1d49b75bc4d1c`,
file SHA-256
`44ccd7e6b04b42537422930a93bf4591b12e0f746aa1cca4e56dde31aa8c5c2d`
— VERIFY: OK, exactly as approved by the remediation round's filing.

The worker then stopped, before writing any state. The
REMEDIATION-1 manifest carried forward the first candidate's run
binding: laboratory run `d9075f15721d4aac8b8d410f9ffb2f06`, anchor
public identity
`66bcc5c9be181cf385e7747b9b478dd8179ce98a6962f7479164578eaf76fbda`
(key id `8d35ae15…`). A genesis under that manifest must be signed
by that anchor identity's private key. That key existed in exactly
one file — the keeper's `anchor.key` inside its custody surface
under `/var/lib/covenant-lab/` — on this machine's ephemeral root
overlay, which did not persist (the same loss recorded for the
first candidate's genesis state). An exhaustive search of all 251
`anchor.key` files on the machine (the live surfaces plus every
battery scratch tree) found none that derives the manifest-bound
public key. The key is unrecoverable.

Executing "genesis" under any other key would have produced a head
record that does not verify under the approved manifest's bound
identity — a genesis for a different run and a different manifest,
wearing the approved candidate's name. The worker refused to
fabricate it. **No persistent state root was provisioned, no
identities were created, no genesis records were written, nothing
was submitted, and no book record was filed by the blocked
attempt.** A different run's state, created when the 2A battery
re-ran during the remediation round (run `a6a356da…`, parked at its
own step 4), pre-existed the attempt and was not touched.

## §2 — Mike's ruling and the fresh steps 1–3

Mike ruled in the Blood Grimoire chat on 2026-12-29 at 14:11 PT:

> "Run fresh bootstrap steps 1–3 for the new candidate — new run
> and anchor identity on the persistent root, new manifest for my
> approval"

Fresh steps 1–3 were executed the same day under the confined
offline profile (laboratory credentials only; nothing submitted;
nothing left the machine):

- **LAB_ROOT moved to persistent storage.**
  `realprofile/boundary/identities.py` moved LAB_ROOT from
  `/var/lib/covenant-lab` to `/home/hatch/covenant-lab` — the
  persistent home volume (`/home` itself and `/var/lib` sit on the
  ephemeral overlay; only `/home/hatch` persists). `/home/hatch`
  carries others-execute (mode 2771, traverse-only, no listing) so
  the role identities can reach their surfaces; each identity's
  state directory beneath the root is mode 0700, owned by that
  identity alone. The move is committed in covenant-framework as
  `0656501`, on top of `a53cd43`. **It is the only tree difference
  from `a53cd43` in the new manifest's tree** — the remediation
  candidate code is otherwise byte-identical, and the move was
  unavoidable: a manifest binding `/var/lib` in its tree could
  never have a genesis executed under it on persistent state. The
  forward rule is recorded in `provision_lab.py`'s docstring and
  above `LAB_ROOT` in `identities.py`: candidate state is never
  provisioned under `/var/lib` again.
- **Provisioning.** The repo's idempotent `provision_lab` was run
  at the new root: all nine laboratory identities present, state
  directories created, no prior state at the root.
- **New anchor identity (steps 1–2, the repo's own
  `bootstrap.prepare()` driver).** Created inside the keeper's
  custody surface: `anchor.key` (32 bytes, mode 0600, owned by
  `covenant-anchor`) at
  `/home/hatch/covenant-lab/covenant-anchor/anchor/anchor.key` —
  never read, never copied, never in any report.
  - Anchor public identity:
    `e17a889f02a63adbca525af6f0912113895e896236f0d6e990f02906461ed3a0`
  - Key id:
    `ed8f3d4ec9f6d250aa109c2da7cbf54a7dd07a2f3cd03d7ea67e493115cc9414`
- **New laboratory run:** `617c68aa1734448a982b42c5f6462854`
  (identity record on the operator surface, established
  2026-12-29T22:14:33Z).
- **New candidate manifest (step 3).**
  `CANDIDATE-MANIFEST-REMEDIATION-2.json` — 26,451 bytes, file
  SHA-256
  `c42f205ed9a3497484cb45611abde1f0acb5fa3084b4baa07c5222fe583a2c8e`,
  canonical manifest digest
  `39313ec791ec26c09ddde99594909981641dfb185c0de28ba9cea0a798ed9fab`
  — committed and pushed in covenant-framework as `6280960`.
  Verify over the committed tree: all three checks OK —
  **VERIFY: OK** (digest recomputes from the filed bytes; whole
  manifest regenerates identically from the committed tree + run
  binding; component tree digests recompute).
- **Parked at step 4, as ordered.** The operator surface reads
  `AWAITING APPROVAL (bootstrap step 4)`. A filesystem sweep
  confirms zero genesis artifacts on the new root: no `anchor.log`,
  no `floor.log`, no `continuity.json`, and no `approval.json`
  anywhere. No approval was fabricated; no genesis was executed.

## §3 — Postscript

Mike approved the REMEDIATION-2 manifest and authorized steps 5–6
in the Blood Grimoire chat on 2026-12-29 at 14:25 PT ("Approve
manifest 39313ec7… as stated above and execute steps 5–6 — genesis
on the persistent root", given against the full digest as stated).
Genesis was executed the same day; it is recorded in
`strategy/COVENANT-REMEDIATION2-GENESIS-RECORD-2026-12-29.md`.

Standing state at this record's filing: the re-qualification
submission @ book `69fabc6` and the courier @ book `20ba50f` carry
the superseded manifest digest `d14854cd…`; they are corrected by
the addendum
(`strategy/COVENANT-STAGE3-REQUALIFICATION-ADDENDUM-2026-12-29.md`)
and the corrected courier
(`strategy/COURIER-ASTRA-COVENANT-STAGE3-REQUALIFICATION-CORRECTED-2026-12-29.md`).
Stage 3 remains BLOCKED, NOT QUALIFIED until the qualifier rules on
the new candidate. Stages 4–5 NOT AUTHORIZED. MCP authorizations
NONE.
