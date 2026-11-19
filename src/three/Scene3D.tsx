import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { Project } from '../data/projects';
import {
  BoardScene,
  CABLE_CURVE,
  COMPUTER_POS,
  COPPER,
  Cable,
  SIGNAL,
  boardAngle,
  boardSpin,
  clamp01,
  ease,
  hoverState,
  packetU,
  toWorld,
  useChipTarget,
} from './Board3D';
import { ComputerScene, SCREEN_H, SCREEN_W, SCREEN_Y } from './Computer';
import { theme } from '../theme';

export type Mode = 'board' | 'computer';
export type Stage = Mode;

const HOME = new THREE.Vector3(0, 8.5, 9.5);
/** Back the board camera off on narrow screens so the whole board (and the /web port) stays in view. */
const homeFor = (aspect: number) => HOME.clone().multiplyScalar(Math.min(2.2, Math.max(1, 1.62 / aspect)));
/** Portrait screens: the board stands upright (9 wide, 14 tall); look down at it from a fixed angle, fitting its width. */
const portraitHome = (aspect: number) => {
  const tan = Math.tan(THREE.MathUtils.degToRad(40 / 2));
  const d = Math.max(9.8 / 2 / (tan * aspect), 13 / 2 / tan);
  const polar = 0.55; // radians from straight down
  return new THREE.Vector3(0, d * Math.cos(polar), d * Math.sin(polar));
};
const ORIGIN = new THREE.Vector3(0, 0, 0);

/* ---- the camera's ride along the cable (all in board-local space, then toWorld) ---- */
const UP = new THREE.Vector3(0, 1, 0);
/** Chase camera: above and behind the packet, looking a little ahead along the cable. */
function chase(u: number) {
  const at = CABLE_CURVE.getPointAt(clamp01(u));
  const tangent = CABLE_CURVE.getTangentAt(clamp01(u)).setY(0).normalize();
  const pos = at.clone().addScaledVector(tangent, -2.6).addScaledVector(UP, 1.6);
  const look = CABLE_CURVE.getPointAt(clamp01(u + 0.08));
  return { pos, look };
}
/** Waypoint beside the monitor so the swing from the cable's end to the screen never passes through it. */
const SWING = COMPUTER_POS.clone().add(new THREE.Vector3(-4.6, 3.0, 2.2));
const bezier = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, t: number) =>
  a.clone().multiplyScalar((1 - t) * (1 - t)).addScaledVector(b, 2 * (1 - t) * t).addScaledVector(c, t * t);
const FOV = 40;
const DURATION = 3.2; // seconds, board -> cable -> computer

const touchDevice = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Camera framing the monitor (board-local, monitor at COMPUTER_POS); on wide screens the monitor sits left so the details card fits on the right. */
function monitorView(aspect: number, wide: boolean) {
  const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const frac = wide ? 0.64 : 1; // share of the viewport width given to the monitor
  const needW = (SCREEN_W + 1.1) / frac;
  const needH = SCREEN_H + 1.6; // room for the title above and the hint below
  const d = Math.max(needW / 2 / (tan * aspect), needH / 2 / tan);
  const visibleW = 2 * d * tan * aspect;
  const offsetX = wide ? (0.5 - frac / 2) * visibleW : 0;
  const yShift = 0.15; // sit the monitor a little low, under the overlay title
  return {
    pos: new THREE.Vector3(offsetX, SCREEN_Y + 0.15 + yShift, d).add(COMPUTER_POS),
    target: new THREE.Vector3(offsetX, SCREEN_Y + yShift, 0).add(COMPUTER_POS),
  };
}

