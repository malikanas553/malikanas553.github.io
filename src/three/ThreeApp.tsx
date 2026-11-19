import { Suspense, lazy, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project } from '../data/projects';
import { projects } from '../data/projects';
import { profile, timeline } from '../data/profile';
import { About, Pinout, TerminalContact, WaveTimeline } from '../components/Sections';
import { CircuitTrace } from '../components/CircuitTrace';
import { Footer } from '../components/Bits';
import type { Mode, Stage } from './Scene3D';

const Scene3D = lazy(() => import('./Scene3D'));

const SITES = projects.filter((p) => p.category === 'web' && p.live);
const OTHER_WEB = projects.filter((p) => p.category === 'web' && !p.live);
const EMBEDDED = projects.filter((p) => p.category === 'embedded');

function ChipPanel({ p, onClose }: { p: Project; onClose: () => void }) {
  return (
    <motion.aside
      key={p.id}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-x-3 bottom-24 z-40 max-h-[45%] overflow-y-auto rounded-lg border border-signal/40 bg-board/90 p-5 backdrop-blur md:inset-x-auto md:bottom-auto md:right-6 md:top-24 md:max-h-[calc(100%-8rem)] md:w-[380px]"
      aria-live="polite"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] text-copper">{[p.ref, p.category, p.year].filter(Boolean).join(' · ')}</p>
          <h2 className="mt-1 text-xl font-semibold text-silk">{p.title}</h2>
        </div>
        <button onClick={onClose} className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded font-mono text-lg text-silk-mute hover:text-signal" aria-label="Close">✕</button>
      </div>
      {p.image && <img src={p.image} alt="" className="mt-4 max-h-40 w-full rounded border border-board-line object-cover" />}
      <p className="mt-4 text-sm leading-relaxed text-silk-dim">{p.overview}</p>
      <ul className="mt-4 space-y-1.5 text-sm text-silk-dim">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-2"><span className="text-signal">›</span>{h}</li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="pad-solid py-1.5">source on GitHub ↗</a>}
      </div>
    </motion.aside>
  );
}

/** Opened from the centre chip (MB-2026): a datasheet-style "about me" summary. */
function AboutPanel({ onClose }: { onClose: () => void }) {
  const now = timeline[0];
  const top = ['Embedded C/C++', 'ARM Cortex-M', 'FreeRTOS', 'UART · SPI · I²C', 'Altium Designer'];
  return (
    <motion.aside
      key="about"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-x-3 bottom-24 z-40 max-h-[50%] overflow-y-auto rounded-lg border border-signal/40 bg-board/90 p-5 backdrop-blur md:inset-x-auto md:bottom-auto md:right-6 md:top-24 md:max-h-[calc(100%-8rem)] md:w-[380px]"
      aria-live="polite"
      aria-label="About Malik"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] text-copper">MB-2026 · datasheet · page 1</p>
        <button onClick={onClose} className="-mr-2 -mt-3 grid h-11 w-11 shrink-0 place-items-center rounded font-mono text-lg text-silk-mute hover:text-signal" aria-label="Close">✕</button>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 rounded-md border border-copper bg-board-3 p-1">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-full w-full rounded object-cover object-top" />
          <span className="absolute -left-1.5 top-3 h-1.5 w-1.5 bg-copper" />
          <span className="absolute -left-1.5 bottom-3 h-1.5 w-1.5 bg-copper" />
          <span className="absolute -right-1.5 top-3 h-1.5 w-1.5 bg-copper" />
          <span className="absolute -right-1.5 bottom-3 h-1.5 w-1.5 bg-copper" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-silk">{profile.name}</h2>
          <p className="font-mono text-xs text-signal">{profile.role}</p>
        </div>
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-silk-mute">Features</p>
      <ul className="mt-2 space-y-1.5 text-sm text-silk-dim">
        <li className="flex gap-2"><span className="text-signal">›</span>{now.title}, {now.org} ({now.date})</li>
        <li className="flex gap-2"><span className="text-signal">›</span>B.Eng. Electrical and Electronic Engineering, Coventry University</li>
        <li className="flex gap-2"><span className="text-signal">›</span>Batch Valedictorian · First Class Honours</li>
        <li className="flex gap-2"><span className="text-signal">›</span>Arabic (native) · English (C1)</li>
      </ul>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {top.map((s) => <span key={s} className="tag">{s}</span>)}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <a href={profile.cv} target="_blank" rel="noreferrer" className="pad-solid py-1.5">CV ↗</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="pad py-1.5">LinkedIn ↗</a>
        <a href={`mailto:${profile.email}`} className="pad py-1.5">email</a>
        <button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="pad py-1.5"
        >
          full profile ↓
        </button>
      </div>
    </motion.aside>
  );
}

/** Details for the site currently open in the 3D browser. */
function SiteCard({ p }: { p: Project }) {
  return (
    <motion.aside
      key={p.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, delay: 0.2 }}
      className="absolute right-6 top-28 z-20 max-h-[calc(100%-9rem)] hidden w-[min(30vw,360px)] overflow-y-auto rounded-lg border border-board-line bg-board/85 p-5 backdrop-blur lg:block"
    >
      <p className="font-mono text-[11px] text-copper">{p.ref} · now on screen</p>
      <h2 className="mt-1 text-xl font-semibold text-silk">{p.title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-silk-dim">{p.overview}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="pad-solid py-1.5">live site ↗</a>}
        {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="pad py-1.5">GitHub ↗</a>}
      </div>
      {OTHER_WEB.map((o) => (
        <div key={o.id} className="mt-5 border-t border-board-line pt-4">
          <p className="font-mono text-[11px] text-silk-mute">also back-end work</p>
          <p className="mt-1 text-sm font-semibold text-silk">{o.title}</p>
          <p className="mt-1 text-xs text-silk-dim">{o.short}</p>
        </div>
      ))}
    </motion.aside>
  );
}

