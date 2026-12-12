# Notebook Runner

An endless side-scroller drawn like doodles in a school copybook, built on the
2D games engine from class. The level is generated as you run, and each new
object is drawn onto the page by a pen as it comes into view.

## Running it

The engine uses ES modules, so the browser blocks it on `file://`. Opening
`index.html` directly shows a blank page. Serve the folder instead:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

The handwriting font comes from Google Fonts. Offline it falls back to a
generic cursive font and everything else still works.

## Controls

| Key | Action |
| --- | --- |
| Enter | Start |
| Left / Right | Run |
| Up | Jump |
| R | Restart after game over |

Three lives. Coins are +10. Enemies and falling off the page each cost a life.
You respawn on the last platform you landed on with a short invincibility.

## Level generation

`Level` stores one bookmark, `worldsEndX` / `worldsEndY`, at the right-hand end
of the world. Each platform is placed relative to the last, so no level data is
kept. When the camera gets within two screens of the bookmark, another five
platforms are generated. Anything a screen behind the camera is removed, so the
object count stays flat.

The limits come from the jump. With gravity 1200, jump force 600 and speed 300,
a jump peaks at 150px and covers 300px of ground. Gaps are capped at 225 and
step-ups at 105, so every gap is clearable.

Difficulty rises with distance and stops at those caps: gaps widen 60 → 225,
step-ups 0 → 105, platforms narrow 275 → 150, enemies go from 10% to 45% and
from speed 70 to 160. Full difficulty at distance 150.

## Layout

```
index.html        page, canvas, font link
css/styles.css    paper background
js/start.js       creates the Level and starts the loop
js/engine/        the engine from class
js/game/
  level.js        generator, difficulty, start and game over
  player.js       movement, collisions, lives, score
  doodle.js       base class for objects drawn into existence
  platform.js     a ledge, tiled across its width
  enemy.js        patrols its platform
  coin.js         +10 points
  background.js   parallax doodle layers
  playerui.js     HUD and game over text
```

## Engine pieces used

`Game`, `GameObject`, `Component`, `Renderer`, `HorizontalTileRenderer`,
`Animator`, `Animation`, `Physics`, `Input`, `UI`, `Camera`, `Confiner`.

The camera uses a `Confiner` of `(0, 0, Infinity, canvas.height)`. The infinite
width leaves side-scrolling free, and a height equal to the camera's own pins
its y to zero, which locks the view vertically.

`Doodle` extends `GameObject` with a `drawProgress` that runs 0 to 1 once the
object is on screen. Its `draw` clips the canvas to the revealed part and draws
a pen at the edge. Platforms, enemies and coins extend it, and enemies cannot
move or hurt you until they are fully drawn.

## Known issues

- Walking into the side of a higher platform snaps you on top of it, because
  collisions are only resolved on the y axis.
- Restart reloads the page, as `start()` would otherwise leave two game loops
  running.
- A browser window under about 685px tall can clip the top of a high jump.
