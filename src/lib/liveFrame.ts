// Helpers for showing the live sites (same origin) inside iframes. Shared by the 3D computer and the web side.

/**
 * The live sites fade their sections in when an IntersectionObserver sees them. Inside the
 * shrunken, 3D-transformed iframe that observer doesn't always fire, which leaves only the
 * nav bar visible. The sites share the portfolio's origin (malikanas553.github.io), so once a
 * page loads we switch those sections on directly. Cross-origin (e.g. local dev) this is a no-op.
 */
const REVEAL_SELECTOR = '[data-reveal], [data-bars], [data-draw], [data-count], [data-aos], .reveal, .fade-in';

/** Fresh URL per load: GitHub Pages caches HTML ~10 min, and a stale copy points at old, deleted asset files. */
export const freshUrl = (url: string, stamp: number) => `${url}${url.includes('?') ? '&' : '?'}v=${stamp}`;

/**
 * True when the page loaded but its own stylesheet or script didn't (404/503), which
 * shows up as an unstyled page or as content stuck invisible. Same-origin only.
 */
export function assetsBroken(frame: HTMLIFrameElement): boolean {
  try {
    const doc = frame.contentDocument;
    const win = frame.contentWindow;
    if (!doc || !win) return false;
    const ownHost = new URL(frame.src).host;
    const cssMissing = [...doc.querySelectorAll<HTMLLinkElement>('link[rel=stylesheet]')].some((l) => l.href.includes(ownHost) && !l.sheet);
    const failed = (win.performance.getEntriesByType('resource') as PerformanceResourceTiming[]).some(
      (r) => r.name.includes(ownHost) && /\.(css|js)(\?|$)/.test(r.name) && ((r as PerformanceResourceTiming & { responseStatus?: number }).responseStatus ?? 200) >= 400,
    );
    return cssMissing || failed;
  } catch {
    return false;
  }
}

export function revealInside(frame: HTMLIFrameElement) {
  let doc: Document | null = null;
  try {
    doc = frame.contentDocument;
  } catch {
    return;
  }
  if (!doc) return;
  const show = () =>
    doc!.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
      el.classList.add('is-visible', 'aos-animate', 'visible', 'show');
    });
  show();
  // content that the page renders a moment later (sliders, lazy sections)
  setTimeout(show, 600);
  setTimeout(show, 2000);
}

/**
 * False when the frame loaded an error or empty page (a 404, a Pages outage), so the caller keeps
 * showing the screenshot instead. Cross-origin frames can't be read and are trusted.
 */
export function pageLooksReal(frame: HTMLIFrameElement): boolean {
  let doc: Document | null;
  try {
    doc = frame.contentDocument;
  } catch {
    return true;
  }
  if (!doc) return true;
  const title = (doc.title || '').trim();
  const text = (doc.body?.innerText || '').trim();
  if (/\b(404|not found|error|unavailable)\b/i.test(title)) return false;
  return title.length > 0 || text.length > 40;
}
