import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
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

export function Footer() {
  return (
    <footer className="border-t border-board-line py-8">
      <div className="wrap flex flex-col items-center justify-between gap-3 font-mono text-xs text-silk-mute sm:flex-row">
        <p>REV 2026.11 · designed &amp; built by {profile.name}</p>
        <p>React · Vite · Tailwind · Framer Motion</p>
      </div>
    </footer>
  );
}
