# Decisions

Short notes on choices we've made, newest first.

## 2026-12-15: Starting stack and workflow
- **Web app first, native iPad later.** React + TypeScript with Vite, installable as a PWA. Capacitor will wrap the same code into an App Store app later, so nothing gets rewritten.
- **Drawing uses canvas and Pointer Events**, which handle finger and Apple Pencil (with pressure) the same way.
- **Coloring pictures are SVG**, so each region is a tappable shape.
- **Hosting on GitHub Pages**, published automatically when a pull request is merged into `main`.
- **No backend.** Progress lives in the iPad's local storage.
- **Work happens in the cloud**, through pull requests that Justin reviews and merges. Local development can come later.
- The first version was ported from a single-file prototype that Justin tried and liked.
