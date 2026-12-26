# Research notes — bloodyframes, videos from code

Filed 2026-12-25. Source: an X post by @TunaCookie_ on 2026-12-25, and the repo `tuancookiez-hub/bloodyframes` on GitHub. Mike sent the post link on 2026-12-25. This note reads the repo README firsthand on the same day. The court built nothing. The court ran nothing. Every project claim below comes from the repo README or the post, with the source named.

## What the project is

- bloodyframes makes videos from code.
- The author writes a function that returns the picture for a frame number. The tool draws every frame, adds the sound, and saves a film file.
- The repo description names the inputs: SVG, captions, footage, sound, shaders, and 3D.
- The license is MIT.
- GitHub records the creation date as 2026-12-23. GitHub records 27 stars at filing time.
- The version is 0.1.0. The README calls the work early, made and tested on Windows.
- The install text pins Blood 0.0.23. The text states the reason in plain words: it has to be this version, because Blood changes quickly. The pin matches the court pin exactly.
- The README declares the project independent. The project holds no affiliation with the Blood team, the fframes team, or the HyperFrames team.

## How a film is written

- A scene is one Blood file with two functions. The `film` function states the size and the length. The `draw` function takes a frame and returns the picture of that frame as SVG.
- The rest of the scene is ordinary code: easing, springs, timelines, and several scenes with transitions.
- The scene compiles into a small library. The program `bf` loads the library. A save recompiles only the scene, and a preview follows within one or two seconds.
- Fonts, pictures, footage, and sound sit in a media folder beside the scene.
- The commands are `bf new`, `bf preview`, and `bf render`. The ending of the output file name chooses the format. FFmpeg writes every format: MP4, MOV, MKV, WebM, GIF, WebP, and still pictures.
- A viewer can write comments on the preview picture. A coding agent that reads along receives each comment at once. The repo ships an `AGENTS.md` and a skill file for coding agents. Each command answers an agent with one line of JSON under a flag, and an error arrives as a structured record with file and line.

## How it renders and encodes

- SVG is the contract between a scene and the renderer. The scene returns SVG text. The renderer reads the SVG.
- About three quarters of the code is Blood: the renderer for SVG and text, the 3D models, the Lottie player, the captions, the sound mixer, the film file writer, and the commands.
- C holds 18 percent of the lines: the graphics card calls, OpenGL, the preview window, the start of FFmpeg, and the loading of a scene. The editor page is HTML, CSS, and JavaScript at 5 percent. The graphics card kernels are GLSL.
- Workers draw frames at the same time. One encoder takes the frames in order.
- On an NVIDIA card, finished frames never leave the card. The card decodes the clips, draws the frames with filters, shaders, and 3D, and encodes them. FFmpeg then reads the sound and joins it with the picture. FFmpeg also reads clips the card cannot decode.
- Other cards draw through Vulkan 1.2. The README states that nobody has tried an AMD or Intel card yet. A frame the card cannot draw falls back to the processor. The `--draw processor` flag keeps all drawing off the card.
- Sound work stands in the tool: several tracks, fades, ducking, effects, loudness, and a limiter. The tool reads the tempo, the beats, and the bars of music, so cuts can land on them.
- Captions take WebVTT, SRT, and Whisper files with timed words. Four ways mark the spoken word.
- A runaway scene gets a hard bound. The engine gives up on a scene after 10 seconds or 2 GB, and the preview continues with the next save.
- Check commands stand beside the render commands: `inspect` for mistakes with line numbers, `strip` for a sheet of frames, `still` for one frame, `onion` for a movement in one picture, `timeline` for scenes and sounds, `beats` for tempo, and `audio` for a loudness report.

## The speed claim, as the project states it

- The test film runs 28 seconds at 1080 by 1920, with 836 frames, captions, footage, and sound.
- bloodyframes with a graphics card: 4.3 seconds of processor time and 1.1 GB of memory. fframes with a graphics card: 7.4 seconds and 2.8 GB. HyperFrames with a graphics card: 143 seconds and 3.7 GB. Without a card the same film takes bloodyframes 61 seconds of processor time and 1.7 GB.
- The method stands in the README: the middle of three to five runs, in turns, on one 6-core desktop PC with an RTX 3070, with each program held to a quarter of the processor while the PC was in use. The files were not matched for quality.
- The README narrows its own claim in plain words. The comparison compares designs, not languages. The code that draws on the graphics card is C. One film on one PC can turn out differently elsewhere.

## The stated limits

- Version 0.1.0, and Blood is an early pre-alpha. The README tells the reader to expect both to change.
- A frame must depend only on its frame number. Frames draw at the same time and out of order.
- Width and height must be even.
- SVG the renderer does not know is left out of the drawing. The preview, render, and inspect commands report the omission.
- Windows comes first. macOS builds and passes its tests on GitHub machines and draws on the processor. Linux builds and stands little tested, under WSL2 only.
- Cards need Vulkan 1.2 to draw. AMD and Intel cards stand untested.
- The browser editor stands tried only in Chrome on Windows.
- Long lines of Chinese or Japanese text do not break by themselves yet, because the lines hold no spaces.

## Court assessment

This section is ours. The sections above are the project record.

- The frame rule is the point. A frame depends only on its frame number, so the same scene gives the same film on every run. The film is a function of the code. A scene file is a receipt: a reader can re-run the scene and check the film. The court receipt habit and the tool design agree.
- The tool is a candidate instrument for court campaign material. Spell spotlights and animated diagrams come out of ffmpeg and PIL by hand today. A scene in Blood is code: reviewable, diffable, and re-runnable by the next builder. The project test film stands at 1080 by 1920, the court Reel shape.
- The check commands fit the court pattern. The tool inspects its own output and reports mistakes with line numbers before a human watches the film.
- The fit has friction. The project is Windows first, and the graphics path stands tested on NVIDIA only. The court stack is a Linux VM with no graphics card. The processor path exists, and the README prices it: the same film takes about fourteen times the processor time without a card.

## The honest limits

- The court has not run this program. No court build, render, or trial stands behind any number in this note. The numbers are the author record, quoted with the method attached.
- The project is not a spell. The court adopts the project as no dependency.
- A trial needs the word from Mike. No word stands given yet.
- Relation to the court: none. The court made no contact.
