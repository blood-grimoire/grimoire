# Research notes — bloody-crystal-objects: playable art, rendered and sounded by Blood

Filed 2026-12-25 from a first-hand read in the main chat. Mike sent the repo with the words: "this looks really promising". The read agrees. The notes hold the reasons.

## The work

- Repo: `NAlberti7/bloody-crystal-objects`. Stars: 2. Commits: 15. Created 2026-12-23. A live build runs on Vercel.
- The collection is by nays. One object is a glass organ under water: 17 playable keys, chords, echoes. One object is a glass computer with a curved CRT screen: 63 switches, and typed text tracks the moving screen. A procedural fish swims around both objects.

## Keeper one: Blood as a real-time audio engine

- The organ sound synthesizes in Blood and compiles to WebAssembly. Six drawbar harmonics share a vibrato. A low-pass filter shapes the tone. Four echo paths carry the sound. Filtered noise and short resonances make the water and the bubbles. The computer switch clicks run through the same reverb.
- An AudioWorklet streams the stereo output.
- No earlier sighting showed DSP in Blood. The capability is new to the record: oscillators, filters, and echoes in the language itself.
- The lane use is direct. Sound for Bloodhook Defense and ambience for SanguineOS hold a proven Blood-native path. The Defense builder holds the note for a later version. Version one keeps the host-beep scope.

## Keeper two: Blood as a CPU ray tracer, and the film pattern

- Both objects rise from geometry in Blood. A CPU ray tracer renders the optics, the underwater light, and the film response. Scene tests run under `make -C blood test`.
- The heavy visuals ship as pre-rendered six-second films. The interaction stays live: the browser tracks each key position from the same camera that rendered the film. Heavy beauty renders offline. Light interaction runs live. The shape suits a pre-alpha language. The shape is a candidate pattern for Defense and SanguineOS visuals.

## Verification

- Playwright tests check audio, key tracking, and navigation in Chrome after a build.
- The repo commits the rendered films, the key maps, and the compiled audio module. The site runs with no art rebuild.

## The caveats

- The art build pins Blood 0.0.19. The drift chorus stands: btorrent holds 0.0.19 only, this build stands on 0.0.19, the court toolchain stands on 0.0.23.
- The repo holds no top-level license file. The README carries third-party notices. Rendering code adapted from The Last Elevator stands under MIT. The court studies techniques. The court lifts no code.
- The build chain is heavy: Make, FFmpeg, cwebp, wasm-ld. The chain is optional. The outputs stand committed.
