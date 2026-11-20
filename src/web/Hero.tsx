import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { profile } from '../data/profile';
import { mail } from './ui';

const INNER = ['Laravel', 'PHP', 'MySQL', 'Tailwind'];
const OUTER = ['JavaScript', 'Blade', 'Git', 'GitHub Pages', 'REST APIs', 'Linux'];
const WORDS = ['landing pages', 'back-end APIs', 'web apps'];

/** A ring of badges that rotates around the photo; each badge counter-rotates to stay upright. */
function Ring({ items, radius, dur, reverse, accent }: { items: string[]; radius: string; dur: number; reverse?: boolean; accent: 'signal' | 'copper' }) {
  const spin = reverse ? 'spin-ccw' : 'spin-cw';
  const counter = reverse ? 'spin-cw' : 'spin-ccw';
  return (
    <div className="pointer-events-none absolute inset-0">
      {/* the orbit path */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-board-line"
        style={{ width: `calc(${radius} * 2)`, height: `calc(${radius} * 2)` }}
      />
      <div className={`absolute inset-0 ${spin}`} style={{ ['--dur' as string]: `${dur}s` }}>
        {items.map((t, i) => {
          const a = (360 / items.length) * i;
          return (
            <div
              key={t}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${a}deg) translateX(${radius}) rotate(${-a}deg)` }}
            >
              <div className={counter} style={{ ['--dur' as string]: `${dur}s` }}>
                <span
                  className={`block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border bg-board/90 px-2.5 py-1 font-mono text-[10px] shadow-lg backdrop-blur sm:px-3 sm:text-xs ${
                    accent === 'signal' ? 'border-signal/50 text-signal shadow-signal/20' : 'border-copper/50 text-copper shadow-copper/20'
                  }`}
                >
                  {t}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Orbit() {
  // gentle 3D tilt that follows the mouse (desktop only; touch devices never fire mousemove here)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[340px] [--r1:102px] [--r2:132px] sm:max-w-[460px] sm:[--r1:150px] sm:[--r2:215px]"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - b.left) / b.width - 0.5);
        my.set((e.clientY - b.top) / b.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* glow blobs */}
      <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/25 blur-3xl" />
      <div className="absolute left-[60%] top-[30%] h-[40%] w-[40%] rounded-full bg-copper/20 blur-3xl" />


      {/* photo inside a spinning gradient ring */}
      <div className="absolute left-1/2 top-1/2 h-[46%] w-[46%] sm:h-[52%] sm:w-[52%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 overflow-hidden rounded-full p-[3px]">
          <div className="spin-cw absolute inset-[-40%] bg-[conic-gradient(from_0deg,#4da3ff,#e3b04b,#c79bff,#4da3ff)]" style={{ ['--dur' as string]: '8s' }} />
          <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-board-2 to-board">
            <img src={profile.photo} alt={profile.name} className="h-full w-full scale-110 object-cover object-top" />
          </div>
        </div>
        {/* status badge */}
        <div className="floaty absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-ok/40 bg-board/90 px-3 py-1 font-mono text-[10px] text-ok shadow-lg backdrop-blur sm:text-xs">
          ● open to projects
        </div>
      </div>

      {/* rings drawn over the photo so badges pass in front of it */}
      <Ring items={OUTER} radius="var(--r2)" dur={60} reverse accent="copper" />
      <Ring items={INNER} radius="var(--r1)" dur={38} accent="signal" />
    </motion.div>
  );
}

function Cycling() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % WORDS.length), 2400);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[i]}
          initial={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="whitespace-nowrap bg-gradient-to-r from-signal via-[#8ec5ff] to-copper bg-clip-text text-transparent"
        >
          {WORDS[i]}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const gx = useMotionValue(50);
  const gy = useMotionValue(30);
  const bg = useTransform([gx, gy], ([x, y]) => `radial-gradient(600px circle at ${x}% ${y}%, rgba(77,163,255,0.13), transparent 60%)`);
  const line1 = ['I', 'build'];
  return (
    <section
      className="relative overflow-hidden pb-20 pt-24 sm:pt-28"
      onMouseMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        gx.set(((e.clientX - b.left) / b.width) * 100);
        gy.set(((e.clientY - b.top) / b.height) * 100);
      }}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(36,48,90,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(36,48,90,0.35)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" aria-hidden />

      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <div className="order-2 min-w-0 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-board-line bg-board-2/70 px-3 py-1 text-xs text-silk-dim backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            Hi, I’m {profile.name.split(' ')[0]} · web developer
          </motion.p>

          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-silk sm:text-7xl">
            {line1.map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.25em] inline-block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
            <br />
            <Cycling />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 max-w-xl text-lg text-silk-dim"
          >
            Responsive sites and the back end behind them, built with Laravel, PHP, MySQL, JavaScript and Tailwind CSS, and shipped live from day one.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="group relative overflow-hidden rounded-full bg-signal px-6 py-3 text-sm font-semibold text-board shadow-[0_8px_30px_rgba(77,163,255,0.35)] transition hover:-translate-y-0.5">
              <span className="relative z-10">See my work ↓</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a href="#estimate" className="rounded-full border border-board-line bg-board-2/50 px-6 py-3 text-sm text-silk backdrop-blur transition hover:-translate-y-0.5 hover:border-copper hover:text-copper">
              Plan your site →
            </a>
          </motion.div>

          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-board-line pt-6">
            {[
              ['2', 'live sites'],
              ['Laravel', 'main stack'],
              ['APIs', 'Etooplay intern'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-xl font-bold text-silk sm:text-2xl">{v}</dt>
                <dd className="text-xs text-silk-mute">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="order-1 lg:order-2">
          <Orbit />
        </div>
      </div>
      <a href={mail()} className="sr-only">Email {profile.email}</a>
    </section>
  );
}
