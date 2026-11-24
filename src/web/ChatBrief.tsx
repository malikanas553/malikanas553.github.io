import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { briefText, mailtoBrief, type BriefAnswers } from './logic';
import type { Need } from './Sections';
import { Kicker, focus, h2, wrap } from './kit';

const NEEDS: { id: Need; label: string }[] = [
  { id: 'site', label: 'A new website' },
  { id: 'forms', label: 'Bookings, sign-ups or contact forms' },
  { id: 'dashboard', label: 'A dashboard to manage things myself' },
  { id: 'refresh', label: 'Fix or refresh my current website' },
];
const KINDS = ['Café or restaurant', 'Clinic or health', 'Courses or education', 'Shop', 'Personal brand', 'Something else'];
const EXTRAS = ['Online booking', 'Contact form', 'Selling products', 'Updating it myself', 'More than one language', 'Not sure yet'];
const WHEN = ['No rush', 'Within a month', 'As soon as possible'];
const QUESTIONS = ['Hi! What do you need?', 'What kind of business is it?', 'Anything it must have? Pick any, or skip.', 'When would you like it?', 'Last thing: what’s your name? Add a note if you like.'];

const opt = (on: boolean) =>
  `min-h-[44px] rounded-full border px-4 text-left text-[15px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff] ${
    on ? 'border-[#2457ff] bg-[#2457ff] text-white' : 'border-[#d9d5cc] bg-white text-[#121212] hover:border-[#121212]'
  }`;
const send = `inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#121212] px-5 font-semibold text-white transition hover:bg-[#2457ff] disabled:opacity-30 ${focus}`;
const field = 'rounded-xl border border-[#d9d5cc] bg-white px-4 outline-none transition focus:border-[#2457ff] focus:shadow-[0_0_0_4px_rgba(36,87,255,0.18)]';

