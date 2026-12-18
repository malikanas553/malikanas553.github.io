import type { ReactNode } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

/*
 * Web side kit: light page #faf5eb, ink #141210, muted #6e665c, hairline #e8e0d2,
 * one blue accent #b4471f, dark work section #0f0f10. Inter only for the page UI.
 */

/** Projects shown on the web side: only the live sites. */
export const LIVE = projects.filter((p) => p.category === 'web' && p.live);

export const mailto = (subject: string, body = '') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8';

/** Small section label above a heading. */
export function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] ${dark ? 'text-[#8b8b8b]' : 'text-[#6e665c]'}`}>{children}</p>;
}

/** Section heading: extra-bold Inter with tight tracking. */
export const h2 = 'text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[3.6rem]';

export const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4471f]';
export const btnPrimary = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#141210] px-5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#b4471f] active:translate-y-0 ${focus}`;
export const btnGhost = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#d9d5cc] bg-white px-5 text-[15px] font-semibold text-[#141210] transition hover:-translate-y-0.5 hover:border-[#141210] active:translate-y-0 ${focus}`;
/** Light card: white, hairline border, 16px radius, lifts 2px on hover. */
export const card = 'rounded-2xl border border-[#e8e0d2] bg-white transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(20,20,20,0.07)]';
