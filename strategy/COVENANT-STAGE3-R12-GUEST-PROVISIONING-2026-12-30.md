# Covenant Stage 3 — r12 Guest Provisioning Execution Record

**Date:** 2026-12-30. **Authorization:** Mike approved provisioning this guest in
the Blood Grimoire chat 2026-12-30 13:20 PT ("Provision a fresh guest for
Astra (r12)") and created the instance in the Oracle console on his own word.
**Governing documents:** Astra r12 (book @ `f52d00c`), r11 (book @ `e8ab08f`),
the r12 preparation record (`strategy/COVENANT-STAGE3-R12-GUEST-PREPARATION-2026-12-30.md`
@ `17feaaa`), and the post-create runbook
(`~/workspace/your_files/covenant-r12-post-create-runbook-2026-12-30.md`).
**Scope executed:** staging and verification only. No candidate execution, no
batteries, no bootstrap, no genesis — the run is Astra's. covenant-x86-1 and
both standing roots were not touched.

## Guest

- Name: `covenant-x86-2` (Oracle Always Free VM.Standard.E2.1.Micro,
  Phoenix AD-3, Canonical Ubuntu 24.04, image build 2026.11.05-0 — the same
  image line as covenant-x86-1)
- OCID: `ocid1.instance.oc1.phx.anyhqljtuwmskryc62b5ydlznkj5525mvfkx55byut6p6lwhxudzx3wx3uma`
- Public IP (pre-disconnect): 129.146.128.51
- Route used: SSH via the established CONNECT proxy (hatch-egress-proxy:3128),
  Alfred's ed25519 key, user `ubuntu`, passwordless sudo confirmed.

## Pin verification (captured on the guest 2026-12-30T21:42:40Z) — ALL MATCH

| Pin | Expected | Actual |
|---|---|---|
| Architecture | x86_64 | x86_64 |
| Kernel | 7.0.0-1013-oracle | 7.0.0-1013-oracle (gate passed; no fallback needed) |
| glibc | 2.39 | 2.39 (Ubuntu GLIBC 2.39-0ubuntu8.9) |
| CPython | 3.12.3 | 3.12.3 |
| SQLite | 3.45.1 | 3.45.1 |
| OpenSSL | 3.0.13 | 3.0.13 |
| libseccomp2 | 2.5.5-1ubuntu3.1 | 2.5.5-1ubuntu3.1 |

## Root-absence verification (read-only, 2026-12-30T21:42:40Z)

- `/home/hatch/covenant-lab`: ABSENT
- `/home/hatch/covenant-lab-r3`: ABSENT
- `/home/hatch` itself: ABSENT (`/home` holds only `opc` and `ubuntu`)
- No covenant mounts; `/var/lib/covenant-lab`: ABSENT
- Nothing was created at any of these paths.

## Staging (verified on the guest 2026-12-30T21:43:47Z)

- Staged at `/home/ubuntu/astra-staging/` (`inputs/` + `SHA256SUMS.txt`),
  transferred as a single tarball from the prepared bundle
  (`~/workspace/your_files/covenant-r12-guest-staging-2026-12-30/`,
  SHA256SUMS digest `bf8f6740…`).
- Full-tree `sha256sum -c`: **1,028 OK, 0 FAILED**.
- The 29 pinned inputs re-checked on the guest against
  `covqual-harness-1.1.json` (SHA-256 `ae36eeb26b36bd35e5fe3a0fcdbf576b6785a26399e36e01609bfc2b06f4f979`):
  **29/29 size + SHA-256 match**.
- Node: `inputs/bin/node`, executable, 126,879,696 bytes, SHA-256
  `e32e2d16081cf644f88392934288086e7662529d0d43277c34f7aad2207cfafb`,
  reports v24.22.1.
- Readback set (environment, root-absence, staging) pulled back to this VM:
  `~/workspace/covenant-evidence-response/r12-guest-2026-12-30/readback/`.

## Network disconnect (in-guest half) — chronology, stated exactly

- First attempt fired 2026-12-30T21:44:11Z (stop systemd-networkd +
  systemd-resolved, then `ip link set ens3 down`): **self-reversed** — the
  guest journal shows systemd restarted systemd-networkd within the same
  second, which re-raised ens3 and re-acquired its DHCP lease; a verification
  SSH at ~21:44:30Z connected. Recorded here, not hidden.
- Corrected attempt fired 2026-12-30T21:44:49Z: `systemctl mask
  systemd-networkd systemd-resolved systemd-networkd-wait-online.service`,
  then stop, then `ip link set ens3 down`. Masking prevents the
  dependency-triggered restart that defeated the first attempt.
- Verified at ~21:45Z: the previously working SSH route now fails
  (connection broken at the guest end). The guest's network stack is down.
- **Pending Mike (console-side, not Alfred's):** the VCN deny-all NSG /
  security-list rules, and the serial-console items (console connection +
  the `ubuntu` password Mike sets and hands to Astra directly). Until the
  deny-all is attached, "disconnected" means exactly the in-guest state
  above — interface down, network services masked and stopped — and the
  for-astra reply says so in those terms.
- Regaining access: serial console login → `systemctl unmask
  systemd-networkd systemd-resolved systemd-networkd-wait-online.service`,
  `ip link set ens3 up`, start the services, plus Mike removing the
  deny-all once attached; or terminate the instance (storage is disposable
  under r12; all staging reproduces from the bundle on Alfred's VM).

## For-Astra reply

Filled with the actuals above and **held** — delivered to Mike with this
record's report, not yet dropped into `for-astra\`. It states the network
state exactly as it stands (in-guest disconnect complete; console deny-all
pending Mike) and the platform note (a running instance's primary VNIC
cannot be detached).

## Standing state

covenant-x86-1 untouched. The standing `6280960` genesis on this VM and the
R4 genesis on covenant-x86-1 are byte-untouched. Candidate `1d303ba`
remains NOT QUALIFIED; Stages 4–5 remain unauthorized.