function Bubble({ from, children }: { from: 'malik' | 'you'; children: React.ReactNode }) {
  const me = from === 'malik';
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${me ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${me ? 'rounded-bl-md bg-white text-[#121212] shadow-[0_1px_2px_rgba(0,0,0,0.06)]' : 'rounded-br-md bg-[#2457ff] text-white'}`}>{children}</div>
    </motion.div>
  );
}

/** The project brief as a chat: questions arrive one at a time, answers become bubbles, then it opens an email. */
export function ChatBrief() {
  const still = useReducedMotion();
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [needs, setNeeds] = useState<Need[]>([]);
  const [kind, setKind] = useState('');
  const [extras, setExtras] = useState<string[]>([]);
  const [when, setWhen] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [copy, setCopy] = useState<'idle' | 'done' | 'manual'>('idle');
  const end = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // "Sounds like me" on a service card pre-selects that need and restarts at question 1
  useEffect(() => {
    const on = (e: Event) => {
      const n = (e as CustomEvent<Need>).detail;
      setNeeds((s) => (s.includes(n) ? s : [...s, n]));
      setStep(0);
    };
    addEventListener('brief:need', on);
    return () => removeEventListener('brief:need', on);
  }, []);

  const next = () => {
    touched.current = true;
    setStep((s) => s + 1);
    if (!still) {
      setTyping(true);
      setTimeout(() => setTyping(false), 600);
    }
  };
  // keyboard users: after each answer, move focus to the next question's first control
  useEffect(() => {
    if (!touched.current || typing) return;
    panel.current?.querySelector<HTMLElement>('[data-first], #brief-name, a[href^="mailto:"]')?.focus({ preventScroll: true });
  }, [step, typing]);
  useEffect(() => {
    if (step > 0) end.current?.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  }, [step, typing, still]);

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const answers: BriefAnswers = useMemo(
    () => ({ needs: NEEDS.filter((n) => needs.includes(n.id)).map((n) => n.label), kind, extras, when, name, note }),
    [needs, kind, extras, when, name, note],
  );
  const text = briefText(answers);
  const done = step >= 5;

  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopy('done');
    } catch {
      setCopy('manual');
    }
  };
  const restart = () => {
    setStep(0);
    setNeeds([]);
    setKind('');
    setExtras([]);
    setWhen('');
    setName('');
    setNote('');
    setCopy('idle');
  };

  const said: string[] = [
    answers.needs.join(', '),
    kind,
    extras.length ? extras.join(', ') : 'Nothing specific',
    when,
    name.trim() + (note.trim() ? ` · ${note.trim()}` : ''),
  ];

  return (
    <section id="brief" className="scroll-mt-16 border-t border-[#e4e1da] py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.25fr]`}>
        <div>
          <Kicker>Start a project</Kicker>
          <h2 className={h2}>Tell me about your project.</h2>
          <p className="mt-4 max-w-sm text-lg text-[#6b6b6b]">Five quick questions, about a minute. At the end, your email app opens with everything written for you.</p>
        </div>

        <div className="rounded-3xl border border-[#e4e1da] bg-[#efede8] p-4 sm:p-6">
          <div className="flex items-center gap-3 border-b border-[#e0ddd5] pb-4">
            <img src="/media/profile-removebg.png" alt="" className="h-10 w-10 rounded-full bg-[#e4e0d7] object-cover object-top" />
            <div>
              <p className="font-semibold">Malik</p>
              <p className="flex items-center gap-1.5 text-xs text-[#6b6b6b]"><span className="h-1.5 w-1.5 rounded-full bg-[#18a058]" />Web developer</p>
            </div>
          </div>

          <div ref={panel} className="mt-4 grid gap-3" aria-live="polite">
            {QUESTIONS.slice(0, Math.min(step, 5)).map((q, i) => (
              <div key={q} className="grid gap-3">
                <Bubble from="malik">{q}</Bubble>
                <Bubble from="you">{said[i]}</Bubble>
              </div>
            ))}

            {typing && !done && (
              <div className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-white px-4 py-4" aria-label="Malik is typing">
                {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#9a968e]" style={{ animationDelay: `${i * 120}ms` }} />)}
              </div>
            )}

            {!typing && !done && (
              <div className="grid gap-3">
                <Bubble from="malik">{QUESTIONS[step]}</Bubble>
                <div className="flex flex-wrap justify-end gap-2">
                  {step === 0 && NEEDS.map((n, i) => <button key={n.id} data-first={i === 0 || undefined} type="button" aria-pressed={needs.includes(n.id)} onClick={() => setNeeds((s) => toggle(s, n.id))} className={opt(needs.includes(n.id))}>{n.label}</button>)}
                  {step === 1 && KINDS.map((k, i) => <button key={k} data-first={i === 0 || undefined} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); next(); }} className={opt(kind === k)}>{k}</button>)}
                  {step === 2 && EXTRAS.map((x, i) => <button key={x} data-first={i === 0 || undefined} type="button" aria-pressed={extras.includes(x)} onClick={() => setExtras((s) => toggle(s, x))} className={opt(extras.includes(x))}>{x}</button>)}
                  {step === 3 && WHEN.map((w, i) => <button key={w} data-first={i === 0 || undefined} type="button" aria-pressed={when === w} onClick={() => { setWhen(w); next(); }} className={opt(when === w)}>{w}</button>)}
                </div>
                {step === 4 && (
                  <div className="grid gap-2">
                    <label className="sr-only" htmlFor="brief-name">Your name</label>
                    <input id="brief-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={`min-h-[48px] ${field}`} />
                    <label className="sr-only" htmlFor="brief-note">A note (optional)</label>
                    <textarea id="brief-note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Anything else? (optional)" className={`resize-none py-3 ${field}`} />
                  </div>
                )}
                {(step === 0 || step === 2 || step === 4) && (
                  <div className="flex justify-end">
                    <button type="button" className={send} disabled={(step === 0 && needs.length === 0) || (step === 4 && !name.trim())} onClick={next}>
                      {step === 2 && extras.length === 0 ? 'Skip →' : step === 4 ? 'Done →' : 'Next →'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {done && !typing && (
              <div className="grid gap-3">
                <Bubble from="malik">Thanks{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}! Here’s your brief. Send it and I’ll get back to you.</Bubble>
                <div className="flex flex-wrap justify-end gap-2">
                  <a href={mailtoBrief(answers)} className={send}>Send to Malik ✉</a>
                  <button type="button" onClick={doCopy} className={`inline-flex min-h-[44px] items-center rounded-xl border border-[#d9d5cc] bg-white px-5 font-semibold transition hover:border-[#121212] ${focus}`} aria-live="polite">
                    {copy === 'done' ? 'Copied ✓' : 'Copy brief'}
                  </button>
                </div>
                {copy === 'manual' && (
                  <div className="grid gap-1">
                    <p className="text-sm text-[#6b6b6b]">Press and hold (or select) to copy:</p>
                    <textarea readOnly value={text} rows={8} onFocus={(e) => e.currentTarget.select()} autoFocus className="rounded-xl border border-[#d9d5cc] bg-white p-3 text-sm" />
                  </div>
                )}
                <button type="button" onClick={restart} className={`min-h-[44px] justify-self-end text-sm text-[#6b6b6b] underline underline-offset-4 hover:text-[#121212] ${focus}`}>Start over</button>
              </div>
            )}
            <div ref={end} />
          </div>
        </div>
      </div>
    </section>
  );
}
