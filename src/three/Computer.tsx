import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import type { Project } from '../data/projects';
import { COPPER, SIGNAL, clamp01, ease } from './Board3D';
import { theme } from '../theme';

/* World-space layout of the screen. The browser is a 1280x800 DOM element;
   drei maps 1 CSS px to distanceFactor/400 world units, so 4.3 units wide => 1.34375. */
export const SCREEN_W = 4.3;
export const SCREEN_H = 2.6875;
export const SCREEN_Y = 2.2;
const DF = (SCREEN_W * 400) / 1280;

/* ---------------------------------------------------------------- */
/* Chrome-style browser window rendered as real DOM on the monitor   */
/* ---------------------------------------------------------------- */

/**
 * The live sites fade their sections in when an IntersectionObserver sees them. Inside the
 * shrunken, 3D-transformed iframe that observer doesn't always fire, which leaves only the
 * nav bar visible. The sites share the portfolio's origin (malikanas553.github.io), so once a
 * page loads we switch those sections on directly. Cross-origin (e.g. local dev) this is a no-op.
 */
const REVEAL_SELECTOR = '[data-reveal], [data-bars], [data-draw], [data-count], [data-aos], .reveal, .fade-in';

/** Fresh URL per load: GitHub Pages caches HTML ~10 min, and a stale copy points at old, deleted asset files. */
const freshUrl = (url: string, stamp: number) => `${url}${url.includes('?') ? '&' : '?'}v=${stamp}`;

/**
 * True when the page loaded but its own stylesheet or script didn't (404/503), which
 * shows up as an unstyled page or as content stuck invisible. Same-origin only.
 */
