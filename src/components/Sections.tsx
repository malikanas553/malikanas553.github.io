import { useMemo, useState } from 'react';
import { awards, profile, skills, timeline, type Role } from '../data/profile';
import { projects, type Project } from '../data/projects';
import { Reveal, SectionHead } from './Bits';
import { theme } from '../theme';

/* ---------------- About ---------------- */
export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="wrap grid items-center gap-12 md:grid-cols-[280px_1fr] lg:grid-cols-[340px_1fr]">
        <Reveal className="relative mx-auto w-60 md:w-full">
          {/* photo mounted in a "socket" */}
          <div className="relative aspect-square rounded-full border-2 border-dashed border-copper-dim p-3">
            <div className="h-full w-full overflow-hidden rounded-full border border-copper bg-gradient-to-b from-board-3 to-board-2">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover object-top" />
            </div>
            <span className="absolute -right-2 top-8 rounded border border-copper bg-board px-2 py-0.5 font-mono text-[10px] text-copper">J1</span>
          </div>
        </Reveal>
        <div>
          <SectionHead idx="02" label="about" title="From register to browser." />
          <Reveal delay={0.1}>
            {profile.about.map((p) => (
              <p key={p} className="mb-4 max-w-2xl text-lg leading-relaxed text-silk-dim">{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.2} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="min-w-0 rounded-md border border-board-line bg-board-2 p-3 sm:p-4">
                <p className="font-mono text-base font-bold leading-tight text-signal [overflow-wrap:anywhere] sm:text-xl lg:text-2xl">{s.value}</p>
                <p className="mt-1 text-xs text-silk-mute">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Skills as an interactive pinout ---------------- */
type Pin = { id: string; group: string; name: string };

const PINS: Pin[] = skills.flatMap((g) => g.items.map((name, i) => ({ id: `${g.bus}${i}`, group: g.name, name })));

/** How a skill shows up in project data (stack, overview, highlights). */
const SKILL_MATCH: Record<string, RegExp | 'repo'> = {
  'Embedded C/C++': /embedded c/i,
  PHP: /php|laravel/i,
  'ARM Cortex-M': /cortex|stm32|tm4c/i,
  AVR: /atmega|\bavr\b/i,
  'I²C': /i²c|i2c|\btwi\b/i,
  SPI: /\bspi\b/i,
  CAN: /\bCAN\b/,
  LIN: /\bLIN\b/,
  'Git / GitHub': 'repo',
};
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const projectText = (p: Project) => [p.title, p.overview, ...p.stack, ...p.highlights].join(' ');

function projectsFor(pin: Pin): Project[] {
  if (pin.group === 'Languages') return [];
  const m = SKILL_MATCH[pin.name] ?? new RegExp(`\\b${escape(pin.name)}\\b`, 'i');
  return projects.filter((p) => (m === 'repo' ? !!p.repo : m.test(projectText(p))));
}

function PinRow({ pin, side, active, onPick }: { pin: Pin; side: 'left' | 'right'; active: boolean; onPick: () => void }) {
  const stub = (
    <span
      className={`h-[3px] w-10 shrink-0 transition-colors ${active ? 'bg-signal shadow-[0_0_10px_rgba(77,163,255,0.8)]' : 'bg-copper-dim group-hover:bg-copper'}`}
      aria-hidden
    />
  );
  return (
    <button
      onClick={onPick}
      onMouseEnter={onPick}
      onFocus={onPick}
      aria-pressed={active}
      className={`group flex h-8 w-full items-center gap-3 font-mono text-[13px] ${side === 'left' ? 'justify-end text-right' : 'justify-start text-left'}`}
    >
      {side === 'right' && stub}
      {side === 'right' && <span className="w-9 text-[10px] text-silk-mute">{pin.id}</span>}
      <span className={`transition-colors ${active ? 'text-signal' : 'text-silk-dim group-hover:text-silk'}`}>{pin.name}</span>
      {side === 'left' && <span className="w-9 text-[10px] text-silk-mute">{pin.id}</span>}
      {side === 'left' && stub}
    </button>
  );
}

export function Pinout() {
  const [activeId, setActiveId] = useState(PINS[0].id);
  const active = PINS.find((p) => p.id === activeId) ?? PINS[0];
  const lit = useMemo(() => new Set(projectsFor(active).map((p) => p.id)), [active]);
  const half = Math.ceil(PINS.length / 2);
  const left = PINS.slice(0, half);
  const right = PINS.slice(half);
  const note =
    active.group === 'Languages'
      ? 'spoken language'
      : lit.size === 0
        ? 'listed on my CV · not in a public project yet'
        : `drives ${lit.size} project${lit.size > 1 ? 's' : ''}`;

  return (
    <section id="skills" className="scroll-mt-20 py-24">
      <div className="wrap">
        <SectionHead idx="03" label="pinout" title="Pin configuration" sub="Every pin is a skill. Hover or tap one to see which projects it drives." />

        {/* desktop: a real chip with pins on both sides */}
        <Reveal className="hidden lg:grid lg:grid-cols-[1fr_240px_1fr] lg:items-stretch">
          <div className="flex flex-col justify-center py-6">
            {left.map((p) => <PinRow key={p.id} pin={p} side="left" active={p.id === activeId} onPick={() => setActiveId(p.id)} />)}
          </div>
          <div className="relative flex flex-col items-center justify-center rounded-md border border-[#2a3866] bg-[#0d1222] px-6 text-center shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]">
            <span className="absolute left-1/2 top-0 h-3 w-8 -translate-x-1/2 rounded-b-full border border-t-0 border-[#2a3866] bg-board" aria-hidden />
            <span className="absolute left-4 top-4 h-2.5 w-2.5 rounded-full bg-[#2a3866]" aria-hidden />
            <p className="font-mono text-2xl font-bold text-silk">MB-2026</p>
            <p className="mt-1 font-mono text-[10px] text-silk-mute">TOP VIEW</p>
            <div className="mt-8 rounded border border-signal/40 bg-board/60 px-3 py-2">
              <p className="font-mono text-xs text-silk-mute">{active.id} · {active.group}</p>
              <p className="mt-1 font-mono text-sm text-signal">{active.name}</p>
            </div>
          </div>
          <div className="flex flex-col justify-center py-6">
            {right.map((p) => <PinRow key={p.id} pin={p} side="right" active={p.id === activeId} onPick={() => setActiveId(p.id)} />)}
          </div>
        </Reveal>

        {/* phones / tablets: pins grouped by port */}
        <Reveal className="space-y-4 lg:hidden">
          {skills.map((g) => (
            <div key={g.bus}>
              <p className="mb-2 font-mono text-xs text-copper">
                {g.bus} <span className="text-silk-mute">· {g.name}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PINS.filter((p) => p.group === g.name).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveId(p.id)}
                    aria-pressed={p.id === activeId}
                    className={`rounded border px-2.5 py-1.5 font-mono text-xs transition ${
                      p.id === activeId ? 'border-signal bg-signal/15 text-signal' : 'border-board-line bg-board-2 text-silk-dim'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </Reveal>

        {/* the projects this pin is wired to */}
        <div className="mt-10">
          <p className="mb-3 font-mono text-xs text-silk-mute">
            <span className="text-signal">{active.id}</span> {active.name} → {note}
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => {
              const on = lit.has(p.id);
              return (
                <li
                  key={p.id}
                  className={`flex items-center gap-3 rounded border px-3 py-2 text-sm transition duration-300 ${
                    on ? 'border-signal/70 bg-signal/10 text-silk shadow-[0_0_18px_rgba(77,163,255,0.15)]' : 'border-board-line bg-board-2 text-silk-mute opacity-40'
                  }`}
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${on ? 'bg-signal' : 'bg-board-line'}`} />
                  <span className="w-8 shrink-0 font-mono text-copper">{p.ref}</span>
                  <span className="truncate">{p.title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience on a real logic analyzer ---------------- */
const CH: Record<Role['kind'], { name: string; color: string }> = {
  work: { name: 'CH0 WORK', color: theme.signal },
  edu: { name: 'CH1 EDU', color: theme.copper },
  lead: { name: 'CH2 LEAD', color: theme.lead },
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const nowMonth = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
};
const parseMonth = (t: string) => {
  if (/present/i.test(t)) return nowMonth();
  const [m, y] = t.trim().split(/\s+/);
  return Number(y) * 12 + MONTHS.indexOf(m.slice(0, 3));
};
/** "Sep 2023 – May 2026" -> [start, end) in months; a single month lasts one month. */
const parseRange = (s: string): [number, number] => {
  const [a, b] = s.split('–');
  const start = parseMonth(a);
  return [start, (b ? parseMonth(b) : start) + 1];
};
const fmt = (m: number) => `${MONTHS[m % 12]} ${Math.floor(m / 12)}`;

type Span = { role: Role; start: number; end: number; lane: number };

function useSpans() {
  return useMemo(() => {
    const spans: Span[] = timeline.map((role) => {
      const [start, end] = parseRange(role.date);
      return { role, start, end, lane: 0 };
    });
    // overlapping roles on the same channel get their own lane (CH2, CH2.1, ...)
    (Object.keys(CH) as Role['kind'][]).forEach((kind) => {
      const lanes: number[] = [];
      spans
        .filter((s) => s.role.kind === kind)
        .sort((a, b) => a.start - b.start)
        .forEach((s) => {
          let lane = lanes.findIndex((endAt) => endAt <= s.start);
          if (lane === -1) lane = lanes.length;
          lanes[lane] = s.end;
          s.lane = lane;
        });
    });
    const min = Math.min(...spans.map((s) => s.start));
    const max = Math.max(...spans.map((s) => s.end));
    return { spans, min, max };
  }, []);
}

export function WaveTimeline() {
  const { spans, min, max } = useSpans();
  const ordered = useMemo(() => [...spans].sort((a, b) => b.start - a.start), [spans]);
  const [sel, setSel] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const cur = ordered[sel];
  const pct = (m: number) => ((m - min) / (max - min)) * 100;

  const rows = (Object.keys(CH) as Role['kind'][]).flatMap((kind) => {
    const lanes = Math.max(...spans.filter((s) => s.role.kind === kind).map((s) => s.lane)) + 1;
    return Array.from({ length: lanes }, (_, lane) => ({ kind, lane }));
  });
  const years: number[] = [];
  for (let y = Math.ceil(min / 12); y * 12 < max; y++) years.push(y);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHover(min + ((e.clientX - r.left) / r.width) * (max - min));
  };

  return (
    <section id="timeline" className="scroll-mt-20 py-24">
      <div className="wrap">
        <SectionHead idx="04" label="logic analyzer" title="Experience & education" sub="Each pulse is a role, as long as it actually lasted. Tap one to read it." />

        <Reveal className="overflow-hidden rounded-md border border-board-line bg-terminal">
          <div className="flex items-center justify-between border-b border-board-line bg-board-2 px-4 py-2 font-mono text-[11px] text-silk-mute">
            <span>capture · {fmt(min)} → now</span>
            <span className="hidden sm:inline">{hover !== null ? `cursor ${fmt(Math.floor(hover))}` : 'hover to measure'}</span>
          </div>

          <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[96px_1fr]">
            {/* year ruler */}
            <div />
            <div className="relative h-7 border-b border-board-line/60">
              {years.map((y) => (
                <span key={y} className="absolute top-1.5 -translate-x-1/2 font-mono text-[10px] text-silk-mute" style={{ left: `${pct(y * 12)}%` }}>
                  <span className="hidden sm:inline">{y}</span>
                  <span className="sm:hidden">'{String(y).slice(2)}</span>
                </span>
              ))}
            </div>

            {/* channel labels */}
            <div className="border-r border-board-line/60">
              {rows.map(({ kind, lane }) => (
                <div key={kind + lane} className="flex h-12 items-center px-2 font-mono text-[10px] sm:px-3 sm:text-[11px]" style={{ color: CH[kind].color }}>
                  {CH[kind].name.split(' ')[0]}
                  {lane > 0 ? `.${lane}` : ''}
                  <span className="ml-1 hidden text-silk-mute sm:inline">{lane === 0 ? CH[kind].name.split(' ')[1] : ''}</span>
                </div>
              ))}
            </div>

            {/* traces */}
            <div className="relative" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
              {years.map((y) => (
                <span key={y} className="pointer-events-none absolute inset-y-0 w-px bg-board-line/40" style={{ left: `${pct(y * 12)}%` }} />
              ))}
              {rows.map(({ kind, lane }) => (
                <div key={kind + lane} className="relative h-12 border-b border-dashed border-board-line/40">
                  {/* low level */}
                  <span className="absolute inset-x-0 bottom-2 h-px opacity-50" style={{ background: CH[kind].color }} />
                  {spans
                    .filter((s) => s.role.kind === kind && s.lane === lane)
                    .map((s) => {
                      const i = ordered.indexOf(s);
                      const on = i === sel;
                      const c = CH[kind].color;
                      return (
                        <button
                          key={s.role.title + s.role.org}
                          onClick={() => setSel(i)}
                          aria-pressed={on}
                          aria-label={`${s.role.title}, ${s.role.org}, ${s.role.date}`}
                          className="absolute bottom-2 h-7 min-w-[6px] border-2 border-b-0 transition"
                          style={{
                            left: `${pct(s.start)}%`,
                            width: `${pct(s.end) - pct(s.start)}%`,
                            borderColor: c,
                            background: on ? `${c}59` : `${c}1f`,
                            boxShadow: on ? `0 0 14px ${c}99` : undefined,
                          }}
                        />
                      );
                    })}
                </div>
              ))}
              {/* selected cursor */}
              <span className="pointer-events-none absolute inset-y-0 w-px bg-silk/70" style={{ left: `${pct(cur.start)}%` }} />
              {hover !== null && <span className="pointer-events-none absolute inset-y-0 w-px border-l border-dashed border-silk-mute" style={{ left: `${pct(hover)}%` }} />}
            </div>
          </div>

          {/* readout for the selected pulse */}
          <div className="border-t border-board-line p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px]" style={{ color: CH[cur.role.kind].color }}>
                  {CH[cur.role.kind].name} · {cur.role.date}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-silk">{cur.role.title}</h3>
                <p className="text-sm text-copper-bright">{cur.role.org}</p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button onClick={() => setSel((sel + 1) % ordered.length)} className="grid h-10 w-10 place-items-center rounded border border-board-line font-mono text-silk-dim hover:border-signal hover:text-signal" aria-label="Earlier role">
                  ◀
                </button>
                <button onClick={() => setSel((sel - 1 + ordered.length) % ordered.length)} className="grid h-10 w-10 place-items-center rounded border border-board-line font-mono text-silk-dim hover:border-signal hover:text-signal" aria-label="Later role">
                  ▶
                </button>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-silk-dim">
              {cur.role.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-silk-mute">›</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <p className="silk-label mb-4">self-test results</p>
          <ul className="overflow-hidden rounded-md border border-board-line bg-terminal font-mono text-sm">
            {awards.map((a) => (
              <li key={a.date + a.title} className="flex flex-col gap-1 border-b border-board-line/60 px-4 py-3 last:border-0 sm:flex-row sm:items-center sm:gap-4">
                <span className="text-signal">[PASS]</span>
                <span className="text-silk-mute sm:w-24">{a.date}</span>
                <span className="text-silk">{a.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Contact as a serial terminal ---------------- */
export function TerminalContact() {
  const rows = [
    { cmd: 'contact --email', out: profile.email, href: `mailto:${profile.email}` },
    { cmd: 'contact --linkedin', out: 'linkedin.com/in/malik-babiker', href: profile.linkedin },
    { cmd: 'contact --github', out: 'github.com/malikanas553', href: profile.github },
    { cmd: 'cat cv.pdf', out: 'open résumé', href: profile.cv },
  ];
  return (
    <section id="contact" className="scroll-mt-20 py-24">
      <div className="wrap">
        <SectionHead idx="05" label="uart0 @ 115200" title="Let's build something." sub="Hiring for embedded software or firmware? My inbox is open." />
        <Reveal className="overflow-hidden rounded-lg border border-board-line bg-terminal shadow-[0_0_60px_rgba(77,163,255,0.08)]">
          <div className="flex items-center gap-2 border-b border-board-line bg-board-2 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-alarm/80" />
            <span className="h-3 w-3 rounded-full bg-copper/80" />
            <span className="h-3 w-3 rounded-full bg-signal/80" />
            <span className="ml-3 font-mono text-xs text-silk-mute">/dev/ttyMALIK0</span>
          </div>
          <div className="space-y-4 p-5 font-mono text-sm sm:p-8 sm:text-base">
            {rows.map((r) => (
              <div key={r.cmd}>
                <p className="text-silk-mute">
                  <span className="text-signal">malik@board</span>:<span className="text-copper">~</span>$ {r.cmd}
                </p>
                <a href={r.href} target={r.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="break-all text-silk underline decoration-board-line underline-offset-4 transition hover:text-signal hover:decoration-signal">
                  → {r.out}
                </a>
              </div>
            ))}
            <p className="text-silk-mute">
              <span className="text-signal">malik@board</span>:<span className="text-copper">~</span>$ <span className="blink inline-block h-4 w-2 translate-y-0.5 bg-signal" />
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
