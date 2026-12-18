# Activities

## Built
- **Letter tracing (ABC).** Big guide letters with numbered start dots and arrows. Each stroke turns gold when traced and the letter turns rainbow when finished. There's also a "Codie" mode for her name.
- **Color by number (123).** Six pictures. Pick a numbered paint pot, tap matching shapes. A wrong tap says the right number and wiggles the hint.

- **Memory cards.** Flip two cards to find a matching pair of animals. Easy, medium and hard have 8, 16 and 24 cards.
- **Road trip map.** A treasure map of a real drive (Oceanside to Walnut Creek, with a sleep-over hotel on the way). She puts her finger on the car and follows the dotted road; the part she has driven fills in orange. Next to it, an "I spy" list of pictures (a cow, the moon, a big truck...) to tap when she spots them out of the window. Progress is saved, so it keeps up with the trip across days. Items are in `src/activities/roadtrip/spy.tsx`, the route in `TripMap.tsx`.

## Ideas
- Letter sounds ("A says ah") and a picture for each letter (A for apple).
- Lowercase letters and numbers 0 to 9 for tracing.
- Free drawing with stickers.
- More coloring pictures, including some of her favorite things.
- Matching and sorting games (colors, shapes, animals).
- A page in grown-up settings for seeing progress. (Settings itself is built: hold the gear on the home screen.)

### Shopping list maker (Justin, 2026-12-18)
Codie builds a shopping list by spelling the things she wants.
- A shelf of pictures she can drag: apple, meat, cake, milk, egg, banana and so on. She drags one onto a paper shopping list.
- To get it on the list, she spells the word. The voice says the word ("cake!"), and the letters appear as big letter tiles under the picture. She taps or drags them into the slots in order, C-A-K-E, and the voice says each letter as she does.
- Once it's spelled, the picture and the word drop onto the list with a little celebration. The list is saved, so it's still there next time.
- Like everything else, wrong letters get a gentle hint (the right slot glows), never a buzzer.
- Open questions: start with short words only (egg, jam, milk, cake), and should the letter tiles show only the letters she needs, or a few extras later on when it gets easy?

### Map maker (Justin, 2026-12-18)
A first version is built as the **Road trip map** above, for the December 2026 trip. Ideas still open:
- Let her add her own stops by dragging places (grocery store, gas station, park) onto the map, with the dotted line following.
- Other trips: a map editor for grown-ups, or a few ready-made routes (to Grandma's house, to the zoo).
- At the end, the car or the friends drive the whole route while the voice names each stop.
