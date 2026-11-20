import { useEffect, useState } from 'react';
import { projects, type Project } from '../data/projects';
import { profile } from '../data/profile';
import { Reveal } from '../components/Bits';

/*
 * Web developer portfolio: the client-facing face of the site.
 * Content is drawn only from the CV / LinkedIn / old portfolio data already in src/data.
 */

const WEB = projects.filter((p) => p.category === 'web');
const mail = `mailto:${profile.email}?subject=${encodeURIComponent('Website project')}`;

const STACK: { name: string; items: string[] }[] = [
  { name: 'Front end', items: ['JavaScript', 'Blade templates', 'Tailwind CSS', 'Responsive layouts'] },
  { name: 'Back end', items: ['PHP', 'Laravel', 'REST APIs', 'MySQL'] },
  { name: 'Ship', items: ['Git / GitHub', 'GitHub Pages', 'Linux'] },
];

const SERVICES = [
  {
    t: 'Landing pages',
    d: 'Fast, responsive landing pages for a product, course or business, like the eTech and URIT sites.',
    tags: ['Laravel', 'Blade', 'Tailwind'],
  },
  {
    t: 'Back-end & APIs',
    d: 'APIs, search and admin / user-management features, the work I did as a back-end intern at Etooplay.',
    tags: ['PHP', 'MySQL', 'APIs'],
  },
  {
    t: 'Deploy & hand-over',
    d: 'Version-controlled code on GitHub and a live deployment you can share from day one.',
    tags: ['Git', 'GitHub Pages'],
  },
];

const PROCESS = [
  { n: '01', t: 'Discover', d: 'We talk through what the site needs to do and who it is for.' },
  { n: '02', t: 'Design', d: 'Layout and content structure, agreed before any code.' },
  { n: '03', t: 'Build', d: 'Responsive build with progress you can preview live.' },
  { n: '04', t: 'Launch', d: 'Deployed, tested on phones and desktop, handed over.' },
];

function Typed({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) return;
    const id = window.setTimeout(() => setN(n + 1), 38);
    return () => window.clearTimeout(id);
  }, [n, text]);
  return (
    <span>
      {text.slice(0, n)}
      <span className="ml-0.5 inline-block w-[0.55em] animate-pulse bg-signal/80">&nbsp;</span>
    </span>
  );
}

