import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project } from '../data/projects';
import { Reveal } from '../components/Bits';
import { Chrome, Head, WEB } from './ui';

type Device = 'desktop' | 'tablet' | 'phone';
/** CSS width each device renders the live site at, and the frame's aspect ratio. */
const DEV: Record<Device, { w: number; ratio: number; label: string; icon: string }> = {
  desktop: { w: 1280, ratio: 16 / 10, label: 'Desktop', icon: '🖥' },
  tablet: { w: 820, ratio: 3 / 4, label: 'Tablet', icon: '▭' },
  phone: { w: 390, ratio: 9 / 19, label: 'Phone', icon: '▯' },
};

/** The live site at a real device width, scaled down to fit its frame. Screenshot underneath until it loads. */
function LiveFrame({ p, device }: { p: Project; device: Device }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const stamp = useMemo(() => Date.now(), [p.id]);
  const vw = DEV[device].w;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / vw));
    ro.observe(el);
    return () => ro.disconnect();
  }, [vw]);
  useEffect(() => setLoaded(false), [p.id]);

  const src = p.live ? `${p.live}${p.live.includes('?') ? '&' : '?'}v=${stamp}` : '';
  return (
    <div ref={box} className="relative h-full w-full overflow-hidden bg-white">
      {p.screenshot && (
        <img src={p.screenshot} alt="" className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${loaded ? 'opacity-0' : 'opacity-100'}`} />
      )}
      {!loaded && <div className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left animate-[load_1.6s_ease-in-out_infinite] bg-signal" />}
      {scale > 0 && src && (
        <iframe
          key={p.id}
          src={src}
          title={`${p.title}, live`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ width: vw, height: `${100 / scale}%`, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

/** Etooplay has no public site: show the kind of API work instead. */
function ApiConsole() {
  const lines = [
    ['GET', '/api/search?q=…', '200', '38ms'],
    ['POST', '/api/users', '201', '52ms'],
    ['PUT', '/admin/users/:id', '200', '41ms'],
    ['GET', '/api/content?page=2', '200', '29ms'],
    ['DELETE', '/admin/sessions/:id', '204', '18ms'],
  ];
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((v) => (v + 1) % (lines.length + 3)), 700);
    return () => window.clearInterval(id);
  }, [lines.length]);
  return (
    <div className="h-full w-full overflow-hidden bg-[#070a14] p-4 font-mono text-[11px] leading-6 sm:p-6 sm:text-sm">
      <p className="text-silk-mute">$ tail -f api.log</p>
      {lines.slice(0, Math.min(n, lines.length)).map(([m, path, code, t]) => (
        <motion.p key={path} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3 whitespace-nowrap">
          <span className={m === 'GET' ? 'text-signal' : m === 'POST' ? 'text-ok' : m === 'DELETE' ? 'text-[#ff6b6b]' : 'text-copper'}>{m.padEnd(6)}</span>
          <span className="min-w-0 flex-1 truncate text-silk-dim">{path}</span>
          <span className="text-ok">{code}</span>
          <span className="hidden text-silk-mute sm:inline">{t}</span>
        </motion.p>
      ))}
      <span className="inline-block h-4 w-2 animate-pulse bg-signal align-middle" />
    </div>
  );
}

function DeviceFrame({ p, device }: { p: Project; device: Device }) {
  const d = DEV[device];
  const url = p.live ? new URL(p.live).host + new URL(p.live).pathname : 'internal API · Etooplay';
  const maxW = device === 'desktop' ? '100%' : device === 'tablet' ? '420px' : '230px';
  return (
    <motion.div layout transition={{ type: 'spring', stiffness: 160, damping: 22 }} className="mx-auto w-full" style={{ maxWidth: maxW }}>
      {device === 'desktop' ? (
        <div>
          <div className="overflow-hidden rounded-t-xl border-[6px] border-b-0 border-[#1a2036] bg-[#1a2036] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <Chrome url={url} />
            <div style={{ aspectRatio: `${d.ratio}` }}>{p.live ? <LiveFrame p={p} device={device} /> : <ApiConsole />}</div>
          </div>
          {/* laptop base */}
          <div className="relative mx-[-4%] h-3 rounded-b-xl bg-gradient-to-b from-[#2a3150] to-[#141a2e]">
            <div className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-md bg-[#0d1120]" />
          </div>
        </div>
      ) : (
        <div className={`overflow-hidden border-[#1a2036] bg-[#1a2036] shadow-[0_30px_80px_rgba(0,0,0,0.55)] ${device === 'phone' ? 'rounded-[2rem] border-[8px]' : 'rounded-[1.4rem] border-[10px]'}`}>
          {device === 'phone' && <div className="mx-auto mb-1 mt-0.5 h-1.5 w-16 rounded-full bg-[#0d1120]" />}
          <div className={device === 'phone' ? 'overflow-hidden rounded-[1.3rem]' : 'overflow-hidden rounded-lg'} style={{ aspectRatio: `${d.ratio}` }}>
            {p.live ? <LiveFrame p={p} device={device} /> : <ApiConsole />}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function Showcase() {
  const [active, setActive] = useState(WEB[0]?.id);
  const [device, setDevice] = useState<Device>(() => (window.innerWidth < 640 ? 'phone' : 'desktop'));
  const p = WEB.find((w) => w.id === active) ?? WEB[0];

  return (
    <section id="work" className="relative scroll-mt-16 py-24">
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-signal/10 blur-3xl" aria-hidden />
      <div className="wrap relative">
        <Head k="Selected work" t="Try the sites right here" s="These are the real, live sites. Scroll inside them and switch devices to see how they respond." />

        <Reveal>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Projects">
              {WEB.map((w, i) => (
                <button
                  key={w.id}
                  role="tab"
                  aria-selected={w.id === active}
                  onClick={() => setActive(w.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm transition ${w.id === active ? 'text-board' : 'text-silk-dim hover:text-silk'}`}
                >
                  {w.id === active && <motion.span layoutId="proj-pill" className="absolute inset-0 -z-0 rounded-full bg-silk" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span className="relative z-10">
                    <span className="mr-1.5 font-mono text-[10px] opacity-60">0{i + 1}</span>
                    {w.title.split(' — ')[0].replace('Back-End APIs @ ', '')}
                  </span>
                </button>
              ))}
            </div>
            <div className="inline-flex self-start rounded-full border border-board-line bg-board-2/60 p-1 text-xs" role="radiogroup" aria-label="Device">
              {(Object.keys(DEV) as Device[]).map((d) => (
                <button
                  key={d}
                  role="radio"
                  aria-checked={device === d}
                  onClick={() => setDevice(d)}
                  className={`rounded-full px-3 py-1.5 transition ${device === d ? 'bg-signal text-board' : 'text-silk-dim hover:text-silk'}`}
                >
                  {DEV[d].label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="min-w-0">
            <DeviceFrame key={`${p.id}-${device}`} p={p} device={device} />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="min-w-0 rounded-2xl border border-board-line bg-board-2/50 p-6 backdrop-blur"
            >
              <p className="font-mono text-xs text-signal">{p.ref} · {p.year ?? (p.live ? 'live' : 'internship')}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-silk">{p.title}</h3>
              <p className="mt-3 text-silk-dim">{p.overview}</p>
              {p.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm text-silk-dim">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-ok">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full border border-board-line bg-board px-2.5 py-0.5 font-mono text-[11px] text-silk-dim">{s}</span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="rounded-full bg-signal px-4 py-2 text-sm font-semibold text-board transition hover:-translate-y-0.5">
                    Open live ↗
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="rounded-full border border-board-line px-4 py-2 text-sm text-silk-dim transition hover:border-signal hover:text-signal">
                    Source code
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
