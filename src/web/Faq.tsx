import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Kicker, NextUp, Reveal, RiseText, wrap } from './kit';

const QA = [
  ['Do I need to know anything technical?', 'Not at all. Tell me what you want in your own words, and I’ll take care of the technical side and explain anything you need to know in plain language.'],
  ['Can I update the website myself?', 'Yes, if you need to. If you’ll be changing things like prices, photos or news often, we’ll plan for a simple way for you to do that yourself.'],
  ['Will it work on phones?', 'Yes. Every page is designed for phones first, then tablets and laptops, so it looks right wherever your customers are.'],
  ['How much does it cost?', 'It depends on what you need. Tell me about your project and I’ll send you a clear quote, with no surprises later.'],
  ['How long does it take?', 'That depends on the size of the site. Before we start, I’ll give you a timeline you can plan around.'],
  ['What do you need from me?', 'Mostly your knowledge of your business: what you offer, who your customers are, and any text or photos you already have. I can help with the rest.'],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-16 py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.5fr]`}>
        <div>
          <Kicker n="vii.">Questions</Kicker>
          <RiseText className="wl-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#1d1b18] sm:text-5xl" lines={['Things people', 'usually ask.']} />
          <Reveal delay={0.1}>
            <p className="mt-5 text-[#5f5a52]">
              Something else on your mind?{' '}
              <a href="#brief" className="text-[#1d1b18] underline decoration-[#d4673a] decoration-2 underline-offset-4">Just ask me.</a>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.05}>
          <ul className="border-t border-[#e3ddd2]">
            {QA.map(([q, a], i) => {
              const on = open === i;
              return (
                <li key={q} className="border-b border-[#e3ddd2]">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setOpen(on ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="wl-serif text-xl font-medium text-[#1d1b18] sm:text-2xl">{q}</span>
                    <motion.span
                      animate={{ rotate: on ? 45 : 0 }}
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-lg transition-colors ${on ? 'border-[#d4673a] bg-[#d4673a] text-white' : 'border-[#cfc7b8] text-[#1d1b18]'}`}
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                        <p className="max-w-2xl pb-6 text-lg leading-relaxed text-[#5f5a52]">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
      <NextUp href="#brief">ready? it only takes a minute</NextUp>
    </section>
  );
}
