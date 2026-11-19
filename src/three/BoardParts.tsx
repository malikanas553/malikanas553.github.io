import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Instance, Instances, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { theme } from '../theme';

/*
 * Passive parts that make the board read as a real PCB: decoupling caps around every IC,
 * a crystal next to the MCU, electrolytic caps and a regulator on the power side,
 * diodes, resistor rows, status LEDs and pin headers. Purely decorative: none of these
 * take pointer events, so chips and the /web port stay the only interactive parts.
 *
 * Coordinates are board-local (x right, z towards the viewer), placed in the gaps
 * between the chips, their traces and the /web port.
 */

const TOP = 0.11;
const R90 = Math.PI / 2;

type P = [x: number, z: number, rotY?: number];

/** 0603-style ceramic capacitors (tan body, tinned ends). */
const CAPS: P[] = [
  // decoupling around the MCU
  [0.35, -1.1], [0.35, 1.1], [1.12, -0.38, R90], [1.12, 0.38, R90],
  // one per IC, on the side away from its trace
  [4.93, -1.94, R90], [4.93, 1.94, R90], [-5.41, -1.5, R90], [-5.41, 1.5, R90], [-1.2, -3.14, R90], [-1.2, 3.14, R90],
  // crystal load caps
  [-1.85, -0.3], [-1.85, 0.3],
  // near the regulator
  [-5.0, -0.6], [-5.0, 0.6],
];

/** 0603-style resistors (black body, tinned ends). */
const RESISTORS: P[] = [
  [2.0, 3.0, R90], [2.35, 3.0, R90], [2.7, 3.0, R90], [3.05, 3.0, R90],
  [4.75, -2.55], [4.75, 2.55],
  [1.6, -1.35], [-2.9, 0.0, R90],
];

/** SOD-123 diodes: black body with a silver cathode band. */
const DIODES: P[] = [
  [2.0, -3.05], [2.6, -3.05], [3.2, -3.05],
  [-6.15, -2.4, R90],
];

/** Electrolytic capacitors: [x, z, radius, height]. */
const ELECTROLYTICS: [number, number, number, number][] = [
  [-6.1, -1.25, 0.28, 0.55],
  [-6.1, 1.25, 0.28, 0.55],
  [-2.4, -3.75, 0.32, 0.6],
  [5.25, -3.6, 0.26, 0.5],
  [5.25, 3.6, 0.26, 0.5],
];

/** Status LEDs: [x, z, color, blinks]. */
const LEDS: [number, number, string, boolean][] = [
  [5.3, -2.55, theme.signal, false],
  [5.3, 2.55, theme.ok, true],
];

const BODY_H = 0.07;

function Chips0603({ list, body }: { list: P[]; body: string }) {
  // body + two tinned end caps, drawn as instances (3 draw calls for all of them)
  return (
    <>
      <Instances limit={list.length}>
        <boxGeometry args={[0.2, BODY_H, 0.11]} />
        <meshStandardMaterial color={body} roughness={0.7} />
        {list.map(([x, z, r = 0], i) => (
          <Instance key={i} position={[x, TOP + BODY_H / 2, z]} rotation={[0, r, 0]} />
        ))}
      </Instances>
      <Instances limit={list.length * 2}>
        <boxGeometry args={[0.05, BODY_H + 0.01, 0.12]} />
        <meshStandardMaterial color="#c9ccd2" metalness={0.9} roughness={0.3} />
        {list.flatMap(([x, z, r = 0], i) =>
          [-1, 1].map((s) => {
            const off = new THREE.Vector3(s * 0.11, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), r);
            return <Instance key={`${i}${s}`} position={[x + off.x, TOP + BODY_H / 2, z + off.z]} rotation={[0, r, 0]} />;
          }),
        )}
      </Instances>
    </>
  );
}

function Diodes() {
  return (
    <>
      <Instances limit={DIODES.length}>
        <boxGeometry args={[0.32, 0.09, 0.16]} />
        <meshStandardMaterial color="#111317" roughness={0.6} />
        {DIODES.map(([x, z, r = 0], i) => (
          <Instance key={i} position={[x, TOP + 0.045, z]} rotation={[0, r, 0]} />
        ))}
      </Instances>
      <Instances limit={DIODES.length}>
        <boxGeometry args={[0.04, 0.092, 0.162]} />
        <meshStandardMaterial color="#d7dbe2" roughness={0.5} />
        {DIODES.map(([x, z, r = 0], i) => {
          const off = new THREE.Vector3(0.11, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), r);
          return <Instance key={i} position={[x + off.x, TOP + 0.046, z + off.z]} rotation={[0, r, 0]} />;
        })}
      </Instances>
    </>
  );
}

function Electrolytic({ x, z, r, h }: { x: number; z: number; r: number; h: number }) {
  return (
    <group position={[x, TOP, z]}>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[r, r, h, 28]} />
        <meshStandardMaterial color="#1c2b63" roughness={0.45} metalness={0.2} />
      </mesh>
      {/* polarity stripe */}
      <mesh position={[r * 0.98, h / 2, 0]}>
        <boxGeometry args={[0.02, h * 0.96, r * 0.6]} />
        <meshStandardMaterial color="#c9d2df" roughness={0.5} />
      </mesh>
      {/* aluminium top with the scored vent */}
      <mesh position={[0, h + 0.001, 0]} rotation={[-R90, 0, 0]}>
        <circleGeometry args={[r * 0.97, 28]} />
        <meshStandardMaterial color="#b9c0cc" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, h + 0.003, 0]} rotation={[-R90, 0, Math.PI / 4]}>
        <planeGeometry args={[r * 1.3, 0.02]} />
        <meshStandardMaterial color="#5c6370" />
      </mesh>
      <mesh position={[0, h + 0.003, 0]} rotation={[-R90, 0, -Math.PI / 4]}>
        <planeGeometry args={[r * 1.3, 0.02]} />
        <meshStandardMaterial color="#5c6370" />
      </mesh>
    </group>
  );
}

