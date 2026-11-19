import { awards, profile, skills, timeline, type Role } from '../data/profile';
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

/* ---------------- Skills as a datasheet pin table ---------------- */
export function Datasheet() {
  return (
    <section id="skills" className="scroll-mt-20 py-24">
      <div className="wrap">
        <SectionHead idx="03" label="datasheet" title="Pin configuration" sub="What's wired up and ready to use. Each port is a group of skills I use in real projects." />
        <Reveal className="overflow-hidden rounded-md border border-board-line bg-board-2">
          <div className="flex items-center justify-between border-b border-board-line bg-board-3/60 px-4 py-3 font-mono text-xs text-silk-mute sm:px-6">
            <span>MB-2026 · Table 1. Port functions</span>
            <span className="hidden sm:inline">Rev 2026.11</span>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="hidden font-mono text-[11px] uppercase tracking-wider text-silk-mute sm:table-header-group">
              <tr className="border-b border-board-line">
                <th className="px-6 py-3 font-normal">Port</th>
                <th className="px-6 py-3 font-normal">Function</th>
                <th className="px-6 py-3 font-normal">Signals</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((g) => (
                <tr key={g.bus} className="flex flex-col gap-2 border-b border-board-line/60 px-4 py-4 transition last:border-0 hover:bg-board-3/40 sm:table-row sm:px-0">
                  <td className="font-mono text-copper sm:w-20 sm:px-6 sm:py-4">
                    {g.bus}
                    <span className="ml-3 text-silk sm:hidden">{g.name}</span>
                  </td>
                  <td className="hidden font-medium text-silk sm:table-cell sm:w-48 sm:px-6 sm:py-4">{g.name}</td>
                  <td className="sm:px-6 sm:py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {g.items.map((i) => (
                        <span key={i} className="tag text-silk-dim">{i}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Experience as logic-analyzer channels ---------------- */
const CH: Record<Role['kind'], { name: string; color: string }> = {
  work: { name: 'CH0 WORK', color: theme.signal },
  edu: { name: 'CH1 EDU', color: theme.copper },
  lead: { name: 'CH2 LEAD', color: theme.lead },
};

function Pulse({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 24" className="h-6 w-28 shrink-0" aria-hidden>
      <path d="M0 20 H22 V4 H98 V20 H120" fill="none" stroke={color} strokeWidth="2" />
      <path d="M0 20 H22 V4 H98 V20 H120" fill="none" stroke={color} strokeWidth="2" opacity="0.35" className="trace-flow" />
    </svg>
  );
}

export function WaveTimeline() {
  return (
    <section id="timeline" className="scroll-mt-20 py-24">
      <div className="wrap">
        <SectionHead idx="04" label="logic analyzer" title="Experience & education" sub="Captured on three channels: work, education and leadership." />
        <div className="mb-6 flex flex-wrap gap-4 font-mono text-[11px]">
          {Object.values(CH).map((c) => (
            <span key={c.name} className="flex items-center gap-2 text-silk-mute">
              <span className="h-2 w-2 rounded-full" style={{ background: c.color }} /> {c.name}
            </span>
          ))}
        </div>
        <ol className="relative border-l border-board-line">
          {timeline.map((r, i) => (
            <Reveal key={r.title + r.org} delay={i * 0.04}>
              <li className="relative mb-6 ml-6 rounded-md border border-board-line bg-board-2 p-5 transition hover:border-board-3 sm:p-6">
                <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-board" style={{ background: CH[r.kind].color }} />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px]" style={{ color: CH[r.kind].color }}>
                      {CH[r.kind].name} · {r.date}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-silk">{r.title}</h3>
                    <p className="text-sm text-copper-bright">{r.org}</p>
                  </div>
                  <Pulse color={CH[r.kind].color} />
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-silk-dim">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="text-silk-mute">›</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>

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
