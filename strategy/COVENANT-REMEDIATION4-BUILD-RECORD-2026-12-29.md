# Covenant — Remediation-4 Fresh-Run Build Record (Candidate Change Complete; Provisioning STOPPED on an Environment Limit)

**Date:** 2026-12-29 (build executed 2026-12-30T03:5xZ)
**Authorization:** Mike approved manifest REMEDIATION-3 + bootstrap
("gl on 3", Blood Grimoire chat, 2026-12-29 19:37 PT). The bootstrap
stopped at the shape determination filed at `f93f40e` (no
per-candidate state area in the tooling). Of the two unblocking
shapes named there, Mike chose the fresh run (Blood Grimoire chat,
2026-12-29 19:54 PT, tap + confirming text): "Fresh run: new root,
run, and anchor identity — new candidate manifest (my lean)".
**Scope of this build:** the candidate change + fresh provisioning
+ new manifest + full batteries + this record. Genesis execution is
NOT in scope: the REMEDIATION-4 manifest's approval + genesis are
Mike's next word, following the established pattern. Stages 4–5,
live signing/submission/network/deployment/MCP: NOT authorized.

## Step 1 — Standing surfaces recorded (before and after)

The standing `6280960` genesis at `/home/hatch/covenant-lab` (chain
`6a0b3e78…`) is Astra's open Q3-D as-found position. Digests
measured before any work and re-measured after; **identical**:

| Surface | SHA-256 |
|---|---|
| covenant-anchor/anchor/anchor.log | `05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee` |
| covenant-operator/floor/floor.log | `a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910` |
| covenant-operator/bootstrap/continuity.json | `9156fb5ca57234e38625a044d2ef43fe77e5f84f4ea85f250a49bc06f1cc7d25` |
| covenant-operator/bootstrap/bootstrap-genesis.json | `9374fd44945944a2f6b531d97479ced3b4a3b8e6950afac60b5e7591f7360a5f` |

No write of any kind was made to the standing tree.

## Step 2 — Candidate change: COMPLETE

blood-grimoire/covenant-framework @
**`1d303ba15fae682d236e8df9c11dc8ddd1c8c7b4`** (on top of
`6f1a920`), pushed to origin/main and verified by ls-remote.
The ONLY tree difference from `6f1a920` is
`realprofile/boundary/identities.py`: `LAB_ROOT` moved from
`/home/hatch/covenant-lab` to **`/home/hatch/covenant-lab-r3`**,
with the move recorded in the comment block above the constant
(the `0656501` precedent shape). All remediation-3 source fixes
carry over as-is. 1 file changed, 15 insertions, 1 deletion.

## Step 3 — Fresh provisioning: STOPPED (environment limit)

`python3 -m realprofile.boundary.provision_lab` against the new
tree failed at its first ownership change:

```
PermissionError: [Errno 1] Operation not permitted:
'/home/hatch/covenant-lab-r3/covenant-operator'
```

Cause, established by direct checks in the executing session:
this session's user namespace maps uid 0 to host uid 131072
(`/proc/self/uid_map`: `0 131072 65536`), while `/home/hatch` is
the host btrfs volume (`/dev/mapper/rv`, subvol `/home/hatch`)
presented WITHOUT an idmap for this namespace. `chown` to any
role uid therefore fails with EPERM on that mount (reproduced on
a scratch file in `/home/hatch`; the same chown succeeds on the
namespace's own overlay at `/tmp`). The role directories must be
owned by their role identities — the launcher setuids components
to those identities and a root-owned mode-0700 directory is not
writable by them — so provisioning cannot honestly complete in
this session, and no substitute arrangement was improvised:
running components as root would falsify the identity model the
candidate exists to demonstrate, and placing the root on the
ephemeral overlay would repeat the exact state-loss failure the
persistent-root rule was written against.

Partial state left by the attempt, disclosed exactly:
`/home/hatch/covenant-lab-r3/` exists (mode 2750, root:nogroup)
containing one empty directory `covenant-operator/` (mode 2700,
root:nogroup). `provision_lab.py` is idempotent; a session that
can chown on the home volume adopts and corrects this skeleton
in place. The 2026-12-29 sessions that provisioned the standing
root ran with a fully-mapped presentation of the same volume;
the remaining steps are a re-run in such a session, not a
redesign.

## Steps 4–5 — NOT RUN

- **Step 4 (fresh run + anchor identity + CANDIDATE-MANIFEST-
  REMEDIATION-4.json):** not performed. Establishing the anchor
  identity requires the provisioned anchor state directory; no
  key was generated, no run ID exists, and no manifest was
  generated. Nothing was fabricated in their place.
- **Step 5 (full battery set):** not run. The batteries exercise
  the provisioned laboratory; reporting tallies against an
  unprovisioned root would be meaningless. The fresh root's
  genuine S6 precondition (no continuity.json before approval)
  remains available to the re-run exactly as designed.

## State after this build

- Candidate tree: `1d303ba` (LAB_ROOT → `/home/hatch/covenant-lab-r3`),
  on origin/main.
- Fresh root: skeleton only (see Step 3). No anchor key, no run,
  no manifest, no genesis.
- Standing `6280960` genesis: byte-untouched, digests above.
- **Genesis for the REMEDIATION-4 line has NOT been executed and
  awaits Mike's approval of the REMEDIATION-4 manifest** — which
  does not exist yet and will be presented for his word once
  steps 3–5 complete on a re-run.

Filed by Alfred <alfredx@muse.ai>.
