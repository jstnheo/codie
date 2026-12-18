# Codie app: rules for Claude

Codie is a learning and play app for a 3-year-old (she turns 4 in May 2027). She uses an iPad with her finger or an Apple Pencil. Her dad, Justin, reviews every change.

## Who it's for
- Codie can't read yet. Every button is a picture. Instructions are spoken (`say()` in `src/shared/speech.ts`), never written.
- Touch targets are big: at least 60px, ideally 72px or more.
- Mistakes are never punished. A wrong tap gets a gentle sound and a hint, never a buzzer, a lost life or a timer.
- Every finished task gets a celebration (`celebrate()` plus `Sound.yay()`).
- Support both finger and Apple Pencil through Pointer Events. Ignore palm touches while the Pencil is in use.
- Buttons use `{...tap(fn)}` from `src/shared/tap.ts`, never plain `onClick`, so Pencil taps always register.
- Work in landscape and portrait.

## Hard rules
- No ads, no in-app purchases, no links out of the app, no sign-in.
- No data leaves the device. No analytics, trackers or third-party requests at runtime. Fonts and assets are bundled.
- Progress is stored only in `localStorage`, through `src/shared/storage.ts`.
- Keep it working offline (the PWA service worker caches everything).

## Code layout
- `src/app/`: the shell. `App.tsx` switches screens, `Home.tsx` has the activity tiles.
- `src/activities/<name>/`: one folder per activity, with its own components, data and CSS. Activities don't import from each other.
- `src/shared/`: things every activity uses: sound, speech, storage, celebration, icons, `RoundButton`, and the letter-tracing paper (`tracing/`).
- `docs/`: activity ideas and the decisions log.

To add an activity: create `src/activities/<name>/`, add a screen to `App.tsx`, and add a tile to `Home.tsx`.

## Stack
React + TypeScript, built with Vite, installable as a PWA. It's published to GitHub Pages under `/codie/` (see `base` in `vite.config.ts`). Later it will be wrapped with Capacitor as a native iPad app, so avoid browser-only APIs that Capacitor can't support.

## Workflow
- Work on a branch and open a pull request. Never push to `main`; merging is how Justin approves a change.
- Keep pull requests small, one feature each, and describe them in plain language Justin can follow.
- Run `npm run build` before pushing. It type-checks too.
- Put the build number in every pull request description, as its first line: `**Build:** v<PR number>`. That's what the bottom-right label on the iPad shows once the PR is merged (see `.github/workflows/deploy.yml`), so Justin can check the iPad has it. The number is only known after the PR exists, so open it first, then add the line with `gh pr edit`.
- Record any lasting choice in `docs/decisions.md`.
