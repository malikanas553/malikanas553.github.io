import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { Project } from '../data/projects';
import { BoardScene, COPPER, PORT_POS, SIGNAL, clamp01, ease, hoverState, useChipTarget } from './Board3D';
import { ComputerScene, SCREEN_H, SCREEN_W, SCREEN_Y } from './Computer';
import { theme } from '../theme';

export type Mode = 'board' | 'computer';
export type Stage = Mode;

const HOME = new THREE.Vector3(0, 8.5, 9.5);
/** Back the board camera off on narrow screens so the whole board (and the /web port) stays in view. */
const homeFor = (aspect: number) => HOME.clone().multiplyScalar(Math.min(2.2, Math.max(1, 1.62 / aspect)));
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
  const from = useRef({ pos: HOME.clone(), target: ORIGIN.clone() });
  const touch = touchDevice();
  const reduced = reducedMotion();
  // match the CSS `lg` breakpoint (window width incl. scrollbar), not the canvas width
  const wide = typeof window !== 'undefined' && window.innerWidth >= 1024;
  const home = homeFor(size.width / size.height);
  const view = monitorView(size.width / size.height, wide);

  // Remember where the camera is when a dive starts, so it flies from the user's current angle.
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
        camera.position.lerpVectors(from.current.pos, DIVE, t);
        target.lerpVectors(from.current.target, PORT_POS, t);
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
      c.autoRotate = !paused && !interacted.current && hoverState.n === 0;
      c.target.x = THREE.MathUtils.damp(c.target.x, chipTarget.x, 4, dt);
      c.target.z = THREE.MathUtils.damp(c.target.z, chipTarget.z, 4, dt);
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
