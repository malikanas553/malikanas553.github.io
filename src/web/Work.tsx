import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Project } from '../data/projects';
import { Laptop, Phone } from './Devices';
import { Arrow, Kicker, LIVE, NextUp, Reveal, RiseText, wrap } from './kit';

type View = 'Both' | 'Laptop' | 'Phone';

/** Plain-language write-ups for clients (no tech talk). */
const COPY: Record<string, { kind: string; what: string; points: string[] }> = {
  etech: {
    kind: 'Online learning',
    what: 'A landing page for an online learning platform. It introduces the courses and teachers and invites visitors to sign up.',
    points: ['Clear sections that walk visitors through the offer', 'Works just as well on a phone as on a laptop', 'Live and online for anyone to visit'],
  },
  urit: {
    kind: 'Business landing page',
    what: 'A clean, modern landing page with a strong headline and a sign-up form, designed to turn visitors into leads.',
    points: ['A bold first impression above the fold', 'Sign-up form right where people need it', 'Smooth on every screen size'],
  },
};

function useIsPhone() {
  const [phone, setPhone] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const on = () => setPhone(window.innerWidth < 768);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return phone;
}

function Project({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: '400px 0px' });
  const isPhone = useIsPhone();
  const [view, setView] = useState<View>('Both');
  const c = COPY[p.id] ?? { kind: 'Website', what: p.overview, points: [] };
  const flip = i % 2 === 1;

  const showLaptop = !isPhone && view !== 'Phone';
  const showPhone = isPhone || view !== 'Laptop';

  return (
    <article ref={ref} className="border-t border-[#e3ddd2] py-16 first:border-t-0 md:py-24">
      <div className={`grid items-center gap-12 lg:gap-16 ${flip ? 'lg:grid-cols-[1fr_1.55fr] lg:[&>*:first-child]:order-2' : 'lg:grid-cols-[1.55fr_1fr]'}`}>
        {/* devices */}
        <div className="relative min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative pb-8"
          >
            {showLaptop && (
              <div className={view === 'Both' ? 'w-[86%]' : 'mx-auto w-full'}>
                <Laptop p={p} live={near} />
              </div>
            )}
            {showPhone && (
              <motion.div
                layout
                className={
                  isPhone
                    ? 'mx-auto w-[62%] max-w-[260px]'
                    : view === 'Both'
                      ? 'absolute bottom-0 right-0 w-[26%]'
                      : 'mx-auto w-[34%] max-w-[300px]'
                }
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Phone p={p} live={near} />
              </motion.div>
            )}
          </motion.div>

          {/* scroll hint */}
          <div className={`pointer-events-none absolute -top-10 hidden items-end gap-1 text-[#8a8378] md:flex ${flip ? 'right-2' : 'left-[48%]'}`}>
            <span className="wl-hand text-xl">go on, scroll it</span>
            <Arrow className="h-9 w-10" d="M10 5 C 25 20, 30 35, 22 55" head="M14 46 L22 56 L31 48" />
          </div>
        </div>

        {/* text */}
        <div className="min-w-0">
          <Reveal>
            <p className="flex items-baseline gap-3 text-sm text-[#8a8378]">
              <span className="wl-serif text-3xl italic text-[#d4673a]">0{i + 1}</span>
              <span>{c.kind}</span>
              <span>·</span>
              <span>live website</span>
            </p>
            <h3 className="wl-serif mt-3 text-4xl font-medium tracking-tight text-[#1d1b18] sm:text-5xl">{p.title.split(' — ')[0]}</h3>
            <p className="mt-4 text-lg leading-relaxed text-[#5f5a52]">{c.what}</p>
            <ul className="mt-6 space-y-2.5">
              {c.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-[#3a362f]">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8a9a74]" />
                  {pt}
                </li>
              ))}
            </ul>

            {!isPhone && (
              <div className="mt-8 inline-flex rounded-full border border-[#e3ddd2] bg-[#fffdf9] p-1 text-sm" role="radiogroup" aria-label="Device view">
                {(['Both', 'Laptop', 'Phone'] as View[]).map((v) => (
                  <button
                    key={v}
                    role="radio"
                    aria-checked={view === v}
                    onClick={() => setView(v)}
                    className={`rounded-full px-4 py-1.5 transition ${view === v ? 'bg-[#1d1b18] text-[#fffdf9]' : 'text-[#5f5a52] hover:text-[#1d1b18]'}`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-8">
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-lg font-medium text-[#1d1b18] underline decoration-[#d4673a] decoration-2 underline-offset-[6px] transition hover:text-[#d4673a]"
              >
                Open the website
                <span className="transition group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-16 py-24">
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker n="ii.">Selected work</Kicker>
          <RiseText className="wl-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#1d1b18] sm:text-6xl" lines={['Try my websites.', 'They’re live.']} />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-lg text-[#5f5a52]">These aren’t pictures: they’re the real websites, running right here. Scroll inside them on the laptop and the phone.</p>
          </Reveal>
        </div>
        <div className="mt-10">
          {LIVE.map((p, i) => (
            <Project key={p.id} p={p} i={i} />
          ))}
        </div>
        <NextUp href="#services">so, what could I make for you?</NextUp>
      </div>
    </section>
  );
}
