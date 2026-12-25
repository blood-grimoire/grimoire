# Blood deep dive — Alfred's hands-on report
Date: 2026-12-25 ~02:05-02:10 PT · VM: Linux x86-64, glibc 2.39, Clang 23.1.8, 1.5 shared CPUs
Installed: **blood 0.0.23 (#304e45c1, store vintage #ce5d0f30)** via official installer (SHA-256 verified by installer). Note: repo skill snapshot says v0.0.22 — a new release landed within a day. Churn is real.
Mike approved install/run on Alfred's VM only after an execution-risk flag on the clone. Nothing on Mike's machines, nothing production.

## Receipts
- hello scaffold: check 0.835s cold / **0.036s warm**; one-line comment change recheck **0.122s**; build 0.985s; binary 100K stripped ELF; test 5.6s first run.
- probe (effects + MemFs fake): `page_size()` needs {Fs}, fallback `?? 25` on missing/parse fail; tests 3/3 (MemFs file=50, missing→25, page_count rounding); run output `page_size=50 pages_for_101=5`; build 1.41s, 151K, native run 0.027s. **Warm `blood test` still 11.1-12.9s** on this VM (1 of 3 tests cached) — check is fast, native test compile is not, here.
- Capability lockdown (replicating Ace's Experiment A test):
  - Fn using `std.sys.Fs.read_text` without `needs {Fs}` → `[check] rejected service_wiring` at main.blood:4:5, hint names the exact fix. rc=1.
  - Test calling an Env-needing fn without providing Env → **refused=1, executed=0, rc=2**, same service_wiring diagnostic. Confirmed: capability lock is enforced at the test root too, not an honor system.
- Diagnostics hit naturally: `str` has no `+` → error names interpolation / clone+push fix; cdylib build → error names the missing `ffi: Ffi { symbols: ["add_one"] }` declaration. Three errors fixed from diagnostic text alone, no doc lookup.
- Property test: buggy `rows/25` page_count, seed 0 → original failure 535 rows, **shrunk to 1 row**, replay token printed. Matches README claim exactly.
- Python ↔ Blood pipe (Ace's Test-19 pattern): Stdio-only Blood sanitizer (152K), Python piped 20,000 lines / 477,780 bytes → output **byte-identical** to Python's own clean, 0.006s total. Python in-process did the same trivial work in 0.005s — pipe pattern works, but trivial string work shows no speed gap.
- Compute kernel (20M iterations, `(i*2654435761)%1000003` accumulate): Blood native **0.027s** (incl. process start), Python **2.441s** in-process, results identical (acc=10000022869800) → ~90× on compute-heavy loops. Ace's 219×/709× vs Python are plausible in direction for native-vs-interpreted; the honest comparison class is Rust/C, not Python.
- C ABI (Ace's Test-01 question): `blood build --emit cdylib --emit-header out.h` → 67K libprobe.so + generated header; Python ctypes `add_one(41) == 42` verified. Works, raw ctypes only — no PyO3-style packaging.
- Lint nuance: lint flagged probe main's `needs {Stdio, Fs}` as unused_needs (roots provide Host themselves and leave it out of needs) — correct per the guide's CLI pattern, counter-intuitive at first glance.

## Verdict
- Agent-first surface is genuinely better, not marketing: 219-line SKILL.md, one-screen `blood guide`, embedded exact std signatures, diagnostics that name the fix. Fast *check* loop (36ms warm) does change how you'd iterate; *test/build* loop on a small VM does not feel fast.
- Ace/Zee's headline claims: lockdown — confirmed by my own replication. Speed vs Python — direction confirmed, magnitude workload-dependent. Pipe + ctypes patterns — both confirmed working today.
- Risks (project's own words): early pre-alpha, no back-compat before 1.0, ownership checker has known gaps, crypto/TLS unaudited. Version moved 0.0.22→0.0.23 in a day.
- Fit for us: experiments, jailed validator/sanitizer pipes, hot kernels behind Python, agent tooling prototypes (Ever33/Mermaid-adjacent tinkering). Hard line: no keys, payments, production, or crypto/TLS anywhere near it at this stage.