function Browser({ p }: { p: Project }) {
  const host = p.live ? new URL(p.live).host + new URL(p.live).pathname : 'private · internship work';
  return (
    <div className="overflow-hidden rounded-xl border border-board-line bg-board-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
      <div className="flex items-center gap-2 border-b border-board-line bg-board px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 min-w-0 flex-1 truncate rounded bg-board-2 px-2 py-0.5 font-mono text-[10px] text-silk-mute">{host}</span>
      </div>
      {p.screenshot ? (
        <div className="group relative aspect-[16/10] overflow-hidden">
          <img
            src={p.screenshot}
            alt={`${p.title} screenshot`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top transition-[object-position] duration-[3000ms] ease-in-out group-hover:object-bottom motion-reduce:transition-none"
          />
        </div>
      ) : (
        <div className="grid aspect-[16/10] place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(77,163,255,0.18),transparent_60%)] p-6">
          <pre className="max-w-full overflow-hidden font-mono text-[11px] leading-relaxed text-silk-dim sm:text-xs">
{`GET  /api/search?q=…   200
POST /api/users        201
PUT  /admin/users/:id  200`}
          </pre>
        </div>
      )}
    </div>
  );
}

function CaseStudy({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <Reveal>
      <article className={`grid items-center gap-8 md:grid-cols-2 md:gap-12 ${flip ? 'md:[&>*:first-child]:order-2' : ''}`}>
        <Browser p={p} />
        <div className="min-w-0">
          <p className="font-mono text-xs text-signal">0{i + 1} · {p.year ?? 'project'}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-silk sm:text-3xl">{p.title}</h3>
          <p className="mt-3 text-silk-dim">{p.overview}</p>
          {p.highlights.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-sm text-silk-dim">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-signal">→</span>
                  {h}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-board-line px-2.5 py-0.5 font-mono text-[11px] text-silk-dim">{s}</span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="rounded-full bg-signal px-4 py-2 text-sm font-semibold text-board transition hover:brightness-110">
                Visit live site ↗
              </a>
            )}
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer" className="rounded-full border border-board-line px-4 py-2 text-sm text-silk-dim transition hover:border-signal hover:text-signal">
                Source code
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Head({ k, t, s }: { k: string; t: string; s?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="text-sm font-medium text-signal">{k}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-silk sm:text-4xl">{t}</h2>
      {s && <p className="mt-3 text-silk-dim">{s}</p>}
    </Reveal>
  );
}

export default function WebApp() {
  return (
    <main className="relative overflow-x-clip">
      {/* hero */}
      <section className="relative flex min-h-[92svh] items-center pb-16 pt-28">
        <div className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_70%_10%,rgba(77,163,255,0.16),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(200,140,80,0.10),transparent_50%)]" aria-hidden />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-board-line bg-board-2/60 px-3 py-1 text-xs text-silk-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-ok" /> Available for web projects
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-silk sm:text-6xl">
              Websites that load fast and <span className="text-signal">work everywhere.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-silk-dim">
              I’m {profile.name}, a developer building landing pages and back-end APIs with Laravel, PHP, MySQL, JavaScript and Tailwind CSS.
            </p>
            <p className="mt-4 truncate font-mono text-sm text-silk-mute">
              <span className="text-copper">$</span> <Typed text="php artisan serve --your-next-site" />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-board transition hover:brightness-110">See my work</a>
              <a href={mail} className="rounded-full border border-board-line px-5 py-2.5 text-sm text-silk transition hover:border-signal hover:text-signal">Start a project →</a>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -left-6 top-10 w-[85%] rotate-[-4deg] opacity-70"><Browser p={WEB[1]} /></div>
            <div className="relative ml-auto w-[85%] rotate-[3deg]"><Browser p={WEB[0]} /></div>
          </div>
        </div>
      </section>

      {/* work */}
      <section id="work" className="scroll-mt-20 py-20">
        <div className="wrap">
          <Head k="Selected work" t="Recent projects" s="Live sites you can open right now, plus the back-end work behind a production platform." />
          <div className="space-y-20">
            {WEB.map((p, i) => (
              <CaseStudy key={p.id} p={p} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* services */}
      <section className="border-y border-board-line bg-board-2/40 py-20">
        <div className="wrap">
          <Head k="What I build" t="How I can help" />
          <div className="grid gap-5 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-board-line bg-board p-6 transition hover:-translate-y-1 hover:border-signal/60">
                  <h3 className="text-lg font-semibold text-silk">{s.t}</h3>
                  <p className="mt-2 text-sm text-silk-dim">{s.d}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full bg-board-2 px-2 py-0.5 font-mono text-[10px] text-silk-mute">{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* stack + process */}
      <section className="py-20">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <Head k="Toolbox" t="Stack" />
            <div className="space-y-6">
              {STACK.map((g) => (
                <Reveal key={g.name}>
                  <p className="mb-2 text-sm font-medium text-silk">{g.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((it) => (
                      <span key={it} className="rounded-lg border border-board-line bg-board-2/60 px-3 py-1.5 text-sm text-silk-dim">{it}</span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Head k="Working together" t="Process" />
            <ol className="relative space-y-6 border-l border-board-line pl-6">
              {PROCESS.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.06}>
                  <li className="relative">
                    <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-signal bg-board" />
                    <p className="font-mono text-xs text-signal">{s.n}</p>
                    <p className="text-lg font-semibold text-silk">{s.t}</p>
                    <p className="text-sm text-silk-dim">{s.d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* contact */}
      <section className="pb-20">
        <div className="wrap">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-board-line bg-[linear-gradient(135deg,rgba(77,163,255,0.16),rgba(200,140,80,0.08))] p-8 text-center sm:p-14">
              <h2 className="text-3xl font-semibold tracking-tight text-silk sm:text-4xl">Have a website in mind?</h2>
              <p className="mx-auto mt-3 max-w-lg text-silk-dim">Tell me what you need and I’ll get back to you by email.</p>
              <a href={mail} className="mt-8 inline-block break-all rounded-full bg-signal px-6 py-3 text-sm font-semibold text-board transition hover:brightness-110">
                {profile.email}
              </a>
              <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-silk-dim hover:text-signal">LinkedIn ↗</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-silk-dim hover:text-signal">GitHub ↗</a>
                <a href={profile.cv} target="_blank" rel="noreferrer" className="text-silk-dim hover:text-signal">CV ↗</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-board-line py-8">
        <div className="wrap flex flex-col items-center justify-between gap-2 text-xs text-silk-mute sm:flex-row">
          <p>© 2026 {profile.name}</p>
          <p>Also building firmware: switch to <span className="text-silk-dim">Embedded</span> at the top.</p>
        </div>
      </footer>
    </main>
  );
}
