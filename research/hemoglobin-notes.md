# Research notes — Hemoglobin, a web browser written in Blood

Filed 2026-12-25. Source: the repo `G-man3207/Hemoglobin` on GitHub, at commit `b84e1861a0ecabc4cf140483c5eb40460bf9cf90`. Mike sent the link and asked for a review. The review read source text only. The local clone tripped an execution-risk check on this machine. No build ran. No test ran. No binary ran. Every claim below comes from the repo text or the GitHub repo page.

## What the project is

- Hemoglobin is a web browser written from scratch in Blood.
- The command is `hemo`.
- The browser runs on Linux.
- The project writes its own HTML engine.
- The project writes its own CSS engine.
- The project writes its own layout, fonts, and painting.
- The project writes its own JavaScript engine.
- The project writes its own WebAssembly interpreter.
- The project writes its own video decoders.
- The project writes its own network code.
- The project writes its own window code.
- The README states the build target. The build makes one program of about 19 MB. The program needs only the C library.
- The repo `AGENTS.md` forbids code from other browsers. The ban covers Blink, WebKit, Gecko, Servo, V8, SpiderMonkey, JavaScriptCore, QuickJS, Skia, FreeType, and HarfBuzz.

## The verified facts

- GitHub records the creation date as 2026-12-24 13:26 UTC.
- GitHub records 1,317 commits at review time.
- GitHub records 14 stars at review time.
- GitHub records 0 forks and 0 releases at review time.
- The repo holds 701 `.blood` files.
- The `.blood` files hold 11,823,217 bytes of source.
- The repo holds 144 `*_tests.blood` files.
- Test files sit beside the source files.
- The repo `.github` folder holds no CI workflow. Testing is a local discipline.
- The project done-gate is one command chain. The chain is `blood check && blood lint && blood test`.
- The court battery has the same shape.

## License

- The license is GNU GPL version 3.
- GPL is copyleft.
- The court copies no code from this repo.
- The court absorbs patterns and language facts only.
- Any code-level adoption is a proposal for Mike. No silent merge happens.
- The Unicode data in the repo carries the Unicode License.

## The Blood version

- The project pins Blood 0.0.23.
- The file `workspace.blood` sets the toolchain to `0.0.23`.
- The file `package.lock` pins each Anomaly dep at `refs/tags/v0.0.23`.
- The lock names Anomaly commit `f3fc22cb0beab5bef698feaf274a7d472deb61af`.
- The court runs the same toolchain. The court lock names the same Anomaly commit.

## The architecture

- The repo holds two packages. The packages are `hemo` and `engine`.
- The `engine` package declares `caps: []`.
- The compiler enforces the empty capability set.
- The `engine` package comment states the boundary in plain words. The engine turns bytes into pixels and runs page scripts. The engine touches no file, socket, clock, process, or raw memory.
- A page asks the outside world through messages. The file `engine/page/protocol.blood` defines the whole contract.
- The browser process holds the capabilities.
- Each page runs in a process of its own.
- The kernel jails the page process after start. The page process cannot open files, connect, or start programs.
- The pattern is the court capability stance at application scale. A jailed core holds no capabilities. A host holds the capabilities. One protocol file carries every request.

## The network stack and TLS

- The root package depends on Anomaly packages `http`, `tls`, and `tls.io`.
- The lock gives `http` the caps Clock, Fs, Net, Process, Random, and Scheduler.
- The lock gives `tls` the cap Fs.
- The lock gives `tls.io` the caps Fs and Net.
- The caps match the court HTTP findings in `research/http-in-blood.md` exactly.
- The browser also carries its own network stack in `net/`.
- The file `net/http1.blood` implements HTTP/1.1.
- The file `net/http2.blood` implements HTTP/2.
- The project has no HTTP/3.
- TLS 1.3 comes from Anomaly package `pkg/tls`.
- TLS 1.2 lives in `net/older.blood` for servers with nothing newer.
- The README lists one missing item in plain words. No outsider has audited the TLS.
- The largest Blood project on record treats `pkg/tls` as unaudited.
- The court law stands unchanged. Court work uses plain HTTP only. Court work makes no TLS claim.