function assetsBroken(frame: HTMLIFrameElement): boolean {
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

function revealInside(frame: HTMLIFrameElement) {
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

/* ---------------------------------------------------------------- */
/* ---------------------------------------------------------------- */
function BrowserChrome({ sites, activeId, onTab, ready }: { sites: Project[]; activeId: string; onTab: (id: string) => void; ready: boolean }) {
  const active = sites.find((s) => s.id === activeId) ?? sites[0];
  // Only mount an iframe once its tab has been visited; keep it mounted afterwards so switching back is instant.
  const [visited, setVisited] = useState<string[]>([active.id]);
  const [loading, setLoading] = useState<Record<string, boolean>>({ [active.id]: true });
  const [reloadKey, setReloadKey] = useState(0);
  const retried = useRef<Record<string, boolean>>({});
  const brokenRetries = useRef<Record<string, number>>({});
  // new cache-busting stamp per (re)load, stable otherwise so tab switches don't reload pages
  const stamp = useMemo(() => Date.now(), [reloadKey]);

  const open = (id: string) => {
    if (!visited.includes(id)) {
      setVisited((v) => [...v, id]);
      setLoading((l) => ({ ...l, [id]: true }));
    }
    onTab(id);
  };

  // The active site can also be chosen from outside the tab strip (project reel, scene list):
  // make sure its iframe gets mounted too.
  useEffect(() => {
    if (!visited.includes(active.id)) {
      setVisited((v) => [...v, active.id]);
      setLoading((l) => ({ ...l, [active.id]: true }));
    }
  }, [active.id, visited]);

  // Iframes unmount while the screen is off; when it powers on again they reload from scratch,
  // so mark them loading (screenshot shows) instead of flashing a blank page.
  useEffect(() => {
    if (ready) {
      setLoading(Object.fromEntries(visited.map((id) => [id, true])));
      retried.current = {};
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // Watchdog: a load that stalls (slow mobile data) is retried once, then the page is shown anyway,
  // so the site never stays invisible behind the screenshot.
  useEffect(() => {
    if (!ready || !loading[active.id]) return;
    const id = active.id;
    const t = setTimeout(() => {
      if (!retried.current[id]) {
        retried.current[id] = true;
        setReloadKey((k) => k + 1);
      } else {
        setLoading((l) => ({ ...l, [id]: false }));
      }
    }, 9000);
    return () => clearTimeout(t);
  }, [ready, active.id, loading, reloadKey]);
  const host = (url?: string) => (url ?? '').replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="flex h-[800px] w-[1280px] select-none flex-col overflow-hidden bg-[#202124] font-sans text-[15px] text-[#e8eaed]">
      {/* tab strip */}
      <div className="flex h-[46px] items-end gap-1 bg-[#202124] px-3">
        <div className="mb-[14px] mr-3 flex gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        {sites.map((s) => {
          const on = s.id === active.id;
          return (
            <button
              key={s.id}
              onClick={() => open(s.id)}
              className={`flex h-[38px] w-[240px] items-center gap-2.5 rounded-t-[10px] px-4 text-left text-[14px] transition ${
                on ? 'bg-[#35363a] text-white' : 'text-[#9aa0a6] hover:bg-[#2a2b2e]'
              }`}
            >
              <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full text-[10px] font-bold" style={{ background: on ? SIGNAL : '#5f6368', color: theme.page }}>
                {s.title[0]}
              </span>
              <span className="truncate">{s.title.split(' — ')[0]}</span>
              <span className="ml-auto text-[12px] opacity-60">✕</span>
            </button>
          );
        })}
        <span className="mb-[9px] ml-1 grid h-7 w-7 place-items-center rounded-full text-[#9aa0a6]">+</span>
      </div>

      {/* toolbar + omnibox */}
      <div className="relative flex h-[50px] items-center gap-3 bg-[#35363a] px-4">
        <span className="text-[18px] text-[#9aa0a6]">←</span>
        <span className="text-[18px] text-[#5f6368]">→</span>
        <button onClick={() => { setReloadKey((k) => k + 1); setLoading((l) => ({ ...l, [active.id]: true })); }} className="text-[18px] text-[#9aa0a6] hover:text-white" aria-label="Reload">
          ↻
        </button>
        <div className="flex h-[34px] flex-1 items-center gap-2 rounded-full bg-[#202124] px-4 text-[14px]">
          <span className="text-[#9aa0a6]">🔒</span>
          <span className="text-[#e8eaed]">{host(active.live).split('/')[0]}</span>
          <span className="text-[#9aa0a6]">/{host(active.live).split('/').slice(1).join('/')}</span>
        </div>
        <a href={active.live} target="_blank" rel="noreferrer" className="rounded-full bg-signal px-4 py-1.5 text-[13px] font-semibold text-board hover:brightness-110">
          Open ↗
        </a>
        {loading[active.id] && ready && <span className="absolute bottom-0 left-0 h-[3px] w-full origin-left animate-[load_1.4s_ease-in-out_infinite] bg-signal" />}
      </div>

      {/* page */}
      <div className="relative flex-1 bg-white">
        {/* Live pages mount only once the screen is fully visible, so their entrance animations play where people can see them. */}
        {!ready
          ? sites.map((s) => (
              <div key={s.id} className="absolute inset-0 transition-opacity duration-300" style={{ opacity: s.id === active.id ? 1 : 0 }}>
                {s.screenshot && <img src={s.screenshot} alt={`${s.title} homepage`} className="h-full w-full object-cover object-top" />}
              </div>
            ))
          : (
            <>
              {/* screenshot underneath, so there is never a blank screen while a live page boots */}
              {active.screenshot && <img src={active.screenshot} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />}
              {sites
                .filter((s) => visited.includes(s.id))
                .map((s) => (
                  <iframe
                    key={s.id + reloadKey}
                    src={freshUrl(s.live!, stamp)}
                    title={`${s.title} (live site)`}
                    onLoad={(e) => {
                      const frame = e.currentTarget;
                      // stylesheet / script missing -> reload once with a new stamp, then show regardless
                      if (assetsBroken(frame) && (brokenRetries.current[s.id] ?? 0) < 2) {
                        brokenRetries.current[s.id] = (brokenRetries.current[s.id] ?? 0) + 1;
                        setTimeout(() => setReloadKey((k) => k + 1), 1200);
                        return;
                      }
                      revealInside(frame);
                      setTimeout(() => setLoading((l) => ({ ...l, [s.id]: false })), 900);
                    }}
                    className="absolute inset-0 h-full w-full border-0 bg-white transition-opacity duration-500"
                    style={{
                      opacity: s.id === active.id && !loading[s.id] ? 1 : 0,
                      pointerEvents: s.id === active.id ? 'auto' : 'none',
                    }}
                  />
                ))}
            </>
          )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* The desk setup                                                   */
/* ---------------------------------------------------------------- */
function Keyboard() {
  const keys = useMemo(() => {
    const k: [number, number, number][] = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 13; c++) k.push([-1.41 + c * 0.235, 0.075, 1.0 + r * 0.22]);
    return k;
  }, []);
  return (
    <group>
      <RoundedBox args={[3.3, 0.09, 1.15]} radius={0.04} smoothness={3} position={[0, 0.045, 1.42]}>
        <meshStandardMaterial color={theme.keyboard} roughness={0.6} />
      </RoundedBox>
      {keys.map((p, i) => (
        <RoundedBox key={i} args={[0.19, 0.05, 0.18]} radius={0.02} smoothness={2} position={p}>
          <meshStandardMaterial color={theme.keys} roughness={0.5} />
        </RoundedBox>
      ))}
      <RoundedBox args={[1.6, 0.05, 0.18]} radius={0.02} smoothness={2} position={[0, 0.075, 1.88]}>
        <meshStandardMaterial color={theme.keys} roughness={0.5} />
      </RoundedBox>
    </group>
  );
}

export function ComputerScene({
  progress,
  sites,
  activeId,
  onTab,
}: {
  progress: MutableRefObject<number>;
  sites: Project[];
  activeId: string;
  onTab: (id: string) => void;
}) {
  const screenWrap = useRef<HTMLDivElement>(null);
  const glow = useRef<THREE.PointLight>(null);
  const panel = useRef<THREE.MeshBasicMaterial>(null);
  const [ready, setReady] = useState(false);

  // The screen powers on as the data packet arrives through the cable (progress 0.8 -> 1),
  // and powers off again as soon as it heads back.
  useFrame(() => {
    const s = ease(clamp01((progress.current - 0.8) / 0.2));
    if (screenWrap.current) screenWrap.current.style.opacity = String(clamp01((s - 0.35) / 0.65));
    if (glow.current) glow.current.intensity = 40 * s;
    if (panel.current) panel.current.color.setRGB(0.05 * s, 0.1 * s, 0.2 * s);
    if (s >= 1 !== ready) setReady(s >= 1);
  });

  return (
    <group>
      <pointLight ref={glow} position={[0, SCREEN_Y, -1.4]} color={SIGNAL} intensity={0} distance={9} />
      <pointLight position={[4, 4, 4]} color={COPPER} intensity={18} distance={14} />
      <group>
        <RoundedBox args={[10, 0.16, 4.4]} radius={0.05} smoothness={3} position={[0, -0.08, 0.6]}>
          <meshStandardMaterial color={theme.desk} roughness={0.75} />
        </RoundedBox>
        <mesh position={[0, -0.005, 2.8]}>
          <boxGeometry args={[10, 0.02, 0.03]} />
          <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.3} />
        </mesh>
        {/* mouse */}
        <mesh position={[2.35, 0.07, 1.5]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 1.6]}>
          <capsuleGeometry args={[0.12, 0.12, 6, 12]} />
          <meshStandardMaterial color={theme.keyboard} roughness={0.5} />
        </mesh>
      </group>

      <group>
        {/* stand */}
        <RoundedBox args={[1.6, 0.07, 1.0]} radius={0.03} smoothness={2} position={[0, 0.035, -0.45]}>
          <meshStandardMaterial color={theme.metal} metalness={0.85} roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[0.34, 1.05, 0.14]} radius={0.04} smoothness={2} position={[0, 0.58, -0.55]}>
          <meshStandardMaterial color={theme.metal} metalness={0.85} roughness={0.3} />
        </RoundedBox>
        {/* body + bezel */}
        <RoundedBox args={[SCREEN_W + 0.3, SCREEN_H + 0.45, 0.16]} radius={0.09} smoothness={4} position={[0, SCREEN_Y - 0.08, -0.1]}>
          <meshStandardMaterial color={theme.monitor} roughness={0.4} metalness={0.3} />
        </RoundedBox>
        <mesh position={[0, SCREEN_Y - SCREEN_H / 2 - 0.2, -0.015]}>
          <boxGeometry args={[0.5, 0.02, 0.01]} />
          <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, SCREEN_Y, -0.012]}>
          <planeGeometry args={[SCREEN_W, SCREEN_H]} />
          <meshBasicMaterial ref={panel} color="#000000" toneMapped={false} />
        </mesh>
        <Html transform position={[0, SCREEN_Y, -0.005]} distanceFactor={DF} zIndexRange={[5, 0]} pointerEvents={ready ? 'auto' : 'none'}>
          <div ref={screenWrap} style={{ opacity: 0, pointerEvents: ready ? 'auto' : 'none' }}>
            <BrowserChrome sites={sites} activeId={activeId} onTab={onTab} ready={ready} />
          </div>
        </Html>
      </group>

      <Keyboard />
    </group>
  );
}
