import { motion } from 'framer-motion';

export type SiteMode = 'embedded' | 'web';

const OPTS: { id: SiteMode; label: string; icon: string }[] = [
  { id: 'embedded', label: 'Embedded', icon: '◧' },
  { id: 'web', label: 'Web', icon: '⌘' },
];

/** Fixed pill at the top centre that switches the whole site between the two portfolios. */
export function ModeToggle({ mode, onChange }: { mode: SiteMode; onChange: (m: SiteMode) => void }) {
  const light = mode === 'web';
  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[70] flex justify-center px-4">
      <div
        role="radiogroup"
        aria-label="Portfolio mode"
        className={`pointer-events-auto relative flex rounded-full border p-1 text-[11px] uppercase tracking-[0.15em] ${
          light
            ? 'border-[#e3ddd2] bg-[#fffdf9] font-[Inter] shadow-[0_4px_16px_rgba(60,40,20,0.08)]'
            : 'border-board-line bg-board/85 font-mono shadow-[0_6px_24px_rgba(0,0,0,0.45)] backdrop-blur'
        }`}
      >
        {OPTS.map((o) => {
          const on = mode === o.id;
          return (
            <button
              key={o.id}
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o.id)}
              className={`relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors sm:px-4 ${on ? (light ? 'text-[#fffdf9]' : 'text-board') : light ? 'text-[#5f5a52] hover:text-[#1d1b18]' : 'text-silk-dim hover:text-silk'}`}
            >
              {on && (
                <motion.span
                  layoutId="mode-thumb"
                  className={`absolute inset-0 -z-10 rounded-full ${light ? 'bg-[#d4673a]' : 'bg-signal shadow-[0_0_14px_rgba(77,163,255,0.55)]'}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span aria-hidden>{o.icon}</span>
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
