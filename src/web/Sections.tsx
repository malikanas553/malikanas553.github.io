import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Kicker, card, h2, wrap } from './kit';

export type Need = 'site' | 'forms' | 'dashboard' | 'refresh';

/** Tells the brief below which need to pre-select, then scrolls to it. */
export function pickNeed(n: Need) {
  window.dispatchEvent(new CustomEvent<Need>('brief:need', { detail: n }));
  document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth' });
}

const SERVICES: { id: Need; title: string; text: string }[] = [
  { id: 'site', title: 'A website that brings in customers', text: 'A clear, good-looking site that explains what you do and makes it easy to get in touch, whether it’s one page or a few.' },
  { id: 'forms', title: 'Bookings, sign-ups & contact forms', text: 'Let people book, register or message you straight from your site, and get it all in your inbox.' },
  { id: 'dashboard', title: 'A dashboard to run things yourself', text: 'Update your content, manage customers or see sign-ups yourself, without calling anyone.' },
  { id: 'refresh', title: 'Fixing or refreshing your current site', text: 'Already have a website that feels dated, slow or broken on phones? I’ll bring it up to date.' },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-t border-[#e4e1da] py-24">
      <div className={wrap}>
        <Kicker>What I make</Kicker>
        <h2 className={`${h2} max-w-2xl`}>What I can make for you.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <div key={s.id} className={`${card} flex flex-col p-7`}>
              <span className="text-sm font-bold text-[#2457ff]">0{i + 1}</span>
              <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 flex-1 text-[#6b6b6b]">{s.text}</p>
              <button
                type="button"
                onClick={() => pickNeed(s.id)}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 self-start font-semibold text-[#121212] underline decoration-[#2457ff] decoration-2 underline-offset-4 transition hover:text-[#2457ff]"
              >
                Sounds like me →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ['A free chat', 'Tell me about your business and what you need. No commitment.', 'Plain, honest communication, no jargon.'],
  ['Plan & design', 'I sketch the pages and the look, and we agree on it together.', 'Made for phones first.'],
  ['Build', 'I build your website, and you can watch it take shape as I go.', 'You get a link to see it as it grows.'],
  ['Launch', 'Your site goes live, and I show you everything you need to know.', 'I’m still here after launch for questions and changes.'],
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-16 border-t border-[#e4e1da] py-24">
      <div className={wrap}>
        <Kicker>How it works</Kicker>
        <h2 className={`${h2} max-w-2xl`}>From a quick chat to a live website.</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-4">
          {STEPS.map(([t, d, promise], i) => (
            <li key={t} className={`${card} p-6`}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#121212] text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold tracking-[-0.02em]">{t}</h3>
              <p className="mt-2 text-[#6b6b6b]">{d}</p>
              <p className="mt-4 flex gap-2 border-t border-[#e4e1da] pt-4 text-sm font-medium text-[#121212]">
                <span className="text-[#18a058]">✓</span>
                {promise}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const FACTS = [
  ['First Class Honours', 'Engineering degree, Coventry University'],
  ['Top of my class', 'Valedictorian of my graduating year'],
  ['Top 10% worldwide', 'In IEEEXtreme, a global programming competition'],
  ['Based in Sofia', 'Working with clients remotely, wherever they are'],
];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-[#e4e1da] py-24">
      <div className={`${wrap} grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start`}>
        <div>
          <Kicker>A bit about me</Kicker>
          <h2 className={h2}>An engineer who cares about the details.</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#6b6b6b]">Engineering taught me to do careful work that simply has to work. You talk to me directly, from the first message to launch day.</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {FACTS.map(([v, l]) => (
            <li key={v} className={`${card} p-6`}>
              <p className="text-xl font-bold tracking-[-0.02em]">{v}</p>
              <p className="mt-1 text-sm text-[#6b6b6b]">{l}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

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
    <section id="faq" className="scroll-mt-16 border-t border-[#e4e1da] py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.5fr]`}>
        <div>
          <Kicker>Questions</Kicker>
          <h2 className={h2}>Things people usually ask.</h2>
        </div>
        <ul className="border-t border-[#e4e1da]">
          {QA.map(([q, a], i) => {
            const on = open === i;
            return (
              <li key={q} className="border-b border-[#e4e1da]">
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex min-h-[56px] w-full items-center justify-between gap-6 py-4 text-left">
                  <span className="text-lg font-semibold tracking-[-0.01em] sm:text-xl">{q}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-lg transition ${on ? 'rotate-45 border-[#121212] bg-[#121212] text-white' : 'border-[#d9d5cc]'}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <p className="max-w-2xl pb-5 leading-relaxed text-[#6b6b6b]">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
