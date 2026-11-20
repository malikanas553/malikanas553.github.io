import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Reveal } from '../components/Bits';
import { Head } from './ui';

const spring = { type: 'spring', stiffness: 260, damping: 22 } as const;

/** Mini wireframe of a landing page that assembles itself. */
function PageBuild({ on }: { on: boolean }) {
  const s = (i: number) => ({ ...spring, delay: on ? i * 0.12 : 0 });
  return (
    <div className="relative h-full space-y-2 p-3">
      <motion.div animate={{ y: on ? 0 : -14, opacity: on ? 1 : 0.15 }} transition={s(0)} className="flex items-center gap-1.5">
        <span className="h-2 w-6 rounded bg-signal" />
        <span className="ml-auto h-1.5 w-5 rounded bg-silk-mute/60" />
        <span className="h-1.5 w-5 rounded bg-silk-mute/60" />
        <span className="h-1.5 w-5 rounded bg-silk-mute/60" />
      </motion.div>
      <motion.div animate={{ scaleX: on ? 1 : 0.3, opacity: on ? 1 : 0.15 }} transition={s(1)} className="h-3 w-3/4 origin-left rounded bg-silk/80" />
      <motion.div animate={{ scaleX: on ? 1 : 0.2, opacity: on ? 1 : 0.15 }} transition={s(2)} className="h-1.5 w-2/3 origin-left rounded bg-silk-mute/60" />
      <motion.div animate={{ scale: on ? 1 : 0.4, opacity: on ? 1 : 0.15 }} transition={s(3)} className="h-4 w-14 rounded-full bg-copper" />
      <div className="grid grid-cols-3 gap-1.5 pt-1">
        {[0, 1, 2].map((i) => (
          <motion.div key={i} animate={{ y: on ? 0 : 12, opacity: on ? 1 : 0.15 }} transition={s(4 + i)} className="h-7 rounded bg-board-line" />
        ))}
      </div>
    </div>
  );
}

/** Requests and responses streaming in. */
function ApiBuild({ on }: { on: boolean }) {
  const rows = [
    ['GET', '/users', '200'],
    ['POST', '/orders', '201'],
    ['GET', '/search?q=', '200'],
    ['PUT', '/admin/1', '200'],
  ];
  return (
    <div className="space-y-1.5 p-3 font-mono text-[10px]">
      {rows.map(([m, p, c], i) => (
        <motion.div key={p} animate={{ x: on ? 0 : -20, opacity: on ? 1 : 0.15 }} transition={{ ...spring, delay: on ? i * 0.15 : 0 }} className="flex gap-2">
          <span className={m === 'GET' ? 'text-signal' : m === 'POST' ? 'text-ok' : 'text-copper'}>{m}</span>
          <span className="flex-1 truncate text-silk-dim">{p}</span>
          <motion.span animate={{ opacity: on ? 1 : 0 }} transition={{ delay: on ? i * 0.15 + 0.25 : 0 }} className="text-ok">{c}</motion.span>
        </motion.div>
      ))}
      <motion.div animate={{ opacity: on ? 1 : 0.15 }} className="mt-2 rounded border border-board-line p-1.5 text-silk-mute">
        {'{ "ok": true, "items": 24 }'}
      </motion.div>
    </div>
  );
}

/** Build → push → deploy → live. */
function DeployBuild({ on }: { on: boolean }) {
  const steps = ['build', 'git push', 'deploy', 'live'];
  return (
    <div className="p-3 font-mono text-[10px]">
      <div className="space-y-1.5">
        {steps.map((s, i) => (
          <motion.div key={s} animate={{ opacity: on ? 1 : 0.2 }} transition={{ delay: on ? i * 0.35 : 0 }} className="flex items-center gap-2">
            <motion.span
              animate={{ backgroundColor: on ? '#3ddc84' : '#24305a' }}
              transition={{ delay: on ? i * 0.35 + 0.2 : 0 }}
              className="h-2 w-2 rounded-full"
            />
            <span className={i === 3 ? 'text-ok' : 'text-silk-dim'}>{i === 3 ? '✓ live at your-site.com' : s}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-board-line">
        <motion.div animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: on ? 1.4 : 0.2, ease: 'easeInOut' }} className="h-full origin-left bg-gradient-to-r from-signal to-ok" />
      </div>
    </div>
  );
}

const CARDS = [
  {
    t: 'Landing pages',
    d: 'Responsive landing pages for a product, course or business, like the eTech and URIT sites.',
    tags: ['Laravel', 'Blade', 'Tailwind'],
    Demo: PageBuild,
    hue: 'from-signal/25',
  },
  {
    t: 'Back-end & APIs',
    d: 'APIs, search, admin and user management: the work I did as a back-end intern at Etooplay.',
    tags: ['PHP', 'MySQL', 'REST'],
    Demo: ApiBuild,
    hue: 'from-ok/20',
  },
  {
    t: 'Deploy & hand-over',
    d: 'Code on GitHub and a live link you can share from day one, then a clean hand-over.',
    tags: ['Git', 'GitHub Pages'],
    Demo: DeployBuild,
    hue: 'from-copper/25',
  },
];

function Card({ c, i }: { c: (typeof CARDS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.6 });
  const [hover, setHover] = useState(false);
  const [touch, setTouch] = useState(false);
  useEffect(() => setTouch(window.matchMedia('(hover: none)').matches), []);
  // on touch screens it builds when scrolled into view; with a mouse, on hover
  const on = touch ? seen : hover;
  const { Demo } = c;
  return (
    <Reveal delay={i * 0.08} className="h-full">
      <div
        ref={ref}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="group relative h-full overflow-hidden rounded-3xl border border-board-line bg-board-2/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-signal/50"
      >
        <div className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${c.hue} to-transparent opacity-60 transition group-hover:opacity-100`} />
        <div className="relative h-40 overflow-hidden rounded-xl border border-board-line bg-board/90">
          <Demo on={on} />
        </div>
        <h3 className="relative mt-6 text-xl font-bold text-silk">{c.t}</h3>
        <p className="relative mt-2 text-sm text-silk-dim">{c.d}</p>
        <div className="relative mt-4 flex flex-wrap gap-1.5">
          {c.tags.map((t) => (
            <span key={t} className="rounded-full bg-board px-2.5 py-0.5 font-mono text-[10px] text-silk-mute">{t}</span>
          ))}
        </div>
        <p className="relative mt-4 font-mono text-[10px] text-silk-mute">{touch ? '' : on ? 'building…' : 'hover to build ↺'}</p>
      </div>
    </Reveal>
  );
}

const GETS = ['Responsive on every screen size', 'Source code on GitHub, yours to keep', 'A live preview link from day one', 'Tested on phones and desktop before launch'];

export function Services() {
  return (
    <section className="relative py-24">
      <div className="wrap">
        <Head k="What I build" t="Pick what you need" s="Hover a card to watch it come together." />
        <div className="grid gap-5 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <Card key={c.t} c={c} i={i} />
          ))}
        </div>
        <Reveal>
          <ul className="mt-10 grid gap-3 rounded-2xl border border-dashed border-board-line p-5 sm:grid-cols-2 lg:grid-cols-4">
            {GETS.map((g) => (
              <li key={g} className="flex items-start gap-2 text-sm text-silk-dim">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ok/20 text-[10px] text-ok">✓</span>
                {g}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
