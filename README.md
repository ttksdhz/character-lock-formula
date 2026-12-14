# Character-Lock Formula

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/ttksdhz/character-lock-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/ttksdhz/character-lock-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A deterministic generator that writes one reusable AI video formula for a
short animated story — keeping the same character recognizable in every shot,
with a steady voice and a polished finish.

Bounty: [Lock the Character, Lock the Look](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

## How it works

- `generator.js` — seeded deterministic generator (mulberry32). A seed picks a
  character type, scene, shot, voice style, look and font from fixed pools and
  renders the 7-section formula. Seed `20261214` reproduces the submitted
  formula byte for byte; every other seed yields a concrete variant.
  Run `node generator.js --batch 5` to preview candidates; every output is
  capped at 1000 characters.
- `main.ts` — entry point. It regenerates the formula for the submission seed,
  checks it against `submission.txt` byte for byte, then writes it to
  `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
- `submission.txt` — the submitted formula text (647 characters, no trailing
  newline).

## Submitted formula (647 characters)

```text
[CHARACTER] - Name, age, core traits, visual reference URL.
[IDENTITY ANCHOR] - One-sentence "essence" (e.g., "reluctant hero who hides vulnerability behind sarcasm").
[SCENE] - Setting, time of day, mood, weather; placeholder: [SCENE-DETAIL].
[SHOT] - Camera angle, movement, framing, lens (e.g., "35mm close-up, slow dolly in").
[CONTINUITY] - Keep wardrobe ([OUTFIT]), lighting ([KEY-LIGHT]), and prop placement ([PROP]) constant across cuts.
[VOICE] - Dialect, cadence, emotional baseline; prompt: "voice-over: [VOICE-STYLE]".
[POST-PROD TIPS] - Color grade to [LOOK], add subtitles in [FONT], export at 4K 30fps, file naming "[SCENE]_[SHOT]".
```

## Another formula the generator can produce (seed 1, 702 characters)

```text
[CHARACTER] - Pip the fox, 4, sly, loyal, quick; ref: ref/pip-sheet.png.
[IDENTITY ANCHOR] - "reluctant hero who hides vulnerability behind sarcasm".
[SCENE] - old library attic, afternoon, dusty, warm lamps.
[SHOT] - 85mm over-the-shoulder, gentle push-in.
[CONTINUITY] - Keep wardrobe (school blazer + sneakers), lighting (cool moonlight, high right), and prop placement (lantern hanging by the door) constant across cuts.
[VOICE] - gravelly whisper, measured cadence, calm baseline; prompt: "voice-over: gravelly whisper, measured cadence, calm baseline".
[POST-PROD TIPS] - Color grade to soft pastel morning grade, add subtitles in Inter SemiBold, export at 4K 30fps, file naming "[SCENE]_[SHOT]".
```

## Run it

```sh
node main.ts        # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
node generator.js --batch 5
```
