# Notebook Runner

An endless, procedurally generated side-scroller drawn in the margins of a notebook,
built on the module's 2D games engine for CA2.

The world is generated as you run, the ground and everything on it is "drawn into
existence" by a pen as it scrolls into view, and two layers of doodles parallax past
in the background.

## Running it

The engine uses ES modules, so the browser blocks it on `file://`. **Opening
`index.html` directly will show an empty page.** Serve the folder over HTTP instead:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. (VS Code's Live Server extension does the same job.)

An internet connection is used once, to fetch the Patrick Hand handwriting font from
Google Fonts. Without it the game still runs, falling back to a generic cursive font.

## Controls

| Key | Action |
| --- | --- |
| Enter | Start |
| Left / Right arrow | Run |
| Up arrow | Jump |
| R | Restart, once it's game over |

You have three lives. Coins are worth 10 points, enemies cost a life on contact, and
falling off the bottom of the page costs one too. After a hit you respawn on the last
platform you landed on with a short spell of invincibility, shown as a flicker.

## How the level is generated

`Level` keeps a bookmark at the right-hand end of the world (`worldsEndX` /
`worldsEndY`) and generates another five platforms whenever the camera gets within two
screens of it. Anything that falls a full screen behind the camera is removed again, so
the object count stays flat however far you run.

The limits come from the jump arc rather than from guesswork. With `gravity = 1200`,
`jumpForce = 600` and `speed = 300`, a jump peaks at `600² / (2 × 1200) = 150px` and
covers about 300px of ground. Platform gaps are therefore capped at 225px and upward
steps at 105px, both comfortably inside what a jump can clear.

Difficulty rises with distance and stops at those caps: gaps widen from 60 to 225,
steps from flat to 105, platforms narrow from 275 to 150 wide, and enemies get more
frequent (10% to 45%) and faster (70 to 160, still slower than the player's 300).
It reaches full difficulty at a distance of 150, roughly fifty seconds of running.

## Project layout

```
index.html              page, canvas and the Google font link
css/styles.css          paper background and page styling
js/start.js             creates the Level and starts the loop
js/engine/              the module's engine, unchanged apart from a tidy-up
js/game/
  level.js              the game: generator, difficulty, start and game over states
  player.js             movement, jumping, collisions, lives and score
  doodle.js             base class for anything drawn into existence
  platform.js           a ledge, tiled across its width
  enemy.js              patrols the platform it spawned on
  coin.js               collectible worth 10 points
  background.js         the two parallax doodle layers
  playerui.js           the HUD and the game over line
resources/images/notebook_art/   sprites, tiles and background art
```

## Engine pieces used

`Game`, `GameObject` and `Component` for the loop and object model, with `Renderer`,
`HorizontalTileRenderer`, `Animator`, `Animation`, `Physics`, `Input`, `UI`, `Camera`
and `Confiner`.

The camera is confined to `(0, 0, Infinity, canvas.height)`. An infinite width leaves
horizontal scrolling free while a height equal to the camera's own pins its y to zero,
which locks the view vertically without any new engine code.

`Doodle` extends `GameObject` with a `drawProgress` that runs 0 to 1 over 0.4 seconds
once the object is on screen. Its `draw` clips the context to the revealed fraction of
the object's width and strokes a pen nib at the edge. Platforms, enemies and coins all
extend it, and enemies stay still and harmless until they have been fully drawn.

## Known limitations

- A browser window shorter than about 685px can clip the top of a jump made from the
  highest possible platform, because the camera no longer follows vertically.
- A fall death is registered 200px below the bottom of the canvas, so there is a short
  pause between dropping out of sight and respawning.
- `player_hurt.png`, `heart_full.png` and `heart_empty.png` are in the art folder but
  are not used yet.
