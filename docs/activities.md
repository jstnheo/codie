# Activities

## Built
- **Letter tracing (ABC).** Big guide letters with numbered start dots and arrows. Each stroke turns gold when traced and the letter turns rainbow when finished. There's also a "Codie" mode for her name.
- **Color by number (123).** Six pictures. Pick a numbered paint pot, tap matching shapes. A wrong tap says the right number and wiggles the hint.

- **Memory cards.** Flip two cards to find a matching pair of animals. Easy, medium and hard have 8, 16 and 24 cards.
- **Road trip map.** A treasure map of a real drive (Oceanside to Walnut Creek, with a sleep-over hotel on the way). She puts her finger on the car and follows the dotted road; the part she has driven fills in orange. Next to it, an "I spy" list of pictures (a cow, the moon, a big truck...) to tap when she spots them out of the window. Progress is saved, so it keeps up with the trip across days. Items are in `src/activities/roadtrip/spy.tsx`, the route in `TripMap.tsx`.
- **Shopping list.** A shelf of foods (egg, jam, milk, cake, meat, fish, corn, pear, apple, bread, pizza, onion, cheese, grape, donut, lemon). She taps one, or drags it onto the list, then spells it: the slots show faint letters and she taps the matching letter tiles in order. Spelled words land on a paper list that's saved. To cross one off, she taps its checkbox and writes the word on tracing papers. Foods and words are in `src/activities/shopping/foods.tsx`.
- **Market math (1+2).** One trip to the market per round. Two trays of food: she taps each item while the voice counts, then picks the numeral; then taps the tray with more; then taps everything into the basket while the voice keeps counting, and picks the total (4 + 2 = ?). Groups start at 1 to 4 and grow to 9 after rounds in a row; totals never pass ten. Levels are in `src/activities/market/MarketActivity.tsx`.

## Ideas
- Letter sounds ("A says ah") and a picture for each letter (A for apple).
- Lowercase letters and numbers 0 to 9 for tracing.
- Free drawing with stickers.
- More coloring pictures, including some of her favorite things.
- Matching and sorting games (colors, shapes, animals).
- Market math next steps: taking away (eat two donuts, how many left?), equal groups ("the same"), and numerals past ten.
- A page in grown-up settings for seeing progress. (Settings itself is built: hold the gear on the home screen.)

### Shopping list maker (Justin, 2026-12-18)
A first version is built as **Shopping list** above. Ideas still open:
- Once it gets easy, add a few extra letter tiles that don't belong, so she has to pick.
- Longer words (banana, carrot) and more foods.
- Read the finished list out loud, or let her take it to the real shop.

### Map maker (Justin, 2026-12-18)
A first version is built as the **Road trip map** above, for the December 2026 trip. Ideas still open:
- Let her add her own stops by dragging places (grocery store, gas station, park) onto the map, with the dotted line following.
- Other trips: a map editor for grown-ups, or a few ready-made routes (to Grandma's house, to the zoo).
- At the end, the car or the friends drive the whole route while the voice names each stop.
