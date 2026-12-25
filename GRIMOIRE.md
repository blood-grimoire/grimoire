# Grimoire — what Blood magic can do (brainstorm, Mike + Alfred, 2026-12-25)
Ideas bank of the blood-grimoire house. **Mark of Blood was BUILT 2026-12-25** on Mike's tap — see `mark-of-blood/README.md` for receipts (check/lint clean, tests 3/3, tamper test caught by both the Blood binary and an independent Python cross-check). The rest remains unbuilt. Hard line from the deep dive holds for all of it: experimental only — no keys, payments, production, crypto/TLS.

## The one real power (verified hands-on, 2026-12-25)
Blood's effects system makes a program's reach *provable at compile time*: a function/binary only touches Fs, Env, Net, Stdio if its `needs {}` declares it, and the test runner enforces the same at the root. Combined with native speed (~90x Python on compute loops), tiny binaries (67-152K), a 36ms warm check loop, and Python interop that works today (stdio pipe + ctypes cdylib) — Blood's niche for us is **small, fast, capability-jailed tools that agents can safely be handed**.

## Spell → code mapping (Mike's picks, 2026-12-25)
- **Mark of Blood** — a provenance mark: stamp data/files so every later touch is identifiable; in code, the marker type/service name. A marked thing reports its handlers back to you.
- **Scent of Blood** — detection: a fast native sniffer that smells a specific thing in a stream (leaked secrets in agent output, a capability used out of lane, a known scam pattern) and generates power (alerts/tokens of attention) when it catches the scent.
- **Blood Tap** — conversion: wake a spent resource and convert it to a universal one (format/token/cache conversion utilities).
- **Blood Strike / Heart Strike** — the core kernels: the main compute functions; Heart Strike = the cleaving version that hits a target and its neighbor (paired records, linked accounts).
- **Blood Presence** — the runtime stance: the mode a the house tool runs in (declared capabilities as its presence).
- **Blood Boil** — AoE purge/transform: make everything in an area erupt at once (batch re-check, batch re-mark).
- **Vampiric Blood** — surge mode: temporary capacity/health boost under load, time-boxed.
- **Bloodworms** — spawn tiny jailed checker processes off a main tool; they crawl, nibble, and feed health (results) back to the host.
- **Dancing Rune Weapon** — shadow twin: a second process that mimics the first one's actions for verification/replay (sim-vs-verifier pattern).
- **Rune Tap / Death Strike** — self-heal: recovery functions; Death Strike heals more the more disease (errors/debt) is on the target — cleanup that scales with the mess.
- **Hysteria** — overclock with a health cost: burst mode with a hard budget.
- **Will of the Necropolis** — the failsafe at the threshold: below X, damage counts less (degraded-mode guard).

## Candidate first builds (smallest first)
1. **Scent of Blood** (smallest, most Alfred-shaped): Stdio-only Blood sniffer, fed by Python, that scans agent/tool output for secret-shaped strings and capability violations. Jailed by construction — it can *only* read stdin and write stdout; the compiler proves it can't exfiltrate what it finds. Directly serves our secret-handling discipline.
2. **Mark of Blood** — ✅ BUILT 2026-12-25 (`mark-of-blood/`): Stdio pipe validator/stamper for agent work products — checks a document carries its provenance mark, stamps it if the caller is granted. Ace's Test-19 jailed-validator pattern, our mark.
3. **Bloodworms for TrustLink/Mermaid-adjacent data**: many tiny jailed checkers validating link/registry rows at native speed, Python orchestrates. (Bigger; later.)
4. **Dancing Rune Weapon**: shadow-replay verifier for small deterministic decisions. (Later; overlaps existing verifier lanes.)

## Not yet
- Anything touching XRPL signing, wallets, payments, real user data, or production paths. Pre-alpha + unaudited crypto/TLS = lab only.