function Led({ x, z, color, blinks }: { x: number; z: number; color: string; blinks: boolean }) {
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    const on = !blinks || Math.sin(clock.elapsedTime * 3.2) > -0.2;
    if (mat.current) mat.current.emissiveIntensity = on ? 2.4 : 0.15;
    if (light.current) light.current.intensity = on ? 1.6 : 0;
  });
  return (
    <group position={[x, TOP, z]}>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[0.2, 0.1, 0.13]} />
        <meshStandardMaterial ref={mat} color={color} emissive={color} emissiveIntensity={2} transparent opacity={0.9} toneMapped={false} />
      </mesh>
      <pointLight ref={light} color={color} distance={1.6} position={[0, 0.25, 0]} />
    </group>
  );
}

/** HC-49 crystal next to the MCU. */
function Crystal() {
  return (
    <group position={[-1.38, TOP, 0]} rotation={[0, R90, 0]}>
      <RoundedBox args={[0.62, 0.22, 0.24]} radius={0.1} smoothness={3} position={[0, 0.11, 0]}>
        <meshStandardMaterial color="#cfd5df" metalness={0.9} roughness={0.25} />
      </RoundedBox>
    </group>
  );
}

/** SOT-223 regulator + power inductor on the left (power) side. */
function PowerStage() {
  return (
    <group>
      <group position={[-5.95, TOP, 0]} rotation={[0, R90, 0]}>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.66, 0.12, 0.36]} />
          <meshStandardMaterial color="#121418" roughness={0.6} />
        </mesh>
        {/* tab */}
        <mesh position={[0, 0.015, -0.3]}>
          <boxGeometry args={[0.34, 0.03, 0.26]} />
          <meshStandardMaterial color="#c9ccd2" metalness={0.9} roughness={0.3} />
        </mesh>
        {[-0.23, 0, 0.23].map((dx) => (
          <mesh key={dx} position={[dx, 0.015, 0.25]}>
            <boxGeometry args={[0.07, 0.03, 0.16]} />
            <meshStandardMaterial color="#c9ccd2" metalness={0.9} roughness={0.3} />
          </mesh>
        ))}
      </group>
      <RoundedBox args={[0.5, 0.3, 0.5]} radius={0.06} smoothness={3} position={[-5.0, TOP + 0.15, 0]}>
        <meshStandardMaterial color="#2a2d33" roughness={0.75} />
      </RoundedBox>
    </group>
  );
}

/** A pin header: black plastic strip with gold pins. */
function Header({ x, z, cols, rows, rotY = 0 }: { x: number; z: number; cols: number; rows: number; rotY?: number }) {
  const pitch = 0.27;
  const pins: [number, number][] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) pins.push([(c - (cols - 1) / 2) * pitch, (r - (rows - 1) / 2) * pitch]);
  return (
    <group position={[x, TOP, z]} rotation={[0, rotY, 0]}>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[cols * pitch, 0.12, rows * pitch]} />
        <meshStandardMaterial color="#0e0f12" roughness={0.7} />
      </mesh>
      <Instances limit={pins.length}>
        <boxGeometry args={[0.045, 0.42, 0.045]} />
        <meshStandardMaterial color="#d8b25a" metalness={0.9} roughness={0.25} />
        {pins.map(([px, pz], i) => (
          <Instance key={i} position={[px, 0.21, pz]} />
        ))}
      </Instances>
    </group>
  );
}

/** Copper pads and short stubs under the parts, so they sit on the board instead of floating. */
function Pads() {
  const all: P[] = [...CAPS, ...RESISTORS];
  return (
    <Instances limit={all.length * 2}>
      <boxGeometry args={[0.09, 0.004, 0.15]} />
      <meshStandardMaterial color={theme.copper} metalness={0.8} roughness={0.35} />
      {all.flatMap(([x, z, r = 0], i) =>
        [-1, 1].map((s) => {
          const off = new THREE.Vector3(s * 0.13, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), r);
          return <Instance key={`${i}${s}`} position={[x + off.x, TOP + 0.002, z + off.z]} rotation={[0, r, 0]} />;
        }),
      )}
    </Instances>
  );
}

export function BoardParts() {
  return (
    <group>
      <Pads />
      <Chips0603 list={CAPS} body="#b48a52" />
      <Chips0603 list={RESISTORS} body="#15171b" />
      <Diodes />
      {ELECTROLYTICS.map(([x, z, r, h]) => (
        <Electrolytic key={`${x}${z}`} x={x} z={z} r={r} h={h} />
      ))}
      {LEDS.map(([x, z, c, b]) => (
        <Led key={`${x}${z}`} x={x} z={z} color={c} blinks={b} />
      ))}
      <Crystal />
      <PowerStage />
      <Header x={-2.6} z={4.05} cols={8} rows={2} />
      <Header x={2.4} z={-4.1} cols={6} rows={1} />
    </group>
  );
}
