import { useMemo, useRef, useState, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import type { Project } from '../data/projects';
import { COPPER, Pins, SIGNAL, clamp01, ease } from './Board3D';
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
function BrowserChrome({ sites, activeId, onTab, mobile, ready }: { sites: Project[]; activeId: string; onTab: (id: string) => void; mobile: boolean; ready: boolean }) {
  const active = sites.find((s) => s.id === activeId) ?? sites[0];
  // Only mount an iframe once its tab has been visited; keep it mounted afterwards so switching back is instant.
  const [visited, setVisited] = useState<string[]>([active.id]);
  const [loading, setLoading] = useState<Record<string, boolean>>({ [active.id]: true });
  const [reloadKey, setReloadKey] = useState(0);

  const open = (id: string) => {
    if (!visited.includes(id)) {
      setVisited((v) => [...v, id]);
      setLoading((l) => ({ ...l, [id]: true }));
    }
    onTab(id);
  };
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
        {loading[active.id] && ready && !mobile && <span className="absolute bottom-0 left-0 h-[3px] w-full origin-left animate-[load_1.4s_ease-in-out_infinite] bg-signal" />}
      </div>

      {/* page */}
      <div className="relative flex-1 bg-white">
        {/* Live pages mount only once the screen is fully visible, so their entrance animations play where people can see them. */}
        {mobile || !ready
          ? sites.map((s) => (
              <div key={s.id} className="absolute inset-0 transition-opacity duration-300" style={{ opacity: s.id === active.id ? 1 : 0 }}>
                {s.screenshot && <img src={s.screenshot} alt={`${s.title} homepage`} className="h-full w-full object-cover object-top" />}
                {mobile && <a
                  href={s.live}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-10 left-1/2 -translate-x-1/2 rounded-full bg-board px-10 py-5 text-[30px] font-semibold text-signal shadow-2xl"
                  style={{ pointerEvents: s.id === active.id ? 'auto' : 'none' }}
                >
                  Open live site ↗
                </a>}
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
                    src={s.live}
                    title={`${s.title} (live site)`}
                    onLoad={() => setTimeout(() => setLoading((l) => ({ ...l, [s.id]: false })), 900)}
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

/** A tiny dev board on the desk, cabled to the monitor: where we just came from. */
function DevBoard() {
  const cable = useMemo(
    () => new THREE.CatmullRomCurve3([new THREE.Vector3(-3.0, 0.08, 1.0), new THREE.Vector3(-2.2, 0.05, 0.2), new THREE.Vector3(-0.9, 0.05, -0.35), new THREE.Vector3(-0.45, 0.4, -0.5)]).getPoints(30),
    [],
  );
  return (
    <group>
      <group position={[-3.45, 0.06, 1.15]} rotation={[0, 0.35, 0]}>
        <RoundedBox args={[1.3, 0.06, 0.85]} radius={0.03} smoothness={2}>
          <meshStandardMaterial color={theme.board3d} roughness={0.6} />
        </RoundedBox>
        <group position={[0, 0.08, 0]} scale={0.45}>
          <RoundedBox args={[1.0, 0.18, 1.0]} radius={0.03} smoothness={2}>
            <meshStandardMaterial color={theme.mcu} emissive={SIGNAL} emissiveIntensity={0.25} />
          </RoundedBox>
          <Pins w={1} d={1} count={5} />
        </group>
      </group>
      <Line points={cable} color={theme.cable} lineWidth={5} />
    </group>
  );
}

export function ComputerScene({
  progress,
  sites,
  activeId,
  onTab,
  mobile,
}: {
  progress: MutableRefObject<number>;
  sites: Project[];
  activeId: string;
  onTab: (id: string) => void;
  mobile: boolean;
}) {
  const desk = useRef<THREE.Group>(null);
  const monitor = useRef<THREE.Group>(null);
  const kb = useRef<THREE.Group>(null);
  const screenWrap = useRef<HTMLDivElement>(null);
  const glow = useRef<THREE.PointLight>(null);
  const [ready, setReady] = useState(false);

  // Parts drop in one after another as progress goes 0.55 -> 1.
  useFrame(() => {
    const a = clamp01((progress.current - 0.55) / 0.45);
    const part = (start: number) => ease(clamp01((a - start) / 0.45));
    const set = (g: THREE.Group | null, t: number, drop: number) => {
      if (!g) return;
      g.position.y = (1 - t) * drop;
      g.scale.setScalar(0.85 + 0.15 * t);
      g.visible = t > 0.001;
    };
    set(desk.current, part(0), -1.5);
    set(monitor.current, part(0.15), 3);
    set(kb.current, part(0.35), 2);
    const s = part(0.55);
    if (screenWrap.current) screenWrap.current.style.opacity = String(s);
    if (glow.current) glow.current.intensity = 40 * s;
    if (s >= 1 !== ready) setReady(s >= 1);
  });

  return (
    <group>
      <pointLight ref={glow} position={[0, SCREEN_Y, -1.4]} color={SIGNAL} intensity={0} distance={9} />
      <group ref={desk}>
        <RoundedBox args={[10, 0.16, 4.4]} radius={0.05} smoothness={3} position={[0, -0.08, 0.6]}>
          <meshStandardMaterial color={theme.desk} roughness={0.75} />
        </RoundedBox>
        <mesh position={[0, -0.005, 2.8]}>
          <boxGeometry args={[10, 0.02, 0.03]} />
          <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.3} />
        </mesh>
        <DevBoard />
        {/* mouse */}
        <mesh position={[2.35, 0.07, 1.5]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 1.6]}>
          <capsuleGeometry args={[0.12, 0.12, 6, 12]} />
          <meshStandardMaterial color={theme.keyboard} roughness={0.5} />
        </mesh>
      </group>

      <group ref={monitor}>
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
          <meshBasicMaterial color="#000000" />
        </mesh>
        <Html transform position={[0, SCREEN_Y, -0.005]} distanceFactor={DF} zIndexRange={[5, 0]}>
          <div ref={screenWrap} style={{ opacity: 0 }}>
            <BrowserChrome sites={sites} activeId={activeId} onTab={onTab} mobile={mobile} ready={ready} />
          </div>
        </Html>
      </group>

      <group ref={kb}>
        <Keyboard />
      </group>
    </group>
  );
}