## The WebAssembly engine

- The folder `engine/wasm/` holds 6 files.
- The files build a wasm decoder, a checker, and an interpreter.
- The engine runs wasm. The engine does not produce wasm.
- The README lists the wasm gaps. The engine lacks SIMD, threads, exceptions, and garbage-collected types.
- The repo holds no Xahau code. A text search for `xahau` returns 0 hits.
- The repo holds no XRPL code. A text search for `xrpl` returns 0 hits.
- The repo holds no Hook API bindings. The only `accept` hits are socket calls and WebDriver helpers.
- The wasm engine offers the BloodHook pipeline nothing.

## The agent surface

- The CLI prints a page as short text.
- Each answer reports a diff. The mark `+` means an element came. The mark `-` means an element went. The mark `~` means an element changed. The mark `!` means an error.
- Element references stay stable. A reference such as `e12` never names another element later.
- The command `hemo mcp` serves the same commands over MCP.
- The MCP surface holds exactly 4 tools. The tools are `open`, `do`, `look`, and `eval`.
- The MCP source states the design rule. Few tools and few words. Every tool word costs the agent room.
- The command `hemo driver` serves WebDriver and WebDriver BiDi. Playwright, Puppeteer, and Selenium suites can drive the browser.
- The driver listens on this computer only. No website can connect.

## What the court absorbs

1. **The language field notes.** The repo `AGENTS.md` ends with a section named "Blood, as we learned it". The section holds 9 hard facts about Blood 0.0.23. An enum payload cannot change in place. `match` and `is` bind views, so a spell copies values out before a mutation. `for x in v` refuses a `view Vec`. Function pointers cannot declare `fails`. Integer arithmetic traps on overflow, and `@overflow(wrap)` marks the exceptions. The notes also list the reserved keywords and the `priv fn` scoping rules. The largest Blood codebase on record learned these facts by building. Spell authors take the facts as language knowledge. Facts are not code, and no license reaches them.
2. **A citable precedent for the capability stance.** One whole browser engine compiles under `caps: []`. The compiler holds the jail. The host process holds every capability. One protocol file is the whole contract. Court stance documents can name this project as the pattern at scale.
3. **The MCP minimalism rule.** Four tools serve a whole browser. Tool text stays terse on purpose. The court spellbook already serves 3 tools. Future spellbook work keeps the same discipline. The diff answer shape is a candidate pattern for future agent-facing spell output.
4. **An independent confirmation of the HTTP capability table.** A second project lock gives `pkg/http`, `pkg/tls`, and `pkg/tls.io` the same caps the court findings record. Two locks agree. The court table stands on two witnesses.
5. **Proof an HTTP/2 client fits in Blood.** The files in `net/` implement HTTP/1.1 and HTTP/2 in Blood 0.0.23. A future spell that needs more than `pkg/http` has a study reference. The reference is GPL, so the study stays at pattern level.

## What changes for the court

- The BloodHook pipeline changes in no way. Hemoglobin compiles Blood to a native Linux binary. The pipeline compiles Blood to Hook wasm. The two paths share only the compiler.
- The HTTP findings change in no way. The findings gain one confirmation.
- The TLS law changes in no way. The law gains one witness.
- The zero-import game core changes in no way. An interpreter that runs wasm is a different thing from a wasm core with no imports.
- The spell catalogue changes in no way today. The absorbed items are knowledge and patterns, not code.

## The caution

- The repo is one day old at review time.
- The commit count is 1,317 in about 31 hours. The pace marks a burst landing, not a long public history.
- The README states the security position in plain words. Nobody has audited its security. The README warns against banking in it.
- The court ran no trial. A trial needs a word from Mike, as the fcb trial did.
- The court records Hemoglobin as a study reference. The court takes no dependency on it.
- The court made no contact with the author.
