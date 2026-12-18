import { motion, useReducedMotion } from 'framer-motion';
import { focus } from './kit';

const ease = [0.22, 1, 0.36, 1] as const;
const NAV = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

function Globe() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full animate-[spin_9s_linear_infinite] motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
      <path d="M2.5 12h19M4 7h16M4 17h16" />
    </svg>
  );
}

/**
 * Poster-style hero: Malik's portrait centre frame, a giant name marquee across the lower
 * torso, the role on the right, the location pill on the left (bottom-left on phones).
 * PORTRAIT PLACEHOLDER: replace /media/profile-removebg.png with the waist-up shoot when ready.
 */
export function Hero() {
  const still = useReducedMotion();
  const fade = (d: number) => (still ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.8, ease } });

  return (
    <section id="top" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[#e9e1d3] text-[#141210]">
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
        <a href="#top" className={`text-[15px] font-semibold ${focus}`}>© Code by Malik</a>
        <nav className="flex gap-5 text-[15px] font-medium sm:gap-8">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className={`group relative py-2 ${focus}`}>
              {l}
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#141210] transition group-hover:scale-100" />
            </a>
          ))}
        </nav>
      </header>

      {/* portrait: a wrapper does the centring so the entrance animation can't undo it */}
      <div className="absolute inset-x-0 bottom-0 flex h-[86%] justify-center md:h-[94%]">
        <motion.img
          src="/media/profile-removebg.png"
          alt="Malik Babiker, freelance web developer"
          className="h-full w-auto max-w-none object-contain object-bottom"
          {...fade(0)}
        />
      </div>

      {/* role + availability: under the nav on phones, right of the portrait on larger screens */}
      <motion.div {...fade(0.25)} className="absolute left-5 top-[76px] z-20 md:left-auto md:right-[6vw] md:top-[30%]">
        <span aria-hidden className="mb-4 hidden text-3xl md:block">↘</span>
        <p className="text-[clamp(1.6rem,2.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em]">
          Freelance
          <br />
          Web Developer
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 text-sm backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-[#18a058]" /> Taking on new projects
        </p>
      </motion.div>

      {/* location pill: bottom-left on phones, flush to the left edge mid-height on larger screens */}
      <motion.div
        {...fade(0.35)}
        className="absolute bottom-5 left-5 z-20 flex items-center gap-4 rounded-full bg-[#141210] py-2 pl-5 pr-2 text-white md:bottom-auto md:left-0 md:top-[38%] md:rounded-l-none md:py-4 md:pl-10 md:pr-4"
      >
        <span className="text-sm leading-tight">
          Located
          <br />
          in Sofia, BG
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#2b2724] p-2 md:h-16 md:w-16 md:p-3.5">
          <Globe />
        </span>
      </motion.div>

      {/* giant name marquee across the lower torso; above the pill on phones */}
      <div className="absolute bottom-[96px] left-0 z-10 flex w-max select-none whitespace-nowrap md:bottom-[5%]" aria-hidden>
        {[0, 1].map((i) => (
          <span
            key={i}
            className="animate-[marquee_24s_linear_infinite] pr-[0.25em] text-[clamp(5rem,14vw,13rem)] font-semibold leading-[0.9] tracking-[-0.05em] motion-reduce:animate-none"
          >
            Malik Babiker — Malik Babiker — Malik Babiker —
          </span>
        ))}
      </div>
      <h1 className="sr-only">Malik Babiker, freelance web developer in Sofia</h1>
    </section>
  );
}
