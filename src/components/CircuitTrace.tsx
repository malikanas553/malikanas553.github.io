import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';

type Geo = { d: string; w: number; h: number; total: number; pads: { x: number; y: number; at: number }[] };

/**
 * One copper trace running down the page beside the sections. It connects a pad at every
 * element marked `data-trace-anchor` (the section labels) and draws itself as you scroll,
 * with a signal dot riding the tip. Pads light up once the signal has reached them.
 */
export function CircuitTrace({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const live = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [progress, setProgress] = useState(0);

  const measure = useCallback(() => {
    const el = box.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    const wrap = el.querySelector('.wrap') as HTMLElement | null;
    const contentLeft = wrap ? wrap.getBoundingClientRect().left - b.left + parseFloat(getComputedStyle(wrap).paddingLeft) : 16;
    const x = Math.max(6, contentLeft - 32); // in the gutter, or hugging the edge on phones
    const stub = Math.max(4, contentLeft - 8);
    const anchors = Array.from(el.querySelectorAll('[data-trace-anchor]')) as HTMLElement[];
    let d = `M ${x} 0`;
    let len = 0;
    let y0 = 0;
    const pads: Geo['pads'] = [];
    // layout position (offsetTop chain), so reveal animations' transforms don't shift the pads
    const relTop = (n: HTMLElement) => {
      let t = 0;
      let cur: HTMLElement | null = n;
      while (cur && cur !== el) {
        t += cur.offsetTop;
        cur = cur.offsetParent as HTMLElement | null;
      }
      return t;
    };
    anchors.forEach((a) => {
      const y = relTop(a) + a.offsetHeight / 2;
      len += y - y0;
      d += ` V ${y} H ${stub} H ${x}`;
      pads.push({ x: stub, y, at: len + (stub - x) });
      len += 2 * (stub - x);
      y0 = y;
    });
    d += ` V ${b.height}`;
    len += b.height - y0;
    setGeo({ d, w: b.width, h: b.height, total: len, pads });
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (box.current) ro.observe(box.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  const { scrollYProgress } = useScroll({ target: box, offset: ['start 70%', 'end 70%'] });
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const p = reduced ? 1 : v;
    setProgress(p);
    const path = live.current;
    if (!path || !geo) return;
    const L = path.getTotalLength();
    path.style.strokeDashoffset = String(L * (1 - p));
    const pt = path.getPointAtLength(L * p);
    dot.current?.setAttribute('cx', String(pt.x));
    dot.current?.setAttribute('cy', String(pt.y));
  });

  // keep the drawn length right after a re-measure
  useEffect(() => {
    const path = live.current;
    if (!path || !geo) return;
    const L = path.getTotalLength();
    path.style.strokeDasharray = String(L);
    path.style.strokeDashoffset = String(L * (1 - (reduced ? 1 : scrollYProgress.get())));
  }, [geo, reduced, scrollYProgress]);

  const reached = geo ? progress * geo.total : 0;

  return (
    <div ref={box} className="relative">
      {children}
      {geo && (
        <svg className="pointer-events-none absolute left-0 top-0" width={geo.w} height={geo.h} aria-hidden>
          <path d={geo.d} fill="none" stroke="#8f6c2c" strokeOpacity="0.35" strokeWidth="2" />
          <path ref={live} d={geo.d} fill="none" stroke="#e3b04b" strokeWidth="2" />
          {geo.pads.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="4"
              fill={reached >= p.at ? '#4da3ff' : '#0a0e1a'}
              stroke={reached >= p.at ? '#4da3ff' : '#8f6c2c'}
              strokeWidth="2"
              style={{ transition: 'fill .3s, stroke .3s', filter: reached >= p.at ? 'drop-shadow(0 0 4px #4da3ff)' : undefined }}
            />
          ))}
          {!reduced && <circle ref={dot} r="3.5" cx={-10} cy={-10} fill="#4da3ff" style={{ filter: 'drop-shadow(0 0 6px #4da3ff)' }} />}
        </svg>
      )}
    </div>
  );
}
