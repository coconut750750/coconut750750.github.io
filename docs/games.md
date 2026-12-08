# Adding a game to the Game Library

The game list is in `js/portfolio-controller.js`; the layout is in `css/games.css`.

Steps 3–5 have ready-made answers for games 6–20 in the [appendix](#appendix-suggested-layout-for-up-to-20-games).

## 1. Add a screenshot

Put a 1280 × 720 image in `img/`, e.g. `img/mygame.png`. Tiles crop it to fit.

## 2. Add the game to the list

In `js/portfolio-controller.js`, add an entry at the **end** of `$scope.projects` (the list is oldest first; the commented-out entries after it can stay where they are):

```js
{
    name: 'My Game',
    brief: 'Short Tagline',
    description: 'One or two sentences, shown in the info panel.',
    img_src: 'img/mygame.png',
    link: 'https://mygame.brandon-wang.com/',
}
```

List order sets the tile letter: 1st (oldest) game is `a`, 2nd is `b`, and so on. Existing games keep their tiles; a new game gets the next letter.

## 3. Give the tile a letter

In `css/games.css`, under "Bento grid". For a 6th game:

```css
.tile:nth-child(6) { grid-area: f; }
```

## 4. Place it in the two layout maps

Add the letter to both maps in `css/games.css`: the phone-and-tablet map and the desktop map. Newer games go higher up the page, so add its rows **above** the existing ones. For example, a 6th game on phones:

```css
grid-template-areas:
    "f f . ."
    "f f . ."
    "f f . ."
    "f f . ."
    "e e e e"
    "e e e e"
    ...
```

- `.` is an empty cell.
- Every row needs the same number of entries (4 phones and tablets, 16 desktop).
- A tile's cells must form one rectangle, at least 2 columns wide on the phone map.
- A map that breaks these rules is ignored entirely.

## 5. Add its entrance animation

In `css/games.css`, under "Entrance animation", add a direction line. `--from-x` / `--from-y` say which side it slides in from (`-28px` = from the left or top, `28px` = from the right or bottom):

```css
.tile:nth-child(6) { --from-x: -28px; }
```

Match where the tile sits: a tile on the left comes from the left, one on the right from the right, and a centred or full-width one from the bottom. If it sits somewhere different on desktop, add a line inside the desktop `@media (min-width: 1000px)` block too; set the other value back to `0px` there when the direction changes axis, e.g. `{ --from-x: 0px; --from-y: 28px; }`. The timing needs no change: the newest tile always arrives first.

## 6. Check it

Run `python3 -m http.server 8000`, open http://localhost:8000/games.html, and hard refresh (Cmd+Shift+R). Check a narrow window and a wide one (1000px or more); each uses a different map.

## Appendix: suggested layout for up to 20 games

One continuous layout for 20 games, newest at the top: tiles vary in shape (tall, wide, square), interlock with each other and with the original five, and none is bigger than a 6 × 4.

### Tile letters (step 3)

Add the lines up to your newest game:

```css
.tile:nth-child(6) { grid-area: f; }
.tile:nth-child(7) { grid-area: g; }
.tile:nth-child(8) { grid-area: h; }
.tile:nth-child(9) { grid-area: i; }
.tile:nth-child(10) { grid-area: j; }
.tile:nth-child(11) { grid-area: k; }
.tile:nth-child(12) { grid-area: l; }
.tile:nth-child(13) { grid-area: m; }
.tile:nth-child(14) { grid-area: n; }
.tile:nth-child(15) { grid-area: o; }
.tile:nth-child(16) { grid-area: p; }
.tile:nth-child(17) { grid-area: q; }
.tile:nth-child(18) { grid-area: r; }
.tile:nth-child(19) { grid-area: s; }
.tile:nth-child(20) { grid-area: t; }
```

### Layout maps (step 4)

Each map below is for all 20 games, newest at the top. To use one with fewer games:

1. Replace any letter you haven't added yet with `.`.
2. Delete rows that are now only dots.

The rows for `a`–`e` at the bottom are the current layout; if you have rearranged it since, keep your own rows for those. On desktop, `f` drops into the gap above `d`, so keep that gap free.

**Phones and tablets**

```css
grid-template-areas:
    "t t t t"
    "t t t t"
    "t t t t"
    "s s s ."
    "s s s ."
    ". r r r"
    ". r r r"
    ". r r r"
    "q q q ."
    "q q q ."
    "q q q ."
    "q q q ."
    "p p p p"
    "p p p p"
    ". . o o"
    "n n o o"
    "n n o o"
    "m m m ."
    "m m m ."
    "m m m ."
    "l l l l"
    "l l l l"
    "k k j j"
    "k k j j"
    "k k j j"
    "i i j j"
    "i i j j"
    "h h h h"
    "h h h h"
    "h h h h"
    "f f . ."
    "f f . ."
    "f f g g"
    "f f g g"
    "e e e e"
    "e e e e"
    "d d d ."
    "d d d ."
    "d d d ."
    ". . c c"
    "b b c c"
    "b b c c"
    "b b . ."
    "a a a a"
    "a a a a"
    "a a a a";
```

**Desktop**

```css
grid-template-areas:
    "p p p r r r r t t t t t t s s s"
    "p p p r r r r t t t t t t s s s"
    "p p p r r r r t t t t t t s s s"
    "p p p r r r r . n n n n . s s s"
    "p p p q q q q q n n n n o o o o"
    "p p p q q q q q n n n n o o o o"
    "m m m m m m m m n n n n o o o o"
    "m m m m m m m m n n n n o o o o"
    "m m m m m m m m . . j j j . . ."
    "l l l l l l l . . . j j j k k k"
    "l l l l l l l . . . j j j k k k"
    "g g g . . . f f f f j j j k k k"
    "g g g i i i f f f f h h h h h h"
    "g g g i i i f f f f h h h h h h"
    "g g g i i i f f f f h h h h h h"
    "g g g . . . f f f f h h h h h h"
    "e e e e e . f f f f c c c c . ."
    "e e e e e d d d d d c c c c . ."
    "e e e e e d d d d d c c c c . ."
    "e e e e e d d d d d . . b b b b"
    ". . . a a a a a a a a a b b b b"
    ". . . a a a a a a a a a b b b b"
    ". . . a a a a a a a a a . . . .";
```

### Entrance animation (step 5)

Add the lines up to your newest game.

Phones and tablets:

```css
.tile:nth-child(6) { --from-x: -28px; }
.tile:nth-child(7) { --from-x: 28px; }
.tile:nth-child(8) { --from-y: 28px; }
.tile:nth-child(9) { --from-x: -28px; }
.tile:nth-child(10) { --from-x: 28px; }
.tile:nth-child(11) { --from-x: -28px; }
.tile:nth-child(12) { --from-y: 28px; }
.tile:nth-child(13) { --from-y: 28px; }
.tile:nth-child(14) { --from-x: -28px; }
.tile:nth-child(15) { --from-x: 28px; }
.tile:nth-child(16) { --from-y: 28px; }
.tile:nth-child(17) { --from-y: 28px; }
.tile:nth-child(18) { --from-y: 28px; }
.tile:nth-child(19) { --from-y: 28px; }
.tile:nth-child(20) { --from-y: 28px; }
```

Inside the desktop `@media (min-width: 1000px)` block:

```css
    .tile:nth-child(6) { --from-x: 0px; --from-y: 28px; }
    .tile:nth-child(7) { --from-x: -28px; }
    .tile:nth-child(8) { --from-x: 28px; --from-y: 0px; }
    .tile:nth-child(11) { --from-x: 28px; }
    .tile:nth-child(12) { --from-x: -28px; --from-y: 0px; }
    .tile:nth-child(13) { --from-x: -28px; --from-y: 0px; }
    .tile:nth-child(14) { --from-x: 28px; }
    .tile:nth-child(16) { --from-x: -28px; --from-y: 0px; }
    .tile:nth-child(17) { --from-x: -28px; --from-y: 0px; }
    .tile:nth-child(18) { --from-x: -28px; --from-y: 0px; }
    .tile:nth-child(19) { --from-x: 28px; --from-y: 0px; }
    .tile:nth-child(20) { --from-x: 28px; --from-y: 0px; }
```
