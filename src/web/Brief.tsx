import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Need } from './Services';
import { RiseText, mailto, wrap } from './kit';

const NEEDS: { id: Need; label: string }[] = [
  { id: 'site', label: 'A new website' },
  { id: 'forms', label: 'Bookings, sign-ups or contact forms' },
  { id: 'dashboard', label: 'A dashboard to manage things myself' },
  { id: 'refresh', label: 'Fix or refresh my current website' },
];
const KINDS = ['Café or restaurant', 'Clinic or health', 'Courses or education', 'Shop', 'Personal brand', 'Something else'];
const EXTRAS = ['Online booking', 'Contact form', 'Selling products', 'Updating it myself', 'More than one language', 'Not sure yet'];
const WHEN = ['No rush', 'Within a month', 'As soon as possible'];

const STEPS = ['What do you need?', 'What kind of business?', 'Anything it must have?', 'When would you like it?', 'Last thing: who are you?'];

function Choice({ on, onClick, children, multi }: { on: boolean; onClick: () => void; children: string; multi?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition ${
        on ? 'border-[#1d1b18] bg-[#1d1b18] text-[#fffdf9]' : 'border-[#e3ddd2] bg-[#fffdf9] text-[#1d1b18] hover:border-[#1d1b18]'
      }`}
    >
      <span className={`grid h-5 w-5 shrink-0 place-items-center border-2 text-[11px] ${multi ? 'rounded-md' : 'rounded-full'} ${on ? 'border-[#d4673a] bg-[#d4673a] text-white' : 'border-[#cfc7b8]'}`}>
        {on ? '✓' : ''}
      </span>
      {children}
    </button>
  );
}

export function Brief() {
  const [step, setStep] = useState(0);
  const [needs, setNeeds] = useState<Set<Need>>(new Set());
  const [kind, setKind] = useState('');
  const [extras, setExtras] = useState<Set<string>>(new Set());
  const [when, setWhen] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  // "Sounds like me" on a service card pre-selects it here
  useEffect(() => {
    const on = (e: Event) => {
      const n = (e as CustomEvent<Need>).detail;
      setNeeds((s) => new Set(s).add(n));
      setStep(0);
    };
    window.addEventListener('brief:need', on);
    return () => window.removeEventListener('brief:need', on);
  }, []);

  const toggle = <T,>(set: Set<T>, v: T) => {
    const n = new Set(set);
    if (n.has(v)) n.delete(v);
    else n.add(v);
    return n;
  };

  const needLabels = NEEDS.filter((n) => needs.has(n.id)).map((n) => n.label);
  const done = step === STEPS.length;
  const canNext = [needs.size > 0, !!kind, true, !!when, name.trim().length > 0][step] ?? true;

  const href = useMemo(() => {
    const body = [
      'Hi Malik,',
      '',
      'I’d like some help with a website. Here’s what I have in mind:',
      '',
      `• What I need: ${needLabels.join(', ') || '-'}`,
      `• My business: ${kind || '-'}`,
      `• Must-haves: ${[...extras].join(', ') || '-'}`,
      `• Timing: ${when || '-'}`,
      ...(note.trim() ? ['', note.trim()] : []),
      '',
      'Thanks,',
      name.trim(),
    ].join('\n');
    return mailto(`Website project${name.trim() ? ` from ${name.trim()}` : ''}`, body);
  }, [needLabels, kind, extras, when, note, name]);

  return (
    <section id="brief" className="scroll-mt-16 bg-[#d4673a] py-24 text-[#fffdf9]">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.3fr]`}>
        <div>
          <p className="mb-5 flex items-center gap-3 text-sm font-medium text-[#fde3d5]">
            <span className="wl-serif italic">viii.</span>
            <span className="h-px w-8 bg-[#fde3d5]/60" />
            <span className="uppercase tracking-[0.14em]">Start a project</span>
          </p>
          <RiseText className="wl-serif text-4xl font-medium leading-[1.06] tracking-tight sm:text-6xl" lines={['Tell me about', 'your project.']} />
          <p className="mt-5 max-w-sm text-lg text-[#fde3d5]">Five quick questions, about a minute. At the end it opens your email with everything written for you.</p>
          <p className="wl-hand mt-8 text-2xl text-[#fff3eb]">no commitment, it’s just a hello ✉</p>
        </div>

        <div className="rounded-[26px] bg-[#f5f1ea] p-6 text-[#1d1b18] shadow-[0_24px_60px_rgba(80,30,10,0.25)] sm:p-9">
          {/* progress */}
          <div className="mb-7 flex items-center gap-2">
            {STEPS.map((_, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i < step || done ? 'bg-[#d4673a]' : i === step ? 'bg-[#1d1b18]' : 'bg-[#e3ddd2]'}`} />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
              {!done && (
                <>
                  <p className="text-sm text-[#8a8378]">
                    Question {step + 1} of {STEPS.length}
                  </p>
                  <h3 className="wl-serif mt-1 text-3xl font-medium">{STEPS[step]}</h3>
                  <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {step === 0 && NEEDS.map((n) => <Choice key={n.id} multi on={needs.has(n.id)} onClick={() => setNeeds((s) => toggle(s, n.id))}>{n.label}</Choice>)}
                    {step === 1 && KINDS.map((k) => <Choice key={k} on={kind === k} onClick={() => setKind(k)}>{k}</Choice>)}
                    {step === 2 && EXTRAS.map((x) => <Choice key={x} multi on={extras.has(x)} onClick={() => setExtras((s) => toggle(s, x))}>{x}</Choice>)}
                    {step === 3 && WHEN.map((w) => <Choice key={w} on={when === w} onClick={() => setWhen(w)}>{w}</Choice>)}
                  </div>
                  {step === 4 && (
                    <div className="space-y-5">
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full border-b-2 border-[#cfc7b8] bg-transparent py-2 text-xl placeholder:text-[#b8b0a2] focus:border-[#d4673a] focus:outline-none"
                      />
                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        rows={3}
                        placeholder="Anything else? (optional) e.g. “I run a small bakery and want people to see our menu and order cakes.”"
                        className="w-full resize-none border-b-2 border-[#cfc7b8] bg-transparent py-2 placeholder:text-[#b8b0a2] focus:border-[#d4673a] focus:outline-none"
                      />
                    </div>
                  )}
                </>
              )}

              {done && (
                <div>
                  <p className="wl-hand text-3xl text-[#d4673a]">Lovely, thanks{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}!</p>
                  <h3 className="wl-serif mt-1 text-3xl font-medium">Here’s your brief</h3>
                  <dl className="mt-6 space-y-3 border-y border-[#e3ddd2] py-5 text-[15px]">
                    {[
                      ['What you need', needLabels.join(', ')],
                      ['Your business', kind],
                      ['Must-haves', [...extras].join(', ') || '-'],
                      ['Timing', when],
                    ].map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[120px_1fr] gap-3">
                        <dt className="text-[#8a8378]">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={href} className="mt-7 flex items-center justify-center gap-2 rounded-full bg-[#1d1b18] px-6 py-4 font-medium text-[#fffdf9] transition hover:bg-[#d4673a]">
                    Send it to Malik ✉
                  </a>
                  <p className="mt-3 text-center text-sm text-[#8a8378]">Opens your email app with all of this filled in.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between">
            <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} className={`text-sm text-[#5f5a52] transition hover:text-[#1d1b18] ${step === 0 ? 'invisible' : ''}`}>
              ← Back
            </button>
            {!done && (
              <button
                type="button"
                disabled={!canNext}
                onClick={() => setStep((s) => s + 1)}
                className="rounded-full bg-[#1d1b18] px-6 py-3 text-sm font-medium text-[#fffdf9] transition enabled:hover:bg-[#d4673a] disabled:opacity-30"
              >
                {step === STEPS.length - 1 ? 'See my brief' : step === 2 ? 'Next (or skip)' : 'Next →'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
