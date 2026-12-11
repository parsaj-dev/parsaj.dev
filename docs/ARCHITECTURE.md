# How it works

## Phases

`App.jsx` moves through four phases and owns only what two children share.

| Phase | What is on screen | Ends when |
| --- | --- | --- |
| `intro` | Star field fading in | 2.2 s pass |
| `spiral` | Star field, spiral, character | The walk reaches the box (progress 0.985) |
| `exploding` | Burst, white flash, scenes swap under it | The flash has lifted |
| `portfolio` | The meadow | - |

Skip jumps to `portfolio` from either of the first two. Reduced motion and `#scene` start
there. The white flash is a CSS opacity transition with three timeouts behind it
(`use-timers.js` cancels them if the visitor skips mid-flash).

## The spiral

`lib/spiral.js` builds an Archimedean spiral of 2.5 turns as 481 points, plus the cumulative
arc length at each point. `positionAt(spiral, p)` turns progress 0..1 into a distance,
finds the segment by binary search and interpolates inside it. Trail markers are placed
every 14 px of path; their size, twinkle and jitter come from the marker's index, so the
trail is the same on every visit and needs no random source.

`spiral-scene.jsx` runs one frame loop. Each frame it adds `dt * walkSpeed` to a progress
ref while the visitor is holding, writes the character's transform straight to the DOM node,
checks the three milestones, and redraws the trail canvas. `dt` is clamped so a tab that
was in the background does not teleport the character.

`use-hold-to-walk.js` is the input: pointer events and keys, ending on pointer up, pointer
cancel, key up, window blur and tab hide. Presses that start on a button or link are
ignored, so Skip is never also a step.

## The star field

`gravity-grid.jsx` draws about 700 stars to one canvas. Per star and frame: drift and wrap,
an offset from the pointer's "well" (`wellOffset`: attract, repel or swirl), an outward blast
once the box opens, then two or three stacked discs. The numbers live in `lib/star-field.js`.

On the dark theme discs are composited with `lighter`, so overlaps glow. On paper that
washes out to white, so the light theme draws ink dots with a faint bloom instead
(`CANVAS_THEMES` in `theme.js`).

## Day and night

`data-theme` on `<html>` selects a set of CSS variables (`styles/base.css`). An inline script
in `index.html` sets it before first paint; `use-theme.jsx` keeps it in sync and stores the
choice. The default is light whatever the system prefers.

The meadow is drawn once. `--night` is 0 or 1 and drives opacity on three layers: a blue
`mix-blend-mode: multiply` layer over the ground (masked off the sky), a night sky with
stars and a moon, and the sun haze fading out. Billboards and fireflies have a higher
`z-index` than the tint, which is what makes them look lit. Panels derive their dark
surface from each entry's accent with `color-mix`.

## Content

`data/projects.js` and `data/content.jsx` hold all copy. Panel bodies are functions that
receive a few typography components, so the copy reads like prose. `PANELS` merges bio and
project panels by id; clouds, billboards and the Guide menu all open panels through one
`onOpenPanel(id)` and `App` renders the single dialog.

## Tests

- `src/lib/*.test.js`: geometry and physics with plain numbers (even pace, clamping,
  direction of each well mode, wrap at each edge).
- Hook and component tests in jsdom: hold-to-walk input rules, theme default and storage,
  dialog focus and Escape, billboard links, the dock in both phases, App start states.
- `src/data/data.test.jsx`: every project has a panel, links are absolute https, every
  panel body renders.
- `e2e/site.spec.js`: the real browser, production build, desktop and phone.

## What I would not defend

- `explosion-burst.jsx` and `rising-element.jsx` still animate through React state. They
  live for about a second each, so I left them.
- Phone and desktop are two components chosen by a width check, not one responsive layout.
  The phone scene is a different composition (a scrolling trail), so sharing more than the
  parts would have made both worse.
- Decor positions are hand-placed percentages. They hold from about 1100 px wide up; between
  768 and 1100 px the billboards crowd each other.
