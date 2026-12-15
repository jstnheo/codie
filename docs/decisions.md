# Decisions

Short notes on choices we've made, newest first.

## 2026-12-15: Emma, a quiet guide
- **Emma is a small friend in the bottom-left corner of every screen.** She blinks every few seconds, waves when Codie comes to the home screen, and smiles big with a little hop whenever an activity celebrates. Justin asked for her to stay very subtle.
- **She never takes touches** (`pointer-events: none`), so taps and pencil strokes go straight through her. She's bigger on the home screen and smaller in activities.
- **Built from Justin's "Emma Rig" parts sheet** (kept in `docs/art/emma-rig.svg`). The assembled pose is `src/shared/emma/emma.svg`; CSS switches the eyes, mouth and arm.
- **Activities don't need to know about her.** She listens for `celebrate()` through `onCelebrate()`. When a layout puts a button in her corner, that activity's CSS can nudge her (3-in-a-row in portrait does this).

## 2026-12-15: 3-in-a-row letter practice
- **A third mode in ABC.** A grown-up picks a letter from a grid, then Codie traces it three times, left to right. Only the green-ringed slot takes touches; the next one lights up when she finishes, and the voice counts "one, two, three".
- **Each paper is its own `TraceSlot`**, so the single-letter modes and 3-in-a-row share the same tracing code. The count lives in `ROW_LENGTH` in `letters.ts` if we ever want 2 or 4.
- In portrait the three slots fill the width and the arrows move underneath, so the letters stay big.

## 2026-12-15: Starting stack and workflow
- **Web app first, native iPad later.** React + TypeScript with Vite, installable as a PWA. Capacitor will wrap the same code into an App Store app later, so nothing gets rewritten.
- **Drawing uses canvas and Pointer Events**, which handle finger and Apple Pencil (with pressure) the same way.
- **Coloring pictures are SVG**, so each region is a tappable shape.
- **Hosting on GitHub Pages**, published automatically when a pull request is merged into `main`.
- **No backend.** Progress lives in the iPad's local storage.
- **Work happens in the cloud**, through pull requests that Justin reviews and merges. Local development can come later.
- The first version was ported from a single-file prototype that Justin tried and liked.
