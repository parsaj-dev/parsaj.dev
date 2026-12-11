# pixel.parsaj.dev

My 2026 portfolio, kept online as a project: **[pixel.parsaj.dev](https://pixel.parsaj.dev)**.
(The current site is [parsaj.dev](https://parsaj.dev).)

It opens on a field of stars that move out of the way of your pointer. Hold the mouse, a
finger or the space bar and a small pixel character walks a spiral to a mystery box. The box
bursts, and you land in a meadow where the projects are billboards and the bio hangs from
passing clouds. A switch in the corner turns day into night.

One React page. No UI library, no animation library, no image files for the scenery: every
sprite is a few rows of text turned into pixels, and the rest is canvas, SVG and CSS.

| Day | Night |
| --- | --- |
| ![The intro in the light theme: ink-coloured stars on paper, a spiral of dots, the character part-way along](docs/images/laptop-light-1-walk.webp) | ![The same intro in the dark theme: a glowing star field](docs/images/laptop-dark-1-walk.webp) |
| ![The meadow by day: five project billboards around a pond, clouds carrying banners](docs/images/laptop-light-2-scene.webp) | ![The meadow at night with a billboard opened to show its description and links](docs/images/laptop-dark-3-sign.webp) |

<p>
  <img src="docs/images/phone-light-2-scene.webp" width="240" alt="The phone layout by day: a sky strip, then a trail winding down past the billboards" />
  <img src="docs/images/phone-dark-3-sign.webp" width="240" alt="The phone layout at night with a billboard open" />
</p>

## What is worth a look

- **The walk is by distance, not by angle.** The spiral is sampled into points with a
  running arc length, and progress is looked up by binary search. Without that the
  character would crawl on the outer turn and sprint near the middle. A test checks the
  pace is even. ([`src/lib/spiral.js`](src/lib/spiral.js))
- **One animation loop, no per-frame React.** Walk progress lives in a ref. A single
  `requestAnimationFrame` loop advances it, moves the character with a transform and redraws
  the trail. React re-renders only when real state changes (a walk frame, a milestone).
  ([`src/components/intro/spiral-scene.jsx`](src/components/intro/spiral-scene.jsx))
- **Star physics as plain functions.** Attract, repel and swirl are three small vector
  formulas, tested with numbers and no canvas. ([`src/lib/star-field.js`](src/lib/star-field.js))
- **Sprites are text.** A sprite is an array of strings and a palette; one component turns
  it into SVG rects. ([`src/components/pixel/sprite.jsx`](src/components/pixel/sprite.jsx))
- **Night is not a second drawing.** The scene is drawn once, in daylight. Night is a blue
  layer multiplied over the ground, a second sky cross-faded over the first, and a moon,
  all driven by one CSS variable. Signs and fireflies sit above the tint, so they stay lit.
- **The intro is never a gate.** Skip is there from the first frame, the walk works from
  the keyboard, and visitors who ask for reduced motion (or open `#scene`) start in the
  meadow.
- **The fun way and the reliable way.** Clouds are buttons that hold still under the
  pointer. The Guide menu lists the same sections for keyboards, screen readers and small
  screens. Panels are real dialogs: focus moves in, Tab stays in, Escape closes, focus
  returns.

More detail, including what I would not defend, is in
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). The plan this version was built from is in
[docs/PLAN.md](docs/PLAN.md).

## Run it

Needs Node 20 or newer and Yarn 1 (`corepack enable` provides it).

```sh
yarn install
yarn dev        # http://localhost:5173
```

## Check it

```sh
yarn lint       # ESLint with the React hooks and accessibility rules
yarn test       # 70 unit and component tests (Vitest, jsdom)
yarn e2e        # 8 browser tests on a desktop and a phone viewport (Playwright)
yarn check      # all of the above plus a production build
```

The browser tests run against the production build. The first one holds the space bar and
walks the whole spiral, which exercises the animation loop, the canvas, the milestones and
the hand-off to the scene in one go. Another fails if the page requests anything from
another origin.

`yarn e2e` uses Playwright's own Chromium (`yarn playwright install chromium`). On a system
that cannot run it, point `PLAYWRIGHT_CHROME` at a local Chrome binary.

## Deploy

GitHub Actions runs lint, the unit tests, the build and the browser tests on every pull
request and every push to `main`. The deploy job needs that job to pass and publishes the
exact `dist/` the browser tests ran against. See
[`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Layout

```
src/
  App.jsx               the four phases: intro, spiral, exploding, portfolio
  lib/                  pure logic: spiral geometry, star physics, theme storage
  hooks/                hold-to-walk input, theme, viewport, timers
  components/
    intro/              star field canvas, spiral, burst
    portfolio/          meadow (desktop and phone), billboards, clouds, panels
    controls/           Skip, Guide menu, day/night switch
    pixel/              sprite renderer and the sprites
  data/                 projects, bio copy, social links
  styles/               theme tokens and keyframes
e2e/                    Playwright tests
```

## Limits

- It is a scene, not a document. A screen reader gets the name, the contact links, the
  Guide menu and the panels, which is all of the content, but none of the scenery.
- Most styling is inline, because most values are computed per element (position,
  rotation, scale). Only what changes with the theme lives in CSS variables.
- Plain JavaScript, not TypeScript. The logic that would benefit most is in `src/lib` and is
  covered by tests instead.
- The page is `noindex` on purpose, so it does not compete with the current site.
- The bio is a snapshot. [parsaj.dev](https://parsaj.dev) is the one that is kept current.

## License

[GPL-3.0](LICENSE)
