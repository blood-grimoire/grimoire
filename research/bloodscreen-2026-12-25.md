# Research notes — Bloodscreen, a screen recorder in Blood

Filed 2026-12-25. Source: a filing from Mike on 2026-12-25, evaluated in the main chat on the same day. The lane verified the repo record through the GitHub API the same night. The court built nothing. The court ran nothing. Feature and benchmark claims below come from the project record as the main chat read it, with the source named.

## What the project is

- Bloodscreen is a screen recorder and demo editor for Windows 11.
- The program stands written entirely in Blood.
- The project stands as a rewrite of OpenScreen.
- The rewrite carries no Electron, no ffmpeg, and no C.
- The repo is `tuancookiez-hub/bloodscreen`.
- The author is the Bloodyframes author. The court filed Bloodyframes earlier the same night.
- GitHub records the creation date as 2026-12-25.
- GitHub records 5 stars. The main chat evaluation read 5 stars, and the lane read at 20:58 PT on 2026-12-25 read 5 stars.
- The license is MIT. The lane verified the license through the API.
- No release stands published. The lane verified the empty release list through the API.
- The repo carries five topics: blood, openscreen, screen-recorder, video-editor, and windows-11.
- No `blood-lang` topic stands set. The awesome-blood discovery machinery reads the `blood-lang` topic. The machinery will not see this repo until the author adds the tag. Bediz and Autopsy carry the same gap.

## The shipped shape

- The repo holds 24 `.blood` files. The lane counted the files through the API tree.
- The files cover the film core, the editor UI, the Windows layer, and one test file.
- Everything that runs is Blood.
- The Python and PowerShell in the repo are build tooling only: one build script and five tools under `tools/`.
- GitHub's language meter reads the repo as Python. The meter counts the tooling. The shipped program is Blood. Autopsy carries the same wrinkle.

## How it works, as the filing states it

- One program of 1.5 MB talks straight to Windows.
- The program calls Graphics.Capture, WASAPI, Media Foundation, and Direct2D.
- The program records screen or window at 60 frames per second with system audio.
- The view auto-zooms where the pointer rests.
- Captions come from Whisper running on the device. Nothing uploads.
- The editor cuts, changes speed, crops, blurs, adds notes, and sets keyframes.
- Exports go to MP4 and GIF.
- Projects open and save in the `.openscreen` format.
- Two themes stand in the program: Glass and Blood.

## The state, as the project states it

- The version line is 0.1. The project calls the state early in its own words.
- The program has run on one PC so far.
- No download stands offered. A reader builds the program by hand.
- The build asks for Windows 11, Blood 0.0.23, LLVM 21, and the VS2022 tools. Blood 0.0.23 is the court pin exactly.
- The microphone and webcam code stands written and untried with real hardware.
- Testing so far covers NVIDIA cards only.

## The size claim, as the project states it

- The project claims 56 MB on disk against 1,024 MB for OpenScreen and 617 MB for OBS.
- The project claims 58 MB of recording memory against 326 MB and 173 MB.
- The numbers are self-reported. This note files them as claims, not as receipts.
- The project prints its methodology and its hedges beside the numbers.
- The author writes that the numbers show the direction, not the last digit.
- The project credits OBS for doing far more.

## Court assessment

This section is ours. The sections above are the project record and the filing.

- This sighting is more than a sighting.
- Bloodscreen is clot's Windows cousin. Clot records on macOS for agents, and Bloodscreen records on Windows 11 for demo makers.
- A Blood-native recorder is a Terratran1-shaped tool. Mike's demo work lives on the Windows box: SanguineOS tours and campaign clips.
- The court installs nothing. No release exists, and the build chain is a Windows chain.
- The note carries a watch flag. When a release drops, the project earns a look on the Windows box.

## The honest limits

- The court has not run this program. No court recording, build, or trial stands behind any number in this note.
- The benchmark numbers are the author record. No court hand has re-run them.
- The project is one day old at filing time. No release and 5 stars stand on the record.
- The project is not a spell. The court adopts the project as no dependency.
- A trial needs the word from Mike. No word stands given yet.
- Relation to the court: none. The court made no contact.
