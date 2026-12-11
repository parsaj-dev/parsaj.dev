// "Is the visitor holding to walk right now?"
//
// True while a pointer is pressed anywhere on the scene, or while Space, Enter
// or a forward arrow key is held. Presses that start on a control (the Skip
// button, a link) are left alone so those keep working normally.

import { useEffect, useState } from 'react';

const WALK_KEYS = new Set([' ', 'Enter', 'ArrowRight', 'ArrowUp']);
const CONTROLS = 'button, a, input, [role="dialog"], [role="menu"]';

const onControl = (target) => target instanceof Element && target.closest(CONTROLS) !== null;

export default function useHoldToWalk(active) {
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    if (!active) return;

    const start = () => setHolding(true);
    const stop = () => setHolding(false);

    const onPointerDown = (e) => {
      // primary button only, so a right-click does not start a walk
      if (e.button === 0 && !onControl(e.target)) start();
    };
    const onKeyDown = (e) => {
      if (!WALK_KEYS.has(e.key) || onControl(e.target)) return;
      e.preventDefault();
      start();
    };
    const onKeyUp = (e) => {
      if (WALK_KEYS.has(e.key)) stop();
    };
    const onVisibility = () => {
      if (document.hidden) stop();
    };

    // Releasing outside the window, a cancelled touch, or losing focus must
    // all end the hold, or the character keeps walking on its own.
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    window.addEventListener('blur', stop);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
      window.removeEventListener('blur', stop);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('visibilitychange', onVisibility);
      stop();
    };
  }, [active]);

  return holding;
}
