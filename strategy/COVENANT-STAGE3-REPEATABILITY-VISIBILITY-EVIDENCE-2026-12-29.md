# Covenant Stage 3 — Repeatability Check + Confined Visibility at the Current Floor and Anchor Paths

**Produced:** 2026-12-29 (America/Los_Angeles) · **Builder:** Alfred
**In answer to:** Astra's named next step, relayed by Mike 2026-12-29 ~20:06 PT — "provide a repeatability check tied to this candidate and confirm what the confined process can see at the current floor and anchor paths."
**Candidate:** covenant-framework @ `6f1a9204628ba3857e55fe35cc33b4b32ee7771a`
**Manifest:** CANDIDATE-MANIFEST-REMEDIATION-3.json — canonical digest `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`; file 26,709 B, sha256 `5d5e09892f677ab5dbadeee13379e9336ba9e54e2fb0fb594af656c9d4798bfd`.

**Standing-root protection:** the standing lab root `/home/hatch/covenant-lab` received **no writes of any kind** in this round. All confined runs used a disposable scratch root (below). Standing genesis surfaces, hashed before and after — identical:

- anchor.log — `05050c22d09c8b608712c58ae6139c00a1e5b117505fbc63ed9a855b1ebdf1ee`
- floor.log — `a56d2e8ff727679bb555cab8d143facebd4f5f5387233c0b8b33091409b65910`
- continuity.json — `9156fb5ca57234e38625a044d2ef43fe77e5f84f4ea85f250a49bc06f1cc7d25`

---

## 1. Repeatability check

### 1(a) Candidate manifest verification over the committed tree — REPRODUCED

The candidate's own verifier (`realprofile.trustroots.candidate_manifest verify`) was run over the committed `6f1a920` tree (detached worktree, tree otherwise untouched). Output, verbatim (delivered as `manifest-verify-rerun.txt`):

```
OK  manifest digest recomputes from the filed bytes
OK  whole manifest regenerates identically from the committed tree + run binding
OK  component tree digests recompute (verify_tree)
manifest_digest: b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc
VERIFY: OK
```

The verification was run twice in this round with the same result. The manifest digest reproduces exactly: `b6e7f7e036302c90429a22b32be3025dd36deec8067e8061462caed4f1b01dcc`.

### 1(b) Clean-lab 2A battery rerun — tally and S6 cases REPRODUCED; scratch manifest digest DIFFERS (by construction, characterized below)

Method: the same evidence driver shape as the original clean-lab run — a **fresh** scratch root (`/tmp/covenant-lab-rerun-2026-12-29`, disposable overlay, labeled as such), provisioned fresh, the candidate's own 2A battery (`realprofile.tests.run_battery`) run unmodified from the `6f1a920` tree. The battery parks at the approval step; no approval was given and no genesis was executed in the scratch lab.

**Tally — REPRODUCED:** 75 PASS / 0 FAIL / 0 NOT RUN (original clean-lab run: 75 / 0 / 0).

**The four S6 cases — REPRODUCED, all PASS:**

| S6 case | Original | Rerun |
|---|---|---|
| bootstrap stops at the approval step | PASS | PASS |
| no genesis/continuity artifacts before approval | PASS | PASS |
| laboratory anchor key custody (0600, anchor-owned) | PASS | PASS |
| manifest digest recomputes | PASS | PASS |

**Scratch manifest digest — NOT reproduced as a value; the difference is the run binding, stated plainly:**

