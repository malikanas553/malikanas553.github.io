import { useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { buildStage, displayName, slugFor, wordsShown, type Kind } from './logic';
import { KINDS, SAMPLE, type Sample } from './sampleSites';
import { Kicker, h2, wrap } from './kit';

const STEPS = ['Plan the pages', 'Lay out the structure', 'Write your words', 'Add your look', 'Go live'];
const SKELETON: [number, number, number, number][] = [
  [5, 6, 18, 6], [60, 7, 35, 4], [5, 25, 46, 8], [5, 36, 38, 8], [5, 53, 40, 3], [5, 58, 32, 3],
  [5, 67, 16, 7], [57, 20, 38, 58], [5, 83, 28, 12], [36, 83, 28, 12], [67, 83, 28, 12],
];
/** Where the "working" cursor sits during each stage (% of the site frame). */
const CURSOR: [number, number][] = [[50, 50], [78, 9], [30, 30], [72, 46], [14, 70], [90, 90]];
const ease = 'cubic-bezier(.22,1,.36,1)';
const pop = 'cubic-bezier(.34,1.56,.64,1)';

function Site({ s, name, stage, words }: { s: Sample; name: string; stage: number; words: number }) {
  const look = stage >= 3;
  const hw = s.h.split(' ');
  return (
    <div className="relative aspect-[16/10] overflow-hidden" style={{ background: look ? s.bg : '#fff', color: look ? s.ink : '#121212', transition: 'background .6s' }}>
      {SKELETON.map(([l, t, w, h], i) => (
        <div key={i} className="absolute rounded-md bg-[#ecebe7]" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, opacity: look ? 0 : stage >= 1 ? 0.7 : 1, transition: `opacity .6s ${ease}` }} />
      ))}
      <div className="absolute inset-x-[5%] top-[5%] flex h-[9%] items-center justify-between" style={{ opacity: stage >= 1 ? 1 : 0, transform: stage >= 1 ? 'none' : 'translateY(-14px)', transition: `all .6s ${ease}` }}>
        <span className="truncate pr-2 text-[clamp(11px,1.8vw,20px)] font-semibold" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>{name}</span>
        <span className="hidden gap-4 text-[clamp(9px,1.1vw,13px)] opacity-70 sm:flex">{s.links.map((l) => <span key={l}>{l}</span>)}</span>
      </div>
      <div className="absolute left-[5%] top-[24%] w-[48%] text-[clamp(16px,3.4vw,42px)] font-semibold leading-[1.05]" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>
        {hw.map((w, i) => (
          <span key={i} className="inline-block" style={{ opacity: i < words ? 1 : 0, transform: i < words ? 'none' : 'translateY(12px)', transition: `all .45s ${ease}` }}>{w}&nbsp;</span>
        ))}
      </div>
      <p className="absolute left-[5%] top-[54%] w-[42%] text-[clamp(8px,1.15vw,14px)] leading-snug opacity-70" style={{ opacity: words >= hw.length ? 0.7 : 0, transition: 'opacity .6s' }}>{s.sub}</p>
      <span className="absolute left-[5%] top-[67%] rounded-full px-[3.4%] py-[1.6%] text-[clamp(8px,1.1vw,14px)] font-semibold text-white" style={{ background: s.acc, opacity: look ? 1 : 0, transform: look ? 'scale(1)' : 'scale(.4)', transition: `all .5s ${pop}` }}>{s.cta}</span>
      <div className="absolute right-[5%] top-[20%] h-[58%] w-[38%] rounded-xl" style={{ background: s.pic, clipPath: look ? 'inset(0 0 0 0 round 12px)' : 'inset(100% 0 0 0 round 12px)', transition: `clip-path .9s ${ease}` }} />
      <div className="absolute inset-x-[5%] bottom-[5%] grid h-[12%] grid-cols-3 gap-[3%]">
        {s.cards.map((c, i) => (
          <div key={c} className="flex items-center rounded-lg px-[6%] text-[clamp(8px,1vw,13px)] font-semibold" style={{ background: look ? s.soft : '#ecebe7', color: look ? s.ink : 'transparent', opacity: stage >= 1 ? 1 : 0, transform: stage >= 1 ? 'none' : 'translateY(20px)', transition: `all .5s ${ease} ${i * 80}ms` }}>{c}</div>
        ))}
      </div>
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute h-[18px] w-[18px]" style={{ left: `${CURSOR[stage][0]}%`, top: `${CURSOR[stage][1]}%`, opacity: stage >= 5 ? 0 : 1, transition: `left .7s ${ease}, top .7s ${ease}, opacity .3s` }} aria-hidden>
        <path d="M3 2l7 19 2.5-8.5L21 10z" fill="#121212" stroke="#fff" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function PhoneMock({ s, name }: { s: Sample; name: string }) {
  return (
    <div className="h-full w-full overflow-hidden rounded-[17px]" style={{ background: s.bg, color: s.ink }}>
      <div className="px-[10%] pt-[12%] text-[10px] font-semibold" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>{name}</div>
      <div className="mt-[10%] px-[10%] text-[14px] font-semibold leading-tight" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>{s.h}</div>
      <div className="mx-[10%] mt-[12%] h-[28%] rounded-lg" style={{ background: s.pic }} />
      <span className="ml-[10%] mt-[12%] inline-block rounded-full px-2.5 py-1 text-[8px] font-semibold text-white" style={{ background: s.acc }}>{s.cta}</span>
    </div>
  );
}

/** "Watch it build itself": the visitor names a business, then scrolling builds its homepage step by step. */
export function BuildLive() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const [name, setName] = useState('');
  const [kind, setKind] = useState<Kind>('cafe');
  const [p, setP] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', setP);

  const s = SAMPLE[kind];
  const shown = displayName(name);
  const stage = still ? 5 : buildStage(p);
  const words = still ? 99 : wordsShown(p, s.h.split(' ').length);

  return (
    <section id="build" className="scroll-mt-16">
      <div className={`${wrap} pb-8 pt-20 text-center`}>
        <Kicker>Try it</Kicker>
        <h2 className={`${h2} mx-auto max-w-3xl`}>Watch your website get built</h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-[#6b6b6b]">Type your business name, pick what you do, then scroll.</p>
        <label className="mx-auto mt-8 block max-w-sm">
          <span className="sr-only">Your business name</span>
          <input
            value={name}
            maxLength={28}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your business name"
            className="min-h-[52px] w-full rounded-xl border-2 border-[#121212] bg-white px-4 text-lg font-semibold outline-none transition focus:border-[#2457ff] focus:shadow-[0_0_0_5px_rgba(36,87,255,0.15)]"
          />
        </label>
        <div className="mt-3 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="What kind of business">
          {KINDS.map((k) => (
            <button
              key={k}
              role="radio"
              aria-checked={kind === k}
              onClick={() => setKind(k)}
              className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition ${kind === k ? 'border-[#121212] bg-[#121212] text-white' : 'border-[#e4e1da] bg-white text-[#121212] hover:border-[#121212]'}`}
            >
              {SAMPLE[k].label}
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className={still ? '' : 'relative h-[220vh] md:h-[420vh]'}>
        <div className={`${still ? 'py-10' : 'sticky top-0 h-[100svh]'} grid content-center gap-5 px-5 sm:px-8 md:grid-cols-[230px_1fr] md:items-center md:gap-10 lg:px-[5vw]`}>
          <ol className="flex flex-wrap justify-center gap-x-4 gap-y-1 md:block">
            {STEPS.map((t, i) => {
              const done = i < stage;
              const now = i === stage;
              return (
                <li key={t} className={`flex items-center gap-2.5 py-1 text-[13px] font-semibold transition-colors md:gap-3 md:py-3 md:text-[17px] ${done || now ? 'text-[#121212]' : 'text-[#b5b1a8]'}`}>
                  <b className={`grid h-6 w-6 flex-none place-items-center rounded-full border-2 text-[11px] transition md:h-7 md:w-7 ${done ? 'border-[#2457ff] bg-[#2457ff] text-white' : 'border-current'}`}>{done ? '✓' : i + 1}</b>
                  <span className={now || done ? '' : 'hidden md:inline'}>{t}</span>
                </li>
              );
            })}
            <li className="mt-4 hidden max-w-[230px] text-sm leading-relaxed text-[#6b6b6b] md:block">This is how a real project goes too, and you can watch every step on a live link.</li>
          </ol>

          <div className="relative mx-auto w-full max-w-[860px]">
            <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_30px_80px_rgba(20,20,20,0.14),0_2px_6px_rgba(20,20,20,0.06)]">
              <div className="flex items-center gap-1.5 border-b border-[#e4e1da] bg-[#f1efea] px-3.5 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d8d4cb]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#d8d4cb]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#d8d4cb]" />
                <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-xs text-[#6b6b6b]">{slugFor(name)}</span>
              </div>
              <Site s={s} name={shown} stage={stage} words={words} />
            </div>
            <span className="absolute right-2.5 top-[7px] z-10 rounded-full bg-[#18a058] px-2.5 py-0.5 text-[11px] font-bold text-white" style={{ transform: stage >= 5 ? 'scale(1)' : 'scale(0)', transition: `transform .5s ${pop}` }}>● Live</span>
            <div
              className="absolute -bottom-[6%] -right-[2%] aspect-[9/19] w-[24%] rounded-[22px] bg-[#121212] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.25)] md:w-[20%]"
              style={{ opacity: stage >= 4 ? 1 : 0, transform: stage >= 4 ? 'translateY(0) rotate(6deg)' : 'translateY(60%) rotate(6deg)', transition: `all .8s ${ease}` }}
              aria-hidden
            >
              <PhoneMock s={s} name={shown} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
