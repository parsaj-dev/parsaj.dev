// What the sky gains after dark: a deep gradient laid over the daytime one,
// a scatter of stars and a pixel moon. Everything here fades with the theme's
// `--night` variable (the .night-fade class), so day to night is a cross-fade
// and never a re-render.

import { PixelGrid } from '../pixel/sprite.jsx';

const MOON = [
  '...MMMM...',
  '.MMMMMMMM.',
  '.MMmMMMMM.',
  'MMMMMMMmMM',
  'MMMMMMMMMM',
  'MMMmMMMMMM',
  'MMMMMMMMMM',
  '.MMMMMmMM.',
  '.MMMMMMMM.',
  '...MMMM...',
];
const MOON_PALETTE = { M: '#f6f1d8', m: '#d9d2b0' };

// Star positions come from the index, so the sky is the same on every visit.
const STARS = Array.from({ length: 46 }, (_, i) => ({
  left: `${(i * 61 + 7) % 100}%`,
  top: `${(i * 37 + 3) % 78}%`,
  size: i % 7 === 0 ? 3 : 2,
  twinkle: 2 + (i % 5) * 0.7,
}));

export default function NightSky({ height = '60%', moon = { top: '22%', right: '26%', scale: 7 } }) {
  return (
    <div
      className="night-fade"
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height,
        background: 'linear-gradient(180deg, #0a0f2e 0%, #1a2452 62%, #2a3a72 100%)',
        overflow: 'hidden',
      }}
    >
      {STARS.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            background: '#fdfbe9',
            animation: `twinkleDot ${s.twinkle}s ease-in-out infinite`,
            animationDelay: `-${i * 0.3}s`,
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          top: moon.top,
          right: moon.right,
          filter: 'drop-shadow(0 0 18px rgba(246, 241, 216, 0.55))',
        }}
      >
        <PixelGrid grid={MOON} palette={MOON_PALETTE} scale={moon.scale} />
      </div>
    </div>
  );
}
