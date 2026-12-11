# Plan: pixel.parsaj.dev as a project

Goal: the 2026 pixel-art portfolio, now at pixel.parsaj.dev, reads as a finished project in
its own right. Every claim about it can be checked in the code or by running one command.
No invented numbers. Running cost stays at $0 (static site on GitHub Pages).

## What it was (2026-12-11, before this work)

A single-page React app with no UI library. A canvas star field that bends around the
pointer, a spiral you walk by holding the mouse, a white flash, then a pastoral scene where
projects are billboards and the bio hangs from drifting clouds. Phones get their own
scrolling layout. All the art is code: string-grid sprites, SVG and CSS.

What an interviewer would poke at:

- **The intro is a gate.** Nothing is reachable until you hold the mouse for seven seconds.
  No skip, no keyboard, no reduced-motion path, and letting go outside the window keeps the
  character walking.
- **Nothing is a control.** Billboards and clouds are clickable divs. Panels are not
  dialogs: no Escape, no focus handling. The only way to the bio is to catch a moving cloud,
  and on a phone the clouds scroll away.
- **It looks unfinished.** Four of five billboards show a striped "[ project shot ]"
  placeholder and a locked "Coming soon" button, for projects that are live today.
- **The copy is stale.** Old dates and city, a line about being open to offers, project
  write-ups that describe earlier versions, and a link to "this site" that now points at a
  different site.
- **Per-frame React.** Walk progress lives in the top component, so the whole tree
  re-renders 60 times a second while walking.
- **No proof.** No tests, no lint, two lockfiles, an unused animation dependency, a 1.1 MB
  screenshot shown at 360 px, fonts from a third-party CDN, no README. CI deploys whatever
  lands on main.
- **One look.** Dark intro, bright scene, no theme choice.

## What makes it stronger (all landed 2026-12-11)

1. **An intro that respects the visitor**
   - [x] Skip button from the first frame; hold Space, Enter or an arrow key to walk.
   - [x] Reduced-motion visitors and `#scene` links land straight in the scene.
   - [x] Pointer events with proper release (pointer cancel, window blur).
   - [x] One animation loop moves the character and draws the trail. No per-frame React
         state above the spiral.
2. **Real controls**
   - [x] Billboards, clouds and panel buttons are buttons with names and expanded state.
   - [x] Panels are dialogs: Escape closes, focus moves in and returns.
   - [x] A plain "Guide" menu lists every section and project, so nobody has to chase a
         cloud. Clouds pause under the pointer.
3. **Day and night**
   - [x] Light by default whatever the system says, with a toggle that is remembered.
   - [x] Light: a paper-sky intro and the daytime meadow. Dark: the star field and the same
         meadow at night (moon, stars, lit signs).
4. **True content**
   - [x] Real screenshots and live links on every billboard.
   - [x] Dates, city and project write-ups match the current site. The page says what it
         is: the previous portfolio, kept online.
5. **Proof**
   - [x] Geometry, star physics and theme logic moved into pure modules with unit tests.
   - [x] Component tests for the controls, and a browser test that walks the spiral.
   - [x] ESLint with the accessibility rules. One lockfile.
   - [x] CI runs lint, tests, build and the browser test on every PR; deploy needs them.
   - [x] README with screenshots, an architecture note and a limits section.

## What gets cut

- `framer-motion`: installed, never imported.
- `package-lock.json`: the project runs on Yarn; CI moves to it.
- Google Fonts: the two fonts in use are bundled; VT323 was loaded and never used.
- The locked "Coming soon" button and the striped placeholder.

## Not doing (and why)

- A TypeScript migration: the logic worth typing is a few small modules, and they get tests.
  Rewriting 4,000 lines of scene markup would change nothing a visitor sees.
- Moving the inline styles to a CSS system: most values are computed per element (position,
  rotation, scale). Only the parts that change with the theme move to CSS variables.
- Search indexing: the page stays `noindex` so it does not compete with parsaj.dev.
- Remembering that the intro was seen: it is short, and Skip is one press.
