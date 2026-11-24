import { motion, useReducedMotion } from 'framer-motion';
import { btnGhost, btnPrimary, wrap } from './kit';

const ease = [0.22, 1, 0.36, 1] as const;
const LINES = ['Hi, I’m Malik.', 'I build websites that make small businesses look their best.'];

/** Introduction to Malik. Enters once on load; no scroll animation. */
export function Hero() {
  const still = useReducedMotion();
  const rise = (i: number) =>
    still ? {} : { initial: { y: '105%' }, animate: { y: 0 }, transition: { duration: 0.8, delay: 0.1 + i * 0.08, ease } };
  const fade = (d: number) => (still ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.6, ease } });

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pb-16 pt-28 md:pt-24">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12`}>
        <div className="order-2 min-w-0 lg:order-1">
          <motion.p {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e4e1da] bg-white px-3 py-1.5 text-sm text-[#6b6b6b]">
            <span className="h-2 w-2 rounded-full bg-[#18a058]" />
            Taking on new projects
          </motion.p>
          <h1 className="text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#121212] sm:text-[3.6rem] xl:text-[4.4rem]">
            {LINES.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <motion.span className={`block ${i === 0 ? 'text-[#2457ff]' : ''}`} {...rise(i)}>
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p {...fade(0.45)} className="mt-6 max-w-xl text-lg leading-relaxed text-[#6b6b6b]">
            I studied engineering at Coventry University, where I graduated top of my class, and now I design and build websites for small businesses, courses and startups. I’m based in Sofia and work with clients remotely.
          </motion.p>
          <motion.div {...fade(0.55)} className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className={btnPrimary}>
              See my work
            </a>
            <a href="#brief" className={btnGhost}>
              Start a project
            </a>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="order-1 mx-auto w-[72%] max-w-[420px] sm:w-[52%] lg:order-2 lg:w-full">
          <div className="relative aspect-square">
            <div className="absolute inset-[6%] rounded-full bg-[#ece8e0]" />
            <img src="/media/profile-removebg.png" alt="Malik Babiker" className="relative h-full w-full object-contain object-bottom" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
