import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { Reveal } from '../components/Bits';

export const WEB = projects.filter((p) => p.category === 'web');
export const mail = (subject = 'Website project', body = '') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

/** Section heading for the web side: small gradient kicker + big title. */
export function Head({ k, t, s, center = false }: { k: string; t: string; s?: string; center?: boolean }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className="inline-block bg-gradient-to-r from-signal to-copper bg-clip-text text-sm font-semibold uppercase tracking-[0.18em] text-transparent">{k}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-silk sm:text-5xl">{t}</h2>
      {s && <p className="mt-4 text-lg text-silk-dim">{s}</p>}
    </Reveal>
  );
}

/** Fake browser top bar. */
export function Chrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-board-line bg-board px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      <span className="ml-2 min-w-0 flex-1 truncate rounded bg-board-2 px-2 py-0.5 font-mono text-[10px] text-silk-mute">{url}</span>
    </div>
  );
}
