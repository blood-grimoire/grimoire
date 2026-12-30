# Covenant — Remediation-3 Bootstrap Determination (Steps 5–6 NOT Executed)

**Date:** 2026-12-29 (determination made 2026-12-30T03:4xZ)
**Candidate:** blood-grimoire/covenant-framework @
`6f1a9204628ba3857e55fe35cc33b4b32ee7771a`
**Manifest:** CANDIDATE-MANIFEST-REMEDIATION-3.json, canonical
digest
`b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`
— APPROVED by Mike, Blood Grimoire chat, 2026-12-29 19:37 PT
("gl on 3"); approval record:
`strategy/COVENANT-REMEDIATION3-MANIFEST-APPROVAL-2026-12-29.md`.
Manifest re-verified immediately before this determination:
**VERIFY: OK** (digest recomputes from the filed bytes; whole
manifest regenerates identically from the committed tree + run
binding; verify_tree recomputes).

## Determination

**Steps 5–6 were NOT executed.** The authorization for this task
covered a bootstrap that establishes a fresh genesis for this
candidate in its own state area under `/home/hatch/covenant-lab`,
leaving the standing `6280960` genesis surfaces byte-untouched —
and expressly did **not** cover opening or migrating the standing
state. The candidate's own tooling provides no such shape. Every
bootstrap shape the tooling offers writes the standing state, so
execution stopped before any write, and this record states the
shape plainly.

## The tooling facts the determination rests on

1. **One lab root, one fixed layout.** `realprofile/boundary/
   identities.py` fixes `LAB_ROOT = "/home/hatch/covenant-lab"`
   as a constant, with one state directory per role beneath it.
   There is no per-candidate state area, no root override for the
   real profile, and no second anchor surface. (The launcher's
   `state_root_override` exists for harness/scratch runs, whose
   identities are throwaway by construction.)
2. **The bound anchor key exists in exactly one place.** The
   anchor keeper loads (or creates) its key inside its single
   state directory, `/home/hatch/covenant-lab/covenant-anchor/
   anchor/`. The manifest-bound public identity `e17a889f…`
   derives from that key and no other. A fresh state area would
   mint a new key — a different public identity, a different run,
   and therefore a different manifest, not this one. Copying the
   anchor key into a new tree is prohibited and was not
   attempted; the key was never read or copied in this task.
3. **Steps 5–6 write the standing surfaces.** In the bootstrap
   sequence (`realprofile/trustroots/bootstrap.py`, steps 5–6,
   executed for Remediation-2 per the genesis record @ book
   `e1a315c`), genesis is a COVGENESIS1 head record appended to
   the anchor log on the lab root, covered by the floor log,
   with the initial continuity record written into the operator
   bootstrap directory. On this root those surfaces already
   carry the Remediation-2 genesis: anchor_seq 1, chain digest
   `6a0b3e7815aa28c2c53ecb89264da75fdb92c571f60ab29f23ab797e1c5ee5a8`,
   binding manifest `39313ec7…`. A Remediation-3 genesis on this
   root would append a second genesis head to the standing chain
   and replace the standing `continuity.json` — a re-base of the
   standing state, not a fresh genesis in its own area. The
   standing surfaces would not remain byte-untouched, and the
   standing `6280960` genesis — the as-found position preserved
   undisturbed for the qualifier's Q3-D examination (round-2
   record @ book `a65a336`) — would be disturbed.
4. **The schema note points the same way.** The round-2 record
   (@ `a65a336`): the round adds the store's `request_archive`
   table, so "stores created by older code — including the
   standing `6280960` genesis state — refuse to open under the
   new code." The design treats a new candidate's bootstrap as a
   fresh provisioning, not an in-place continuation — exactly as
   Remediation-2 itself was bootstrapped: a moved lab root, a
   new run (`617c68aa…`), and a new anchor identity (`e17a889f…`)
   after the `/var/lib` loss (steps 1–3 record @ book `a6e0a1f`).
5. **Provisioning confirms it.** `realprofile/boundary/
   provision_lab.py` provides for a future candidate's
   bootstrap/genesis state by moving `LAB_ROOT` in `identities.py`
   onto the persistent volume first — a candidate change, which
   under the qualifier's rule (any candidate change requires a
   fresh pin) produces a new candidate, not a bootstrap of this
   one.

## Standing surfaces — untouched

No write of any kind was made to the laboratory tree during
this task (reads and the read-only manifest verification only).
The standing `6280960` genesis surfaces were digest-measured
before the determination and re-measured after it; they are
identical:

| File | Bytes | SHA-256 |
|---|---|---|
| `/home/hatch/covenant-lab/covenant-anchor/anchor/anchor.log` | 437 | `05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee` |
| `/home/hatch/covenant-lab/covenant-operator/floor/floor.log` | 293 | `a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910` |
| `/home/hatch/covenant-lab/covenant-operator/bootstrap/continuity.json` | 500 | `9156fb5ca57234e38625a044d2ef43fe77e5f84f4ea85f250a49bc06f1cc7d25` |
| `/home/hatch/covenant-lab/covenant-operator/bootstrap/anchor-identity.json` | 533 | `7fba2b36751362bba9e60cbe76732d6dd6e58a2a01ea53d4a1f0a1a0484a4e06` |
| `/home/hatch/covenant-lab/covenant-operator/bootstrap/bootstrap-genesis.json` | 2,617 | `9374fd44945944a2f6b531d97479ced3b4a3b8e6950afac60b5e7591f7360a5f` |

No genesis exists for candidate `6f1a920`. No duplicate genesis
was created; no genesis was created at all.

## What would unblock — Mike's separate word, either shape

- **(a) Re-base word:** authorize appending the Remediation-3
  genesis to the standing chain on `/home/hatch/covenant-lab`
  and replacing the standing continuity record — accepting that
  the `6280960` as-found genesis position ceases to be the
  chain's operative genesis and is disturbed as an examination
  target.
- **(b) Fresh-run word:** authorize a new lab root with a new
  run and a new anchor identity — which produces a new candidate
  manifest (fresh pin and fresh approval), superseding
  CANDIDATE-MANIFEST-REMEDIATION-3.

Neither shape is covered by the 2026-12-29 19:37 PT "gl on 3",
which was conditioned on the fresh-area shape that the tooling
does not provide.

## Status

Manifest APPROVED (bootstrap step 4 complete). Steps 5–6 NOT
executed. Stage 3 remains BLOCKED — NOT QUALIFIED (qualifier's
review r3 @ book `fe22f80`). Stages 4–5 NOT AUTHORIZED. MCP
authorizations NONE. Nothing was submitted anywhere; nothing
left the machine.
