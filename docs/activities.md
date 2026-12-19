# Activities

## Built
- **Letter tracing (ABC).** Big guide letters with numbered start dots and arrows. Each stroke turns gold when traced and the letter turns rainbow when finished. There's also a "Codie" mode for her name.
- **Color by number (123).** Six pictures. Pick a numbered paint pot, tap matching shapes. A wrong tap says the right number and wiggles the hint.
- **Memory cards.** Flip two cards to find a matching pair of animals. Easy, medium and hard have 8, 16 and 24 cards.
- **Road trip map.** A treasure map of a real drive (Oceanside to Walnut Creek, with a sleep-over hotel on the way). She puts her finger on the car and follows the dotted road; the part she has driven fills in orange. Next to it, an "I spy" list of pictures (a cow, the moon, a big truck...) to tap when she spots them out of the window. Progress is saved, so it keeps up with the trip across days. Items are in `src/activities/roadtrip/spy.tsx`, the route in `TripMap.tsx`.
- **Shopping list.** A shelf of foods (egg, jam, milk, cake, meat, fish, corn, pear, apple, bread, pizza, onion, cheese, grape, donut, lemon). She taps one, or drags it onto the list, then spells it: the slots show faint letters and she taps the matching letter tiles in order. Spelled words land on a paper list that's saved. To cross one off, she taps its checkbox and writes the word on tracing papers. Foods and words are in `src/activities/shopping/foods.tsx`.
- **Market math (1+2).** One trip to the market per round. Two trays of food: she taps each item while the voice counts, then picks the numeral; then taps the tray with more; then taps everything into the basket while the voice keeps counting, and picks the total (4 + 2 = ?). Groups start at 1 to 4 and grow to 9 after rounds in a row; totals never pass ten. Levels are in `src/activities/market/MarketActivity.tsx`.

- **Dot to dot.** Nine hidden pictures (kite, house, boat, tree, fish, heart, cat, car, star), 4 to 10 dots each. She puts her pencil on dot 1 and draws to 2, 3... The line snaps to each dot she reaches, the next dot glows green and the voice says its number. Closing the shape back to dot 1 reveals the colored picture and the voice names it. Pictures are in `src/activities/dots/pictures.tsx`; finished ones are remembered so the arrows open on the next new one.
- **Feed the animal.** A hungry animal on one side, its food on the other, a hedge maze between. She draws the path with her finger or pencil; walls stop the line with a soft bump. When the line reaches the food, the animal runs along her line and eats it. Level 1 shows only the road (no choices), level 2 adds short dead ends, level 3 is a whole maze. Mazes are made fresh each time (`src/activities/maze/maze.ts`).
- **Hidden pictures.** Three busy scenes (kitchen, farm, park), each with six foods and animals tucked into them: a lemon in the fruit bowl, Piggy behind the fence, Kitty on top of the slide. The things to find are pictured along the bottom. She draws a loop around each one with her finger or pencil (a scribble on it counts too); found things get a pink ring and a check. If nothing happens for a while, the voice names one and it wiggles. Scenes are in `src/activities/hidden/scenes.tsx`.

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

## Six game concepts (Claude, 2026-12-18, while Justin was on a run)

Brief from Justin: six ideas for a 3.5-year-old who recognizes every food and animal by picture, knows the sound each letter makes, is just starting to connect letters, and can't read words yet. Tap, draw or color with a finger or Apple Pencil. No talking into the iPad (the app talking is fine). Doesn't all have to be educational: hand-eye practice with the stylus is as good as reading help. Something she can come back to and get a little better at each time. Reuse the foods (`src/shared/foods.tsx`) and the twelve memory-game animals (`src/activities/memory/animals.tsx`: kitty, owl, turtle, tiger, puppy, bunny, piglet, duck, frog, elephant, lion, panda).

### 1. Dot to dot (built first, see above)
- **What she does:** draws from numbered dot to numbered dot with the pencil. A picture appears when the outline closes.
- **What it practices:** number order 1 to 10, pencil control (aiming at a target, drawing a straight line, lifting and re-aiming), and the fun of a surprise reveal.
- **Why first:** it's the most "pencil" of the six, it uses numbers she already knows, and every picture is a small win she can't fail.
- **Gets better over time:** pictures grow from 4 dots to 10. Next: dots up to 15 or 20, a free-coloring step after the reveal (reuse the paint pots), curvy connections, and pictures of her animals and foods.

