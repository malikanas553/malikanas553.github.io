import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ModeToggle, type SiteMode } from './components/ModeToggle';

const ThreeApp = lazy(() => import('./three/ThreeApp'));
const WebApp = lazy(() => import('./web/WebApp'));

const KEY = 'portfolio-mode';
const META: Record<SiteMode, { title: string; desc: string }> = {
  embedded: {
    title: 'Malik Babiker · Embedded Software Engineer',
    desc: 'Embedded software, firmware and digital design projects on an interactive 3D circuit board.',
  },
  web: {
    title: 'Malik Babiker · Web Developer',
    desc: 'Websites for small businesses, courses and startups: designed and built by Malik Babiker.',
  },
};

function initialMode(): SiteMode {
  const q = new URLSearchParams(window.location.search).get('mode');
  if (q === 'web' || window.location.hash === '#web') return 'web';
  if (q === 'embedded') return 'embedded';
  try {
    const s = localStorage.getItem(KEY);
    if (s === 'web' || s === 'embedded') return s;
  } catch {
    /* storage blocked */
  }
  return 'embedded';
}

export default function App() {
  const [mode, setMode] = useState<SiteMode>(initialMode);
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    document.title = META[mode].title;
    document.body.classList.toggle('web-light', mode === 'web');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'web' ? '#faf5eb' : '#0a0e1a');
    document.querySelector('meta[name="description"]')?.setAttribute('content', META[mode].desc);
    try {
      localStorage.setItem(KEY, mode);
    } catch {
      /* storage blocked */
    }
    const url = new URL(window.location.href);
    url.hash = '';
    if (mode === 'web') url.searchParams.set('mode', 'web');
    else url.searchParams.delete('mode');
    history.replaceState(null, '', url.toString());
  }, [mode]);

  const switchTo = useCallback(
    (next: SiteMode) => {
      if (next === mode || wiping) return;
      setWiping(true);
      // swap while the wipe covers the screen
      window.setTimeout(() => {
        setMode(next);
        window.scrollTo({ top: 0 });
      }, 260);
      window.setTimeout(() => setWiping(false), 320);
    },
    [mode, wiping],
  );

  return (
    <>
      {mode === 'embedded' && <ModeToggle mode={mode} onChange={switchTo} />}
      <Suspense fallback={<div className="grid h-[100svh] place-items-center font-mono text-sm text-signal">loading…</div>}>
        {mode === 'embedded' ? <ThreeApp /> : <WebApp />}
      </Suspense>
      <AnimatePresence>
        {wiping && (
          <motion.div
            key="wipe"
            className={`pointer-events-none fixed inset-0 z-[80] ${mode === 'web' ? 'bg-board' : 'bg-[#f5f1ea]'}`}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(100% 0 0 0)' }}
            transition={{ duration: 0.26, ease: [0.65, 0, 0.35, 1] }}
            aria-hidden
          >
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-signal shadow-[0_0_16px_rgba(77,163,255,0.9)]" />
            <p className="grid h-full place-items-center font-mono text-xs tracking-[0.3em] text-signal">RE-FLASHING…</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
