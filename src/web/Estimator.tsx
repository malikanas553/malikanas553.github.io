import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from '../components/Bits';
import { Chrome, Head, mail } from './ui';

const PAGES = [
  { id: 1, label: 'One page' },
  { id: 4, label: '2–5 pages' },
  { id: 7, label: '6+ pages' },
];
const FEATURES = [
  { id: 'form', label: 'Contact form', icon: '✉' },
  { id: 'admin', label: 'Admin panel / user management', icon: '⚙' },
  { id: 'db', label: 'API & database', icon: '⛁' },
  { id: 'search', label: 'Search', icon: '⌕' },
  { id: 'deploy', label: 'Deployment & hosting setup', icon: '⇪' },
] as const;
const TIMES = ['Flexible', 'Within a month', 'Urgent'];

type F = (typeof FEATURES)[number]['id'];

function Preview({ pages, feats }: { pages: number; feats: Set<F> }) {
  const tabs = Math.min(pages, 6);
  return (
    <div className="overflow-hidden rounded-xl border border-board-line bg-board shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
      <Chrome url="your-site.com" />
      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-10 rounded bg-signal" />
          <div className="ml-auto flex gap-1.5">
            <AnimatePresence>
              {Array.from({ length: tabs }).map((_, i) => (
                <motion.span key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }} className="h-2 w-6 rounded bg-silk-mute/60" />
              ))}
            </AnimatePresence>
            {feats.has('search') && <motion.span layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid h-3.5 w-10 place-items-center rounded-full border border-board-line text-[8px] text-silk-mute">⌕</motion.span>}
          </div>
        </div>
        <div className="h-4 w-2/3 rounded bg-silk/80" />
        <div className="h-2 w-1/2 rounded bg-silk-mute/50" />
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-10 rounded bg-board-line" />
          ))}
        </div>
        <AnimatePresence>
          {feats.has('form') && (
            <motion.div key="form" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-1.5 overflow-hidden rounded-lg border border-board-line p-2">
              <div className="h-2.5 rounded bg-board-2" />
              <div className="h-2.5 rounded bg-board-2" />
              <div className="h-3 w-12 rounded-full bg-copper" />
            </motion.div>
          )}
          {feats.has('admin') && (
            <motion.div key="admin" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex gap-2 overflow-hidden rounded-lg border border-signal/40 p-2">
              <div className="w-8 space-y-1">
                {[0, 1, 2].map((i) => <div key={i} className="h-1.5 rounded bg-signal/50" />)}
              </div>
              <div className="flex flex-1 items-end gap-1">
                {[40, 70, 55, 90, 65].map((h, i) => <div key={i} className="flex-1 rounded-t bg-signal/60" style={{ height: h / 4 }} />)}
              </div>
            </motion.div>
          )}
          {feats.has('db') && (
            <motion.p key="db" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-mono text-[10px] text-ok">
              ⛁ api connected · 200 OK
            </motion.p>
          )}
        </AnimatePresence>
        {feats.has('deploy') && <p className="font-mono text-[10px] text-ok">● live</p>}
      </div>
    </div>
  );
}

export function Estimator() {
  const [pages, setPages] = useState(1);
  const [feats, setFeats] = useState<Set<F>>(new Set(['form']));
  const [time, setTime] = useState(TIMES[0]);
  const [note, setNote] = useState('');
  const toggle = (f: F) =>
    setFeats((s) => {
      const n = new Set(s);
      if (n.has(f)) n.delete(f);
      else n.add(f);
      return n;
    });

  const pageLabel = PAGES.find((p) => p.id === pages)?.label ?? '';
  const featLabels = FEATURES.filter((f) => feats.has(f.id)).map((f) => f.label);
  const href = useMemo(() => {
    const body = [
      'Hi Malik,',
      '',
      'I’d like a website. Here’s what I have in mind:',
      `- Size: ${pageLabel}`,
      `- Features: ${featLabels.length ? featLabels.join(', ') : 'none yet'}`,
      `- Timeline: ${time}`,
      ...(note ? [`- Notes: ${note}`] : []),
      '',
      'Thanks!',
    ].join('\n');
    return mail('Website brief', body);
  }, [pageLabel, featLabels, time, note]);

  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-2 text-sm transition ${on ? 'border-signal bg-signal/15 text-silk shadow-[0_0_18px_rgba(77,163,255,0.25)]' : 'border-board-line text-silk-dim hover:border-silk-mute hover:text-silk'}`;

  return (
    <section id="estimate" className="relative scroll-mt-16 border-y border-board-line bg-board-2/30 py-24">
      <div className="wrap">
        <Head k="Plan your site" t="Build your brief in 30 seconds" s="Tick what you need and watch the site take shape. Then send me the brief in one click." />
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <div className="space-y-8">
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-silk">1 · How big?</legend>
                <div className="flex flex-wrap gap-2">
                  {PAGES.map((p) => (
                    <button key={p.id} type="button" aria-pressed={pages === p.id} onClick={() => setPages(p.id)} className={chip(pages === p.id)}>
                      {p.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-silk">2 · What should it do?</legend>
                <div className="flex flex-wrap gap-2">
                  {FEATURES.map((f) => (
                    <button key={f.id} type="button" aria-pressed={feats.has(f.id)} onClick={() => toggle(f.id)} className={chip(feats.has(f.id))}>
                      <span className="mr-1.5 opacity-70">{f.icon}</span>
                      {f.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-silk">3 · When?</legend>
                <div className="flex flex-wrap gap-2">
                  {TIMES.map((t) => (
                    <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)} className={chip(time === t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="block">
                <span className="mb-3 block text-sm font-semibold text-silk">4 · Anything else? <span className="font-normal text-silk-mute">(optional)</span></span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  placeholder="e.g. a site for my bakery with a menu and opening hours"
                  className="w-full resize-none rounded-xl border border-board-line bg-board px-4 py-3 text-sm text-silk placeholder:text-silk-mute focus:border-signal focus:outline-none"
                />
              </label>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="lg:sticky lg:top-20">
              <Preview pages={pages} feats={feats} />
              <div className="mt-5 rounded-2xl border border-board-line bg-board p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-silk-mute">Your brief</p>
                <ul className="mt-3 space-y-1.5 text-sm text-silk-dim">
                  <li><span className="text-silk-mute">Size:</span> {pageLabel}</li>
                  <li><span className="text-silk-mute">Features:</span> {featLabels.length ? featLabels.join(', ') : '—'}</li>
                  <li><span className="text-silk-mute">Timeline:</span> {time}</li>
                </ul>
                <a href={href} className="mt-5 block rounded-full bg-gradient-to-r from-signal to-[#7cbcff] px-5 py-3 text-center text-sm font-semibold text-board shadow-[0_8px_30px_rgba(77,163,255,0.35)] transition hover:-translate-y-0.5">
                  Send this brief ✉
                </a>
                <p className="mt-2 text-center text-[11px] text-silk-mute">Opens your email app with everything filled in.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
