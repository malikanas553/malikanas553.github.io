import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { profile } from '../data/profile';
import { Reveal } from '../components/Bits';
import { Hero } from './Hero';
import { Showcase } from './Showcase';
import { Services } from './Services';
import { Estimator } from './Estimator';
import { Head, mail } from './ui';

/*
 * Web developer portfolio: the client-facing face of the site.
 * Content is drawn only from the CV / LinkedIn / old portfolio data already in src/data.
 */

const BENTO: { name: string; note: string; span: string; glow: string }[] = [
  { name: 'Laravel', note: 'eTech · URIT', span: 'col-span-2 row-span-2', glow: 'from-[#ff2d20]/25' },
  { name: 'PHP', note: 'APIs @ Etooplay', span: 'col-span-2 sm:col-span-1', glow: 'from-[#777bb4]/30' },
  { name: 'MySQL', note: 'data & search', span: 'col-span-2 sm:col-span-1', glow: 'from-[#00758f]/30' },
  { name: 'Tailwind CSS', note: 'URIT', span: 'col-span-2', glow: 'from-[#38bdf8]/25' },
  { name: 'JavaScript', note: 'front end', span: 'col-span-2 sm:col-span-1', glow: 'from-[#f7df1e]/20' },
  { name: 'Blade', note: 'templates', span: 'col-span-1', glow: 'from-[#ff2d20]/15' },
  { name: 'Git / GitHub', note: 'version control', span: 'col-span-1', glow: 'from-[#f05032]/20' },
  { name: 'GitHub Pages', note: 'deploys', span: 'col-span-2 sm:col-span-1', glow: 'from-signal/25' },
  { name: 'Linux', note: 'servers & tooling', span: 'col-span-2 sm:col-span-1', glow: 'from-copper/20' },
];

const PROCESS = [
  { n: '01', t: 'Discover', d: 'We talk through what the site needs to do and who it is for.', icon: '◎' },
  { n: '02', t: 'Design', d: 'Layout and content structure, agreed before any code.', icon: '▦' },
  { n: '03', t: 'Build', d: 'Responsive build, with a live preview link as it grows.', icon: '⌘' },
  { n: '04', t: 'Launch', d: 'Deployed, tested on phones and desktop, handed over.', icon: '⇪' },
];

function Stack() {
  return (
    <section className="py-24">
      <div className="wrap">
        <Head k="Toolbox" t="The stack behind the sites" />
        <div className="grid auto-rows-[96px] grid-cols-2 gap-3 sm:auto-rows-[110px] sm:grid-cols-4">
          {BENTO.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.04} className={b.span}>
              <div className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-2xl border border-board-line bg-gradient-to-br ${b.glow} to-board-2/40 p-4 transition duration-300 hover:-translate-y-1 hover:border-silk-mute`}>
                <span className="absolute right-3 top-3 font-mono text-[10px] text-silk-mute opacity-0 transition group-hover:opacity-100">0{i + 1}</span>
                <p className={`font-bold tracking-tight text-silk ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-lg'}`}>{b.name}</p>
                <p className="text-xs text-silk-mute">{b.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const prog = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <section className="py-24">
      <div className="wrap">
        <Head k="Working together" t="From idea to live in four steps" center />
        <div ref={ref} className="relative">
          {/* the line that draws as you scroll: horizontal on desktop, vertical on phones */}
          <div className="absolute left-[19px] top-0 h-full w-px bg-board-line md:left-0 md:top-[19px] md:h-px md:w-full" />
          <motion.div style={{ scaleY: prog }} className="absolute left-[19px] top-0 h-full w-px origin-top bg-gradient-to-b from-signal to-copper md:hidden" />
          <motion.div style={{ scaleX: prog }} className="absolute left-0 top-[19px] hidden h-px w-full origin-left bg-gradient-to-r from-signal to-copper md:block" />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {PROCESS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <li className="flex gap-5 md:block">
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-signal/60 bg-board text-signal shadow-[0_0_20px_rgba(77,163,255,0.3)]">{s.icon}</span>
                  <div className="md:mt-5">
                    <p className="font-mono text-xs text-copper">{s.n}</p>
                    <p className="mt-1 text-xl font-bold text-silk">{s.t}</p>
                    <p className="mt-1 text-sm text-silk-dim">{s.d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="pb-24">
      <div className="wrap">
        <Reveal>
          {/* spinning gradient border */}
          <div className="relative overflow-hidden rounded-[2rem] p-[1.5px]">
            <div className="spin-cw absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#4da3ff_60deg,transparent_120deg,transparent_180deg,#e3b04b_240deg,transparent_300deg)]" style={{ ['--dur' as string]: '7s' }} />
            <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-board px-6 py-14 text-center sm:px-14 sm:py-20">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[80%] -translate-x-1/2 rounded-full bg-signal/15 blur-3xl" />
              <img src={profile.photo} alt="" className="relative mx-auto h-20 w-20 rounded-full border-2 border-board-line bg-board-2 object-cover object-top" />
              <h2 className="relative mt-6 text-3xl font-bold tracking-tight text-silk sm:text-5xl">
                Let’s build <span className="bg-gradient-to-r from-signal to-copper bg-clip-text text-transparent">your site.</span>
              </h2>
              <p className="relative mx-auto mt-4 max-w-lg text-silk-dim">Tell me what you need and I’ll get back to you by email.</p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <a href={mail()} className="rounded-full bg-signal px-6 py-3 text-sm font-semibold text-board shadow-[0_8px_30px_rgba(77,163,255,0.35)] transition hover:-translate-y-0.5">
                  Email me
                </a>
                <a href="#estimate" className="rounded-full border border-board-line px-6 py-3 text-sm text-silk transition hover:border-copper hover:text-copper">
                  Build a brief first
                </a>
              </div>
              <p className="relative mt-4 break-all font-mono text-xs text-silk-mute">{profile.email}</p>
              <div className="relative mt-6 flex flex-wrap justify-center gap-5 text-sm">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-silk-dim hover:text-signal">LinkedIn ↗</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-silk-dim hover:text-signal">GitHub ↗</a>
                <a href={profile.cv} target="_blank" rel="noreferrer" className="text-silk-dim hover:text-signal">CV ↗</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function WebApp() {
  return (
    <main className="relative overflow-x-clip">
      <Hero />
      <Showcase />
      <Services />
      <Stack />
      <Process />
      <Estimator />
      <Contact />
      <footer className="border-t border-board-line py-8">
        <div className="wrap flex flex-col items-center justify-between gap-2 text-xs text-silk-mute sm:flex-row">
          <p>© 2026 {profile.name}</p>
          <p>Also building firmware: switch to <span className="text-silk-dim">Embedded</span> at the top.</p>
        </div>
      </footer>
    </main>
  );
}
