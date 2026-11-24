import type { ReactNode } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

/*
 * Web side kit: light page #f6f5f2, ink #121212, muted #6b6b6b, hairline #e4e1da,
 * one blue accent #2457ff, dark work section #0f0f10. Inter only for the page UI.
 */

/** Projects shown on the web side: only the live sites. */
export const LIVE = projects.filter((p) => p.category === 'web' && p.live);

export const mailto = (subject: string, body = '') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8';

/** Small section label above a heading. */
export function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] ${dark ? 'text-[#8b8b8b]' : 'text-[#6b6b6b]'}`}>{children}</p>;
}

/** Section heading: extra-bold Inter with tight tracking. */
export const h2 = 'text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[3.6rem]';

export const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff]';
export const btnPrimary = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#121212] px-5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2457ff] active:translate-y-0 ${focus}`;
export const btnGhost = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#d9d5cc] bg-white px-5 text-[15px] font-semibold text-[#121212] transition hover:-translate-y-0.5 hover:border-[#121212] active:translate-y-0 ${focus}`;
/** Light card: white, hairline border, 16px radius, lifts 2px on hover. */
export const card = 'rounded-2xl border border-[#e4e1da] bg-white transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(20,20,20,0.07)]';
