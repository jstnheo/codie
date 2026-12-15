# Codie

A learning and play app for Codie, made for an iPad with finger or Apple Pencil.

**Play it:** https://jstnheo.github.io/codie/

To install it on the iPad, open that link in Safari, tap Share, then **Add to Home Screen**. It then opens full screen and works offline.

## Activities
- **ABC**: trace letters A to Z, or the letters of her name.
- **123**: color-by-number pictures.

## Running it on a computer
```sh
npm install
npm run dev      # starts a local server; open the link it prints
npm run build    # type-checks and builds into dist/
```

## How changes get made
Claude makes each change on a branch and opens a pull request. Justin looks it over and merges it. Merging to `main` publishes the new version to the link above automatically within a couple of minutes.

See [CLAUDE.md](CLAUDE.md) for the rules every change follows, and [docs/](docs/) for ideas and past decisions.
