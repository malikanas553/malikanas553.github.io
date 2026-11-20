import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Kicker, NextUp, Reveal, RiseText, Scribble, wrap } from './kit';

const PROMISES = [
  ['Looks great on phones', 'Most of your visitors will be on a phone, so every page is made for small screens first.'],
  ['You see it as it grows', 'You get a link to watch your website take shape, and can say what you think at every step.'],
  ['Plain, honest communication', 'No jargon. I explain things simply and reply quickly.'],
  ['Help after launch', 'Once it’s live, I’m still here for questions, fixes and small changes.'],
];

/** "What you can expect": four promises in large type. */
export function Promises() {
  return (
    <section id="expect" className="scroll-mt-16 bg-[#1d1b18] py-24 text-[#f5f1ea]">
      <div className={wrap}>
        <p className="mb-5 flex items-center gap-3 text-sm font-medium text-[#e59a75]">
          <span className="wl-serif italic">iv.</span>
          <span className="h-px w-8 bg-[#e59a75]/50" />
          <span className="uppercase tracking-[0.14em]">What you can expect</span>
        </p>
        <RiseText className="wl-serif max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl" lines={['Working with me is', 'easy. Here’s why.']} />
        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {PROMISES.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 2) * 0.1}>
              <div className="flex gap-5 border-t border-[#3a3631] pt-7">
                <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#8a9a74] text-sm text-[#1d1b18]">✓</span>
                <div>
                  <h3 className="wl-serif text-2xl font-medium sm:text-3xl">{t}</h3>
                  <p className="mt-2 text-[#bdb5a8]">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ['A free chat', 'Tell me about your business and what you need. No commitment.'],
  ['Plan & design', 'I sketch the pages and the look, and we agree on it together.'],
  ['Build', 'I build your website, and you can watch it take shape as I go.'],
  ['Launch', 'Your site goes live, and I show you everything you need to know.'],
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
  const prog = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section id="process" className="scroll-mt-16 py-24">
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker n="v.">How it works</Kicker>
          <RiseText className="wl-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#1d1b18] sm:text-6xl" lines={['From a quick chat', 'to a live website.']} />
        </div>
        <div ref={ref} className="relative mt-16">
          {/* hand-drawn path that fills in as you scroll (desktop horizontal, phone vertical) */}
          <svg className="absolute left-0 top-[26px] hidden h-6 w-full md:block" viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden>
            <path d="M10 12 C 200 2, 300 22, 500 12 S 800 2, 990 12" fill="none" stroke="#d9d2c5" strokeWidth="2" strokeDasharray="6 8" />
            <motion.path d="M10 12 C 200 2, 300 22, 500 12 S 800 2, 990 12" fill="none" stroke="#d4673a" strokeWidth="2.5" style={{ pathLength: prog }} />
          </svg>
          <div className="absolute bottom-0 left-[26px] top-0 w-px border-l-2 border-dashed border-[#d9d2c5] md:hidden" />
          <motion.div style={{ scaleY: prog }} className="absolute bottom-0 left-[26px] top-0 w-[2px] origin-top bg-[#d4673a] md:hidden" />
          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
            {STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.12}>
                <li className="flex gap-6 md:block">
                  <span className="wl-serif relative z-10 grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full border-2 border-[#1d1b18] bg-[#f5f1ea] text-xl italic text-[#1d1b18]">
                    {i + 1}
                  </span>
                  <div className="md:mt-6">
                    <h3 className="wl-serif text-2xl font-medium text-[#1d1b18]">{t}</h3>
                    <p className="mt-2 text-[#5f5a52]">{d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <NextUp href="#about">who’s behind all this?</NextUp>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-y border-[#e3ddd2] bg-[#efe9df] py-24">
      <div className={`${wrap} grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16`}>
        <Reveal>
          <div className="relative mx-auto w-[70%] max-w-[300px] -rotate-2 md:w-full">
            <div className="bg-[#fffdf9] p-3 pb-12 shadow-[0_18px_40px_rgba(60,40,20,0.14)]">
              <img src="/media/profile.jpg" alt="" className="aspect-[4/5] w-full object-cover object-[50%_30%]" />
              <p className="wl-hand absolute bottom-3 left-0 right-0 text-center text-2xl text-[#3a362f]">that’s me, again :)</p>
            </div>
          </div>
        </Reveal>
        <div>
          <Kicker n="vi.">A bit about me</Kicker>
          <RiseText className="wl-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#1d1b18] sm:text-5xl" lines={['An engineer who', <>cares about <Scribble>the details.</Scribble></>]} />
          <Reveal delay={0.15}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#5f5a52]">
              <p>
                I’m Malik. I graduated top of my class from Coventry University with First Class Honours in engineering, so I’m used to doing careful work that has to just work.
              </p>
              <p>I’m based in Sofia and work with clients remotely, wherever you are. You’ll talk to me directly, from the first message to launch day.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
