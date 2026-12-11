// Top-level orchestrator. Drives the four phases:
//
//   intro     ─ first ~2.2s - star field is fading in, nothing else
//   spiral    ─ visitor holds to walk along the spiral; passes 3 milestones
//   exploding ─ mystery box opens, white flash, portfolio crossfades in
//   portfolio ─ pastoral landing scene
//
// State that needs to live up here (and not in a child) is anything two
// children touch - the phase, the rising-element targets, which panel is
// open, and the white-flash / portfolio cross-fade timing.
//
// The intro is never the only way in: Skip jumps to the scene, and visitors
// who ask for reduced motion (or arrive on #scene) start there.

import { useCallback, useEffect, useState } from 'react';

import GravityGrid from './components/intro/gravity-grid.jsx';
import SpiralScene from './components/intro/spiral-scene.jsx';
import RisingElement from './components/intro/rising-element.jsx';
import ExplosionBurst from './components/intro/explosion-burst.jsx';
import FixedHeader, { RisingNameLabel, RisingLinksRow } from './components/header/fixed-header.jsx';
import PortfolioScene from './components/portfolio/portfolio-scene.jsx';
import FogPanel from './components/portfolio/fog-panel.jsx';
import SceneDock from './components/controls/scene-dock.jsx';

import { PANELS } from './data/content.jsx';
import { VISUALS } from './config.js';
import useIsMobile from './hooks/use-is-mobile.js';
import useViewportSize from './hooks/use-viewport-size.js';
import useTimers from './hooks/use-timers.js';

const INTRO_MS = 2200;      // star field alone, before the spiral appears
const FLASH_IN_MS = 700;    // white wash covering the spiral
const FLASH_HOLD_MS = 350;  // fully white while the scenes swap underneath
const FLASH_OUT_MS = 1100;  // white wash lifting off the portfolio

const SCENE_HASH = '#scene';

function startsInScene() {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  return reducedMotion || window.location.hash === SCENE_HASH;
}

export default function App() {
  const isMobile = useIsMobile();
  const viewport = useViewportSize();
  const [phase, setPhase] = useState(() => (startsInScene() ? 'portfolio' : 'intro'));
  const inScene = phase === 'portfolio';

  // rising-text reveals
  const [risingName, setRisingName] = useState(null);
  const [risingLinks, setRisingLinks] = useState(null);
  const [namePinned, setNamePinned] = useState(inScene);
  const [linksPinned, setLinksPinned] = useState(inScene);

  // explode → portfolio cross-fade
  const [burstDone, setBurstDone] = useState(false);
  const [flash, setFlash] = useState(false);
  const [portfolioVisible, setPortfolioVisible] = useState(inScene);

  const [panelId, setPanelId] = useState(null);

  const { later, clear: clearTimers } = useTimers();

  useEffect(() => {
    if (phase !== 'intro') return;
    const t = setTimeout(() => setPhase('spiral'), INTRO_MS);
    return () => clearTimeout(t);
  }, [phase]);

  // Pinned header slot positions (the rising text/links land here). Mobile
  // uses the compact header geometry from FixedHeader so the rise lands flush.
  const nameTarget = isMobile
    ? { x: 14 + 75, y: 14 + 18 }
    : { x: 36 + 130, y: 28 + 22 };
  const linksTarget = isMobile
    ? { x: viewport.w - 14 - 80, y: 16 + 17 }
    : { x: viewport.w - 36 - 280, y: 32 + 20 };

  const onNameReveal = useCallback((pos) => setRisingName({ x: pos.x, y: pos.y - 40 }), []);
  const onLinksReveal = useCallback((pos) => setRisingLinks({ x: pos.x, y: pos.y - 40 }), []);

  // box-open transition: white flash in → swap to portfolio → fade flash out
  const onBoxOpen = useCallback(() => {
    setPhase('exploding');
    setFlash(true);
    later(() => {
      setPortfolioVisible(true);
      later(() => {
        setFlash(false);
        later(() => setPhase('portfolio'), FLASH_OUT_MS);
      }, FLASH_HOLD_MS);
    }, FLASH_IN_MS);
  }, [later]);

  const skipIntro = useCallback(() => {
    clearTimers();
    setFlash(false);
    setNamePinned(true);
    setLinksPinned(true);
    setPortfolioVisible(true);
    setPhase('portfolio');
  }, [clearTimers]);

  const replayIntro = useCallback(() => {
    window.history.replaceState(null, '', window.location.pathname);
    window.location.reload();
  }, []);

  const exploding = phase === 'exploding';
  const panel = panelId ? PANELS[panelId] : null;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {!inScene && (
        <GravityGrid exploding={exploding} fadeOut={portfolioVisible} tweaks={VISUALS} />
      )}

      {(phase === 'spiral' || exploding) && !portfolioVisible && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: exploding ? 0 : 1,
            transition: `opacity ${FLASH_IN_MS * 0.8}ms ease`,
          }}
        >
          <SpiralScene
            active={phase === 'spiral'}
            onNameReveal={onNameReveal}
            onLinksReveal={onLinksReveal}
            onBoxOpen={onBoxOpen}
            walkSpeed={VISUALS.walkSpeed}
          />
        </div>
      )}

      <PortfolioScene visible={portfolioVisible} onOpenPanel={setPanelId} />

      {risingName && !namePinned && (
        <RisingElement from={risingName} to={nameTarget} duration={1300} onArrived={() => setNamePinned(true)}>
          <RisingNameLabel isMobile={isMobile} />
        </RisingElement>
      )}

      {risingLinks && !linksPinned && (
        <RisingElement from={risingLinks} to={linksTarget} duration={1300} onArrived={() => setLinksPinned(true)}>
          <RisingLinksRow isMobile={isMobile} />
        </RisingElement>
      )}

      <FixedHeader namePinned={namePinned} linksPinned={linksPinned} />

      <SceneDock
        inScene={inScene}
        onSkip={skipIntro}
        onReplay={replayIntro}
        onOpenPanel={setPanelId}
      />

      {panel && <FogPanel data={panel} onClose={() => setPanelId(null)} />}

      {exploding && !burstDone && (
        <ExplosionBurst
          origin={{ x: viewport.w / 2, y: viewport.h / 2 }}
          onDone={() => setBurstDone(true)}
        />
      )}

      {/* full-screen white wash for the explosion → portfolio transition */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          background: '#ffffff',
          opacity: flash ? 1 : 0,
          transition: `opacity ${flash ? FLASH_IN_MS : FLASH_OUT_MS}ms linear`,
          pointerEvents: 'none',
          zIndex: 250,
        }}
      />
    </div>
  );
}
