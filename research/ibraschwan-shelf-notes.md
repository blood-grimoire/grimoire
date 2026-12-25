# Research notes — the ibraschwan shelf: ten Blood tools in one day

Filed 2026-12-25 from a review in the main chat. Mike sent the thread and asked for a review, a comparison to the court work, and the usable info filed. Basis, stated plainly: the main chat read the thread, the author repo index, and blood-fault in full. The numbers for the other nine tools are the author claims from the thread and the repo descriptions. No court member verified the nine claims.

## The author and the shelf

The author is İbrahim Çoban, handle ibraschwan. The author published ten Blood tools on 2026-12-25. Each tool stands under MIT. The author also maintains an awesome-blood list. The list is a third list, beside the neiii list and the AkashPriyadarshii list.

- blood-diff: line diff with patch-ready output. The claim: 3.2 times git diff, a 10 MB file with 10 percent changes, M5 medians.
- blood-pixel: PNG visual-regression diff on the pixelmatch rules, with an own PNG decoder and a wasm build. The claim: 7.6 times the pixelmatch CLI.
- blood-scan: parallel disk usage. The claim: 4.6 times Apple du on 1,000,000 synthetic files.
- blood-srt: SRT and WebVTT subtitle conversion and repair. The claim: 40 times ffmpeg on 1,000,000 synthetic cues. A workflow note for Mike stands here: Mike ships .srt files with X videos. The Mike need is caption creation, not conversion.
- blood-wave: WAV waveform peaks with JSON, .dat, and SVG out. The claim: 4.1 times Python wave and audioop.
- blood-jsonl: JSONL filter and project, field stats, dedup, chat-format checks, deterministic train and test split. The claim: 10.3 times a bundled Python baseline.
- blood-context: packs a source tree into one LLM-ready file, follows .gitignore, and leaves out likely secrets. The claim: 4.6 times a Python and git baseline.
- blood-touchstone: RF S-parameter batch analysis on .sNp files. The claim: 3.1 times a 10-process NumPy baseline.
- blood-fault: filesystem fault injection for tests. The tool stands read in full. The section below holds the findings.
- blood-trace: Chrome DevTools trace summarizer. The claim: 3.3 times a Node aggregation script.

The benchmarks are single-machine M5 numbers, self-run. The claims are plausible and scoped. Third parties hold no verification. The trust class matches the microGPT class.

## The comparison: two receipt classes

The shelf receipts are speed receipts. Each tool stands benchmarked against the incumbent tool the tool replaces: medians, a named workload, warm cache stated.

The Grimoire receipts are agreement receipts. An independent second implementation must produce the same answer.

The classes complement. The classes do not compete. The shelf is a reminder: "how much faster than the tool in the hand" is a receipt class the court does not publish for Grimoire or Bloodline tools. The class is the first class a normie understands. The court notes the gap in the court method.

## The nearest cousins

- blood-jsonl and RowCheck share dataset hygiene: dedup, field stats, format checks. The shelf tool is general JSONL. RowCheck aims at registry rot: duplicates under variant spellings, dead links. The tools stand adjacent. The tools do not overlap.
- blood-context and LeakCheck are mirror images. The shelf tool excludes likely secrets when packing context for a model. LeakCheck reports secrets in outgoing documents. The threat model is the same. The pipe ends are opposite. The note stands for any future Bloodline context packer.

## blood-fault, read in full

- The tool layers over std.sys.Fs. Blood code reaches the filesystem only through the service. A test provides a fault layer. The program under test stands untouched.
- The tool sweeps each failure point. The tool checks an invariant after each run. The tool flags faults the operation swallowed.
- The demo carries a proof with a villain. In-place save breaks at named points. The std write_atomic call survives all points.
- The demo carries the court discipline in one place: a Python black-box suite of 20 checks, independent of the Blood code, recomputes the demo totals alone.
- The README credits std.sim SimFs faults in the open, in place of overselling.
- The build stands on Blood 0.0.22, macOS arm64. The author labels the tool MVP.
- The keeper pattern: the effect layer as a test double. A future spell that writes files can face a fault sweep of the same shape.

## The court position

The court files the shelf as ecosystem and method material. The court sends no outreach. The court installs nothing.
