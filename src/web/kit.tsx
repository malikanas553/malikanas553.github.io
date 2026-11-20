import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import type React from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

/** Projects shown on the web side: only the live sites. */
export const LIVE = projects.filter((p) => p.category === 'web' && p.live);

export const mailto = (subject: string, body = '') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade + rise on first view. */
export function Reveal({ children, delay = 0, className = '', y = 22 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Headline whose lines slide up from behind a mask. */
export function RiseText({ lines, className = '', delay = 0, as = 'h2' }: { lines: ReactNode[]; className?: string; delay?: number; as?: 'h1' | 'h2' }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hide" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={{ hide: { y: '105%' }, show: { y: 0, transition: { duration: 0.85, delay: delay + i * 0.09, ease } } }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Small section kicker: number + label, with a short rule. */
export function Kicker({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-sm font-medium text-[#d4673a]">
      <span className="wl-serif italic">{n}</span>
      <span className="h-px w-8 bg-[#d4673a]/50" />
      <span className="uppercase tracking-[0.14em]">{children}</span>
    </p>
  );
}

/** SVG path that draws itself once `on` turns true (CSS dash animation; works on any path). */
export function DrawPath({ d, on, delay = 0, duration = 0.9, ...rest }: { d: string; on: boolean; delay?: number; duration?: number } & React.SVGProps<SVGPathElement>) {
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray="1"
      style={{ strokeDashoffset: on ? 0 : 1, transition: `stroke-dashoffset ${duration}s ease-in-out ${delay}s` }}
      {...rest}
    />
  );
}

/** Hand-drawn underline that draws itself under a word. */
export function Scribble({ children, color = '#d4673a' }: { children: ReactNode; color?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: '-40px' });
  return (
    <span ref={ref} className="relative inline-block whitespace-nowrap">
      {children}
      <svg className="pointer-events-none absolute -bottom-[0.18em] left-0 h-[0.35em] w-full overflow-visible" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden>
        <DrawPath d="M3 14 C 40 6, 90 4, 130 9 S 185 13, 197 7" on={seen} delay={0.5} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/** Loose hand-drawn arrow; `d` lets each use bend differently. */
export function Arrow({ className = '', d = 'M5 8 C 30 40, 70 50, 95 30', head = 'M84 22 L96 30 L86 41' }: { className?: string; d?: string; head?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true });
  return (
    <svg ref={ref} viewBox="0 0 100 60" className={`overflow-visible ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <DrawPath d={d} on={seen} delay={0.3} duration={0.8} />
      <DrawPath d={head} on={seen} delay={1.05} duration={0.3} />
    </svg>
  );
}

/** Teaser line at the end of a section that nudges the visitor onwards. */
export function NextUp({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Reveal className="mt-16 flex justify-center">
      <a href={href} className="group inline-flex items-center gap-3 text-[#5f5a52] transition hover:text-[#1d1b18]">
        <span className="wl-hand text-2xl">{children}</span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-[#d9d2c5] transition group-hover:translate-y-1 group-hover:border-[#d4673a] group-hover:text-[#d4673a]">↓</span>
      </a>
    </Reveal>
  );
}

export const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8';
export const btnPrimary =
  'inline-flex items-center gap-2 rounded-full bg-[#1d1b18] px-6 py-3.5 text-sm font-medium text-[#fffdf9] transition hover:-translate-y-0.5 hover:bg-[#d4673a]';
export const btnGhost =
  'inline-flex items-center gap-2 rounded-full border border-[#cfc7b8] px-6 py-3.5 text-sm font-medium text-[#1d1b18] transition hover:-translate-y-0.5 hover:border-[#1d1b18]';
