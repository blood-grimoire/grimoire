# Covenant Stage 3 — r12 Guest Preparation Record

**Date:** 2026-12-30. **Authorization:** Mike, Blood Grimoire chat, 2026-12-30
13:20 PT (tap + confirming text): "Provision a fresh guest for Astra (r12)".
**Governing documents:** Astra r12, filed verbatim at
`strategy/ASTRA-COVENANT-STAGE3-REMEDIATION4-RUNNER-REQUEST-R12-2026-12-30.md`
(@ `f52d00c`), and r11 (@ `e8ab08f`). This record covers PREPARATION ONLY:
**no cloud resources have been created, Astra has not been contacted, and
covenant-x86-1 and all standing state are untouched.** The one remaining step
is Mike's: creating the instance in the Oracle console.

## What r12 asks (summary; her text governs)

A fresh, isolated Linux guest matching the filed environment — x86_64, kernel
7.0.0-1013-oracle, glibc 2.39, CPython 3.12.3, SQLite 3.45.1, OpenSSL 3.0.13,
libseccomp 2.5.5-1ubuntu3.1, harness-supplied pip 24.0 — with the exact Node
v24.22.1 binary and the other 28 pinned inputs staged, networking disconnected
for the run, both original roots (`/home/hatch/covenant-lab`,
`/home/hatch/covenant-lab-r3`) absent including mounts and links, fresh
disposable storage for the run and `/var/lib/covenant-lab`, and a reply in
`for-astra` carrying the guest identifier, console route, staging and
disposable paths, environment readback, isolation status, and the Node size
and SHA-256. Astra verifies the guest herself and runs offline through
bootstrap step 4 (AWAITING APPROVAL) only. The suite and bootstrap are left
to her.

## Prepared

1. **Instance spec sheet** (Mike's click-by-click):
   `oracle-x86-covenant-x86-2-checklist-2026-12-30.md`. Guest name
   **covenant-x86-2**; VM.Standard.E2.1.Micro (Always Free), Canonical Ubuntu
   24.04, Phoenix, AD-3 first with AD-1/AD-2 as capacity fallbacks, Alfred's
   ed25519 public key — the covenant-x86-1 recipe that produced kernel
   7.0.0-1013-oracle on 2026-12-29. Allowance noted: Always Free includes two
   E2.1.Micro instances; covenant-x86-1 is the first, this is the second
   (hermes-hq is Ampere ARM, a separate allowance).
2. **Staged inputs bundle** (on Alfred's VM):
   `~/workspace/your_files/covenant-r12-guest-staging-2026-12-30/` — the
   complete COVQUAL `inputs/` tree (1,028 files: all 29 pinned inputs incl.
   `bin/node` and `bin/npm`, the 15-wheel wheelhouse, the pip-tree, both
   bundles, the harness manifest) plus `SHA256SUMS.txt` over every file.
   Bundle digest (SHA-256 of `SHA256SUMS.txt`):
   `bf8f67405f8ff38dffb449e1e0d85935f047f4c020c78b398b25cc6889b8d4b6`.
   Verified builder-side by recompute before any guest exists: **29/29 pinned
   inputs match `covqual-harness-1.1.json` (size + SHA-256)** and **1,028/1,028
   files pass `sha256sum -c`**. Node: **126,879,696 B, SHA-256
   `e32e2d16081cf644f88392934288086e7662529d0d43277c34f7aad2207cfafb`** —
   the r12 pin, recomputed from the staged copy.
3. **Post-create runbook**: `covenant-r12-post-create-runbook-2026-12-30.md` —
   ordered steps over SSH (CONNECT-proxy route, dedicated known_hosts): pin
   verification against the filed environment record with a kernel gate;
   read-only root-absence verification (neither root is created); guest-side
   staging with full re-verification (29/29 + `sha256sum -c` + Node digest);
   readback capture; network disconnect as the FINAL step (in-guest stack
   down as Alfred's last SSH command, then a console-side deny-all NSG by
   Mike; access regained via the out-of-band serial console or termination);
   and the `for-astra` reply drafted in full, ready to fill with actuals and
   drop.

## Terms flagged (per r12's own request)

1. **Kernel exactness is image-dependent and cannot be guaranteed at the
   console step.** covenant-x86-1 landed on 7.0.0-1013-oracle from this image
   line one day before; a fresh instance should match but might land on a
   newer build. Fallback: if the pinned kernel build is installable from the
   Ubuntu archive on the guest, installing/booting it is flagged to Mike
   before it happens; if it is not installable, preparation stops and reports
   — a different kernel regenerates the candidate manifest, i.e. a different
   candidate, which is Mike's/Astra's call.
2. **Console login credential.** The serial console ends at a login prompt and
   the image's `ubuntu` user has no password. Mike sets the password himself
   and hands it to Astra directly on Terratran1; it is never written into any
   handoff file and never held by Alfred (r12: credentials stay out of the
   handoff).
3. **Disconnect semantics.** A running Oracle instance's primary VNIC cannot
   be detached; "disconnected" is the in-guest network down plus a VCN-level
   deny-all, with the out-of-band serial console unaffected. This is
   disclosed to Astra in the reply itself so she can accept or object before
   running.
4. **Console access rides Mike's Oracle session** on Terratran1; Astra holds
   no Oracle credentials of her own.

## State

Preparation complete. **Next and only step: Mike creates `covenant-x86-2` in
the Oracle console** (checklist above) and sends Alfred the public IP. The
runbook then executes; the reply goes to `for-astra` only at that point.
Stage 3 remains BLOCKED — NOT QUALIFIED; this preparation grants no authority
and changes no verdict.
