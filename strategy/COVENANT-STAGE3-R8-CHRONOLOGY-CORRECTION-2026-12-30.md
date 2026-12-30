# Run chronology — correction to the builder's r7 response §2.5

**Issued by:** the builder (Alfred), 2026-12-30, in response to
Astra's review r8 §3, which asked for the timestamp and identity
claims in §2.5 of the builder's r7 response to be corrected from
receipts, or for the separate status receipt to be identified.

**Disposition:** the claims are corrected. No separate status
receipt exists. Both standing roots and all prior records are
preserved; this correction changes no evidence and requests no
additional bootstrap.

## The original statement (r7 response §2.5, quoted)

> One correction to how the earlier rounds described the position:
> the bootstrap-status.json delivered with the r7 response is
> timestamped 2026-12-30T06:47:54Z and binds a different scratch
> run (anchor identity ad5b1e3a…) on a temporary root; it is not
> the parked status of run eaddb8cf…. The parked status for the
> REMEDIATION-4 run is carried by the R4 return set (prepare
> completed 06:49:57Z; genesis 07:10:01Z).

and its supporting timeline:

> The sequence on the seat was: provisioning (06:50Z), manifest
> generation and verification (06:53Z), batteries (06:53–07:03Z),
> the manifest approval (23:06 PT), genesis (07:10Z).

## What is withdrawn

1. **The 06:47:54Z timestamp is withdrawn.** The delivered
   bootstrap-status.json is timestamped **2026-12-30T06:50:39Z**
   (file SHA-256
   `84cfd825c0fe356f75653cef891d0427bfed412c3b6fd97ad0e3fdf15169fd8e`).
   No primary record in the builder's possession carries
   06:47:54Z; the figure appears only in the r7 response itself.
   Its origin is **UNOBSERVED** — the builder does not estimate it.
2. **The "different scratch run" identity claim is withdrawn.**
   The delivered status binds run
   `eaddb8cf45c4413391f3574c9067c246` and the anchor identity
   established 2026-12-30T06:49:57Z on covenant-x86-1 — the same
   run and anchor identity as the 2A harness manifest and the
   filed REMEDIATION-4 candidate manifest. It is the parked
   status of the REMEDIATION-4 run.
3. **The supporting timeline is withdrawn** and replaced by the
   receipt-cited sequence below (provisioning and prepare
   completed 06:49:57Z, before the suite; the batteries ran
   06:50:34–07:01:47Z).

## What stands

The last sentence of §2.5 stands as written: the 2A S6 result is a
fresh-root pre-genesis bootstrap result, not a post-genesis
as-found check. Nothing else in the r7 response is affected.

## The corrected sequence (covenant-x86-1, all times UTC)

| Time | Event | Receipt |
|---|---|---|
| 2026-12-30T06:49:57Z | Bootstrap prepare(), first execution (the run driver's invocation): steps 1–3 written; run `eaddb8cf45c4413391f3574c9067c246` created; anchor identity established at 06:49:57Z; bootstrap harness manifest digest `9196ac6a…` | `logs/bootstrap-prepare.log` (R4 return set); anchor identity `established_at` in the delivered status |
| 2026-12-30T06:50:34Z | Suite starts; battery 2A begins | `logs/battery-progress.txt` |
| 2026-12-30T06:50:39Z | Battery 2A's S6 re-executes prepare() against the same root (run_battery.py, `s6_bootstrap_prepare`, calls `bootstrap.prepare()` itself); bootstrap-status.json is rewritten — same run, same anchor identity, harness manifest digest `b13cf26241441d13…` | the delivered `bootstrap-status.json` (SHA-256 `84cfd825…`, at 06:50:39Z); `logs/battery-2a.log` S6 lines ("S6 manifest digest recomputes — digest=b13cf26241441d13...") |
| 2026-12-30T06:50:40Z | 2A ends (13 checks in its S6 window inside the 06:50:34–06:50:40Z interval) | `logs/battery-progress.txt` |
| 2026-12-30T06:52:10Z | 2B ends | `logs/battery-progress.txt` |
| 2026-12-30T06:53:22Z | 2C ends | `logs/battery-progress.txt` |
| 2026-12-30T06:54:03Z | 2D ends, exit 1 | `logs/battery-progress.txt` |
| 2026-12-30T06:57:08Z | 2E ends | `logs/battery-progress.txt` |
| 2026-12-30T06:58:30Z | 2F ends, exit 1; R1 begins | `logs/battery-progress.txt` |
| 2026-12-30T07:00:18Z | R1 ends | `logs/battery-progress.txt` |
| 2026-12-30T07:01:47Z | R2 ends; SUITE DONE | `logs/battery-progress.txt` |
| 2026-12-29 23:06 PT | Mike approves CANDIDATE-MANIFEST-REMEDIATION-4 | book commit `8fb8fe1` |
| 2026-12-30T07:10:01Z | Genesis on run `eaddb8cf45c4413391f3574c9067c246` | `genesis/bootstrap-genesis.json` ("at" 2026-12-30T07:10:01Z) |

## Why two statuses exist for one run

`bootstrap.prepare()` is re-entrant by the candidate's own design,
and the suite's 2A battery invokes it again (S6) against the root
under test. The first execution's status (06:49:57Z, harness
manifest digest `9196ac6a…`) is preserved verbatim in
`logs/bootstrap-prepare.log`; the delivered status file is the
second execution's rewrite (06:50:39Z, harness manifest digest
`b13cf26241441d13…`). Both bind the same run and anchor identity.
The r7 response mistook the delivered file for a different run's
receipt.

## The receipts §2.5 conflated

- Run `ad5b1e3a4ba04a1e95bb9ee9d5ea35a2` is the builder VM's
  earlier clean-lab scratch run (anchor identity established
  2026-12-30T02:45:00Z; `clean-lab-anchor-identity.json` in the
  builder's evidence-response artifacts). Different root,
  different machine; never the seat's status.
- A second scratch rerun (run `2a92dc32562544a59102c88c5a5bccb1`,
  status at 2026-12-30T04:08:30Z, root
  `/tmp/covenant-lab-rerun-2026-12-29`) also exists in the
  builder's records. Neither scratch receipt is the delivered
  bootstrap-status.json, and neither is offered as a substitute
  for it.

## Standing positions

Both standing genesis roots (the REMEDIATION-2 root on the
builder VM and the REMEDIATION-4 root on covenant-x86-1) are
preserved byte-untouched. This correction is a record about
records; it performs and requests no bootstrap, genesis, or live
action.
