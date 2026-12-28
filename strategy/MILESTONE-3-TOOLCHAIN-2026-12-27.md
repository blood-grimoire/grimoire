# Milestone 3 — Toolchain and qualification (2026-12-27)

**Built under Mike's green light of 2026-12-27 19:45 PT and his
gate release of 19:46 PT (processing the grimoire and
build-on-blood trees for this milestone, this session).**
Plan authority: GAME-PLAN.md (Astra §11 milestone 3). Work ran in
five packages plus a rider. The court's pin did not move: **the
court stays on Blood 0.0.23**; this milestone produces the evidence
for any future pin ruling, which is Mike's.

## The compiler artifacts, pinned by digest

A version string alone does not identify a build environment
(GAME-PLAN item 44). Both compilers are pinned here by the digest
of the actual binary:

| Compiler | Version string | Binary SHA-256 | Notes |
|---|---|---|---|
| 0.0.23 (court pin) | `blood 0.0.23 (#304e45c1, store vintage #ce5d0f30)` | `94a976eface5c6d2aa6e47ecc67791e0efbd041c6cc01b56c430428855e3d654` | At `~/.blood/bin`; every court build and check in this milestone ran under it unless a row says otherwise. |
| 0.0.25 (comparison) | `blood 0.0.25 (store vintage #e480e909)` | `1b4f8035447afe307ce1c48239579948ddab8b0014e09f44661e7eafd63192de` | Installed isolated at `~/workspace/m3-work/blood25` from the upstream anomalyco/blood `install.sh` (fetched 2026-12-27, installer SHA-256 `274a4dcb8b763c0f565110f77aa764f26b1d46dd071cbed569ecf195ede8adb3`, `--root` install). **Its version string carries no build hash; the binary digest is the only pin.** |

Host for all runs: clang 23.1.8 (the published BoB results used
19.1.7), Node v24.22.1, Python 3.12.3, wasm-ld present, no Go.
/tmp on this VM is a 512 MB tmpfs; all builds ran with
TMPDIR pointed at workspace disk (an early Package A failure
traced to ENOSPC there — a host limit, not a compiler defect).

## Package A — the 0.0.23 baseline (three named checks)

Clones taken fresh 2026-12-27: blood-bench @ `563d1e2`,
blood-wasm @ `cb28090`, blood-cages @ `f64adea` (all 2026-12-26).
Each repo's own published evidence was read first; the suites
then ran under the pinned 0.0.23.

**blood-cages — behavior PASS; byte-identity FAIL (named).**
The Python SDK behavioral checks all pass (suite total 168/174;
the 6 failures are exactly the byte-match checks), the Node SDK
passes 182/182 against the committed wasm, the C caller passes
21/21 (grid 2352, null-trap 9). All 6 cages build dual-identical
within 0.0.23 with 0 imports. But byte-identity against the
committed 0.0.22 artifacts **fails for all 12 artifacts** (6
native .so + 6 wasm): 0.0.23 builds are uniformly larger (e.g.
json-depth-guard.so 79,824 B, sha `786e7dae…`, vs committed
74,256 B, sha `0c5bc4a3…`). The guarantee that survives is
behavioral identity; the guarantee that does not is byte
identity of compiled artifacts across the version step.

**blood-wasm — PASS.** The probe verdict under 0.0.23 is PASS
(receipt written in the clone: results/wasm-probe-20261228.json);
runtime checks pass (WASI hello; pure-export 4/4); blood tests
1/1 + 2/2; playground verify 50/50. Module bytes differ from the
0.0.22 published set, all smaller (wasip1 4,660→3,226 B sha
`7465f65e…`; unknown 3,670→2,889 B sha `c822e103…`; pure-export
2,799→2,795 B sha `656593fc…`); dual-build deterministic within
the version.

