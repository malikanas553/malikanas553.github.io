import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Kicker, NextUp, Reveal, RiseText, wrap } from './kit';

type Kind = 'Café' | 'Clinic' | 'Online course' | 'Shop' | 'Personal brand';

/** A colour mood + copy for each kind of business, used to dress the sample homepage. */
const MOOD: Record<Kind, { bg: string; ink: string; accent: string; soft: string; tagline: string; cta: string; cards: [string, string, string]; font: string }> = {
  Café: {
    bg: '#f7efe4', ink: '#3b2a1e', accent: '#b5652b', soft: '#ead9c3',
    tagline: 'Fresh coffee, slow mornings.', cta: 'See the menu', cards: ['Menu', 'Opening hours', 'Find us'], font: 'Fraunces, serif',
  },
  Clinic: {
    bg: '#eef5f4', ink: '#183a3a', accent: '#2f8a83', soft: '#d6e9e6',
    tagline: 'Care you can count on.', cta: 'Book an appointment', cards: ['Our services', 'Meet the team', 'Book online'], font: 'Inter, sans-serif',
  },
  'Online course': {
    bg: '#f1effa', ink: '#2a2552', accent: '#5b4fd1', soft: '#e1ddf6',
    tagline: 'Learn new skills, at your own pace.', cta: 'Start learning', cards: ['Courses', 'Teachers', 'Success stories'], font: 'Inter, sans-serif',
  },
  Shop: {
    bg: '#fbf3f1', ink: '#3d1f1b', accent: '#c4473a', soft: '#f3dcd7',
    tagline: 'Handpicked things you’ll love.', cta: 'Shop now', cards: ['New in', 'Best sellers', 'Free delivery'], font: 'Fraunces, serif',
  },
  'Personal brand': {
    bg: '#f3f3ef', ink: '#1e1e1c', accent: '#1e1e1c', soft: '#e3e3dc',
    tagline: 'Speaker, coach and writer.', cta: 'Work with me', cards: ['About me', 'Talks', 'Get in touch'], font: 'Fraunces, serif',
  },
};
const KINDS = Object.keys(MOOD) as Kind[];

function SampleSite({ name, kind }: { name: string; kind: Kind }) {
  const m = MOOD[kind];
  const title = name.trim() || 'Your Business';
  return (
    <div className="overflow-hidden rounded-xl border border-[#e3ddd2] bg-white shadow-[0_24px_50px_rgba(60,40,20,0.14)]">
      {/* browser bar */}
      <div className="flex items-center gap-2 border-b border-[#ece7de] bg-[#f8f6f2] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e8625a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e9b543]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#62b257]" />
        <span className="ml-3 min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-[#8a8378]">
          {title.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'yourbusiness'}.com
        </span>
      </div>
      <motion.div animate={{ backgroundColor: m.bg, color: m.ink }} transition={{ duration: 0.5 }} className="p-5 sm:p-8" style={{ fontFamily: m.font }}>
        <div className="flex items-center justify-between gap-3">
          <AnimatePresence mode="wait">
            <motion.span key={title} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="truncate text-base font-semibold sm:text-lg">
              {title}
            </motion.span>
          </AnimatePresence>
          <div className="hidden gap-4 text-xs opacity-70 sm:flex" style={{ fontFamily: 'Inter, sans-serif' }}>
            {m.cards.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
        <div className="mt-8 grid items-center gap-6 sm:mt-12 sm:grid-cols-[1.3fr_1fr]">
          <div>
            <AnimatePresence mode="wait">
              <motion.h3 key={kind} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-2xl font-semibold leading-tight sm:text-4xl">
                {m.tagline}
              </motion.h3>
            </AnimatePresence>
            <p className="mt-3 text-sm opacity-70" style={{ fontFamily: 'Inter, sans-serif' }}>
              Welcome to {title}. Here’s where your story goes, in your words.
            </p>
            <motion.span animate={{ backgroundColor: m.accent }} className="mt-5 inline-block rounded-full px-5 py-2.5 text-sm text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
              {m.cta}
            </motion.span>
          </div>
          <motion.div animate={{ backgroundColor: m.soft }} className="hidden aspect-[4/3] rounded-lg sm:block" />
        </div>
        <div className="mt-8 grid grid-cols-3 gap-3" style={{ fontFamily: 'Inter, sans-serif' }}>
          {m.cards.map((c) => (
            <motion.div key={c + kind} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, backgroundColor: m.soft }} className="rounded-lg p-3 text-[11px] font-medium sm:text-sm">
              {c}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function YourBusiness() {
  const [name, setName] = useState('');
  const [kind, setKind] = useState<Kind>('Café');
  return (
    <section id="your-business" className="scroll-mt-20 border-y border-[#e3ddd2] bg-[#efe9df] py-24">
      <div className={wrap}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <Kicker n="i.">Try this</Kicker>
            <RiseText className="wl-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#1d1b18] sm:text-5xl" lines={['See your business', 'online, right now.']} />
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-md text-[#5f5a52]">Type your business name and pick what you do. This is just a quick sketch, but it shows the idea.</p>
              <label className="mt-8 block">
                <span className="text-sm font-medium text-[#1d1b18]">Your business name</span>
                <input
                  value={name}
                  maxLength={32}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Layla’s Bakery"
                  className="mt-2 w-full border-b-2 border-[#cfc7b8] bg-transparent py-2 text-2xl text-[#1d1b18] placeholder:text-[#b8b0a2] focus:border-[#d4673a] focus:outline-none wl-serif"
                />
              </label>
              <p className="mt-7 text-sm font-medium text-[#1d1b18]">What do you do?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {KINDS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={kind === k}
                    onClick={() => setKind(k)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      kind === k ? 'border-[#1d1b18] bg-[#1d1b18] text-[#fffdf9]' : 'border-[#cfc7b8] text-[#5f5a52] hover:border-[#1d1b18] hover:text-[#1d1b18]'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <SampleSite name={name} kind={kind} />
            <a href="#brief" className="mt-5 inline-flex items-center gap-2 text-[#1d1b18] underline decoration-[#d4673a] decoration-2 underline-offset-4 transition hover:text-[#d4673a]">
              Imagine this, built properly for you. Let’s make it real →
            </a>
          </Reveal>
        </div>
        <NextUp href="#work">now, some real websites I’ve built</NextUp>
      </div>
    </section>
  );
}
