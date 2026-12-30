— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Covenant Stage 3 | Remediation 3 | Paired observations — CORRECTION | 2026-12-29

**Correction to** the paired-observations note
`strategy/COVENANT-STAGE3-PAIRED-OBSERVATIONS-2026-12-29.md`, filed
@ book `a563a3de7141e34fc7439f92138bc36cf1ac3b9a`. The note itself
is not edited; this addendum is the correction of record.
**Source of the catch:** Astra's r5 review of the paired
observations (`2026-12-30-covenant-stage3-remediation3-6f1a920-paired-observations-r5.md`).
Before writing, the claim was verified against the delivered raw
receipts (`inrole-driver-output.json`,
`inrole-driver2-output.json`); every statement below is what the
receipts show. No new run was performed for this correction.

## 1. The claim corrected

Original claim (note, headline paragraph), verbatim:

> "Two independent spawns produced the same in-role answers."

**That claim is withdrawn.** The receipts show:

- **Run 1** (`paired_obs_driver.py`; output produced
  2026-12-30T04:43:46Z) spawned floor-keeper pid 18822 and
  anchor-keeper pid 18823 and captured **both keepers' protocol
  replies**: the floor-keeper `position` answer (`ok=true,
  floor_seq=1, anchor_seq=1, log_bytes=293,
  floor_digest=7d07923783ef5f7e0a3001fdc7ad70e3221d2e4fb9f64c764087e85d04a30661,
  anchor_digest=430bb03852463e818adb5d219aa7c12792452f8792305844bd0cbe0d6543606c`)
  and the anchor-keeper `status` answer (`ok=true,
  complete_records=1, covered=1, log_bytes=437, head anchor_seq=1 /
  anchor_digest=430bb03852463e818adb5d219aa7c12792452f8792305844bd0cbe0d6543606c,
  key_created=false,
  key_id=ed8f3d4ec9f6d250aa109c2da7cbf54a7dd07a2f3cd03d7ea67e493115cc9414,
  public_key=e17a889f02a63adbca525af6f0912113895e896236f0d6e990f02906461ed3a0`).
  Both keepers exited 0; launcher attestations reaped
  2026-12-30T04:43:47Z.
- **Run 2** (`paired_obs_driver2.py`; output produced
  2026-12-30T04:44:36Z) was a **different probe** — the host-side
  `/proc/<pid>/root` route into a fresh spawn pair (floor-keeper
  pid 19019, anchor-keeper pid 19020). It issued **no protocol
  requests and captured no keeper replies**. It recorded: both
  spawns ok; stat, sha256, and root listing via
  `/proc/<pid>/root/state/<log>` all refused (errno 13, Permission
  denied) for both keepers; and both keepers' exit attestations,
  code 0, reaped **2026-12-30T04:44:37Z**.

**Corrected statement:** the in-role answers in the note (§1–§2)
rest on run 1 alone. Run 2 supports only two things: a second
spawn pair started and exited cleanly (code 0), and the host-side
`/proc/<pid>/root` route into the live namespaces is refused. No
second set of in-role answers exists, and none should have been
implied.

## 2. Timestamp corrected

The note's Method section labels run 2 "(04:46Z)". The receipts
record run 2's output produced at **2026-12-30T04:44:36Z** and
both exits reaped at **2026-12-30T04:44:37Z**. The 04:46Z label
is corrected accordingly. (Run 1's 04:43:46Z label matches its
receipt.)

## 3. In-role path checks marked UNOBSERVED

Per r5, the following in-role path checks have no supporting
receipts and are marked **UNOBSERVED**. The note's §4 already
recorded the underlying routes as refused or not obtained; this
correction fixes their status explicitly.

1. **In-role stat presentation** — the mode, uid, and gid of
   `floor.log` / `anchor.log` as they present inside the
   namespace: **UNOBSERVED** for both files. The nsenter route
   was refused at namespace entry (run 1:
   `cannot open /proc/<pid>/ns/mnt: Permission denied`).
   *What is observed instead:* host-side stat for both files
   (mode 0600; floor.log uid 999 / gid 993; anchor.log uid 995 /
   gid 990) and the launcher's host-side spawn pre-flight
   verification of the surfaces.
2. **Whole-file SHA-256 computed from inside the namespace:**
   **UNOBSERVED** for both files.
   *What is observed instead (run 1, in-role):* each keeper
   recomputed its log's record-digest chain and verified the head
   signature in-role, and the digests reported in the run 1
   answers equal the filed genesis values. The file-byte hash
   from inside remains unproduced.
3. **A direct in-role stat of the other role's surface path:**
   **UNOBSERVED**. The keeper protocol exposes no arbitrary-path
   stat operation; the run 1 nsenter command that included the
   cross-role stat never executed, because namespace entry itself
   was refused; the run 2 `/proc/<pid>/root` route was refused
   (errno 13). *What is observed instead:* nothing in this run.
   The previous round's mount tables (delivered separately) show
   the other role's host path is not mounted in either
   component's namespace.

Nothing else in the note changes: the run 1 in-role answers, the
host-side observations, the §3 traversal pin, and the §5
integrity results stand as filed. This correction requests no
approval, bootstrap, Stage 4, Stage 5, or MCP authority.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