**blood-bench — BLOCKED as written; supplementary evidence
strong.** All three harness scripts hard-pin
`EXPECTED_BLOOD = "blood 0.0.22"` (run_bench.py:33, no env
override) and exit on 0.0.23: the suite, as written, cannot be
run under the court's pin. That is a finding about the harness,
recorded, not fixed (upstream code is not ours to fix in this
lane). Supplementary runs using the harness's own build commands
(binaries preserved in the lab) show **all 3 workloads × Blood /
C / Node / Python outputs byte-identical to the published 0.0.22
receipts** (checksum `8944424696091104219`, sink
`1641448291504777776`; token tokens=115043 digest
`15217536190285936553`; stream records=123372 digest
`6495373632529972942`). Ad-hoc median-of-9 timings on this host
(different hardware from the published runs; labeled ad-hoc):
checksum Blood 41.703 ms vs C 41.019 (ratio 1.017; published
1.012); token Blood 52.387 vs C 88.738 (0.59; published 0.645);
stream Blood 97.785 vs C 108.123 (0.90; published 0.89). The
qualitative claims hold.

## Package B — the 0.0.25 comparison (compatibility matrix)

Runs in the lab (script + log preserved). Same-version rebuilds
are byte-reproducible; cross-version byte identity is not the
pattern anywhere in this milestone.

| Component | 0.0.23 | 0.0.25 | Verdict |
|---|---|---|---|
| Mark of Blood | build ok, test 3/3, stamp fnv1a64=14668236607708788663, check exit 0 | identical in every field | behavior + stamp **identical** (the M2 observation re-verified) |
| Blood Sigil | Tier 1: 9/9, ok=21 invalid=16, exit 1 as specced. Tier 2: corpus 266, mutations 196/196 refused, ORACLE AGREE 265 lines (xrpl-py 5.2.0) | identical in every field | behavior **identical** |
| Cartridge core wasm | 48,519 B, sha `4df1472a…` — byte-identical to the chapter clone's committed build | 48,772 B, sha `5341e80b…` | behavior not separately re-run; **bytes differ** |
| Game core wasm | 48,027 B, sha `a9a43633…af251` — the proven artifact, exact | 48,144 B, sha `8c412d1b…` | **runtime identical**: the scripted smoke passes on both builds with the identical result (wave 1 cleared in 1335 steps, earned 329, docked 5, reds 3, zero imports); **bytes differ** |

## Package C — COM items

Full text appended to the battery record
(strategy/COM-BATTERY-2026-12-25.md, Milestone 3 addendum);
the original verdicts stand unrewritten.

- **COM-01 — RESOLVED.** Census package.blood aligned 0.1.0 →
  0.1.1 (chapter commit `6ce9436`); fresh proof: check ok,
  test 8/8, census.py cross-check AGREE on all 7 cases incl.
  live testnet.
- **COM-04 — mechanism PROVEN, re-verdict recommended.**
  Resolution-layer refusal demonstrated with zero wire contact
  on loopback-resolving names; corroborated by the court's own
  Census fixture. Residue named: the timing variant unexercised;
  DNS substituted by hosts file; refusal surfaces as an
  undifferentiated FETCH_ERROR.
- **COM-06 — bounded disposition.** Response size bounded at
  the wire; execution time bounded for the four client spells;
  **memory bounded in no spell**, and the 0.0.23 flag surface
  exposes no memory-limit control. Closure condition named in
  the addendum.
- **COM-10 — restrictions RETAINED**, unchanged, stated.
- **COM-12 — READY TO REQUEST, not manufactured.** The
  evidence is substantially ready; the review needs a named
  reviewer and a defined scope via Mike's/SOL's channel. Astra
  reviewed the book, not the Communion code; SOL authored the
  design. Making the request is Mike's word.

## Package D — the settlement-compatible Console reader

