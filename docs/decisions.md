# Decisions

Short notes on choices we've made, newest first.

## 2026-12-19: Tracing is always pink
- **The row of crayon colors in the top right of ABC is gone** (Justin: not needed). Her strokes are always pink, which was already the default.
- **One top bar for every game** (Justin, 2026-12-19). Home is first, Start over (the circle arrow) is right next to it on the left, and any picker sits on the right: the ABC / AAA / Codie switch in tracing, the card-count switch in memory and the page pictures in the sticker book. Games with only Home and Start over have nothing on the right.
- **The sticker book and hidden pictures start with a picture picker**, like the coloring game (Justin, 2026-12-19). Opening either one shows a grid of its pages or scenes; tapping one opens it, and a grid button next to Start over goes back. Sticker pages show her stickers on the little picture; finished hidden scenes get a star. The sticker book's page pictures are gone from its top bar, since the picker replaces them, and it no longer remembers which page was open (`stickerPage` is left unused). Hidden pictures keeps its back and next arrows.

## 2026-12-19: Hidden pictures cheers when a scene is done
- **Finding the last thing shows the star and confetti**, like every other game (Justin noticed there was no reward, so it was hard to tell a scene was finished). The cheer was always meant to play, but each find reset the scene's timers, which cancelled it before it could show. The same reset was replaying the "Look at the farm!" intro after every find. Now the intro and the cheer belong to the scene and are only cancelled when she turns to another scene; only the quiet-time hint starts over after each find.

## 2026-12-18: The market sum stands out
- **The "4 + 2 = ?" question is big, on its own white card** (Justin). It used to be white text the same size as the number buttons, so it got lost. Now it's about twice as big, in dark ink on a white card, with the ? in orange; when she answers, the ? turns into the green total. The card is bigger than the number buttons so it reads as the question and they read as the answers.

