// Pure logic behind the web side's scroll animations and the project brief.
import { profile } from '../data/profile';

export type Kind = 'cafe' | 'clinic' | 'course' | 'shop';

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Cubic in-out easing. */
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** The sample site's address: lowercase letters and digits only, or a fallback. */
export function slugFor(name: string): string {
  const s = name.toLowerCase().replace(/[^a-z0-9]+/g, '');
  return `${s || 'yourbusiness'}.com`;
}

/** The business name shown in the sample site. */
export function displayName(name: string): string {
  const s = name.trim().slice(0, 28);
  return s || 'Your Business';
}

/** Which build step a scroll progress (0..1) has reached: 0 = bare skeleton, 5 = live. */
export function buildStage(p: number): 0 | 1 | 2 | 3 | 4 | 5 {
  const q = clamp(p);
  if (q < 0.12) return 0;
  if (q < 0.3) return 1;
  if (q < 0.5) return 2;
  if (q < 0.7) return 3;
  if (q < 0.88) return 4;
  return 5;
}

/** How many headline words are visible during the "write your words" step. */
export function wordsShown(p: number, total: number): number {
  if (buildStage(p) < 2) return 0;
  return Math.ceil(clamp((p - 0.3) / 0.17) * total);
}

export interface FlyState {
  laptop: { x: number; y: number; s: number; o: number };
  phone: { off: number; rot: number; o: number };
  cap: 0 | 1 | 2;
}

/**
 * The "step inside the work" camera: zoom into the laptop (0–.3), hold full screen (.3–.5),
 * pull back and slide left (.5–.72), phone swings in (.62–.92).
 * x/y are translate percentages of the laptop, phone.off is pixels right of centre.
 */
export function flyTransform(p: number, vw: number, vh: number, laptopW: number): FlyState {
  const screenW = laptopW * 0.956;
  // landscape: cover the viewport; portrait (phones): fit the width so the whole site stays readable
  const fill = (vh > vw ? vw / screenW : Math.max(vw / screenW, vh / (screenW * 0.625))) * 1.02;
  const a = ease(clamp(p / 0.3));
  const c = ease(clamp((p - 0.5) / 0.22));
  const d = ease(clamp((p - 0.62) / 0.3));
  const s = lerp(lerp(1, fill, a), 0.62, c);
  return {
    laptop: { x: -50 - 38 * c, y: -50 + 4 * a - 4 * c, s, o: 1 - 0.6 * d },
    phone: { off: vw * (0.7 * (1 - d) + 0.1 * d), rot: 14 * (1 - d), o: d },
    cap: p > 0.3 && p < 0.56 ? 1 : p > 0.84 ? 2 : 0,
  };
}

export interface BriefAnswers {
  needs: string[];
  kind: string;
  extras: string[];
  when: string;
  name: string;
  note: string;
}

/** The email body of the project brief. */
export function briefText(a: BriefAnswers): string {
  return [
    'Hi Malik,',
    '',
    'I’d like some help with a website. Here’s what I have in mind:',
    '',
    `• What I need: ${a.needs.join(', ') || '-'}`,
    `• My business: ${a.kind || '-'}`,
    `• Must-haves: ${a.extras.join(', ') || '-'}`,
    `• Timing: ${a.when || '-'}`,
    ...(a.note.trim() ? ['', a.note.trim()] : []),
    '',
    'Thanks,',
    a.name.trim(),
  ].join('\n');
}

export function mailtoBrief(a: BriefAnswers): string {
  const name = a.name.trim();
  const subject = name ? `Website project from ${name}` : 'Website project';
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText(a))}`;
}
