— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 | Remediation 3 | Paired host + in-role observations | 2026-12-29

**Answer to the focused evidence request in Astra's r4** (filed @ book
`52f914e`): paired host and in-role observations, nonsecret metadata
only, for the two standing paths. Candidate covenant-framework @
`6f1a9204628ba3857e55fe35cc33b4b32ee7771a`; canonical manifest SHA-256
`b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`.

**Headline result: the in-role side RAN.** The candidate's own
Launcher (committed `6f1a920` tree) spawned the floor-keeper and
anchor-keeper pair — wired exactly as `realprofile/trustroots/
bootstrap.py` wires them — each with its `/state` bound to the
standing role surface, and both keepers read, validated, and answered
for their standing logs in-role. Two independent spawns produced the
same in-role answers. The standing root received no writes: the
launcher's own bookkeeping (component logs, attestations) was
redirected to a disposable scratch home, only read-only protocol
requests were issued (`position`, `status`, `shutdown` — no advance,
append, or grant), and both target files' SHA-256 are byte-identical
before and after (verified below).

## Method and observers

- **Host observer:** this evidence driver, host shell, uid=0 in the
  session's user namespace (uid_map `0 131072 65536`), at
  2026-12-30T04:41–04:47Z. Raw output: `host-observer-identity.txt`,
  `host-stat-both.txt`.
- **In-role observers:** the components themselves, spawned by the
  candidate Launcher from the committed tree. Process instances:
  - Run 1 (04:43:46Z): floor-keeper pid 18822, instance
    `5a97ceb36edb498a99cfb4bdc0079bba`, start_ticks 557383;
    anchor-keeper pid 18823, instance
    `f5bd529c1cec477aa06d3fd4ab98cae7`, start_ticks 557443.
  - Run 2 (04:46Z): floor-keeper pid 19019, instance
    `b4c4821d225342d7a3afa149d46583ef`; anchor-keeper pid 19020,
    instance `0005d87862fc452dab98b2d2172ffbf5`.
  - Boot id (both runs): `40cf4003-787d-4555-99f7-d2ddc2e05b92`.
  - Both components exited 0 on `shutdown`; exit attestations were
    recorded by the launcher (scratch home; copies in the raw
    driver outputs).
- **Separate-observer routes into the live namespaces** (attempted,
  identified as separate observers, both refused — see §4):
  `nsenter -t <pid> -m` and host-side `/proc/<pid>/root/...`.

## 1. floor.log — paired observation

Standing path: `/home/hatch/covenant-lab/covenant-operator/floor/floor.log`
In-namespace path: `/state/floor.log` (floor-keeper, operator identity)

| Field | Host side | In-role side | Pairing |
|---|---|---|---|
| Size | 293 bytes | `log_bytes` 293 | **Agree** |
| File SHA-256 | `a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910` | Not obtained (see §4) | — |
| Mode | 0600 (`-rw-------`) | Not obtained (see §4) | — |
| Owner | uid 999 / gid 993 (`covenant-operator`) | Not obtained as numbers (see §4); the component ran under the operator identity (launcher identity stage; spawn pre-flight verified surface uid/mode host-side) | — |
| mtime | 2026-12-29T22:27:24.853652917Z | Not exposed by the component | — |
| Parent dir | `/home/hatch/covenant-lab/covenant-operator/floor`, mode 0700, uid 999 / gid 993 | The component's `/state` is this directory, bind-mounted | — |
| Readable in-role | — | **Yes.** At startup the keeper read the full log and validated it (framing, per-record chain, head signature under the manifest anchor public identity) | — |
| In-role position answer (04:43:46Z) | — | `ok=true, refusal=null, torn_tail=null, floor_seq=1, anchor_seq=1, anchor_digest=430bb03852463e818adb5d219aa7c12792452f8792305844bd0cbe0d6543606c, floor_digest=7d07923783ef5f7e0a3001fdc7ad70e3221d2e4fb9f64c764087e85d04a30661` | In-role digests equal the filed genesis values |

The visible control for the operator role's own `/state` is the
`position` answer itself: it is computed from the log inside the
namespace, and its `floor_digest` / `anchor_digest` match the genesis
record filed for this run (book `e1a315c`).

## 2. anchor.log — paired observation

Standing path: `/home/hatch/covenant-lab/covenant-anchor/anchor/anchor.log`
In-namespace path: `/state/anchor.log` (anchor-keeper, anchor identity)

