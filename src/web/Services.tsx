import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { DrawPath, Kicker, NextUp, Reveal, RiseText, wrap } from './kit';

export type Need = 'site' | 'forms' | 'dashboard' | 'refresh';

/** Tells the brief form below which option to pre-select, then scrolls to it. */
export function pickNeed(n: Need) {
  window.dispatchEvent(new CustomEvent<Need>('brief:need', { detail: n }));
  document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth' });
}

/* small hand-drawn icons */
const Icon: Record<Need, (on: boolean) => JSX.Element> = {
  site: (on) => (
    <>
      <DrawPath on={on} duration={1.1} d="M6 10 C 6 8, 7 7, 9 7 L 55 6.5 C 57 6.5, 58 8, 58 10 L 58.5 46 C 58.5 48, 57 49, 55 49 L 9 49.5 C 7 49.5, 6 48, 6 46 Z" />
      <DrawPath on={on} duration={1.1} d="M6 16 L 58 15.5" />
      <DrawPath on={on} duration={1.1} d="M14 25 L 36 24.5 M14 31 L 30 31 M14 39 C 18 38, 22 38.5, 26 38.5" />
      <DrawPath on={on} duration={1.1} d="M42 24 L 51 24 L 51 40 L 42 40.5 Z" />
    </>
  ),
  forms: (on) => (
    <>
      <DrawPath on={on} duration={1.1} d="M10 8 L 54 7 L 54.5 52 L 10.5 52.5 Z" />
      <DrawPath on={on} duration={1.1} d="M17 18 L 47 17.5 M17 27 L 47 27 M17 36 L 37 36" />
      <DrawPath on={on} duration={1.1} d="M38 44 L 43 49 L 52 38" />
    </>
  ),
  dashboard: (on) => (
    <>
      <DrawPath on={on} duration={1.1} d="M6 8 L 58 7.5 L 58 50 L 6.5 50.5 Z" />
      <DrawPath on={on} duration={1.1} d="M18 8 L 18.5 50" />
      <DrawPath on={on} duration={1.1} d="M26 42 L 26 33 M34 42 L 34 26 M42 42 L 42 30 M50 42 L 50 20" />
    </>
  ),
  refresh: (on) => (
    <>
      <DrawPath on={on} duration={1.1} d="M48 18 C 43 10, 31 7, 22 12 C 12 18, 10 32, 17 41 C 24 50, 39 51, 47 43" />
      <DrawPath on={on} duration={1.1} d="M40 17 L 49 18.5 L 50 9" />
      <DrawPath on={on} duration={1.1} d="M28 26 L 31 34 L 40 22" />
    </>
  ),
};

const SERVICES: { id: Need; title: string; text: string; tint: string; span: string }[] = [
  {
    id: 'site',
    title: 'A website that brings in customers',
    text: 'A clear, good-looking site that explains what you do and makes it easy to get in touch, whether it’s one page or a few.',
    tint: 'bg-[#f6e3d6]',
    span: 'lg:col-span-7',
  },
  {
    id: 'forms',
    title: 'Bookings, sign-ups & contact forms',
    text: 'Let people book, register or message you straight from your site, and get it all in your inbox.',
    tint: 'bg-[#e4e9dc]',
    span: 'lg:col-span-5',
  },
  {
    id: 'dashboard',
    title: 'A dashboard to run things yourself',
    text: 'Update your content, manage customers or see sign-ups yourself, without calling anyone.',
    tint: 'bg-[#e6e2f0]',
    span: 'lg:col-span-5',
  },
  {
    id: 'refresh',
    title: 'Fixing or refreshing your current site',
    text: 'Already have a website that feels dated, slow or broken on phones? I’ll bring it up to date.',
    tint: 'bg-[#f3e8c9]',
    span: 'lg:col-span-7',
  },
];

function ServiceIcon({ id, tint }: { id: Need; tint: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div ref={ref} className={`grid h-16 w-16 place-items-center rounded-2xl ${tint}`}>
      <svg viewBox="0 0 64 58" className="h-10 w-10 text-[#1d1b18]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {Icon[id](seen)}
      </svg>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-t border-[#e3ddd2] py-24">
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker n="iii.">What I make</Kicker>
          <RiseText className="wl-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#1d1b18] sm:text-6xl" lines={['What I can make', 'for you.']} />
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 0.08} className={s.span}>
              <div className="group flex h-full flex-col rounded-[22px] border border-[#e3ddd2] bg-[#fffdf9] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(60,40,20,0.10)] sm:p-9">
                <ServiceIcon id={s.id} tint={s.tint} />
                <h3 className="wl-serif mt-7 text-2xl font-medium leading-snug text-[#1d1b18] sm:text-[1.75rem]">{s.title}</h3>
                <p className="mt-3 flex-1 text-[#5f5a52]">{s.text}</p>
                <button
                  type="button"
                  onClick={() => pickNeed(s.id)}
                  className="mt-7 inline-flex items-center gap-2 self-start text-sm font-medium text-[#1d1b18] underline decoration-[#d4673a] decoration-2 underline-offset-4 transition hover:text-[#d4673a]"
                >
                  Sounds like me <span className="transition group-hover:translate-x-1">→</span>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
        <NextUp href="#expect">what working with me feels like</NextUp>
      </div>
    </section>
  );
}
