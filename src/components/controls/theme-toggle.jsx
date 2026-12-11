// Day / night switch. Shows the sprite for the theme you would switch TO, the
// same way a light switch shows where it will go.

import PixelButton from './pixel-button.jsx';
import { PixelGrid } from '../pixel/sprite.jsx';
import useTheme from '../../hooks/use-theme.jsx';

const SUN = [
  '....S....',
  '.S.....S.',
  '...SSS...',
  '..SSSSS..',
  'S.SSSSS.S',
  '..SSSSS..',
  '...SSS...',
  '.S.....S.',
  '....S....',
];

const MOON = [
  '...MMM...',
  '..MMM....',
  '.MMM.....',
  '.MMM.....',
  '.MMM.....',
  '.MMMM...M',
  '..MMMMMM.',
  '...MMMM..',
  '.........',
];

const PALETTE = { S: '#e08a00', M: '#3a3a7a' };

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const toDark = theme === 'light';

  return (
    <PixelButton
      className="pixel-button--icon"
      onClick={toggleTheme}
      aria-label={toDark ? 'Switch to night' : 'Switch to day'}
      title={toDark ? 'Switch to night' : 'Switch to day'}
    >
      <PixelGrid grid={toDark ? MOON : SUN} palette={PALETTE} scale={2} />
    </PixelButton>
  );
}