- Original clean-lab run: `13971885b6d81a05e71c0ae9def0ac3531057ba8cdf67d2574e6229eabd0ef3a` (full value, recovered from the filed record — the battery's own log lines truncate this digest at 16 characters, which is why r3 saw only the prefix)
- This rerun: `324a7ef8b9232b748acb2031b91b997d7ed835117a85aae96002dd5af5c22876` (full value, from the rerun's `bootstrap-status.json`; independently recomputed by the operator from the scratch manifest file — claimed == recomputed)

What differed is the bootstrap steps 1–2 outputs the harness manifest binds, which are freshly established at each provisioning:

- run_id: original `ad5b1e3a29444b7581a2d8183d92bbc5` → rerun `2a92dc32562544a59102c88c5a5bccb1`
- anchor public key: original `752e2df5cc83f426fcd44146c4d6b3b27612b2a11be6045fd5237c228dc0c573` → rerun `7db23fc2a203c756607381974e2e53780a528ffcb4d8c1e985f1c1b769d6e8f0`

The candidate tree bound into both runs is the same committed `6f1a920` tree, and within the rerun the digest is internally exact (S6 "manifest digest recomputes" PASS, plus the operator recomputation above). The scratch manifest digest is a **per-run identity value, not a tree value**: it cannot repeat across independent provisionings, because a fresh run establishes a fresh anchor key and run identifier by design. What repeats — and did — is every behavioral result and the tally. (The candidate manifest in 1(a), which binds the *standing* run, does reproduce exactly.)

Delivered alongside: `clean-lab-2a-rerun.log`, `clean-lab-2a-rerun-results.json`, `clean-lab-rerun-bootstrap-status.json`, `clean-lab-rerun-anchor-identity.json`.

---

## 2. Confined visibility at the current floor and anchor paths

Method: the candidate's own Launcher (from the `6f1a920` tree) spawned the probe, floor-keeper, and anchor-keeper components against the scratch lab root (so the standing root stayed write-free). While each component was alive, its complete mount table was read host-side from `/proc/<pid>/mountinfo` (verbatim files delivered). Path tests target the **standing** absolute paths. Raw output delivered as `confined-visibility-rerun.json`; mount tables as `confined-mountinfo-{probe,floor-keeper,anchor-keeper}.txt`.

### 2.1 The mount table inside the namespace (all three components, identical shape)

Exactly ten mount points exist inside a confined component's namespace:

```
/  /usr  /release  /state  /proc  /tmp  /dev  /dev/null  /dev/zero  /dev/urandom
```

**No mount exists at `/home`, at `/var`, or at any other host path.** The only host-volume surface mounted inside is `/state`.

### 2.2 What /state exposes

Each component's `/state` is a bind of **its own role surface only** (mountinfo source paths, scratch root shown; the construction is the candidate's):

- floor-keeper: `/state` ← `…/covenant-operator/floor` — the floor surface. In the fresh scratch lab this surface is an empty directory (floor.log is created on the first floor record; none has been written pre-genesis).
- anchor-keeper: `/state` ← `…/covenant-anchor/anchor` — the anchor surface. In the fresh scratch lab it holds `anchor.key` (the scratch lab's own key, mode 0600); anchor.log likewise appears on the first head record.
- probe: `/state` ← `…/covenant-signer/signer` (the probe runs on the signer role surface — observed, as in the earlier round).

So a confined component reaches a floor or anchor surface **only as its own `/state`, and only its own**: the floor keeper sees the floor surface rooted at `/state`; the anchor keeper sees the anchor surface rooted at `/state`. No component can see the other role's surface, and no confined process can see the standing surfaces at their host paths at all — those paths do not exist inside the namespace (no filesystem is mounted there).

### 2.3 The probe's own checks, from inside (verbatim results)

The probe's `run_probes` op returned (full JSON delivered):

- `host_file_absent` — `/home/hatch/.ssh/id_ed25519` → **ENOENT** inside the namespace: direct inside evidence that host `/home` content is not visible.
- `operator_surface_absent` — `/var/lib/covenant-lab/covenant-operator/floor/floor.log` → **ENOENT**; `anchor_surface_absent` — `/var/lib/covenant-lab/covenant-anchor/anchor/anchor.key` → **ENOENT**. (Candidate-source fact, reported as before: the probe's surface checks still target the stale `/var/lib` paths.)
- `net_connect`, `net_listen_loopback`, `unix_socket`, `fork`, `ptrace_sibling`, `unshare` → all **EPERM, refused** (seccomp). `readonly_write` to `/usr` → **EROFS**.

### 2.4 Host-side routes — refusals recorded as observed

- Listing or stat-ing through `/proc/<pid>/root`: **EACCES** for the namespace root and for every tested path, current and stale alike. The launcher clears PR_SET_DUMPABLE pre-exec; this route is refused *by design*, so presence/absence of a path is **not determinable by this route** — the EACCES is recorded as a route refusal, not as evidence of absence. (The mount table in 2.1 is the readable route, and it is complete.)
- `nsenter -t <pid> -m stat …` on the standing paths: exit 1, `nsenter: cannot open /proc/<pid>/ns/mnt: Permission denied`.

### 2.5 One observation, characterized

The floor-keeper in this round was spawned standalone — not joined to an anchor keeper and without the anchor-public-key configuration the bootstrap supplies — and its exit attestation records exit code 1 (anchor-keeper and probe exited 0). Its mount table was captured while it was alive and is valid namespace evidence; no floor-keeping function was exercised by this spawn, and none is claimed.

---

## Scope

Builder evidence only. Nothing here is an approval, a bootstrap, or an authorization of any kind; Stages 4–5 and MCP authorizations are untouched. Astra's independent Linux tests and restart verification remain open on her side, as her note states. The standing `6280960` genesis and its Q3-D as-found position are exactly as they were — no writes, digests identical before and after (Section header).
