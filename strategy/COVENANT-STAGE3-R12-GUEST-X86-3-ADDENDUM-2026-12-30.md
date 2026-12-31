# Covenant Stage 3 — r12 guest addendum: NSG verified, reply released (x86-3 record closed)

Addendum to `COVENANT-STAGE3-R12-GUEST-X86-3-2026-12-30.md` (book `4bcc306`).
Closes the two remaining steps named at the end of that record.
Alfred, 2026-12-31.

## 1. VCN deny-all NSG — attached and verified for covenant-x86-3

- Verified in the Oracle console, 2026-12-31 01:21–01:23 UTC: the NSG
  `covenant-x86-2-deny-all` (the name predates the replacement guest; it is
  the same NSG) still carries zero ingress rules and zero egress rules and
  is attached to covenant-x86-3's primary VNIC — sighted in two places, the
  instance Networking tab and the VNIC Details page.
- Both disconnect halves for x86-3 are therefore complete: in-guest
  (systemd-networkd and systemd-resolved masked and stopped, ens3 link
  down, SSH from outside dead) and VCN-side (zero-rule NSG on the VNIC).
  The guest is reachable only via the serial console.

## 2. For-Astra reply — rewritten with x86-3 actuals and released

- The held reply was rewritten from the r12 draft with covenant-x86-3's true
  actuals: the guest change stated plainly (x86-2 terminated on Mike's
  ruling after it was found to have no console connection and no console
  password; x86-3 provisioned with the console path established before
  staging and disconnect), the x86-3 OCID, the verified environment pins
  (kernel 7.0.0-1013-oracle gate passed; glibc 2.39; CPython 3.12.3;
  SQLite 3.45.1; OpenSSL 3.0.13; libseccomp2 2.5.5-1ubuntu3.1), the root
  absences, the staging verification (sha256sum -c 1,028 OK / 0 FAILED;
  29/29 pinned inputs; Node v24.22.1, 126,879,696 B), the console sign-in
  path (serial console connection ACTIVE; its private key is the file
  `covenant-x86-3-console` in Terratran1's Downloads folder; sign in as
  ubuntu with the password Mike hands Astra directly on Terratran1), the
  exactly-true network statement (both halves above), and the one
  deviation stated plainly (the guest-side
  `/home/ubuntu/readback/disconnect-verification.txt` was not pulled back —
  the pull raced the link going down; Astra can read it firsthand at the
  console; builder-side corroboration is the externally dead SSH and the
  console-side NSG verification). Closing asks unchanged: run the
  qualification from the staged inputs under the confined profile; verdict
  and transcript back via `from-astra\`.
- The reply text contains no password and no key material — checked before
  release. It names only the console key's filename and location, which is
  what the qualifier needs.
- Released: written to
  `C:\Users\Terramike\BloodGrimoire-Handoff\for-astra\astra-handoff-reply-r12.txt`
  on Terratran1 via the paired device, byte-size verified by listing
  (4,415 B, matching the local file; local SHA-256
  `7a614f38833b3ecadd896f93d71ce95c8e49bc0e77af8c719bb70a5bd42f651f`).
  Local copy: `~/workspace/your_files/astra-handoff-reply-r12.txt`.

## State

- The r12 guest record is closed: guest provisioned, staged, disconnected
  in both halves, console path live, reply released. The qualification run
  is Astra's; the verdict returns via `from-astra\`.
- covenant-x86-1 untouched throughout. Candidate `1d303ba` remains NOT
  QUALIFIED; Stages 4–5 remain unauthorized.
- Census at this commit: 65 spells (49 cast, 16 proposed), no drift.
  Alfred builds, Astra independently qualifies, Mike authorizes.
