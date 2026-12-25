# Blood HTTP — findings (2026-12-25)

Question: our stdlib survey found `std.sys.Net` (raw sockets) but no HTTP module in `std` — yet firecrawl-blood (fcb) bundles an `http` package credited to Anomaly. Where does it live, and can a Blood program use HTTP today?

## Where the package lives

The `http` package is a **first-party package inside the `anomalyco/blood` repo itself**, at `pkg/http` — a package, not part of `std`. That is why the stdlib survey missed it.

- fcb's `package.lock` pins it: url `https://github.com/anomalyco/blood.git`, path `pkg/http`, version `0.1.0`, ref `refs/tags/v0.0.20`, commit `aca318dd3399d2e5fd63f1c4ac201eb34419c615`.
- Its own dependencies live in the same repo: `pkg/html`, `pkg/schedule`, `pkg/tls`, `pkg/tls/io`.
- Install path: `blood pkg add http` (prints the Dep + Grant lines for authority approval; paste them into `package.blood`), then `blood pkg lock`. A `.Blood`-source dep resolves at **your compiler's own tag** — our lock (Blood 0.0.23) pinned `refs/tags/v0.0.23`, commit `f3fc22cb0beab5bef698feaf274a7d472deb61af`, 5 verified dependencies.
- The HOL registry (hashgraph-online/awesome-blood `blood.json`, 37 entries) carries **no** http entry. The canonical home is the anomalyco/blood repo, full stop.
- License: the package is part of the MIT-licensed blood repo (fcb's own `licenses/blood-LICENSE` agrees). Using it as a dependency is clean. fcb itself is AGPL-3.0 — this work read fcb only to learn the dependency wiring; **no fcb code was copied**. The probe below is original.

## The usage pattern

Declare the dep with its full capability ask, and grant the transitive caps (exact lines `blood pkg add http` prints):

```blood
deps: [
    Dep { name: "http", source: .Blood, caps: [.Clock, .Fs, .Net, .Process, .Random, .Scheduler] }
]
grants: [
    Grant { via: ["http", "schedule"], caps: [.Clock] }
    Grant { via: ["http", "tls"], caps: [.Fs] }
    Grant { via: ["http", "tls.io"], caps: [.Fs, .Net] }
]
```

Use the abstract client service in your functions; wire the host once in `main`. Minimal sketch (from the probe, which is original code):

```blood
fn fetch(url: str) -> str needs { http.Client } fails { http.ClientError } {
    let req = http.ClientRequest.get(url)
        .with_timeout(http.ClientTimeout { total_ms: 10_000 })
        .with_max_response_bytes(64 * 1024)
    let resp = http.Client.execute(req)?
    "status=${resp.status} body=${std.text.from_utf8_lossy(resp.bytes())}"
}

pub fn main() needs { std.sys.Env } fails { http.ClientError, std.sys.IoError } {
    let cfg = http.ClientFetchConfig { allow_http: true, allow_private_ips: true }
    provide { std.sys.Host, http.DnsLookup, http.ClientFetch(cfg) } {
        std.sys.Stdio.write_out(fetch("http://127.0.0.1:8791/") + "\n")?
    }
}
```

Facts that matter:

- `http.ClientRequest` has `get/post/put/patch/delete/head` plus `with_*` builders; `http.Client.execute(req)` returns a buffered `ClientResponse` (`.status`, `.bytes()`, `.header(..)`, `.json<T>()`, `.filter_status_ok()`).
- Two host wirings: `http.Client.Host` (pool/reactor, for `main`) or `http.ClientFetch` (single-hop HTTP/1.1 per request, no pooling — the right default for small tools). Tests can `provide { http.Client.Stub(..) }` and answer requests with no network at all — the package ships its own fake, same shape as our spell-test law.
- **Fail-closed defaults:** cleartext `http://` is refused (`RequestError.Insecure`) unless `allow_http: true`; non-global/private IPs are refused unless `allow_private_ips: true`. Both opt-ins are explicit, in the open, per configuration.
- The capability jail applies to the package too: the Dep's `caps` list is checked, transitive packages need Grants, and ordinary code still declares its own `needs` — the probe's first `blood check` was rejected because `std.os.args()` needs `std.sys.Env` and `main` had not declared it. The gate caught the author of the probe. Good.

## The proof (probe at `~/workspace/blood-deep-dive/http-probe/`)

Toolchain: blood 0.0.23. `blood check` ok, `blood lint` 0 findings, `blood test` 1/1, `blood build` → 1,715,640-byte native binary. Timings on this shared VM (1.5 CPUs, pessimistic): `pkg lock` 10.6s, first `check` ~22s, `build` ~54s, warm `test` ~2.2s.

- **Local — PASS.** A Python `http.server` on 127.0.0.1:8791 served the known string `BLOOD-HTTP-PROBE-OK the court keeps its receipts`. The Blood binary printed `status=200 body=BLOOD-HTTP-PROBE-OK the court keeps its receipts` — byte-exact.
- **WAN — FAIL, environment-shaped.** `http://example.com/` and `http://info.cern.ch/` both failed with `http.ClientError` (rc=1) after the timeout-shaped wait. Control: `curl http://example.com/` from the same VM returns 200 in 0.68s — through the sandbox's proxied egress (the name even resolves into the 198.18.x proxy range). A native binary dialing directly cannot ride that proxy path. This is the same egress wall recorded for markdowner and raw Chromium on this VM: **a VM finding, not a Blood finding.** The code path that failed on WAN is the identical path that succeeded on loopback.

## Limits and caveats

- **TLS:** `pkg/http` speaks TLS 1.3 via `pkg/tls`, and the package's own header says it plainly: Blood's cryptography and TLS are early pre-alpha and **unaudited**. Per the court law, no HTTPS in the proof and no HTTPS spell until that changes. Plain HTTP only, for public or local data, nothing sensitive — an HTTP fetch carries no confidentiality anyway.
- **Version churn:** the package is `0.1.0` in a pre-1.0 language with no backward-compatibility promise. fcb pinned v0.0.20; our lock took v0.0.23. Pin per project with `package.lock` and expect API drift.
- **Capability weight:** the Dep asks for six caps (Clock, Fs, Net, Process, Random, Scheduler) — Fs/Process serve its TLS and runtime machinery, not your code. A spell that takes this dep is **not** a Stdio-only spell; its stance changes, and Blood Presence would (correctly) read it as an open stance. HTTP spells are a different class from the jailed first writing and must be labeled as such.
- **AGPL boundary:** fcb is a study reference only. Nothing from it was copied; the dependency is Anomaly's MIT package used as a dependency.

## Verdict

**Yes — this is a real lego.** HTTP in Blood today = the first-party `pkg/http` package from the anomalyco/blood repo, added with `blood pkg add http`, used through the `http.Client` service with an explicit host wiring and fail-closed defaults that must be opted out of in the open. The local proof passes end to end (check, lint, test, build, live fetch, byte-exact body). The WAN failure is this VM's proxied egress, already documented for other tools. Build with it for plain-HTTP, public-data jobs — a read-only ledger RPC caller (XRPL JSON-RPC over HTTP POST) is the natural first spell-shaped use. Keep TLS out of it until upstream's crypto is audited, and never let an HTTP spell hold a key: the fetch is a hand, not a vault.
