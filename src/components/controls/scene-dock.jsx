// The fixed controls in the bottom-right corner. During the intro that is
// Skip and the theme switch; in the scene Skip gives way to the Guide menu.
// It sits above the scene but below panels, so an open panel covers it.

import { useCallback, useState } from 'react';
import PixelButton from './pixel-button.jsx';
import ThemeToggle from './theme-toggle.jsx';
import GuideMenu from './guide-menu.jsx';

const GUIDE_BUTTON_ID = 'guide-button';

export default function SceneDock({ inScene, onSkip, onReplay, onOpenPanel }) {
  const [guideOpen, setGuideOpen] = useState(false);
  const closeGuide = useCallback(() => setGuideOpen(false), []);

  // The menu entry that was pressed is about to unmount, so focus goes back
  // to the Guide button first. The panel then knows where to return it.
  const pick = (id) => {
    document.getElementById(GUIDE_BUTTON_ID)?.focus();
    setGuideOpen(false);
    onOpenPanel(id);
  };

  return (
    <div className="scene-dock">
      {inScene && guideOpen && <GuideMenu onPick={pick} onReplay={onReplay} onClose={closeGuide} />}

      {inScene ? (
        <PixelButton
          id={GUIDE_BUTTON_ID}
          data-guide
          aria-expanded={guideOpen}
          aria-controls="guide-menu"
          onClick={() => setGuideOpen((open) => !open)}
        >
          Guide
        </PixelButton>
      ) : (
        <PixelButton onClick={onSkip}>Skip intro</PixelButton>
      )}
      <ThemeToggle />
    </div>
  );
}
