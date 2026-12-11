// A plain list of everything in the scene: the five bio sections that hang
// from the clouds and the five project billboards. The clouds are the fun way
// to get around; this is the reliable one, for keyboards, screen readers,
// small screens, or anyone who does not feel like chasing a cloud.

import { useEffect, useRef } from 'react';
import { CLOUD_CONTENT } from '../../data/content.jsx';
import { PROJECTS } from '../../data/projects.js';

export default function GuideMenu({ onPick, onReplay, onClose }) {
  const ref = useRef(null);

  // Focus the first entry on open; Escape or a press outside closes.
  useEffect(() => {
    ref.current?.querySelector('button')?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const onPointerDown = (e) => {
      if (!e.target.closest('[data-guide]')) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [onClose]);

  const item = (id, label) => (
    <li key={id}>
      <button type="button" className="guide-item" onClick={() => onPick(id)}>
        {label}
      </button>
    </li>
  );

  return (
    <div ref={ref} id="guide-menu" className="guide-menu" data-guide>
      <div className="guide-heading">About</div>
      <ul>{Object.entries(CLOUD_CONTENT).map(([id, c]) => item(id, c.label))}</ul>
      <div className="guide-heading">Projects</div>
      <ul>{PROJECTS.map((p) => item(p.id, p.name))}</ul>
      <div className="guide-rule" />
      <button type="button" className="guide-item" onClick={onReplay}>
        ↺ Replay the intro
      </button>
    </div>
  );
}
