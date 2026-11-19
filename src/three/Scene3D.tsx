import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { Project } from '../data/projects';
import { BoardScene, COPPER, PORT_POS, SIGNAL, boardSpin, clamp01, ease, hoverState, toWorld, useChipTarget } from './Board3D';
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
const DIVE = PORT_POS.clone().add(new THREE.Vector3(-1.1, 1.3, 0.2));
const FAR = new THREE.Vector3(0, 6, 15);
const FOV = 40;
const DURATION = 1.6; // seconds, whole board -> computer sequence

const touchDevice = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Camera framing the monitor; on wide screens the monitor sits left so the details card fits on the right. */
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
    pos: new THREE.Vector3(offsetX, SCREEN_Y + 0.15 + yShift, d),
    target: new THREE.Vector3(offsetX, SCREEN_Y + yShift, 0),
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
  const from = useRef({ pos: HOME.clone(), target: ORIGIN.clone(), port: PORT_POS.clone(), dive: DIVE.clone() });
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

  // Remember where the camera is when a dive starts, so it flies from the user's current angle.
  useEffect(() => {
    // The port's world position depends on how the board is turned (portrait / swiped).
    const port = toWorld(PORT_POS);
    const dive = toWorld(DIVE);
    if (mode === 'computer' && progress.current < 0.01 && controls.current) {
      from.current = { pos: camera.position.clone(), target: controls.current.target.clone(), port, dive };
    } else if (mode === 'board') {
      from.current = { pos: home.clone(), target: ORIGIN.clone(), port, dive };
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
      camera.position.copy(view.pos);
      controls.current.target.copy(view.target);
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
      const target = new THREE.Vector3();
      if (p < 0.5) {
        const t = ease(clamp01(p / 0.5));
        camera.position.lerpVectors(from.current.pos, from.current.dive, t);
        target.lerpVectors(from.current.target, from.current.port, t);
      } else {
        const t = ease(clamp01((p - 0.5) / 0.5));
        camera.position.lerpVectors(FAR, view.pos, t);
        target.lerpVectors(view.target.clone().setY(SCREEN_Y - 2), view.target, t);
      }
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
      minAzimuthAngle={board ? -Infinity : -0.35}
      maxAzimuthAngle={board ? Infinity : 0.35}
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

export default function Scene3D({
  mode,
  selected,
  onSelect,
  onWeb,
  sites,
  activeSite,
  onTab,
  onStage,
}: {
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
  const mobile = touchDevice() || (typeof window !== 'undefined' && window.innerWidth < 768);

  return (
    <Canvas dpr={[1, 2]} camera={{ position: HOME.toArray(), fov: FOV }} onPointerMissed={() => onSelect(null)} gl={{ antialias: true }}>
      <color attach="background" args={[theme.page]} />
      <fog attach="fog" args={[theme.page, 18, 45]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 6]} intensity={1.4} />
      <pointLight position={[-6, 4, -3]} intensity={30} color={SIGNAL} />
      <pointLight position={[6, 3, 4]} intensity={25} color={COPPER} />

      {stage === 'board' ? (
        <BoardScene progress={progress} selected={selected} onSelect={onSelect} onWeb={onWeb} />
      ) : (
        <ComputerScene progress={progress} sites={sites} activeId={activeSite} onTab={onTab} mobile={mobile} />
      )}

      <SwipeSpin active={stage === 'board' && mode === 'board'} />
      <Rig
        mode={mode}
        progress={progress}
        chipTarget={chipTarget}
        paused={!!selected}
        onStage={(s) => {
          setStage(s);
          onStage(s);
        }}
      />
    </Canvas>
  );
}