### 2. Sound it out (not built: Justin passed on it, 2026-12-18)
- **What she does:** a food appears (JAM). Three letter tiles sit below, in order but face down, plus one or two tiles that don't belong. She taps a tile and it says its sound ("j", "a", "m", not the letter name). When she places the tiles in order the voice blends them slowly ("j... a... m... JAM!") and the food hops.
- **What it practices:** the step she's at right now: connecting the sounds she knows into a word. It's the shopping list's spelling, but by ear instead of by matching shapes.
- **Gets better over time:** level 1 has only the word's letters; level 2 adds one decoy; level 3 lets her blend a word with no picture and then pick which of two foods it was. Three-letter foods first (egg, jam), then four and five.

### 3. Read the sign (not built: Justin passed on it, 2026-12-18)
- **What she does:** Kitty holds up a picture (an apple). Three signs stand in a row with words on them: APPLE, EGG, MILK. She taps the sign that says apple. Right: the sign lights up and the voice reads it. Wrong: the voice reads what she tapped ("that says EGG") and the right sign wiggles.
- **What it practices:** noticing that words look different: first letter, length, shape. It's the beginning of reading whole words without sounding out.
- **Gets better over time:** level 1 words start with different letters and have different lengths (APPLE vs EGG). Level 2 words share a first letter (PEAR, PIZZA). Level 3 picks the picture for a word instead. Words come from the foods and animals she knows.

### 4. Hidden pictures (built, see above)
- **What she does:** a busy scene (a kitchen, a farm, a park) with six small things hidden in it: a lemon in the fruit bowl, a duck behind the fence, Owl in the tree. The list of what to find is pictures along the bottom. She circles each one with the pencil; a loose loop around it counts. Found things fill in color and get a check.
- **What it practices:** looking carefully, and drawing a closed loop around a target with the pencil, which is a step toward letters with curves. Also patience: it's a calm game.
- **Gets better over time:** things get smaller and better hidden; later scenes hide more things or have look-alikes (find the red apple, not the green one). Scenes are the biggest drawing job of the six.

### 5. Feed the animal (built, see above)
- **What she does:** Bunny is on the left, a carrot on the right, and a maze between them. She draws the path with her pencil. Walls stop the line with a soft bump, nothing else happens. When the line reaches the food, Bunny runs along her path and eats it.
- **What it practices:** pencil control and planning ahead, with a kind of drawing (long, steady lines with turns) that letters need. Wide corridors at first.
- **Gets better over time:** mazes start as one wiggly road with no choices, then one fork, then real mazes with dead ends; corridors narrow slowly. A food-and-animal pairing per maze (Panda and bamboo, Kitty and fish).

### 6. Letter picnic (not built: Justin passed on it, 2026-12-18)
- **What she does:** an animal holds up a big letter and the voice says its sound ("Tiger wants something that starts with mmm"). Four foods float by; she taps the one that starts with that sound (MILK). It lands in Tiger's basket. Three foods fill the basket and Tiger has a picnic.
- **What it practices:** matching a letter to the first sound of a word she knows, which is how she'll start sounding out written words. Uses exactly the skill she has (letter sounds) to reach for the one she doesn't (words).
- **Gets better over time:** level 1 offers foods whose first sounds are very different (MILK, EGG, CAKE). Level 2 offers similar sounds (M and N, B and P). Level 3 shows the written word on each food too, so she starts to see the letter inside the word.

### Where the six stand (2026-12-18, evening)
Dot to dot, Feed the animal and Hidden pictures have a first playable version, each in its own pull request. The three word games (Sound it out, Read the sign, Letter picnic) were built too, but Justin passed on them, so they were dropped before merging; don't propose them again without asking. Next steps for the three that stayed:
- Hidden pictures: more scenes (her bedroom, the beach, the grocery store) and smaller, better-hidden things once the first three are easy.
- Dot to dot: a free-coloring step after the reveal, and pictures of her animals.
- Feed the animal: bigger mazes (7 by 6) once level 3 is easy, and a little "eating" animation.
