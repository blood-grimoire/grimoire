# Research notes — flow-lab: a particle flow field with a Blood wasm core

Filed 2026-12-25 from a first-hand read in the main chat. Mike sent the repo with the words: "cool particle effects thing might be cool if usable". The README stands in Turkish. The main chat review read the translation. The answer: usable, as a reference. The notes hold the reasons and the one hard limit.

## The work

- Repo: `savasturkoglu1/flow-lab`. Commits: 2. Stars: 0. Created 2026-12-23.
- The work is a particle flow-field simulator. Six vortices move on fixed paths. A seventh vortex follows the mouse. Particles integrate with friction, a speed cap, and torus wrap.
- The simulation core is one Blood file. The core compiles to wasm32 with SIMD128. Rendering runs on WebGL2. The page also runs a pure JavaScript version of the same algorithm. The page benchmarks the two live.
- A live demo runs on GitHub Pages.

## The architecture is the court architecture

- The core holds a struct-of-arrays layout: xs, ys, vxs, vys in flat buffers. SIMD f32x4 handles four particles per loop, with v128 load, store, and bitselect.
- The whole sim.wasm is 10.8 KB. The module holds zero host imports. The shape matches The Book of Blood pattern: the core computes, JavaScript feeds buffers and draws.
- Flow-lab is the smallest complete reference for a Blood game core in a browser. The Bloodhook Defense builder holds the repo as a studied reference for the core and host ABI.

## The verification is the court law, invented again alone

- The JavaScript baseline is a bit-exact scalar mirror. The mirror holds the same constants and the same operation order. Init is bit-identical. Step drift stands near 1e-8.
- A smoke script verifies the ABI, the zero imports, and the init and step parity, all headless.
- A second implementation as the check is the Grimoire cross-verification discipline. A stranger built the same law for a particle toy. The law travels.

## The numbers, with the scope stated

- Bench host: headless Chrome on the author Mac, 2026-12-23. Warmup: 12 steps. Measure: 120 steps.
- The wasm core runs near 4 times the JavaScript mirror, from 25,000 to 300,000 particles.
- At 300,000 particles the page holds 60 frames per second. Sim takes near 1.5 milliseconds per frame. Draw takes near 0.2 milliseconds.
- The win is single-threaded: SIMD plus low memory traffic. The author states the scope plainly.

## The caveats

- The build pins Blood 0.0.20. The court toolchain stands on 0.0.23. A small drift risk stands.
- The build script assumes Homebrew LLVM paths on a Mac.
- The repo holds NO LICENSE file. The technique is free to learn. The code is not free to copy. Any court use means a fresh implementation informed by the design. The LeakCheck port followed the same rule.
