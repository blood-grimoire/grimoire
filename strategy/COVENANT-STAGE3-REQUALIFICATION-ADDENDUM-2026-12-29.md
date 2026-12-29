# Covenant — Stage 3 Re-Qualification Submission: Addendum

Date: 2026-12-29
Corrects: `strategy/COVENANT-STAGE3-REQUALIFICATION-SUBMISSION-2026-12-29.md`
@ book `69fabc6`

The submission stands except as corrected below. The corrections
are chronology, not edits: the submission was filed before the
events recorded here, and its text is unchanged.

## (a) Candidate manifest identity — SUPERSEDED

- **Was:** CANDIDATE-MANIFEST-REMEDIATION-1.json, canonical digest
  `d14854cd96a6cfb70839868bb4eea7d77c4ac8e3ab66e1dbbdb1d49b75bc4d1c`,
  candidate tree @ `a53cd43`.
- **Is:** CANDIDATE-MANIFEST-REMEDIATION-2.json, canonical digest
  `39313ec791ec26c09ddde99594909981641dfb185c0de28ba9cea0a798ed9fab`
  (26,451 bytes, file SHA-256
  `c42f205ed9a3497484cb45611abde1f0acb5fa3084b4baa07c5222fe583a2c8e`),
  covenant-framework @ `6280960`.

The tree difference from `a53cd43` is exactly one commit,
`0656501`: the LAB_ROOT move (`/var/lib/covenant-lab` →
`/home/hatch/covenant-lab`, state-root path only). The remediation
code is byte-identical.

The reason, in full: the REMEDIATION-1 manifest carried forward the
first candidate's run binding (run `d9075f15…`, anchor identity
`66bcc5c9…`), whose anchor private key existed only under
`/var/lib/covenant-lab` on this machine's ephemeral root overlay
and was lost with it; an exhaustive search found no surviving key
deriving the bound public identity, and the bootstrap worker
stopped rather than fabricate a genesis under another key. Under
Mike's ruling of 2026-12-29 (14:11 PT), fresh bootstrap steps 1–3
established a new run (`617c68aa1734448a982b42c5f6462854`) and a new
anchor identity (`e17a889f…`) on the persistent root and produced
the REMEDIATION-2 manifest; Mike approved that manifest and
authorized steps 5–6 on 2026-12-29 (14:25 PT). The full account is
in `strategy/COVENANT-REMEDIATION1-BOOTSTRAP-STEPS123-RECORD-2026-12-29.md`.

## (b) Genesis — STANDS for this candidate

The submission stated the new candidate's bootstrap as authorized
and executing, its genesis record to file separately. It now
stands: genesis executed 2026-12-29 on the persistent root, chain
digest
`6a0b3e7815aa28c2c53ecb89264da75fdb92c571f60ab29f23ab797e1c5ee5a8`,
head anchor_seq 1 / anchor_digest `430bb038…`, floor_seq 1,
restart + reconciliation clean, no duplicate genesis. Record:
`strategy/COVENANT-REMEDIATION2-GENESIS-RECORD-2026-12-29.md`.
Q3-D examines this genesis as found on the persistent root at
`/home/hatch/covenant-lab`.

## (c) Evidence package — refreshed for the final tree

`~/workspace/covenant-stage3-evidence/` now carries the final
candidate tree alongside the earlier candidates':

| File | Bytes | SHA-256 |
|---|---|---|
| source-bundle/covenant-framework-6280960.bundle | 434,051 | `99a9a0bddecceb80b8cfed7cc3eebd66768bd9ee649c62e9e84d38a65b2e1553` |
| source-bundle/covenant-framework-6280960.tar.gz | 373,915 | `27b7e68a88a00aef81eb5c308b17706857b3ff37e457aab24a573d4f88d58ae4` |

`INVENTORY.md` is updated (a Refresh 2 section carries the
REMEDIATION-2 candidate; the stated package total is corrected to
the actual file sum, 2,801,653 bytes). The three pinned codec
wheels, the environment specification, and the isolation
specification are unchanged and serve all three candidate trees.
The e89b6bc genesis originals remain absent, as recorded; nothing
was regenerated.

## (d) Everything else stands

The remediation round record @ book `01d539e` (per-finding
corrections F01–F06, register items 17/19/23/26, batteries
414 PASS / 0 FAIL / 22 NOT RUN with every NOT RUN named and the
W4/W7/W12 disclosures); the adopted dispositions @ book `cf62fc8`
(item 1 OpenSSL, item 7 policy classes, both as adopted by Mike);
the asks under the qualifier's accepted programme Q3-A–Q3-F; and
the standing exclusions (offline qualification only; the qualifier
makes no implementation changes — corrections follow the re-pin
rule; Stages 4–5 NOT AUTHORIZED; MCP authorizations NONE) — all
stand as submitted, now against the corrected candidate identity
in (a) and the standing genesis in (b).

The courier @ book `20ba50f` is superseded before delivery by
`strategy/COURIER-ASTRA-COVENANT-STAGE3-REQUALIFICATION-CORRECTED-2026-12-29.md`.
