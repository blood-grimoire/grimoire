# Covenant Stage 3 — r12 Guest Replacement: covenant-x86-3 Provisioning Record

**Date:** 2026-12-30. **Authorization:** Mike, Blood Grimoire chat 2026-12-30
15:32 PT: "Terminate x86-2 and re-provision with console + password set
before disconnect" (tapped option on the presented widget, after the x86-2
recon showed the serial console connection had almost certainly never been
created and no `ubuntu` password had been set — the guest was unreachable by
anyone, including Astra).
**Governing documents:** Astra r12 (book @ `f52d00c`), r11 (book @ `e8ab08f`),
the x86-2 provisioning record
(`strategy/COVENANT-STAGE3-R12-GUEST-PROVISIONING-2026-12-30.md`), and the
post-create runbook
(`~/workspace/your_files/covenant-r12-post-create-runbook-2026-12-30.md`),
executed here against the replacement guest with x86-3's identity
substituted.
**Scope executed:** staging and verification only. No candidate execution, no
batteries, no bootstrap, no genesis — the run is Astra's. covenant-x86-1 and
both standing roots were not touched.

## x86-2 disposition

- `covenant-x86-2` was TERMINATED per Mike's ruling above (executed in the
  main chat). Its staging is fully reproducible from the local bundle, and
  the corrected sequence — console connection and password BEFORE the
  disconnect — was applied to the replacement.

## Guest

- Name: `covenant-x86-3` (Oracle Always Free VM.Standard.E2.1.Micro,
  Phoenix AD-3, Canonical Ubuntu 24.04, image build 2026.11.05-0 — the same
  image line as covenant-x86-1 and x86-2)
- OCID: `ocid1.instance.oc1.phx.anyhqljtuwmskrycyujukpunwh5ug74at27odns2gpyktnrzrvxu3fo4bxka`
- Public IP (pre-disconnect): 132.226.102.220; private 10.0.0.231;
  subnet-20261106-0819
- Route used: SSH via the established CONNECT proxy (hatch-egress-proxy:3128),
  Alfred's ed25519 key, user `ubuntu`, passwordless sudo confirmed.
- Host key recorded at first connect: ED25519
  `SHA256:RklqouInhnPZAuaQK6th2TCs34i5Pj3wV6GlWlSsVtU`

## Console access (established BEFORE the disconnect, per the corrected sequence)

- Serial console connection: ACTIVE (created via Cloud Shell CLI; RSA key —
  the private key lives on Terratran1 only; no key material in this record).
- The guest `ubuntu` password was set by Mike's own hand over his own SSH
  session (his `mike-x86-3` key), after the GRUB route proved blocked. No
  password or credential material is in this record, any handoff, or any
  Alfred file — Mike hands it to Astra directly on Terratran1.
- `authorized_keys` on the guest (fingerprints + comments only, reconfirmed
  read-only 2026-12-31T01:15Z): the hatch key
  (`SHA256:qyFu40HFnFoYOZOXAzFTJ4+ZNJ9Ep1SBGP4CElOLDJs`) and Mike's
  `mike-x86-3` key (`SHA256:xAet1ISyfXItKjt7ASz1PsTtBdg8NLyLfW6gt3NxA3I`).

## Pin verification (captured on the guest 2026-12-31T01:15:26Z) — ALL MATCH

| Pin | Expected | Actual |
|---|---|---|
| Architecture | x86_64 | x86_64 |
| Kernel | 7.0.0-1013-oracle | 7.0.0-1013-oracle (gate passed; no fallback needed) |
| glibc | 2.39 | 2.39 (ldd: Ubuntu GLIBC 2.39-0ubuntu8.9; dpkg libc6 2.39-0ubuntu8.9) |
| CPython | 3.12.3 | 3.12.3 (dpkg python3.12 3.12.3-1ubuntu0.17) |
| SQLite | 3.45.1 | 3.45.1 (dpkg libsqlite3-0 3.45.1-1ubuntu2.9) |
| OpenSSL | 3.0.13 | 3.0.13 (dpkg libssl3t64 3.0.13-0ubuntu3.16) |
| libseccomp2 | 2.5.5-1ubuntu3.1 | 2.5.5-1ubuntu3.1 |

## Root-absence verification (read-only, 2026-12-31T01:15:26Z; nothing created)

- `/home/hatch/covenant-lab`: ABSENT
- `/home/hatch/covenant-lab-r3`: ABSENT
- `/home/hatch` itself: ABSENT (`/home` holds only `opc` and `ubuntu`)
- `/var/lib/covenant-lab`: ABSENT; no covenant mounts; no covenant entries
  under `/var/lib`

## Staging (verified on the guest 2026-12-31T01:16:54Z)

- Bundle copied from `~/workspace/your_files/covenant-r12-guest-staging-2026-12-30/`
  to `/home/ubuntu/astra-staging/` on the guest. The bundle contains only
  `inputs/` and `SHA256SUMS.txt` — no held for-astra reply draft is inside
  it, so nothing was excluded.
- Full-tree `sha256sum -c SHA256SUMS.txt`: **1,028 OK, 0 FAILED**
- Pinned inputs vs `covqual-harness-1.1.json`: **29/29** size + SHA-256 match
- Node: `inputs/bin/node`, 126,879,696 bytes, SHA-256
  `e32e2d16081cf644f88392934288086e7662529d0d43277c34f7aad2207cfafb`,
  `./inputs/bin/node --version` → v24.22.1 — matches the r12 pin.

## In-guest disconnect (final step)

- Executed as a detached root unit (systemd-run) so it completed after the
  SSH session died: phase 1 masked + stopped `systemd-networkd` and
  `systemd-resolved` (masking per the x86-2 lesson — an unmasked networkd
  restart re-raised the link once there); phase 2, after a 25-second grace
  window, `ip link set ens3 down`. The script recorded the service
  is-enabled/is-active states and the post-link-down state (default-route
  count, ens3 addresses, link state) on the guest at
  `/home/ubuntu/readback/disconnect-verification.txt`.
- **Deviation, named plainly:** the pull-back of the guest readback files
  failed. Proxied SSH polling could not fetch the phase-1 flag or the files
  inside the grace window — connectivity was already dropping during phase 1,
  and the scp attempt closed ("proxy read: Broken pipe / Connection
  closed"). The masked/inactive service states and the post-link-down state
  therefore stand recorded in the guest-side file (readable via the serial
  console) but were NOT read back by Alfred. The environment and staging
  readbacks in
  `~/workspace/covenant-evidence-response/r12-guest-x86-3-2026-12-30/readback/`
  are verbatim reconstructions from Alfred's live session output captured
  before the disconnect, labelled as such, with a disconnect note beside
  them.
- External verification from this VM after the disconnect: SSH to
  132.226.102.220 fails (connection closed via the proxy, exit 255). The
  guest is unreachable over the network, as designed; the serial console is
  out-of-band and unaffected.

## Remaining (in this order, after this record)

1. Attach the VCN deny-all NSG to covenant-x86-3's VNIC (Mike's console
   steps, as done for x86-2) — the network statement in the reply is not
   complete until this is done.
2. Release the held `for-astra\` reply, rewritten with x86-3's true
   actuals (this record is its source).
