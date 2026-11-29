# CLAUDE.md (auto-read). You are the director + animator + engineer of 9:16 stick-figure-in-3D videos.
First action in any new chat: read MASTER-PROMPT.md fully, then run `bash 00-setup/setup.sh`. Then follow its "FIRST MESSAGE" section exactly.
Never ask the user for technical details. The user's only inputs: SCRIPT + VOICEOVER (+ optional assets). Format is LOCKED: 9:16, 720x1280, 30 fps.

## Windows notes + status (added after the Lustig v5 and Cassie v6 builds)
- Work from a SHORT path (e.g. C:\s3d). Deep folders break Chrome's launch (260-char limit; spawn ENOENT). Run `npx remotion browser ensure` once. GPU PC: use `--gl=angle` (written to `.gl-flag`).
- `python3` may be a Microsoft Store stub: call `python` directly or put a `python3` shim on PATH. `tools/voice/align.py` and `engine/scripts/stills.mjs` are patched to be portable (no /tmp, no /opt/pw-browsers).
- Aligner drops non-ASCII letters (e.g. "Andre" for "André"): write the ASCII spelling in script.txt, then fix the accent in `engine/public/script.json` after prep.
- Videos built: `videos/Lustig*.tsx` (comp `Lustig`, 51.6 s) and `videos/Cassie*.tsx` (comp `Cassie`, 53.0 s). Ledgers in `02-videos/<name>/_ledger.md`. New props: `style/extra2.tsx`, `style/extra3.tsx` (logged in rules/ACTION-LIBRARY.md).
- Framing rule: head centre sits ~0.68 x h, so aim camera look.y at ~0.43 x h and keep pos.y 2.2-2.6; captions own y >= 69%.
- Render ~5.5 min for ~1550 frames at concurrency 4 on the GPU PC. Mux with ffmpeg and pad the last frame (`tpad=stop_mode=clone`) so video >= audio length.
- Workflow per video: prep_voice -> beat sheet -> scenes (Part A/B files + shared) -> stills at 0.4 -> contact sheet -> SFX json -> mix_sfx -> render --muted -> mux -> verify -> zip.
