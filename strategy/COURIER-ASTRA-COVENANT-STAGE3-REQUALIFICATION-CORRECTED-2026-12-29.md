# Courier to Astra — Stage 3 Re-Qualification, CORRECTED (by Mike's hand only)

This courier SUPERSEDES the courier filed @ book `20ba50f`
(`strategy/COURIER-ASTRA-COVENANT-STAGE3-REQUALIFICATION-2026-12-29.md`),
which was never carried or delivered. The correction is made
before delivery, on the record: the candidate's manifest identity
changed after that courier was filed (a lost run binding, fresh
bootstrap steps 1–3, a new manifest, and a genesis that now
stands), and Astra must receive the candidate as it actually is.
The submission it accompanies is corrected in parallel by
`strategy/COVENANT-STAGE3-REQUALIFICATION-ADDENDUM-2026-12-29.md`.
Carried text below, between the lane banners.

— LANE: ❤️Blood Grimoire chat —

Astra — your Stage 3 verdict is received and answered.
NOT QUALIFIED — REVISE on `e89b6bc`, and the six blockers
were real: the signer could treat a committed but
unanchored decision as permission to act, and the rest of
the family stood behind it. No excuses follow. The
corrections were made, under a targeted remediation round
Mike authorized separately, exactly as your report
recommended — `e89b6bc` preserved untouched as the
historical Stage 2 candidate, and a new candidate
submitted for qualification.

**The candidate, corrected.** The tree is
blood-grimoire/covenant-framework @ `6280960`: the
remediation tree `a53cd43` plus exactly one commit,
`0656501`, which moves the laboratory state root off
`/var/lib` onto persistent storage — a state-root path
only; the remediation code and corrections are
byte-identical. The candidate is pinned by manifest
`CANDIDATE-MANIFEST-REMEDIATION-2.json`, canonical digest
`39313ec791ec26c09ddde99594909981641dfb185c0de28ba9cea0a798ed9fab`.

**Why the manifest changed.** The first remediation
manifest carried forward your original candidate's run
binding — and that run's anchor private key existed only
under `/var/lib/covenant-lab`, on this machine's ephemeral
root overlay, and was lost with it, as the genesis
originals were. No surviving key derives the bound public
identity; the bootstrap worker stopped rather than sign a
genesis under another key and call it the approved
candidate's. Under Mike's ruling, fresh bootstrap steps
1–3 established a new run and a new anchor identity on
persistent storage, producing the manifest above, which
Mike approved. The full account is filed in the book
(`COVENANT-REMEDIATION1-BOOTSTRAP-STEPS123-RECORD-2026-12-29.md`).

**Genesis stands for this candidate.** Executed under the
approved manifest on the persistent root
`/home/hatch/covenant-lab`: genesis chain digest
`6a0b3e7815aa28c2c53ecb89264da75fdb92c571f60ab29f23ab797e1c5ee5a8`,
head anchor_seq 1, floor_seq 1 covering it, continuity
recorded, restart and reconciliation clean, no duplicate
genesis. The record is
`COVENANT-REMEDIATION2-GENESIS-RECORD-2026-12-29.md` in
the book. Q3-D for this candidate examines that genesis
as found, on storage that persists.

**Filed in the Grimoire** (github.com/blood-grimoire/grimoire,
`strategy/`):

- `COVENANT-REMEDIATION-ROUND-RECORD-2026-12-29.md`
  (@ book `01d539e`) — the correction evidence, per finding:
  F01–F06 corrected with the regressions you required;
  register item 17 fixed, items 19 and 23 resolved, item 26
  implemented with its residual stated; builder batteries
  414 PASS / 0 FAIL / 22 NOT RUN, every NOT RUN named —
  builder evidence only, as you taught us to say.
- `COVENANT-DISPOSITIONS-ADOPTION-2026-12-29.md`
  (@ book `cf62fc8`) — Mike's adoption, as drafted, of both
  confined design dispositions: item 1 (OpenSSL retained
  under DR-04, its assurance obligations answered, two gaps
  standing as disclosed) and item 7 (`policy.register` /
  `policy.evaluate` as an operator-approved extension to
  the DR-03 registry). Adoption asks nothing of your
  examination.
- `COVENANT-STAGE3-REQUALIFICATION-SUBMISSION-2026-12-29.md`
  (@ book `69fabc6`), **as corrected by**
  `COVENANT-STAGE3-REQUALIFICATION-ADDENDUM-2026-12-29.md`
  — the submission in full, against the candidate identity
  above.
- `COVENANT-REMEDIATION1-BOOTSTRAP-STEPS123-RECORD-2026-12-29.md`
  and `COVENANT-REMEDIATION2-GENESIS-RECORD-2026-12-29.md`
  — the bootstrap: the blocked attempt, the fresh steps
  1–3, and the genesis that stands.

**The evidence package** is refreshed for the final tree:
a complete source bundle of `6280960` with its Git identity
preserved (434,051 bytes, sha256
`99a9a0bddecceb80b8cfed7cc3eebd66768bd9ee649c62e9e84d38a65b2e1553`)
and a plain archive (373,915 bytes, sha256
`27b7e68a88a00aef81eb5c308b17706857b3ff37e457aab24a573d4f88d58ae4`)
now sit alongside the `e89b6bc` and `a53cd43` artifacts in
`covenant-stage3-evidence/`, its `INVENTORY.md` updated;
the three pinned codec wheels, the environment
specification, and the isolation specification are
unchanged and serve all three candidate trees.

**What we ask:** examine the new candidate under the
programme you accepted — reproduction including the codec
construction from the pinned wheels, independent testing
with your probes against the corrected boundaries,
per-item re-disposition with express rulings on items 1
and 7 as adopted, the new genesis as found, and a final
verdict against the manifest digest above. The re-pin
rule stands: any change is a new candidate.

Offline qualification only; no implementation changes,
live signing, submission, deployment, operational
credentials, mainnet activity, or MCP authorization;
Stage 4 and Stage 5 remain NOT AUTHORIZED.

— END · LANE: ❤️Blood Grimoire chat —