## 2026-12-18: Road trip map becomes a sticker book
- **The winter castle page is opener.** Its three pine trees came out (Justin, 2026-12-18) so the snow is hers to fill. The ice skate sticker became a snow bunny, and the crown and hot chocolate became a polar bear and an igloo, which fit the snowy castle better.
- **Justin asked for a sticker book.** The treasure map is now just the page (no tracing, no car), and the "I spy" pictures are stickers in the tray on the right. She drags one onto the page; multiples are allowed. A sticker on the page can be dragged somewhere else (it comes to the front) or dragged off the page, back to the tray, to take it off. Tapping a sticker in the tray drops one somewhere on the page, since she's a tapper; tapping one on the page says its name and wiggles it.
- **Drag is back, but only in one direction.** The shopping list dropped dragging because it fought with scrolling the shelf. Here the tray scrolls along its length (up and down in landscape, sideways in portrait, where it sits under the page), and sliding a sticker toward the page picks it up. Sliding along the tray still scrolls it.
- **No celebration star or confetti.** Each sticker gets a pop and the voice saying what it is, and that's all. A sticker book has no finish line. A cheer on every tenth sticker was tried first, but Justin found the star popping up out of nowhere wrong, so it's gone. This is an exception to "every finished task gets a celebration". The page holds up to 60 stickers; past that the oldest comes off.
- **A simpler page.** The road is twice as wide (so it reads as a road her car stickers can drive on), and the red X, the sleep-over hotel in the middle and the compass are gone (Justin, 2026-12-18). It's now just home, the road and the hotel, with the scenery around them.
- **Three sizes** (Justin, 2026-12-18). The sticker she last put down, moved or tapped gets three round buttons under it (above it near the bottom of the page): the same sticker small, medium and large, the current one ringed in green. Medium is where every sticker starts, small is 25% smaller and large is 15% bigger. The pictures on the buttons are stretched further apart than that so she can tell them apart. Touching the empty page, picking up another sticker or turning the page puts the buttons away. Each sticker's size is saved.
- **Tapping the tray no longer adds a sticker** (Justin, 2026-12-18). She has to drag a sticker onto the page. A tap on a tray sticker just says its name. (A keyboard or VoiceOver click still adds one, since those can't drag.)
- **A narrower tray** (Justin, 2026-12-18). In landscape the sticker tray is 20% narrower (at most 240px instead of 300px), so the page gets more room for stickers. Each tray sticker is still about 110px, well over the 72px touch size.
- **Stickers look like stickers**: a white edge, a soft shadow and a little tilt. The restart button takes them all off.
- **More than one page** (Justin, 2026-12-18). The second page is the farm, the same scenery as Hidden pictures without the hidden things (copied, since activities don't share code). Its 12 stickers: cow, pig, sheep, horse, chicken, duck, dog, the farmer, tractor, hay, wheelbarrow and pumpkin. The farm animals are drawn whole, side on, like the cow; the shared pig and puppy are only faces and looked wrong standing in a field, so they were redrawn (Justin). The duck is the shared one, and cow and tractor are the same stickers as on the road page. Little pictures of the pages sit in the top bar, and tapping one turns to it. Each page keeps its own picture, and the restart button only clears the page that's open. Pages are listed in `scenes.tsx`.
- **The road page fills the paper** (Justin, 2026-12-18). It was drawn 4:3, so on the wide paper it left empty bands at the sides, and the sea and hills spilled past its frame. Now it's 480 x 300, the same shape as the other pages: the map is moved 40 to the right, the sea and hills run to the edges and are clipped to the paper, and three more trees fill the new sides. Stickers placed before the change are moved over 40 once (the `stickerRoadWide` flag), so they stay where she put them.
- **A third page, the winter castle** (Justin, 2026-12-18). An ice-blue castle on a snowy hill, with mountains, soft lights in the sky, a frozen lake and snowy pines; the middle and bottom are open snow for stickers. Justin asked for it to feel like Frozen, so it's icy and wintry, but everything is drawn new for the app and none of the film's characters are copied: the princess is our own (brown hair, gold crown, ice-blue gown), the snowman is a classic three-ball one, and the reindeer has a brown nose. Its 12 stickers: princess, snowman, reindeer, Christmas tree, sleigh, present, snowflake, crown, penguin, ice skate, magic wand and hot chocolate.
- **A fourth page, the beach** (Justin, 2026-12-18). A tall blue sea under a sunny sky (so sea stickers have room to swim), sand along the bottom and a palm tree at the side. Its 12 stickers: a boat, a fish, a dolphin, a turtle, a crab, a starfish, a sandcastle, a beach umbrella, a beach ball, a bucket and spade, a shell and an ice cream. The turtle is drawn whole and side on, like the farm animals, rather than the shared turtle.
- **A fifth page, the dinosaurs** (Justin, 2026-12-18). A warm prehistoric valley with a smoking volcano, far mountains, a palm tree, ferns, a watering hole and a trail of footprints; the sky and the middle stay open. Its 12 stickers: a T. rex, a long-neck dinosaur, a triceratops, a stegosaurus, a pterodactyl, an ankylosaurus, a baby dinosaur hatching, dinosaur eggs in a nest, a volcano, a palm tree, a dinosaur bone and a three-toed footprint. The dinosaurs are drawn whole and side on, facing right, like the farm animals, and the voice uses their real names.
- **Pages run edge to edge** (Justin, 2026-12-18). There's no cream card around the page any more, and no frame inside it: the road map lost its brown border and dashed line, and the castle and dinosaur pages lost the dark outline along their edges. The scenery itself is the page, with just its rounded corners.
- **Saved as `stickerPages`** (one list of stickers per page) and `stickerPage` (the page that was open). The first one-page version saved `stickerBook`, which is read once into the road page. The old `roadTrip` entry (road progress and spotted list) is simply left unused. The folder is now `src/activities/stickers/`.

## 2026-12-18: Seven more words
- **Word mode now has eleven words**: the four from before plus FLUFFY, SNOWY, JUSTICE, HALMI, HALBI, BLIPPI and MEEKAH (Justin's list: pets, family and favorite shows). JUSTICE is the longest at seven letters. In landscape the papers shrink to fit on one row; in portrait, words longer than five letters wrap onto two rows (JUST / ICE) so each letter stays big enough for her finger. HALMI and HALBI are the Korean words for grandma and grandpa, so their `say` strings are spelled out for the device voice ("Hal-mee", "Hal-bee"), as is Meekah ("Meeka").

## 2026-12-18: Home tiles in even rows
- **Rows are capped at five tiles in landscape and three in portrait**, and the cap drops so the rows come out even: nine tiles are 5 + 4 and 3 + 3 + 3, never 7 + 2 on a wide screen. Home works it out from the tile count, so adding a tile keeps the rows balanced. The tiles are now a list in `Home.tsx` (one entry per activity) instead of nine copied buttons.

## 2026-12-18: Memory easy mode is 12 cards
- **Easy went from 8 cards to 12** (four by three, three by four in portrait). Justin watched her and eight was too easy: two rows of four is over in a few flips. Medium and hard stay at 16 and 24.

## 2026-12-18: Hidden pictures
- **Circling is the mechanic**, because a loop is the hardest pencil shape she's practising (letters with curves) and because tapping a busy scene would be too easy to get right by accident. A loop counts if the thing's center is inside it; a scribble or a firm tap right on the thing counts too. A loop around half the scene doesn't count.
- **Things are tucked, not buried.** Each scene draws its background, then the six things, then a few props on top (a bowl rim, a fence rail, a bush), so each thing is partly covered but recognisable. At three and a half, finding them should take a look, not a hunt. Harder scenes can come later.
- **Quiet help.** If nothing is found for about fourteen seconds, the voice names one thing left to find and it wiggles. Tapping a picture in the list says its name. Found things are remembered per scene; the restart button hides everything in the scene on screen again.
- The scenes reuse the shared foods and animals at small size, so new scenes are mostly backgrounds and six positions.

## 2026-12-18: Feed the animal (mazes)
- **Walls just stop the line.** Her finger can go anywhere, but the pink line only follows it through open doors; hitting a hedge is a soft bump and nothing else. Lifting off is fine; she picks up at the end of the line (touching elsewhere points at it and says "start where the line stopped").
- **The maze grows with her.** Every maze is made fresh. Level 1 is a 4 by 4 grid with only the road from animal to food showing, so it's one wiggly path with no choices, just steering. Level 2 (5 by 5) keeps the road plus one-step dead ends. Level 3 (7 by 6) is the whole maze. (Grids were 4 by 3, 5 by 4 and 6 by 5 at first; Justin found them all too easy and asked for about 30% more, 2026-12-18.) Three mazes in a row with at most three bumps each move her up. Portrait turns the grid tall.
- **The animal runs her line.** When the line reaches the food, the animal slides along exactly the path she drew, then (after the usual pause) eats, hops and the voice says "Bunny ate the pear, yum". Twelve animal-and-food pairs.
- Cells are big (a quarter of the screen at level 1) so a wobbly line still fits.
- **The animals moved to `src/shared/animals.tsx`** (from the memory game), with a `word` for each (KITTY, OWL, PIG...), because activities don't import from each other and the newer games use them.
- **Home screen tiles got smaller** so up to twelve fit: four or five to a row in landscape, three in portrait.

## 2026-12-18: Three word games dropped
- **Sound it out, Read the sign and Letter picnic were built and then set aside** at Justin's request, before merging. They were the three letter-and-word games of the six concepts (see `docs/activities.md`). The three that stayed are the pencil-and-play ones: Dot to dot, Feed the animal and Hidden pictures.

## 2026-12-18: Color by number pictures are wide
- **The frame is 560 by 400, not square**, so there's room for more detail left and right (Justin, 2026-12-18). The original 22 pictures are still drawn in their 400 by 400 box, which sits in the middle; x runs from -80 to 480, and every sky, ground, water and snow shape reaches those edges. New details can go in the side strips. Gallery thumbnails have the same shape.
- **Every picture has 33 to 38 regions** (Justin, 2026-12-18). It was 25 to 30 and she found that easy. The extra regions are small things in the side strips: more fish, flowers, leaves, stars and little animals, each still at least fingertip-sized. The count will go up again as she gets better; change the comment at the top of `pictures.ts` when it does.
- **Eight more pictures, 30 in all** (Justin, 2026-12-18): a puppy, a train, a frog pond, a birthday cake, a farm, an owl at night, a sea turtle and a car on a country road. New pictures are drawn for the full wide frame from the start.

## 2026-12-18: Feed the animal: the line snaps to the corridor
- **Her line runs through the middle of each cell** instead of following her finger exactly. Justin found the raw trail messy (fat pink scribbles overlapping themselves). Now the trail is the list of cells she has passed through, drawn as straight segments between their centers; going back the way she came erases those cells. Her finger still steers, and walls still bump.

## 2026-12-18: Dot to dot removed
- **Dot to dot was taken out** after Justin tried it on the iPad and didn't like it. The activity folder, home tile and screen are gone; the `dotsDone` entry in storage is simply left unused. Don't bring it back without asking.

## 2026-12-18: Dot to dot (removed later the same day, see above)
- **The line snaps, she doesn't have to be precise.** She must start on the current dot (the glowing green one, or dot 1), and from there the line follows her pencil like a rubber band. Reaching anywhere within the next dot's hit circle joins it, says its number and lets her keep going or lift off. Lifting off between dots just drops the rubber band; the joined lines stay. Touching a wrong dot says which number to find and wiggles it. No buzz.
- **Closing the shape is the finish.** Every picture is a closed outline, so the last stroke goes back to dot 1. Then the three-quarter-second pause (same as words), the cheer, and the voice says what it is ("It's a kite!"). The outline fills with color and a few details (windows, a tail, whiskers) draw in.
- **A whisper of the shape is shown** as a faint dotted outline behind the dots, so she can guess what's hiding and knows roughly where to head. Dots are numbered 1 to 10 at most, because that's how far she counts; pictures start at 4 dots.
- **Finished pictures are remembered** (`dotsDone`). Opening the activity lands on the first unfinished picture; the arrows go through all nine; the restart button clears the one on screen.
- **Hand-eye games count.** Justin: helping her pencil control is as good as reading help, so not every activity needs letters or numbers in it.
- Activity CSS is global, so class names should carry the activity name (`.dots-ghost`, not `.ghost`): the shopping list's drag ghost styled the dot-to-dot outline until renamed.

## 2026-12-18: A beat before the cheer
- **After the last letter of a word, nothing happens for three quarters of a second (one second felt a little slow).** Then the celebration, the voice and (in the shopping list) the item landing on the list. Justin found the instant cheer jarring: she's focused on the last letter and the confetti pops before she's looked up. Applies to the Codie word mode, 3-in-a-row, spelling in the shopping list and crossing off. It's `SETTLE_MS` in each activity.

## 2026-12-18: Market math
- **The basket step shows her what to tap and where it goes** (Justin, 2026-12-19). The left tray's items bounce until every one is in the basket, then the right tray's bounce. Each tapped item flies in an arc into the basket, and the basket count goes up when it lands. She can still tap the right tray early; the bouncing is a nudge, not a lock.
- **No more "which is more?" step** (Justin, 2026-12-18). After she has counted both trays she goes straight to the basket. Tapping a whole tray to compare was confusing right after tapping its items to count them. Comparing can come back later as its own game.
- **Three ideas in one trip, in the order she'd learn them**: count a group (one tap, one number: she taps each item and the voice counts with her, and the number appears on the item), connect the count to a numeral (three big number buttons), compare two groups ("which is more?", tapping the tray), then join them in the basket while the voice keeps counting, and name the total. The addition is literally putting both groups together, which is what adding means at her age.
- **Numbers grow with her.** Level 1 has groups of 1 to 4 and totals up to 6; level 2 up to 6 and 9; level 3 up to 9 and 10. She moves up after three rounds in a row. Totals never pass ten, because that's as far as the number buttons and the counting words go for now. The two groups are always different sizes, so "more" always has an answer.
- **Wrong taps teach instead of buzz**: a wrong number says the right one and wiggles its button; a wrong tray says "two is less, four apples is more" and glows the right tray. Tapping an item she already counted just repeats its number.
- **The foods are shared** (`src/shared/foods.tsx`), used by the shopping list and market math. Only foods with a natural plural are counted (apples, eggs, donuts...).

## 2026-12-18: Crossing off the shopping list, and tracing papers shared
- **Each item on the list has a checkbox on the left.** Tapping it doesn't remove the item straight away: the word appears in the middle on tracing papers, and she writes it letter by letter, like the Codie word mode in ABC. When the last letter is done, the row gets a green check and a strike-through and stays on the list, like a real list (at first it left after a moment; Justin asked for it to stay, 2026-12-18). She can keep adding. When every item is crossed off, the finished list shows for a couple of seconds, then clears, and all the foods come back on the shelf. Crossed-off items are saved too (`shoppingDone`). So adding is letter matching and crossing off is handwriting.
- **The tracing paper now lives in `src/shared/tracing/`** (`TracingBoard.ts`, `TraceSlot.tsx`, the letter shapes in `letters.ts`, `paper.css`), because activities don't import from each other and both ABC and the shopping list use it. The ABC activity keeps its own word list and 3-in-a-row settings.
- In landscape the shelf hides while she's crossing off, so the six papers of CHEESE are as wide as possible.

## 2026-12-18: Shopping list
- **Spelling is letter matching.** Codie can't read, so each slot shows a faint letter and she finds the tile with the same shape. The next slot glows green, and the voice says "Find the C." A wrong tile gets a gentle sound, the voice repeats the letter, and the right tile wiggles. There are no extra tiles yet, only the word's own letters, shuffled.
- **Tap, not drag** (changed 2026-12-18). The first version also let her drag a food onto the list. Dragging fought with scrolling the shelf, which has more foods than fit, and she only ever tapped anyway. Now a tap (a press that lifts without sliding) picks the food and a slide scrolls the shelf.
- **Short words** mostly: 3 to 5 letters, plus CHEESE at 6 (Justin's pick). Letter tiles shrink a little for long words so they stay on one row. The foods are in `foods.tsx`, one drawing and one word each.
- **The list is saved** (`shoppingList`) and the restart button starts a fresh list. Foods already on the list fade on the shelf; tapping one says it's already there.
- Spoken letters use the device voice's letter names, which is what she hears when we spell out loud.

## 2026-12-18: Road trip map
- **Built for a real trip**: Oceanside to Walnut Creek, leaving around 7pm, a hotel on the way, then the hotel in Walnut Creek. The map has those three stops and two pieces of road. It's a treasure map: dotted trail, X marks the spot, compass, sea by home, mountains, farms and windmills along the way.
- **She traces the road we're on.** She has to start at the car and follow the road; the driven part fills in orange and the car moves with her finger. Touching somewhere else gets a gentle "Start at the car!". Each stop gets a celebration and the voice says where we are.
- **"I spy" list beside the map**: twelve pictures to tap when she sees the thing (a cow, the moon, a big truck, a red car...). Tapping again un-spots it. All twelve spotted is a celebration. The list is in `spy.tsx` and is meant to be adjusted per trip.
- **No brand names or logos.** Justin's list had McDonald's; it's drawn as a generic burger sign and the voice says "a burger stop".
- **Progress is saved** (`roadTrip` in storage), so the map and list keep up with the trip across days. The restart button only resets the road, not the list. Start over in settings clears both.
- The knobs are at the top of `TripMap.tsx` (`TOL`, `START`, `AHEAD`, `END`) if following the road feels too hard.

## 2026-12-18: Paint pots react on touch-down
- **Picking a paint color now happens the moment her finger touches the pot**, not when it lifts. Codie's taps on the pots sometimes didn't register: a regular tap only counts if the finger lifts close to where it landed, and a small child's tap often slides or wobbles. The picture's shapes already worked on touch-down, which is why tapping the picture always worked and the pots didn't.
- **Each pot's touch area reaches halfway into the gap around it**, so a touch between two pots still picks one.
- This uses `press()` in `src/shared/tap.ts`. It's only for buttons where acting right away is harmless (nothing to undo, nothing nearby that scrolls). Buttons that leave a screen, like Home, keep `tap()`.

## 2026-12-18: Coloring numbers without the white dot
- **The numbers in coloring pictures are now just the number**, with no white dot behind them. Justin found the dot unnecessary, and where a number sits near an edge (like the 3 by the unicorn's ear) the dot covered part of the outline.

## 2026-12-18: Letter help
- **A grown-up setting, on by default.** In ABC, AAA and Codie, the next stroke shows which way to draw: its dashes march from the start to the star, and a green dot glides along it, rests at the end, and goes again. Once she finishes a stroke, the help moves to the next one (on B: the line down, then the top bump, then the bottom bump).
- **The dot hides while she's drawing** and starts again from the beginning when she lifts her finger, so it never races ahead of her.
- **It's drawn on its own layer** between the guide and her ink, so only that small layer redraws each frame. It stops when the letter is finished, in waiting 3-in-a-row slots, and when the iPad is set to reduce motion.
- Speeds are `HELP_DASH_SPEED`, `HELP_DOT_SPEED` and `HELP_REST` at the top of `TracingBoard.ts`. The setting lives in `src/shared/settings.ts`, and Start over keeps it.

## 2026-12-18: Grown-up settings behind the gear
- **A gear button sits next to the sound button on the home screen.** It opens only after it's **held down for 2 seconds**, while a green ring fills around it. A quick tap from Codie does nothing, so she can't wander in. The hold time is `HOLD_MS` in `src/app/Settings.tsx`.
- **The panel uses words**, because it's for grown-ups, not Codie. It's in `src/app/Settings.tsx`, and new settings get a row there.
- **First settings:** Sound on/off (the same switch as the speaker button), and **Start over**, which asks first and then clears saved progress (finished pictures, memory level). It keeps settings like sound. Keys that are settings go in `SETTING_KEYS` so Start over leaves them alone.
- Everything is saved only on the iPad, through `storage.ts`.

## 2026-12-18: A version label in the corner
- **A tiny, faint label in the bottom-right corner shows which build is running**, like `v21 · 1a2b3c4`: the number of the pull request that was merged last, then its commit. If it matches the newest merged PR on GitHub, the iPad is up to date. A local build says `dev`.
- The publish workflow works it out from the merge commit and passes it to the app as `VITE_VERSION`, so nobody has to bump a number by hand. Touches go straight through the label.

## 2026-12-18: Buttons answer the Pencil as well as a finger
- **Every button uses `tap()` from `src/shared/tap.ts` instead of `onClick`.** Safari only turns a tap into a click when it's short and almost perfectly still, and it's much stricter with the Pencil than with a finger. So some Pencil taps on buttons did nothing. Now a tap counts whenever the press lifts within 30px of where it started, however long it took.
- Dragging to scroll the picture gallery still scrolls and doesn't pick a picture.
- Keyboard and VoiceOver presses still work.

## 2026-12-18: A star at the end of each stroke, and a fingertip's grace
- **A stroke finishes once she is within about a fingertip of its end** (18 letter units), instead of at 93% of the way. On long strokes like the legs of A, 7% was only a few millimeters, so she kept lifting off just short and getting stuck. Short strokes still need at least 80% traced, so they can't be skipped with a dab.
- **A small gold star marks where the next stroke ends**, so she can see where to stop. Loops like O, which end where they start, don't get one.
- **If she lifts off partway along a stroke**, the voice says "Keep going, all the way to the star!" once for that stroke. It's never a buzzer, and she can carry on from where she stopped.
- The knobs are `END`, `SHORT` and `NUDGE` at the top of `TracingBoard.ts`.

## 2026-12-15: More words: Mom, Dad and Sunny
- **Word mode has four words: CODIE, MOM, DAD and SUNNY.** They live in `WORDS` in `letters.ts`, each with how the voice says it, so adding a word is one line. The mode's button still says Codie, since her name comes first.
- **The big back and next arrows are back** to step between words, the same way ABC steps between letters, because she can't pick a word by reading it. The voice says the new word right away, and Next pulses once she finishes.
- Short words get wider papers, so MOM and DAD letters come out bigger than CODIE's.

## 2026-12-15: Codie's name as one word
- **The Codie mode shows C-O-D-I-E in one row** instead of one letter at a time, so she sees that a word is written left to right. It works like 3-in-a-row: only the green-ringed letter takes touches, the next one lights up when she finishes, and the voice names each letter as it comes up.
- **No back and next arrows** in this mode, since there's only one word. The whole width goes to the five letters, and Start over begins the word again.
- **Less white space around each letter** (`margin` on the board, set with `tight` on `TraceSlot`), so the letters stay big in portrait: about 137 x 192 px on an 11-inch iPad, 201 x 282 px in landscape.

## 2026-12-15: Memory card game
- **Three levels: 8, 16 and 24 cards.** The level buttons are little 2x2, 3x3 and 4x4 grids, so Codie can tell them apart without reading. The last level she picked is remembered.
- **Twelve original animals:** Kitty and Owl (the corner friends), plus a turtle, tiger cub, puppy, bunny, piggy, duck, frog, elephant, lion and panda. Each game picks the animals it needs at random. No show characters or look-alikes: the tiger cub wears no clothes and the puppy is brown and cream.
- **No penalty for a wrong pair.** The two cards stay up for a moment, a soft boop plays, and they turn back over. A matching pair pops and clears away, leaving an empty space so the other cards don't move.
- **The voice says each animal's name** when a card flips, which helps her remember where things are.
- **Cards size themselves** to be as big as the screen allows: 24 cards are 6 across in landscape and 4 across in portrait. The cards leave Kitty and Owl's corner free.

## 2026-12-15: Smoother on the iPad
Justin noticed hang-ups and freezing. These are the lasting choices from the clean-up:
- **The picture gallery scrolls with a finger.** The page-wide rule that stops the iPad from scrolling and zooming was also stopping the gallery, so the last row of pictures couldn't be reached. Any list marked `data-scroll` is now allowed to scroll; everything else stays still.
- **The sound engine starts up just after the app opens**, not on Codie's first tap. Starting it takes a moment, and that moment used to land on her first tap.
- **Confetti is drawn at normal (not retina) sharpness and its canvas is hidden when nothing is falling.** It covers the whole screen, so this is a quarter of the drawing work, and nothing sits on top of the app the rest of the time. It also falls at the same speed on 60Hz and 120Hz iPads now.
- **Animations move and fade things; they don't resize or repaint them.** The pulsing "next" ring, and Kitty and Owl shrinking into the corner, now use `transform` and `opacity`, which the iPad can animate without redrawing. Prefer those two for any new animation.
- **Number labels in coloring are a separate drawing on top of the picture**, so a wiggling or fading label doesn't make the iPad redraw every shape.
- **Tracing measures things once.** Each letter stroke's guide points are worked out once and remembered, and the paper's position is measured when a line starts instead of on every Pencil point (up to 240 a second).
- **How we checked:** by driving the built app in desktop Chrome with a slowed-down processor. That isn't the same as an iPad, so if a freeze is still there, note what she was doing when it happened.

## 2026-12-15: Christmas pictures, and skipping show characters
- **Three Christmas pictures** (tree, stockings, presents), drawn as our own shapes from the ideas in Justin's printables, at 26-27 shapes and 5 colors each.
- **Templates that show a TV or brand character are skipped** (for example a Bluey page and a Hello Kitty page), the same rule as for the guide characters.

## 2026-12-15: Harder coloring pictures, plain numbers
- **25-30 shapes per picture**, still at most 5 colors. Justin found 15-21 a little too easy. All seven pictures were redrawn to 25-26 shapes, and new pictures should aim for 25-30.
- **Numbers sit on a plain white dot**, without the colored ring around them. Justin found the rings distracting. The dot is a little smaller (radius 13), which also leaves room for smaller shapes. Every shape is still big enough for a fingertip.
- **Outlines stay the same thickness on shrunk or flipped shapes** (`vector-effect: non-scaling-stroke`), so a picture can reuse a shape at a smaller size, like the butterfly's inner wings.

## 2026-12-15: Dolphin picture, and pictures drawn from templates
- **Printable templates are inspiration, not artwork we copy.** The app is public, and free printables are usually for personal use only. So when Justin shares one, we draw our own version of the idea as simple shapes.
- **A little challenging:** Justin found 10 regions too easy. Every picture now has about 15-21 regions and at most 5 colors (the first six were redrawn to match), with every region still big enough for a fingertip and its number circle. The number circles got a bit smaller (radius 16 instead of 19) to make room for the detail.
- **The picture gallery scrolls** once there are more than fit on screen.
- **Thumbnails fade the whole finished picture** with a white veil, instead of fading each shape, so shapes tucked behind others don't show through.

## 2026-12-15: When a traced stroke counts as done
- **She has to follow each stroke from one end to (nearly) the other.** The board tracks where along the stroke her finger is, and the stroke finishes at 93% of the way, which is what felt right on C. Before, any touch counted for the road up to 14 units ahead, so short strokes, O, P, D and others finished with pieces missing.
- **Either direction counts**, and she can lift her finger and carry on, as long as she starts again close to where she stopped. Rounding off a sharp corner (like the points of a W) is fine.
- The knobs are at the top of `TracingBoard.ts` (`TOL`, `RESUME`, `CORNER`, and since 2026-12-18 `END` and `SHORT`) if it ever feels too hard.

## 2026-12-15: Kitty and Owl, two quiet friends
- **A white kitty in a pink dress and a fluffy blue owl sit in the bottom-left corner of the home screen.** They blink every few seconds and wave when Codie comes home. Justin asked for them to stay very subtle. They used to shrink into the corner of every activity too, and hop when one celebrated; on 2026-12-18 Justin took them off the activity screens so nothing sits over the play area. Their names are placeholders until Codie picks real ones.
- **Both are original drawings** made for this app in `src/shared/friends/friends.svg`, not copied from any show. (We tried a rig called Emma first; Justin preferred these two.)
- **They never take touches** (`pointer-events: none`), so taps and pencil strokes go straight through. They're bigger on the home screen and smaller in activities.
- **Activities don't need to know about them.** They listen for `celebrate()` through `onCelebrate()`. When a layout puts a button in their corner, that activity's CSS can nudge them (3-in-a-row in portrait does this).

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
- **Grids stay squarish and centered** (2026-12-15). Long rows looked awkward on a wide screen. Memory cards use only grids where neither side is more than twice the other (12 = 4x3 or 3x4, 16 = 4x4, 24 = 6x4 or 4x6), centered, at most 240px a card. The AAA letter picker is a centered block of 7 per row (7, 7, 7, 5).

## 2026-12-15: N and M start at the top
- **Every letter now starts at the top.** N and M used to be one stroke starting bottom left and going up. Now stroke 1 is the left side, top to bottom, and stroke 2 starts back at the top left and goes in one go: for N down the diagonal and up the right side, for M down to the middle, up to the top right, and down the right side. This matches how Justin wants them taught.

## 2026-12-18: Busier hidden-picture scenes
- **Every hidden-picture scene got about a quarter more detail** (clocks, clouds, birds, flowers, toys, flags, a kite, a sailboat, a snowman's hat and so on), because Justin found them too plain.
- **New details only go in the back layer**, behind the hidden things, so nothing new covers them and they stay just as findable. None of them look like the foods or animals she's hunting for.

## 2026-12-19: A space page in the sticker book
- **The sticker book has a sixth page, outer space**: a starry sky with planets over the moon's gray ground. Its 12 stickers are a rocket, astronaut, alien, flying saucer, planet, moon, star, comet, satellite, moon buggy, Earth and a flag. The sky is kept open so the flying things have room.
