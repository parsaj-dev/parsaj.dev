// Tiny shared tokens. Most of the styling here is inline (and dynamic), so this
// file only collects the strings that are repeated literally everywhere - fonts
// and the wood/paper palette used by the various pixel-style UI surfaces.

export const FONTS = {
  pixel: "'Press Start 2P', monospace",
  mono: "'JetBrains Mono', monospace",
};

// "Wood + paper" - the warm palette used by signs, banners, and panels.
export const INK = {
  paper: '#f4ebd1',
  paperLight: '#fdf4d4',
  deep: '#3a2a16',
  midDeep: '#4a3a26',
  wood: '#4f2e15',
  midWood: '#7a4a26',
  dimWood: '#a07246',
};

// Star palettes for the gravity-grid canvas. `daylight` is the one tuned for
// a pale background; the rest assume dark space behind them.
export const STAR_PALETTES = {
  daylight: ['#2f6fe0', '#d63f98', '#7a4ce0', '#e08a00', '#27324f', '#1397c4'],
  cosmic: ['#7df9ff', '#ff6ec7', '#b18cff', '#ffd166', '#ffffff', '#5cb8ff'],
  aurora: ['#7dffb6', '#5cf2e0', '#7fb3ff', '#c79dff', '#ffffff'],
  sunset: ['#ffb86b', '#ff6a8b', '#ffd166', '#ff8a3a', '#fff3c2', '#ffffff'],
  ember:  ['#ff4a4a', '#ff8a3a', '#ffd14a', '#ff6ec7', '#ffffff'],
  mono:   ['#ffffff', '#cfe1ff', '#e8efff'],
};

// What the two intro canvases need to know per theme. On a dark sky the stars
// are added together ('lighter') so overlaps glow; on paper that would wash
// everything out to white, so the light theme paints them as ink instead:
// a faint bloom and a solid dot.
//
// `starPasses` and `trailPasses` are the discs drawn per star, widest first,
// as [radius multiplier, alpha].
export const CANVAS_THEMES = {
  light: {
    background: '#f4efe6',
    blend: 'source-over',
    palette: 'daylight',
    starCore: null,          // null = use the star's own color
    starPasses: [[8, 0.12], [3, 0.8]],
    wellTone: '255, 150, 70',
    trail: '39, 50, 79',
    trailPasses: [[2.6, 0.12], [1.1, 0.9]],
  },
  dark: {
    background: '#050616',
    blend: 'lighter',
    palette: null,           // null = VISUALS.starPalette
    starCore: '#ffffff',
    starPasses: [[8, 0.28], [3, 0.55], [0.8, 0.9]],
    wellTone: null,          // null = the tone of the interaction mode
    trail: '255, 255, 255',
    trailPasses: [[3.2, 0.28], [1.4, 0.7], [0.55, 1]],
  },
};
