# Codie

A learning and play app for Codie, made for an iPad with finger or Apple Pencil.

**Play it:** https://jstnheo.github.io/codie/

To install it on the iPad, open that link in Safari, tap Share, then **Add to Home Screen**. It then opens full screen and works offline.

## Activities
- **ABC**: trace letters. Go through A to Z, write one letter three times in a row, or trace a whole word like CODIE, MOM or DAD.
- **123**: color-by-number pictures.
- **Memory cards**: turn over cards to find the matching pairs. The table gets bigger as she gets better.
- **Sticker book**: pick a page (road trip, farm, winter castle, beach, dinosaurs) and drag stickers onto it. Every page is saved.
- **Shopping list**: pick a food from the shelf and spell it with letter tiles to add it to the list. Tick it off by tracing the word.
- **Market math (1+2)**: count the things on two trays, then put them all in the basket and count them together. Totals never go past ten.
- **Feed the animal**: draw a path through a maze to bring a hungry animal its food.
- **Hidden pictures**: pick a scene and draw a circle around each hidden thing shown at the bottom.

## Running it on a computer
```sh
npm install
npm run dev      # starts a local server; open the link it prints
npm run build    # type-checks and builds into dist/
npm run preview  # serves the built version from dist/
```
The dev and preview servers also print a Network link. Open that on the iPad, on the same Wi-Fi, to try a change before it's merged.

## How changes get made
Claude makes each change on a branch and opens a pull request. Justin looks it over and merges it. Merging to `main` publishes the new version to the link above automatically within a couple of minutes.

See [CLAUDE.md](CLAUDE.md) for the rules every change follows, and [docs/](docs/) for ideas and past decisions.
