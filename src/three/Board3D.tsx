import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Html, Line, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { projects, type Project } from '../data/projects';
import { theme } from '../theme';
import { BoardParts } from './BoardParts';

export const COPPER = theme.copper;
export const SIGNAL = theme.signal;
const TOP = 0.11; // board surface height

/** Where the /web connector sits on the board edge (the camera dives here). */
export const PORT_POS = new THREE.Vector3(6.15, TOP, 0);

/** Where the desk computer stands, in board-local coordinates (beside the board, past the /web port). */
export const COMPUTER_POS = new THREE.Vector3(18, 0, 0);

/** The cable from the /web port, off the board edge, across the gap, up onto the desk and into the monitor stand. */
export const CABLE_CURVE = new THREE.CatmullRomCurve3(
  [
    [6.72, 0.31, 0],
    [7.4, 0.3, 0],
    [8.2, -0.3, 0],
    [9.5, -1.15, -0.3],
    [11.5, -1.3, -0.9],
    [13.1, -0.7, -1.75],
    [13.5, 0.06, -1.5],
    [15.5, 0.06, -1.2],
    [17.2, 0.07, -0.9],
    [17.8, 0.3, -0.7],
    [18, 0.55, -0.64],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  false,
  'catmullrom',
  0.4,
);

/** Where the data packet is along the cable for a given transition progress (shared with the camera). */
export const packetU = (p: number) => ease(clamp01((p - 0.15) / 0.65));

/** Board orientation, shared render-free with the camera rig.
 *  base: -90° on portrait screens (board stands upright, /web port at the bottom)
 *  yaw/target: extra spin from a horizontal finger swipe on phones. */
export const boardSpin = { base: 0, yaw: 0, target: 0 };
export const boardAngle = () => boardSpin.base + boardSpin.yaw;
const Y_AXIS = new THREE.Vector3(0, 1, 0);
/** Rotate a board-local point into world space using the current board orientation. */
export const toWorld = (v: THREE.Vector3) => v.clone().applyAxisAngle(Y_AXIS, boardAngle());

/** R3F reports how far the pointer travelled between down and up; treat anything over this as a drag. */
const TAP_SLOP = 10;

/** Invisible, larger hit box so fingers can hit small parts easily. */
function HitArea({ args }: { args: [number, number, number] }) {
  return (
    <mesh>
      <boxGeometry args={args} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

/** Shared, render-free hover flag so the camera can stop spinning under the cursor. */
export const hoverState = { n: 0 };

export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

type Placed = { p: Project; pos: [number, number, number]; path: THREE.Vector3[] };

/** Embedded chips on an ellipse around the MCU, leaving a gap on the right for the /web port. */
function useLayout(): Placed[] {
  return useMemo(() => {
    const emb = projects.filter((p) => p.category === 'embedded');
    const rx = 5.3;
    const rz = 3.15;
    const from = 38;
    const to = 322;
    return emb.map((p, i) => {
      const a = THREE.MathUtils.degToRad(from + ((to - from) * i) / Math.max(1, emb.length - 1));
      const x = Math.cos(a) * rx;
      const z = -Math.sin(a) * rz;
      const start = new THREE.Vector3(Math.sign(x) * 0.75, TOP, THREE.MathUtils.clamp(z * 0.3, -0.6, 0.6));
      const mid = new THREE.Vector3(x * 0.55, TOP, z);
      const end = new THREE.Vector3(x - Math.sign(x) * 0.5, TOP, z);
      return { p, pos: [x, TOP, z] as [number, number, number], path: [start, mid, end] };
    });
  }, []);
}

/** A glowing dot travelling along a trace. */
function Pulse({ path, offset, speed = 0.35, size = 0.055 }: { path: THREE.Vector3[]; offset: number; speed?: number | MutableRefObject<number>; size?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const phase = useRef(offset);
  const curve = useMemo(() => {
    const c = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 0; i < path.length - 1; i++) c.add(new THREE.LineCurve3(path[i], path[i + 1]));
    return c;
  }, [path]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    const s = typeof speed === 'number' ? speed : speed.current;
    phase.current = (phase.current + dt * s) % 1;
    ref.current.position.copy(curve.getPointAt(phase.current));
    ref.current.position.y += 0.02;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial color={SIGNAL} toneMapped={false} />
    </mesh>
  );
}

export function Pins({ w, d, count }: { w: number; d: number; count: number }) {
  const pins: [number, number, number][] = [];
  for (let i = 0; i < count; i++) {
    const z = -d / 2 + 0.12 + (i * (d - 0.24)) / Math.max(1, count - 1);
    pins.push([-w / 2 - 0.05, -0.06, z], [w / 2 + 0.05, -0.06, z]);
  }
  return (
    <>
      {pins.map((p, i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={[0.12, 0.03, 0.06]} />
          <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
    </>
  );
}

function Chip({ item, selected, onSelect, df, labels }: { item: Placed; selected: boolean; onSelect: (p: Project) => void; df: number; labels: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const lift = hover || selected ? 0.22 : 0;
  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, item.pos[1] + 0.1 + lift, 10, dt);
  });
  const glow = hover || selected;
  return (
    <group
      ref={group}
      position={[item.pos[0], item.pos[1] + 0.1, item.pos[2]]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHover(true);
        hoverState.n++;
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHover(false);
        hoverState.n = Math.max(0, hoverState.n - 1);
        document.body.style.cursor = '';
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (e.delta > TAP_SLOP) return;
        onSelect(item.p);
      }}
    >
      <HitArea args={[1.6, 0.6, 1.2]} />
      <RoundedBox args={[0.95, 0.16, 0.7]} radius={0.03} smoothness={3}>
        <meshStandardMaterial color={theme.chip} roughness={0.55} emissive={glow ? SIGNAL : '#000000'} emissiveIntensity={glow ? 0.25 : 0} />
      </RoundedBox>
      <mesh position={[-0.33, 0.081, -0.22]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.04, 16]} />
        <meshBasicMaterial color={theme.chipMark} />
      </mesh>
      <Pins w={0.95} d={0.7} count={4} />
      {labels && <Html zIndexRange={[5, 0]} position={[0, 0.1, 0]} center distanceFactor={df} style={{ pointerEvents: 'none' }}>
        <div className="select-none whitespace-nowrap text-center font-mono text-[13px] font-bold" style={{ color: glow ? SIGNAL : COPPER }}>
          {item.p.ref}
        </div>
      </Html>}
      {labels && glow && (
        <Html zIndexRange={[5, 0]} position={[0, 0.55, 0]} center distanceFactor={df} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded border border-signal/60 bg-board/90 px-2 py-1 font-mono text-[12px] text-silk">{item.p.title}</div>
        </Html>
      )}
    </group>
  );
}

/** The centre chip: that's me. Click / tap opens the about-me panel. */
function MCU({ df, labels, active, onAbout }: { df: number; labels: boolean; active: boolean; onAbout: () => void }) {
  const ref = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const glow = hover || active;
  useFrame(({ clock }, dt) => {
    const m = ref.current?.material as THREE.MeshStandardMaterial | undefined;
    if (m) m.emissiveIntensity = (glow ? 0.45 : 0.15) + Math.sin(clock.elapsedTime * 2) * 0.08;
    if (group.current) group.current.position.y = THREE.MathUtils.damp(group.current.position.y, TOP + 0.13 + (glow ? 0.18 : 0), 10, dt);
  });
  return (
    <group
      ref={group}
      position={[0, TOP + 0.13, 0]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHover(true);
        hoverState.n++;
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHover(false);
        hoverState.n = Math.max(0, hoverState.n - 1);
        document.body.style.cursor = '';
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (e.delta > TAP_SLOP) return;
        onAbout();
      }}
    >
      <HitArea args={[2.2, 0.7, 2.2]} />
      <RoundedBox ref={ref} args={[1.5, 0.24, 1.5]} radius={0.04} smoothness={3}>
        <meshStandardMaterial color={theme.mcu} roughness={0.45} emissive={SIGNAL} emissiveIntensity={0.15} />
      </RoundedBox>
      <Pins w={1.5} d={1.5} count={7} />
      {labels && (
        <Html zIndexRange={[5, 0]} position={[0, 0.14, 0]} center distanceFactor={df} style={{ pointerEvents: 'none' }}>
          <div className="select-none text-center font-mono">
            <div className="text-[16px] font-bold text-silk">MB-2026</div>
            <div className="text-[9px] text-silk-mute">{glow ? 'ABOUT ME' : 'EMBEDDED + WEB'}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

/** The /web connector: click it to leave the board for the computer. */
function WebPort({ onWeb, speed, df, labels }: { onWeb: () => void; speed: MutableRefObject<number>; df: number; labels: boolean }) {
  const ring = useRef<THREE.Mesh>(null);
  const [hover, setHover] = useState(false);
  useFrame(({ clock }) => {
    const m = ring.current?.material as THREE.MeshBasicMaterial | undefined;
    if (m) m.opacity = 0.45 + Math.sin(clock.elapsedTime * 3) * 0.3;
  });
  const path = useMemo(() => [new THREE.Vector3(0.75, TOP, 0), new THREE.Vector3(PORT_POS.x - 0.55, TOP, 0)], []);
  return (
    <group>
      <Line points={path} color={COPPER} lineWidth={4} />
      <Pulse path={path} offset={0} speed={speed} size={0.075} />
      <Pulse path={path} offset={0.5} speed={speed} size={0.075} />
      <group
        position={[PORT_POS.x, TOP + 0.2, 0]}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          setHover(true);
          hoverState.n++;
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHover(false);
          hoverState.n = Math.max(0, hoverState.n - 1);
          document.body.style.cursor = '';
        }}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          if (e.delta > TAP_SLOP) return;
          onWeb();
        }}
      >
        <HitArea args={[2.2, 1.0, 2.4]} />
        {/* metal shell + dark slot, like a USB-C / HDMI receptacle */}
        <RoundedBox args={[1.0, 0.38, 1.3]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color={theme.metal} metalness={0.9} roughness={0.25} emissive={hover ? SIGNAL : '#000'} emissiveIntensity={hover ? 0.2 : 0} />
        </RoundedBox>
        <RoundedBox args={[0.2, 0.2, 1.0]} radius={0.06} smoothness={3} position={[0.42, 0, 0]}>
          <meshStandardMaterial color={theme.slot} roughness={0.9} />
        </RoundedBox>
        <mesh ref={ring} position={[0, -0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.85, 1.0, 40]} />
          <meshBasicMaterial color={SIGNAL} transparent opacity={0.6} toneMapped={false} />
        </mesh>
        {labels && <Html zIndexRange={[5, 0]} position={[0, 0.65, 0]} center distanceFactor={df} style={{ pointerEvents: 'none' }}>
          <div className={`whitespace-nowrap rounded border px-2 py-1 font-mono text-[13px] font-bold ${hover ? 'border-signal bg-signal text-board' : 'border-signal/60 bg-board/90 text-signal'}`}>
            /web ⇢
          </div>
        </Html>}
      </group>
    </group>
  );
}

function PCB() {
  const vias = useMemo(() => {
    const v: [number, number][] = [];
    for (let i = 0; i < 70; i++) v.push([(Math.random() - 0.5) * 13, (Math.random() - 0.5) * 8]);
    return v;
  }, []);
  return (
    <group>
      <RoundedBox args={[14, 0.2, 9]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color={theme.board3d} roughness={0.6} metalness={0.1} />
      </RoundedBox>
      {[[-6.6, -4.1], [6.6, -4.1], [-6.6, 4.1], [6.6, 4.1]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, TOP + 0.001, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.12, 0.22, 24]} />
          <meshStandardMaterial color={COPPER} metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
      {vias.map(([x, z], i) => (
        <mesh key={i} position={[x, TOP + 0.001, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.025, 0.05, 12]} />
          <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

/** Centre of the selected chip, for the camera to drift toward. */
export function useChipTarget(selected: Project | null) {
  const layout = useLayout();
  return useMemo(() => {
    const s = layout.find((l) => l.p.id === selected?.id);
    return s ? new THREE.Vector3(s.pos[0] * 0.5, 0, s.pos[2] * 0.5) : new THREE.Vector3(0, 0, 0);
  }, [layout, selected]);
}

export function BoardScene({
  progress,
  selected,
  onSelect,
  onWeb,
  labels,
  aboutOpen,
  onAbout,
}: {
  progress: MutableRefObject<number>;
  selected: Project | null;
  onSelect: (p: Project) => void;
  onWeb: () => void;
  labels: boolean;
  aboutOpen: boolean;
  onAbout: () => void;
}) {
  const layout = useLayout();
  const portSpeed = useRef(0.5);
  const { size } = useThree();
  const portrait = size.width / size.height < 0.9;
  // Labels: phones view the board from further away, so scale the HTML labels up to stay readable.
  const df = portrait ? 24 : 7;

  useEffect(
    () => () => {
      hoverState.n = 0;
      document.body.style.cursor = '';
    },
    [],
  );

  useFrame(() => {
    // signals rush toward the port as the transition starts
    portSpeed.current = 0.5 + progress.current * 6;
  });

  return (
    <group>
      <PCB />
      <BoardParts />
      <MCU df={portrait ? 12 : df} labels={labels} active={aboutOpen} onAbout={onAbout} />
      <WebPort onWeb={onWeb} speed={portSpeed} df={df} labels={labels} />
      {layout.map((item, i) => (
        <group key={item.p.id}>
          <Line points={item.path} color={COPPER} lineWidth={2.2} />
          <Pulse path={item.path} offset={i / layout.length} />
          <Chip item={item} selected={selected?.id === item.p.id} onSelect={onSelect} df={df} labels={labels} />
        </group>
      ))}
    </group>
  );
}

/** The data packet: a bright head with a fading trail, riding the cable during the transition. */
function DataPacket({ progress }: { progress: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const last = useRef(0);
  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const p = progress.current;
    const u = packetU(p);
    // the trail always sits behind the head, whichever way the packet is travelling
    const dir = p >= last.current ? 1 : -1;
    last.current = p;
    g.visible = p > 0.12 && p < 0.86;
    g.children.forEach((m, i) => {
      if (m.type === 'Mesh') m.position.copy(CABLE_CURVE.getPointAt(clamp01(u - dir * i * 0.012)));
      else m.position.copy(CABLE_CURVE.getPointAt(u));
    });
  });
  return (
    <group ref={group} visible={false}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} scale={1 - i * 0.14}>
          <sphereGeometry args={[0.17, 16, 16]} />
          <meshBasicMaterial color={SIGNAL} transparent opacity={1 - i * 0.16} toneMapped={false} />
        </mesh>
      ))}
      <pointLight color={SIGNAL} intensity={6} distance={4} />
    </group>
  );
}

/** The physical cable between the board's /web port and the computer. */
export function Cable({ progress }: { progress: MutableRefObject<number> }) {
  const geo = useMemo(() => new THREE.TubeGeometry(CABLE_CURVE, 160, 0.075, 10, false), []);
  const pts = useMemo(() => CABLE_CURVE.getSpacedPoints(80), []);
  const ends = useMemo(() => [CABLE_CURVE.getPointAt(0), CABLE_CURVE.getPointAt(1)], []);
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial color={theme.cable} roughness={0.55} metalness={0.2} />
      </mesh>
      {/* plugs at both ends */}
      {ends.map((v, i) => (
        <mesh key={i} position={v}>
          <boxGeometry args={[0.32, 0.22, 0.26]} />
          <meshStandardMaterial color={theme.metal} metalness={0.85} roughness={0.3} />
        </mesh>
      ))}
      {/* idle signal trickling along the cable */}
      <Pulse path={pts} offset={0} speed={0.18} size={0.06} />
      <Pulse path={pts} offset={0.5} speed={0.18} size={0.06} />
      <DataPacket progress={progress} />
    </group>
  );
}