function Rig({
  mode,
  progress,
  chipTarget,
  paused,
  onStage,
}: {
  mode: Mode;
  progress: MutableRefObject<number>;
  chipTarget: THREE.Vector3;
  paused: boolean;
  onStage: (s: Stage) => void;
}) {
  const { camera, size } = useThree();
  const controls = useRef<OrbitControlsImpl>(null);
  const interacted = useRef(false);
  const stage = useRef<Stage>('board');
  const from = useRef({ pos: HOME.clone(), target: ORIGIN.clone() });
  const touch = touchDevice();
  const reduced = reducedMotion();
  // match the CSS `lg` breakpoint (window width incl. scrollbar), not the canvas width
  const wide = typeof window !== 'undefined' && window.innerWidth >= 1024;
  const aspect = size.width / size.height;
  const portrait = aspect < 0.9;
  const home = portrait ? portraitHome(aspect) : homeFor(aspect);

  // OrbitControls grabs every touch (touch-action: none). On phones it doesn't rotate or zoom, so hand
  // vertical swipes back to the browser: the page scrolls, and horizontal swipes spin the board (SwipeSpin).
  const { gl } = useThree();
  useEffect(() => {
    if (!touch) return;
    // R3F's wrapper divs and OrbitControls both set touch-action: none; relax the whole chain up to the section.
    const apply = () => {
      let el: HTMLElement | null = gl.domElement;
      for (let i = 0; el && i < 3; i++, el = el.parentElement) el.style.touchAction = 'pan-y';
    };
    apply();
    const id = requestAnimationFrame(apply); // after any late connect()
    return () => cancelAnimationFrame(id);
  }, [touch, gl]);
  const view = monitorView(size.width / size.height, wide);

  // Remember where the camera is when the ride starts, so it leaves from the user's current angle.
  useEffect(() => {
    if (mode === 'computer' && progress.current < 0.01 && controls.current) {
      from.current = { pos: camera.position.clone(), target: controls.current.target.clone() };
    } else if (mode === 'board') {
      from.current = { pos: home.clone(), target: ORIGIN.clone() };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, camera, progress]);

  // Frame the board for this screen on load / resize (only while idle on the board).
  useEffect(() => {
    if (progress.current <= 0.0001 && controls.current) {
      camera.position.copy(home);
      controls.current.update();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width, size.height]);

  // Re-frame the monitor when the window is resized while it's showing.
  useEffect(() => {
    if (stage.current === 'computer' && progress.current >= 0.999 && controls.current) {
      camera.position.copy(toWorld(view.pos));
      controls.current.target.copy(toWorld(view.target));
      controls.current.update();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width, size.height]);

  useFrame((_, dt) => {
    const c = controls.current;
    if (!c) return;
    const goal = mode === 'computer' ? 1 : 0;
    const prev = progress.current;
    progress.current = reduced ? goal : prev + Math.sign(goal - prev) * Math.min(Math.abs(goal - prev), dt / DURATION);
    const p = progress.current;

    const s: Stage = p >= 0.5 ? 'computer' : 'board';
    if (s !== stage.current) {
      stage.current = s;
      onStage(s);
    }

    const moving = p > 0.0001 && p < 0.9999;
    c.enabled = !moving;

    if (moving || (p >= 0.9999 && prev < 0.9999) || (p <= 0.0001 && prev > 0.0001)) {
      // 0 -> 0.15: board view to the cable start; 0.15 -> 0.8: ride the cable behind the packet;
      // 0.8 -> 1: swing around to the front of the monitor. Going back plays the same path in reverse.
      let pos: THREE.Vector3;
      let target: THREE.Vector3;
      if (p < 0.15) {
        const t = ease(p / 0.15);
        const c0 = chase(0);
        pos = from.current.pos.clone().lerp(toWorld(c0.pos), t);
        target = from.current.target.clone().lerp(toWorld(c0.look), t);
      } else if (p < 0.8) {
        const c1 = chase(packetU(p));
        pos = toWorld(c1.pos);
        target = toWorld(c1.look);
      } else {
        const t = ease((p - 0.8) / 0.2);
        const end = chase(1);
        pos = toWorld(bezier(end.pos, SWING, view.pos, t));
        target = toWorld(end.look.clone().lerp(view.target, t));
      }
      camera.position.copy(pos);
      camera.lookAt(target);
      c.target.copy(target);
      if (!moving) c.update();
      return;
    }

    if (stage.current === 'board') {
      // Phones: no camera auto-orbit (it would swing the upright board sideways); swipes spin the board instead.
      c.autoRotate = !touch && !paused && !interacted.current && hoverState.n === 0;
      const t = toWorld(chipTarget);
      c.target.x = THREE.MathUtils.damp(c.target.x, t.x, 4, dt);
      c.target.z = THREE.MathUtils.damp(c.target.z, t.z, 4, dt);
    } else {
      c.autoRotate = false;
    }
    c.update();
  });

  const board = mode === 'board' && progress.current < 0.5;
  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      autoRotateSpeed={0.35}
      onStart={() => {
        interacted.current = true;
      }}
      /* board: free orbit; computer: a gentle look-around that keeps the screen readable */
      enableRotate={!touch}
      enableZoom={!touch && board}
      minDistance={board ? 6 : 1}
      maxDistance={board ? Math.max(16, home.length() + 2) : 40}
      minPolarAngle={board ? 0.25 : Math.PI / 2 - 0.25}
      maxPolarAngle={board ? 1.2 : Math.PI / 2 + 0.12}
      minAzimuthAngle={board ? -Infinity : boardAngle() - 0.35}
      maxAzimuthAngle={board ? Infinity : boardAngle() + 0.35}
    />
  );
}

/** Phones: a horizontal one-finger swipe spins the board; vertical swipes are left to the page (touch-action: pan-y). */
function SwipeSpin({ active }: { active: boolean }) {
  const { gl } = useThree();
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => {
    const el = gl.domElement;
    let start: { x: number; y: number; lastX: number; lastT: number; v: number } | null = null;
    let axis: 'x' | 'y' | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !activeRef.current) return;
      start = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
      axis = null;
    };
    const move = (e: PointerEvent) => {
      if (!start || e.pointerType !== 'touch') return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (!axis && Math.hypot(dx, dy) > 8) axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (axis !== 'x') return;
      const step = e.clientX - start.lastX;
      const dtMs = Math.max(1, e.timeStamp - start.lastT);
      boardSpin.target += step * 0.012;
      start.v = step / dtMs;
      start.lastX = e.clientX;
      start.lastT = e.timeStamp;
    };
    const up = () => {
      if (start && axis === 'x') boardSpin.target += start.v * 0.012 * 180; // a little inertia
      start = null;
      axis = null;
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, [gl]);
  return null;
}

/** Board, cable and computer share one group, so portrait / swipe rotation turns the whole setup together. */
function World({
  aboutOpen,
  onAbout,
  mode,
  progress,
  stage,
  selected,
  onSelect,
  onWeb,
  sites,
  activeSite,
  onTab,
}: {
  aboutOpen: boolean;
  onAbout: () => void;
  mode: Mode;
  progress: MutableRefObject<number>;
  stage: Stage;
  selected: Project | null;
  onSelect: (p: Project | null) => void;
  onWeb: () => void;
  sites: Project[];
  activeSite: string;
  onTab: (id: string) => void;
}) {
  const spin = useRef<THREE.Group>(null);
  const { size } = useThree();
  boardSpin.base = size.width / size.height < 0.9 ? -Math.PI / 2 : 0;
  useFrame((_, dt) => {
    boardSpin.yaw = THREE.MathUtils.damp(boardSpin.yaw, boardSpin.target, 8, dt);
    if (spin.current) spin.current.rotation.y = boardAngle();
  });
  return (
    <group ref={spin}>
      <BoardScene progress={progress} selected={selected} onSelect={onSelect} onWeb={onWeb} labels={stage === 'board' && mode === 'board'} aboutOpen={aboutOpen} onAbout={onAbout} />
      <Cable progress={progress} />
      <group position={COMPUTER_POS}>
        <ComputerScene progress={progress} sites={sites} activeId={activeSite} onTab={onTab} />
      </group>
    </group>
  );
}

export default function Scene3D({
  aboutOpen,
  onAbout,
  onDeselect,
  mode,
  selected,
  onSelect,
  onWeb,
  sites,
  activeSite,
  onTab,
  onStage,
}: {
  aboutOpen: boolean;
  onAbout: () => void;
  onDeselect: () => void;
  mode: Mode;
  selected: Project | null;
  onSelect: (p: Project | null) => void;
  onWeb: () => void;
  sites: Project[];
  activeSite: string;
  onTab: (id: string) => void;
  onStage: (s: Stage) => void;
}) {
  const progress = useRef(0);
  const [stage, setStage] = useState<Stage>('board');
  const chipTarget = useChipTarget(selected);

  return (
    <Canvas dpr={[1, 2]} camera={{ position: HOME.toArray(), fov: FOV }} onPointerMissed={onDeselect} gl={{ antialias: true }}>
      <color attach="background" args={[theme.page]} />
      <fog attach="fog" args={[theme.page, 22, 60]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 6]} intensity={1.4} />
      <pointLight position={[-6, 4, -3]} intensity={30} color={SIGNAL} />
      <pointLight position={[6, 3, 4]} intensity={25} color={COPPER} />

      <World
        aboutOpen={aboutOpen}
        onAbout={onAbout}
        mode={mode}
        progress={progress}
        stage={stage}
        selected={selected}
        onSelect={onSelect}
        onWeb={onWeb}
        sites={sites}
        activeSite={activeSite}
        onTab={onTab}
      />

      <SwipeSpin active={stage === 'board' && mode === 'board'} />
      <Rig
        mode={mode}
        progress={progress}
        chipTarget={chipTarget}
        paused={!!selected || aboutOpen}
        onStage={(s) => {
          setStage(s);
          onStage(s);
        }}
      />
    </Canvas>
  );
}
