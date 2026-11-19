import { useRef } from 'react';
import { projects, type Project } from '../data/projects';
import { Reveal, SectionHead } from './Bits';

/** Sprocket holes along a strip of component tape. */
function Sprockets() {
  return (
    <div
      className="h-5 w-full"
      aria-hidden
      style={{
        backgroundImage: 'radial-gradient(circle, #05070d 0 4px, transparent 4.5px)',
        backgroundSize: '28px 20px',
        backgroundPosition: '14px 50%',
      }}
    />
  );
}

function Pocket({ p, onInspect }: { p: Project; onInspect: (p: Project) => void }) {
  const web = p.category === 'web';
  const action = web ? (p.live ? 'open on the 3D screen' : 'see on the 3D desk') : 'inspect on the board';
  return (
    <li className="flex w-[270px] shrink-0 snap-start flex-col rounded-md border border-board-line bg-board-2 p-3 sm:w-[300px]">
      {/* the "part" sitting in its pocket */}
      <div className="relative aspect-[16/10] overflow-hidden rounded border border-board-line bg-board">
        {p.image || p.screenshot ? (
          <img src={p.image ?? p.screenshot} alt="" loading="lazy" className="h-full w-full object-cover opacity-80" />
        ) : p.architecture ? (
          <div className="flex h-full flex-wrap content-center items-center justify-center gap-1 p-3">
            {p.architecture.map((b, i, a) => (
              <span key={b.label} className="flex items-center gap-1 font-mono text-[10px]">
                <span className="rounded-sm border border-copper-dim px-1.5 py-0.5 text-copper">{b.label}</span>
                {i < a.length - 1 && <span className="text-signal">→</span>}
              </span>
            ))}
          </div>
        ) : (
          <div className="grid h-full place-items-center">
            <span className="rounded border border-[#2a3866] bg-[#0d1222] px-4 py-3 font-mono text-lg font-bold text-silk">{p.ref}</span>
          </div>
        )}
        <span className="absolute left-2 top-2 rounded bg-board/85 px-1.5 py-0.5 font-mono text-[10px] text-copper">{p.ref}</span>
        <span className="absolute right-2 top-2 rounded bg-board/85 px-1.5 py-0.5 font-mono text-[10px] text-silk-mute">{web ? 'WEB' : 'EMBEDDED'}</span>
      </div>
      <h3 className="mt-3 text-base font-semibold leading-snug text-silk">{p.title}</h3>
      {p.year && <p className="font-mono text-[11px] text-silk-mute">{p.year}</p>}
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-silk-dim">{p.short}</p>
      <div className="mt-3 flex flex-wrap gap-1">
        {p.stack.slice(0, 4).map((s) => <span key={s} className="tag">{s}</span>)}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={() => onInspect(p)} className="pad-solid px-3 py-1 text-xs">{action}</button>
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noreferrer" className="pad px-3 py-1 text-xs">GitHub ↗</a>
        )}
      </div>
    </li>
  );
}

/** Every project on a strip of pick-and-place component tape that scrolls sideways. */
export function ProjectReel({ onInspect }: { onInspect: (p: Project) => void }) {
  const reel = useRef<HTMLUListElement>(null);
  const nudge = (dir: number) => reel.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <div className="wrap">
        <div className="flex items-end justify-between gap-4">
          <SectionHead idx="01" label="pick & place" title="Projects, on tape" sub="Every part on the reel is a project. Scroll it sideways, then send one to the board or the screen." />
          <div className="mb-10 hidden shrink-0 gap-1 sm:flex">
            <button onClick={() => nudge(-1)} className="grid h-10 w-10 place-items-center rounded border border-board-line font-mono text-silk-dim hover:border-signal hover:text-signal" aria-label="Scroll reel left">◀</button>
            <button onClick={() => nudge(1)} className="grid h-10 w-10 place-items-center rounded border border-board-line font-mono text-silk-dim hover:border-signal hover:text-signal" aria-label="Scroll reel right">▶</button>
          </div>
        </div>
        <Reveal className="overflow-hidden rounded-md border border-board-line bg-[#141a2b]">
          <Sprockets />
          <ul ref={reel} className="reel flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 py-1" aria-label="Projects">
            {projects.map((p) => <Pocket key={p.id} p={p} onInspect={onInspect} />)}
          </ul>
          <Sprockets />
        </Reveal>
        <p className="mt-3 font-mono text-[11px] text-silk-mute">reel · {projects.length} parts · {projects.filter((p) => p.category === 'embedded').length} embedded · {projects.filter((p) => p.category === 'web').length} web</p>
      </div>
    </section>
  );
}