export default function ThreeApp() {
  const [mode, setMode] = useState<Mode>('board');
  const [stage, setStage] = useState<Stage>('board');
  const [selected, setSelectedRaw] = useState<Project | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeSite, setActiveSite] = useState(SITES[0]?.id ?? '');

  // Only one panel at a time: picking a project chip closes "about", and vice versa.
  const setSelected = (p: Project | null) => {
    setSelectedRaw(p);
    if (p) setAboutOpen(false);
  };
  const openAbout = () => {
    setSelectedRaw(null);
    setAboutOpen(true);
  };
  const deselect = () => {
    setSelectedRaw(null);
    setAboutOpen(false);
  };

  const goWeb = (siteId?: string) => {
    if (siteId) setActiveSite(siteId);
    deselect();
    setMode('computer');
  };
  const goBoard = () => setMode('board');
  const onStage = (s: Stage) => setStage(s);

  const site = SITES.find((s) => s.id === activeSite) ?? SITES[0];
  const atComputer = stage === 'computer';

  return (
    <>
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden" aria-label="Interactive 3D scene: a circuit board of projects that turns into a computer showing live websites">
        <Suspense fallback={<div className="grid h-full place-items-center font-mono text-sm text-signal">booting 3D board…</div>}>
          <Scene3D
            aboutOpen={aboutOpen}
            onAbout={openAbout}
            onDeselect={deselect}
            mode={mode}
            selected={selected}
            onSelect={setSelected}
            onWeb={() => goWeb()}
            sites={SITES}
            activeSite={activeSite}
            onTab={setActiveSite}
            onStage={onStage}
          />
        </Suspense>

        {/* overlay UI */}
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="pointer-events-auto max-w-md">
              <p className="silk-label"><span className="text-signal">●</span> {atComputer ? 'web projects · live' : 'interactive board'}</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-silk sm:text-5xl">
                Malik <span className="text-copper">Babiker</span>
              </h1>
              <p className="mt-2 font-mono text-sm text-signal">{profile.role}</p>
            </div>
            <div className="pointer-events-auto inline-flex self-start rounded-md border border-board-line bg-board/80 p-1 font-mono text-xs backdrop-blur" role="tablist" aria-label="Scene">
              <button
                role="tab"
                aria-selected={mode === 'board'}
                onClick={goBoard}
                className={`rounded px-3 py-1.5 uppercase transition ${mode === 'board' ? 'bg-signal text-board' : 'text-silk-dim hover:text-silk'}`}
              >
                ◧ board [{EMBEDDED.length}]
              </button>
              <button
                role="tab"
                aria-selected={mode === 'computer'}
                onClick={() => goWeb()}
                className={`rounded px-3 py-1.5 transition ${mode === 'computer' ? 'bg-signal text-board' : 'text-silk-dim hover:text-silk'}`}
              >
                /web ⇢ [{SITES.length}]
              </button>
            </div>
          </div>

          <div className={`flex flex-col-reverse items-center gap-3 pb-2 sm:flex-row sm:items-end sm:justify-between ${atComputer ? 'lg:mr-[calc(min(30vw,360px)+1.5rem)]' : ''}`}>
            {atComputer ? (
              <div className="pointer-events-auto flex gap-2">
                <button onClick={goBoard} className="pad bg-board/80 backdrop-blur">← back to board</button>
                {site?.live && (
                  <a href={site.live} target="_blank" rel="noreferrer" className="pad-solid lg:hidden">
                    open ↗
                  </a>
                )}
              </div>
            ) : (
              <span />
            )}
            <p className="flex-1 text-center font-mono text-[11px] text-silk-mute">
              {atComputer ? (
                <>switch tabs on the screen · <span className="hidden sm:inline">the sites are live, scroll them · </span>scroll down for more ↓</>
              ) : (
                <><span className="hidden sm:inline">drag to orbit · scroll to zoom · </span>tap a chip <span className="hidden sm:inline">(the big one is me)</span>, or plug into <span className="text-signal">/web ⇢</span> · scroll down ↓</>
              )}
            </p>
          </div>
        </div>

        <AnimatePresence>
          {!atComputer && selected && <ChipPanel p={selected} onClose={() => setSelected(null)} />}
          {!atComputer && aboutOpen && <AboutPanel onClose={() => setAboutOpen(false)} />}
          {atComputer && mode === 'computer' && site && <SiteCard p={site} />}
        </AnimatePresence>
      </section>

      <CircuitTrace>
      {/* accessible list for keyboard / screen-reader users */}
      <section className="wrap py-16">
        <p className="silk-label mb-4" data-trace-anchor>everything in the scene</p>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => {
                  if (p.category === 'web') goWeb(p.live ? p.id : undefined);
                  else {
                    setMode('board');
                    setSelected(p);
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex w-full items-center gap-3 rounded border border-board-line bg-board-2 px-3 py-2 text-left text-sm transition hover:border-signal/60"
              >
                <span className="w-9 font-mono text-copper">{p.ref}</span>
                <span className="text-silk-dim">{p.title}</span>
                {p.category === 'web' && <span className="ml-auto font-mono text-[10px] text-signal">/web</span>}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <About />
      <Pinout />
      <WaveTimeline />
      <TerminalContact />
      </CircuitTrace>
      <Footer />
    </>
  );
}
