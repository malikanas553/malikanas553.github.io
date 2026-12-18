import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { SITES, framesFor, type Site, type View } from './tour';
import { focus, wrap } from './kit';

const pill = (on: boolean) =>
  `min-h-[44px] rounded-full border px-5 text-[15px] font-semibold transition ${focus} ${
    on ? 'border-[#141210] bg-[#141210] text-white' : 'border-[#d8cfbf] bg-white text-[#141210] hover:border-[#141210]'
  }`;

/** Scroll a same-origin frame to a section; falls back to the URL hash when cross-origin. */
function scrollFrame(f: HTMLIFrameElement | null, site: Site, target: string) {
  if (!f) return;
  try {
    const d = f.contentDocument;
    if (d) {
      if (target === 'top') f.contentWindow?.scrollTo({ top: 0, behavior: 'smooth' });
      else d.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  } catch {
    /* cross-origin */
  }
  if (target.startsWith('#')) f.src = site.url + target;
}

/** A live site rendered at `width` CSS px and scaled to fit its frame; screenshot until it loads. */
function Live({ site, width, frameRef, onScrolled }: { site: Site; width: number; frameRef: (f: HTMLIFrameElement | null) => void; onScrolled: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setK(el.clientWidth / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  useEffect(() => setOk(false), [site.id]);
  return (
    <div ref={box} className="relative h-full w-full overflow-hidden bg-white">
      <img src={site.img} alt="" className={`absolute inset-0 h-full w-full object-cover object-left-top transition-opacity ${ok ? 'opacity-0' : ''}`} />
      {k > 0 && (
        <iframe
          key={site.id}
          ref={frameRef}
          src={site.url}
          title={`${site.name}, live website`}
          className={`absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${ok ? 'opacity-100' : 'opacity-0'}`}
          style={{ width, height: `${100 / k}%`, transform: `scale(${k})` }}
          onLoad={(e) => {
            setOk(true);
            try {
              e.currentTarget.contentWindow?.addEventListener('scroll', onScrolled, { once: true });
            } catch {
              /* cross-origin: the hint fades on a timer instead */
            }
          }}
        />
      )}
    </div>
  );
}

function Marker({ n, on, x, y }: { n: number; on: boolean; x: number; y: number }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-bold text-white shadow-lg transition-all duration-300 ${
        on ? 'h-10 w-10 bg-[#b4471f] text-base ring-8 ring-[#b4471f]/25 motion-safe:animate-pulse' : 'h-6 w-6 bg-[#8d8578] text-xs'
      }`}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {n}
    </span>
  );
}

/** "Don't take my word for it. Use them." The real sites, live, in a laptop and a phone, with a guided tour. */
export function DeviceLab() {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { once: true, margin: '300px 0px' });
  const [si, setSi] = useState(0);
  const [view, setView] = useState<View>('both');
  const [stop, setStop] = useState<number | null>(null);
  const [hint, setHint] = useState(true);
  const [mobile, setMobile] = useState(false);
  const lap = useRef<HTMLIFrameElement | null>(null);
  const ph = useRef<HTMLIFrameElement | null>(null);
  const site = SITES[si];
  const f = framesFor(view, mobile);

  useEffect(() => {
    const mq = matchMedia('(max-width: 767px)');
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  useEffect(() => {
    if (!near) return;
    const t = setTimeout(() => setHint(false), 9000);
    return () => clearTimeout(t);
  }, [near]);

  const pick = (i: number) => {
    const on = stop === i ? null : i;
    setStop(on);
    if (on === null) return;
    const s = site.stops[on];
    if (s.view && !mobile) setView(s.view);
    // give a newly mounted frame a moment before scrolling it
    setTimeout(() => {
      scrollFrame(lap.current, site, s.target);
      scrollFrame(ph.current, site, s.target);
    }, s.view ? 400 : 0);
  };
  const hide = () => setHint(false);
  const marks = (
    <>
      {site.stops.map((s, i) => (
        <Marker key={i} n={i + 1} on={stop === i} x={s.mark.x} y={s.mark.y} />
      ))}
    </>
  );

  return (
    <section ref={ref} id="work" className="scroll-mt-4 py-24 sm:py-32">
      <div className={wrap}>
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6e665c]">Selected work</p>
        <h2 className="mt-4 max-w-4xl text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          Don’t take my word for it. Use them.
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {SITES.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={i === si} onClick={() => { setSi(i); setStop(null); }} className={pill(i === si)}>
              {s.n} · {s.name}
            </button>
          ))}
          <span className="mx-2 hidden h-6 w-px bg-[#d8cfbf] md:block" />
          {!mobile &&
            (['laptop', 'phone', 'both'] as View[]).map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`${pill(view === v)} capitalize`}>
                {v}
              </button>
            ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px] lg:items-start">
          {/* devices: kept shorter than the screen so the page can always scroll past them */}
          <div className="relative mx-auto flex w-full items-end justify-center pb-4 md:min-h-[440px]">
            {near && f.laptop && (
              <div className={`relative w-full transition-all ${f.phone ? 'max-w-[680px] md:mr-[90px]' : 'max-w-[780px]'}`}>
                <div className="rounded-t-[14px] bg-[#1d1b19] p-[1.6%]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[4px]">
                    <Live site={site} width={1280} frameRef={(x) => (lap.current = x)} onScrolled={hide} />
                    {marks}
                  </div>
                </div>
                <div className="mx-[-5%] h-3.5 rounded-b-[14px] bg-gradient-to-b from-[#cfc6b6] to-[#a99f8e]" />
              </div>
            )}
            {near && f.phone && (
              <div
                className={`${f.laptop ? 'absolute bottom-0 right-0 w-[24%] min-w-[150px] max-w-[200px]' : 'relative w-[min(300px,78vw)]'} rounded-[34px] bg-[#1d1b19] p-[8px] shadow-[0_24px_60px_rgba(20,18,16,0.3)]`}
              >
                <div className="relative aspect-[9/19.5] overflow-hidden rounded-[27px]">
                  <Live site={site} width={390} frameRef={(x) => (ph.current = x)} onScrolled={hide} />
                  {!f.laptop && marks}
                </div>
              </div>
            )}
            {!near && <div className="aspect-[16/10] w-full max-w-[780px] rounded-[14px] bg-[#e9e1d3]" />}
            <p
              className={`pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-[#141210] px-3 py-1 text-xs font-semibold text-white transition-opacity duration-500 ${hint ? 'opacity-100' : 'opacity-0'}`}
              aria-hidden
            >
              scroll inside ↓
            </p>
          </div>

          <div>
            <ol className="border-t border-[#e8e0d2]">
              {site.stops.map((s, i) => {
                const on = stop === i;
                return (
                  <li key={s.title} className="border-b border-[#e8e0d2]">
                    <button type="button" aria-expanded={on} onClick={() => pick(i)} className={`flex min-h-[56px] w-full items-center gap-4 py-3 text-left ${focus}`}>
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold text-white transition ${on ? 'bg-[#b4471f]' : 'bg-[#8d8578]'}`}>{i + 1}</span>
                      <span className="text-lg font-semibold tracking-[-0.01em]">{s.title}</span>
                    </button>
                    {on && <p className="pb-4 pl-12 text-[#6e665c]">{s.text}</p>}
                  </li>
                );
              })}
            </ol>
            <a href={site.url} target="_blank" rel="noreferrer" className={`mt-6 inline-flex min-h-[48px] items-center rounded-full bg-[#b4471f] px-6 font-semibold text-white transition hover:bg-[#141210] ${focus}`}>
              Open full website ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
