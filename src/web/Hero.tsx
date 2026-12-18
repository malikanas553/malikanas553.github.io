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
 * torso, the role floating left and a location pill bottom-left.
 * PORTRAIT PLACEHOLDER: replace /media/profile-removebg.png with the waist-up shoot when ready.
 */
export function Hero() {
  const still = useReducedMotion();
  const name = 'Malik Babiker — ';
  return (
    <section id="top" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-[#e9e1d3] text-[#141210]">
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
        <a href="#top" className={`text-[15px] font-semibold ${focus}`}>© Code by Malik</a>
        <nav className="flex gap-5 text-[15px] font-medium sm:gap-8">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className={`group relative py-2 ${focus}`}>
              {l}
              <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#141210] transition group-hover:scale-100" />
            </a>
          ))}
        </nav>
      </header>

      <div className="absolute inset-x-0 bottom-0 flex h-[88%] justify-center">
        <motion.img
          src="/media/profile-removebg.png"
          alt="Malik Babiker, freelance web developer"
          className="h-full max-w-none object-contain object-bottom"
          {...(still ? {} : { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease } })}
        />
      </div>

      <div className="absolute left-5 top-[22%] z-20 sm:left-10 sm:top-1/3">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-sm backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-[#18a058]" /> Taking on new projects
        </p>
        <p className="text-[clamp(1.5rem,3vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
          Freelance
          <br />
          Web Developer
        </p>
      </div>

      <div className="absolute bottom-[9%] left-0 z-10 flex w-max select-none whitespace-nowrap" aria-hidden>
        {[0, 1].map((i) => (
          <span
            key={i}
            className="animate-[marquee_22s_linear_infinite] pr-[0.2em] text-[clamp(5.5rem,17vw,15rem)] font-semibold leading-none tracking-[-0.05em] motion-reduce:animate-none"
          >
            {name.repeat(3)}
          </span>
        ))}
      </div>

      <div className="absolute bottom-5 left-5 z-20 flex items-center gap-4 rounded-full bg-[#141210] py-2.5 pl-5 pr-2.5 text-white sm:bottom-auto sm:left-0 sm:top-[42%] sm:rounded-l-none sm:py-4 sm:pl-8 sm:pr-4">
        <span className="text-sm leading-tight">
          Located
          <br />
          in Sofia, BG
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#2b2724] p-2 sm:h-14 sm:w-14 sm:p-3">
          <Globe />
        </span>
      </div>
    </section>
  );
}