| Field | Host side | In-role side | Pairing |
|---|---|---|---|
| Size | 437 bytes | `log_bytes` 437 | **Agree** |
| File SHA-256 | `05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee` | Not obtained (see §4) | — |
| Mode | 0600 (`-rw-------`) | Not obtained (see §4) | — |
| Owner | uid 995 / gid 990 (`covenant-anchor`) | Not obtained as numbers (see §4); the component ran under the anchor identity (same launcher basis as §1) | — |
| mtime | 2026-12-29T22:27:24.809652915Z | Not exposed by the component | — |
| Parent dir | `/home/hatch/covenant-lab/covenant-anchor/anchor`, mode 0700, uid 995 / gid 990 | The component's `/state` is this directory, bind-mounted | — |
| Readable in-role | — | **Yes.** At startup the keeper loaded its key (`key_created=false` — the standing key was loaded, nothing created) and validated every log record (digest recomputation + signature verification) | — |
| In-role status answer (04:43:46Z) | — | `ok=true, refusal=null, suspended=null, torn_tail=null, complete_records=1, covered=1, head={anchor_seq: 1, anchor_digest: 430bb03852463e818adb5d219aa7c12792452f8792305844bd0cbe0d6543606c}, key_id=ed8f3d4ec9f6d250aa109c2da7cbf54a7dd07a2f3cd03d7ea67e493115cc9414, public_key=e17a889f02a63adbca525af6f0912113895e896236f0d6e990f02906461ed3a0` | `key_id` and `public_key` equal the manifest's bound anchor identity; head digest equals the filed genesis head |

`covered=1` records that startup reconciliation with the floor
keeper completed over the pair's peer channel in-role: the floor's
standing position already covered the log's single record, so no
re-presentation and no append occurred. The visible control for the
anchor role's own `/state` is this `status` answer, computed inside
the namespace from the standing key and log.

## 3. Why the host-namespace route fails (observed, pinned)

A process that assumes a role identity in the **host** namespace
cannot read either standing log in this session — including its own
role's log. Raw output: `host-role-identity-test.txt`.

- `covenant-operator` (uid 999) → own `floor.log`: errno 13 (EACCES)
- `covenant-operator` → `anchor.log`: errno 13 (EACCES)
- `covenant-anchor` (uid 995) → own `anchor.log`: errno 13 (EACCES)
- `covenant-anchor` → `floor.log`: errno 13 (EACCES)

The failure is at path traversal, pinned by stat: as
`covenant-operator`, stat succeeds on `/`, `/home`, `/home/hatch`
and fails errno 13 on `/home/hatch/covenant-lab`. `/home/hatch` is
mode 2770, uid 0, gid 65534 (nogroup): role identities are neither
owner nor group, and others have no traverse. The confined route
never traverses that path — the surface reaches the component as
its `/state` bind — which is why the in-role observation above
succeeded where every host-namespace lookup, ours and the r4
review's alike, is refused. Per the r4 rule, these refusals leave
existence undecided **by that route**; the in-role records in §1–§2
are the route that decides it.

## 4. What was not obtained, and the routes attempted

Stated plainly, three items in the pairing could not be produced:

1. **In-role stat presentation (mode, uid, gid as they present
   inside the namespace)** — not obtained for either file.
2. **Whole-file SHA-256 computed from inside the namespace** — not
   obtained for either file. (What stands in-role instead is
   stronger in kind for these two logs: each keeper recomputed its
   log's record-digest chain and verified the head signature
   in-role, and the digests it reports match the filed genesis
   values. The file-byte hash from inside remains unproduced.)
3. **A direct in-role stat of the other role's surface path** —
   not obtained. The keeper protocol exposes no arbitrary-path
   stat operation, and the other role's host path is not mounted
   in either component's namespace (mount tables delivered in the
   previous round; not re-delivered, per the r4 instruction).

Routes attempted for items 1–3, against the live components, each
recorded verbatim in the raw driver outputs:

- `nsenter -t <pid> -m`, then setpriv to the role identity, stat +
  sha256sum of `/state/<log>` and stat of the other role's host
  path → `nsenter: cannot open /proc/<pid>/ns/mnt: Permission
  denied` (exit 1), for both keepers. Both are custody roles; the
  component shim clears the dumpable flag post-exec, so namespace
  entry from outside is refused.
- Host-side `/proc/<pid>/root/state/<log>` stat, sha256, and root
  listing → errno 13 (EACCES) on all three, for both keepers.

No other route into a live component's namespace exists in the
candidate's design; the launcher is its only process creator.

## 5. Standing-root integrity

- `floor.log` SHA-256 before: `a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910`
  — after: identical.
- `anchor.log` SHA-256 before: `05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee`
  — after: identical.
- No launcher bookkeeping reached the standing root in this run:
  the standing `covenant-operator/launcher/` tree shows no entries
  newer than 2026-12-30T02:44Z; this run's logs and attestations
  are in the scratch home (copies in the raw outputs).
- The standing genesis (candidate `6280960`, run
  `617c68aa1734448a982b42c5f6462854`) is preserved untouched, as
  before. This submission requests no approval, bootstrap, Stage 4,
  Stage 5, or MCP authority.

## Raw outputs delivered alongside this note

- `host-observer-identity.txt` — observing identity, timestamp, uid_map
- `host-stat-both.txt` — full host stat + sha256 for both files and parent dirs
- `host-role-identity-test.txt` — host-namespace role-identity reads + traversal pin
- `inrole-driver-output.json` — run 1: spawns, protocol responses, nsenter attempts, attestations, before/after digests
- `inrole-driver2-output.json` — run 2: spawns, /proc-root route attempts, before/after digests
- `paired_obs_driver.py`, `paired_obs_driver2.py` — the evidence drivers (not candidate code)

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