In the ledger-console repo @ `c56e85c`, alongside the frozen
reader (untouched; **no re-freeze** — a re-freeze remains
Mike's separate call):

- `tools/recompute_current.py` — reads the current live format
  (v1.3 plaintext + Amendment E settlement + v1.5 credential
  entries) from the house accounts' histories; mirrors the
  house deriveSheet including E4/G2. An unknown entry kind or
  type **refuses the trail by name** (`UNKNOWN type=<t> at
  seq <n>`) — never a silent skip.
- `tools/test_readers.py` — **8/8 PASS** (v1.1-shape, v1.3,
  settlement, credential fixtures; unknown type and kind
  refusals; tamper → CHAIN invalid at seq 3; cross-reader
  agreement).
- `COMPATIBILITY.md` — the version × reader table, including
  the one stated divergence: the house's deriveSheet passes
  unknown types through counting only data.xp, where the new
  reader refuses by name; agreement holds on every existing
  trail.
- **Demonstration:** `--demo` AGREEs field-for-field with the
  house /sheet on all three live trails (Terramike mainnet:
  3168 XP, L10, 57 events, 0 honors; Ace testnet: 32 XP, L1,
  3 events, 1 honor; Vector testnet: 82 XP, L1, 3 events),
  and its text output is byte-identical to the cartridge lab
  recompute on all three.

## Package E — Phase 0 retrofit, 13 of 13

The remaining thirteen first-writing cast spells now carry the
full SPELL-SPEC anatomy (spell.yaml, SPELL.md, SKILL.md,
SECURITY.md, CHANGELOG.md, fixtures/, evidence/RECEIPTS.md) —
documentation and evidence only, no behavior changed. Receipts
were re-run fresh under 0.0.23 on 2026-12-27 for every spell
(check ok, lint 0, tests passing — counts in each repo's
RECEIPTS.md), and every fixture in every repo was produced by
running the spell itself. Commits (each rebased over the org's
MIT LICENSE commit and pushed): scent-of-blood `8582b61`,
bloodworms `915c277`, blood-strike `20ffa30`, heart-strike
`1005d3e`, blood-tap `d8a2cb1`, vampiric-blood `27080cf`,
blood-boil `eaa4bee`, blood-presence `999c91b`,
dancing-rune-weapon `cbe3b98`, rune-tap `582cd7d`,
death-strike `4d329bd`, hysteria `def058d`,
will-of-the-necropolis `64c6c58`. Mark of Blood, the proof
spell, was already retrofitted 2026-12-25. Where a spell's
evidence could not support the template's stronger language,
the retrofit says the narrower thing (e.g. Blood Presence's
card is a source scan, not the compiler's proof; the kernels'
checksums are named as checksums, not hashes, in their
SECURITY.md files). Every spell.yaml's independent_review
stands **pending** — no spell moved state in this milestone.

## Rider — the first pilot's friction notes

Filed in the pilot guide
(strategy/AGENT-DOOR-PILOT-FOR-ACE-2026-12-27.md, Rider
section): (1) the harness's sibling-checkout requirement
(`../../bloodhook-defense/dist/game.wasm`) now stands in
step 6 with the exact layout; (2) the ~131 KB claim body
measured — **99.8% step log** (2,842 simulation steps at
~41 B on a run reproducing Ace's score of 134; all other
fields together 242 B), with bounded options recorded and
no format change recommended.

## The exit condition, claimed exactly as far as the evidence reaches

**The team can now identify exactly which artifacts and
guarantees survive the compiler transition — as follows.**
Across 0.0.22 → 0.0.23 → 0.0.25, everywhere tested:
**behavior, outputs, verdicts, and stamps survive** (cages
behaviorally, wasm probe and runtimes, bench workload outputs
byte-identical, both M2 spells identical in every field, the
game core runtime-identical under both compilers).
**Byte-identity of compiled artifacts does not survive a
version step** (12/12 cage artifacts, all wasm modules, both
cores) — while same-version rebuilds are byte-reproducible.
Two qualifications stand open by name: the blood-bench harness
cannot run as written under the court's pin (its pin is
hard-coded to 0.0.22), and 0.0.25's compiler is identified
only by its binary digest, its version string carrying no
build hash. **No pin change is made or implied by this
record**; the court stays on 0.0.23 unless Mike rules.
