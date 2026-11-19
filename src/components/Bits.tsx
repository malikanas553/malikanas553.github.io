import { motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { profile } from '../data/profile';

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ idx, label, title, sub }: { idx: string; label: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-10">
      <p className="silk-label mb-3" data-trace-anchor>
        <span className="text-copper">{idx}</span> // {label}
      </p>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="mt-3 max-w-2xl text-silk-dim">{sub}</p>}
    </Reveal>
  );
}

/** QR code (as inline SVG) pointing at the CV. */
function CvQr() {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    let alive = true;
    import('qrcode').then((QR) =>
      QR.toString(profile.cv, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#eef2ff', light: '#00000000' } }).then((s) => {
        if (alive) setSvg(s);
      }),
    );
    return () => {
      alive = false;
    };
  }, []);
  return (
    <a href={profile.cv} target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-2" aria-label="Open CV">
      <div className="h-24 w-24 rounded border border-board-line bg-board p-2 transition group-hover:border-signal" dangerouslySetInnerHTML={{ __html: svg }} />
      <span className="font-mono text-[10px] text-silk-mute group-hover:text-signal">scan → CV</span>
    </a>
  );
}

/** Footer as the fabrication notes printed on a board's silkscreen. */
export function Footer() {
  const notes = [
    'MB-2026 · REV 2026.11',
    'PORTFOLIO BOARD · 2 LAYERS',
    'DESIGNED IN SOFIA, BG',
    'REACT · THREE.JS · TAILWIND',
    `© 2026 ${profile.name.toUpperCase()}`,
  ];
  return (
    <footer className="border-t border-board-line bg-board-2/40 py-10">
      <div className="wrap">
        <div className="relative grid items-center gap-8 rounded-md border border-dashed border-copper-dim/60 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
          {/* mounting holes + fiducials */}
          {['left-2 top-2', 'right-2 top-2', 'left-2 bottom-2', 'right-2 bottom-2'].map((c) => (
            <span key={c} className={`absolute ${c} h-3 w-3 rounded-full border-2 border-copper-dim`} aria-hidden />
          ))}
          <span className="absolute left-8 top-2 h-1.5 w-1.5 rounded-full bg-copper" aria-hidden />
          <div>
            <p className="mb-3 font-mono text-[10px] tracking-[0.25em] text-copper">FAB NOTES</p>
            <ol className="space-y-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-silk-dim">
              {notes.map((n, i) => (
                <li key={n}>
                  <span className="text-silk-mute">{i + 1}.</span> {n}
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-wrap gap-4 font-mono text-xs">
              <a href={`mailto:${profile.email}`} className="text-silk-mute hover:text-signal">email</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-silk-mute hover:text-signal">linkedin ↗</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-silk-mute hover:text-signal">github ↗</a>
            </div>
          </div>
          <CvQr />
        </div>
      </div>
    </footer>
  );
}
