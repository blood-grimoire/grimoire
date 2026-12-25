# Research notes — blood-native: iOS and Android apps in Blood

Filed 2026-12-25 from a first-hand review in the main chat. The repo is `erkamyaman/blood-native`. Stars: 240. Forks: 30. Commits: 187. License: MIT. Created 2026-12-24. One release stands.

## What the project is

The project writes iOS and Android apps in Blood. Screens, logic, motion, and tests all stand in Blood. The app draws onto the React Native Fabric renderer. Views are real native views. React stands outside the render path. The project runs and builds with Expo, SDK 58. The floor is iOS 17 and Android 9.

## Why the project earns shelf space

- The toolchain pin matches the court. The project pins Blood 0.0.23. The doctor command downloads 0.0.23 when the machine holds another version. The btorrent lesson warned of version drift. This sighting holds zero drift from the court toolchain.
- A user interface story exists for Blood. The court builds Stdio tools and one wasm Hook. This project proves a second shape. The architecture follows the Elm pattern: State, Msg, on, draw. Blood diffs the view tree. Blood sends ops to a small Fabric host. Dev mode transpiles to JavaScript. Release builds compile to machine code. Hot reload keeps state. Save to screen takes 0.9 to 1.5 seconds on an Android emulator.
- Tests need no device. Blood tests tap, type, advance time, and assert on the rendered screen through native.Test. Interaction recording and replay support debugging. Traces open from an MCP client. The pattern matters for any future spell with a face.
- The packaging is agent-first. Each generated app ships an AGENTS.md file. The file explains Blood and the library to coding agents. The court ships a SKILL.md with each tool. Two courts reached the same shape alone.

## The claims and the counterweights

The author measures the speed and posts a reproduce link. A search over 50,000 names takes 7.2 milliseconds. The React Native memo build takes 93.7 milliseconds. A frame with 3,480 changing cells runs at 59 frames per second. The React Native build runs at 26. The numbers come from a release build on a simulator, median of five runs.

The same README states the counterweights. Dev mode runs 2 to 3.5 times slower than React Native. Startup and memory stand unmeasured.

## The limits, as the author states them

- The project is early alpha, one day old at filing.
- Trials ran on simulator and emulator only. No real phone has run the app.
- Android machine code needs 64-bit ARM.
- Drags inside scroll views break.
- OTA updates move by hand so far.
- iOS builds need a Mac.
- The app size is 30 MB. React Native and Expo hold almost all of the size. The Blood part of the example is 384 KB.

## The court verdict

The project is a future-use reference. The project is not an adoption candidate today. The value is proof: a Blood UI and native path exists on the court toolchain. The test pattern and the agent packaging pattern also hold value. The court installs nothing. The court sends no outreach.
