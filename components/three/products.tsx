"use client";

import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { ProductSlug } from "@/lib/products";
import { MATERIALS, buildGear } from "./shared";
import { Cyl, EXTRA, Helix, Torus, annulus, type Mat, type Vec } from "./models";

/* ------------------------------------------------------------------ */
/* Materials and small helpers                                         */
/* ------------------------------------------------------------------ */

const M = {
  steel: MATERIALS.steel,
  dark: MATERIALS.dark,
  red: MATERIALS.red,
  chrome: { color: "#e6e9ee", metalness: 1, roughness: 0.08 },
  cast: { color: "#c4c8ce", metalness: 0.9, roughness: 0.4 },
  brass: { color: "#b98b3d", metalness: 1, roughness: 0.3 },
  rubber: EXTRA.black,
  paint: EXTRA.white,
  gear: { color: "#9a9183", metalness: 0.95, roughness: 0.38 },
  media: { color: "#e9e3d2", metalness: 0, roughness: 0.9 },
  blueSteel: { color: "#7f93a8", metalness: 0.9, roughness: 0.3 },
  beige: { color: "#cbbfa9", metalness: 0.55, roughness: 0.5 },
  black: { color: "#14171b", metalness: 0.4, roughness: 0.45 },
  label: { color: "#f6f6f6", metalness: 0, roughness: 0.6 },
} satisfies Record<string, Mat>;

function Box({ size, mat, pos = [0, 0, 0], rot = [0, 0, 0] }: { size: Vec; mat: Mat; pos?: Vec; rot?: Vec }) {
  return (
    <mesh position={pos} rotation={rot}>
      <boxGeometry args={size} />
      <meshStandardMaterial {...mat} />
    </mesh>
  );
}

function Ball({ r, mat, pos = [0, 0, 0] }: { r: number; mat: Mat; pos?: Vec }) {
  return (
    <mesh position={pos}>
      <sphereGeometry args={[r, 40, 24]} />
      <meshStandardMaterial {...mat} />
    </mesh>
  );
}

/** Places children at radius r, angle a around the Y axis, with local +X pointing outward. */
function Radial({ a, r, y = 0, children }: { a: number; r: number; y?: number; children: ReactNode }) {
  return (
    <group rotation={[0, -a, 0]}>
      <group position={[r, y, 0]}>{children}</group>
    </group>
  );
}

/** Same idea around the Z axis (for parts that face the viewer). */
function RadialZ({ a, r, z = 0, children }: { a: number; r: number; z?: number; children: ReactNode }) {
  return (
    <group rotation={[0, 0, a]}>
      <group position={[r, 0, z]}>{children}</group>
    </group>
  );
}

function Lathe({ pts, mat, seg = 56 }: { pts: [number, number][]; mat: Mat; seg?: number }) {
  const geo = useMemo(() => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), [pts, seg]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial {...mat} side={THREE.DoubleSide} />
    </mesh>
  );
}

const TAU = Math.PI * 2;
const HALF = Math.PI / 2;

/* ------------------------------------------------------------------ */
/* Transmission                                                        */
/* ------------------------------------------------------------------ */

function HollowShaft() {
  const tube = useMemo(() => annulus(0.62, 0.42, 2.3), []);
  return (
    <group scale={0.8}>
      <mesh geometry={tube} rotation={[HALF, 0, 0]}>
        <meshStandardMaterial {...M.chrome} />
      </mesh>
      {Array.from({ length: 14 }).map((_, i) => (
        <Radial key={i} a={(i / 14) * TAU} r={0.68} y={-0.45}>
          <Box size={[0.12, 1.1, 0.15]} mat={M.steel} />
        </Radial>
      ))}
      <Cyl r={0.72} h={0.06} mat={M.steel} pos={[0, 0.98, 0]} />
      <Cyl r={0.95} h={0.2} mat={M.dark} pos={[0, 1.1, 0]} />
      {Array.from({ length: 8 }).map((_, i) => (
        <Radial key={i} a={(i / 8) * TAU} r={0.93} y={1.12}>
          <Box size={[0.3, 0.34, 0.24]} mat={M.dark} />
        </Radial>
      ))}
      <Cyl r={0.55} h={0.3} mat={M.steel} pos={[0, -1.2, 0]} seg={6} />
    </group>
  );
}

function GearStack({ x, spin }: { x: number; spin: number }) {
  const geo = useMemo(() => buildGear({ teeth: 32, module: 0.06, depth: 0.22, bore: 0.3, holes: 0 }), []);
  const g = useRef<THREE.Group>(null!);
  useFrame((_, d) => {
    g.current.rotation.y += Math.min(d, 0.05) * spin;
  });
  return (
    <group position={[x, 0, 0]}>
      <group ref={g}>
        <group rotation={[HALF, 0, 0]}>
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh key={i} geometry={geo.geo} position={[0, 0, (i - 2.5) * 0.27]} rotation={[0, 0, i * 0.07]}>
              <meshStandardMaterial {...M.gear} />
            </mesh>
          ))}
          <Cyl r={0.42} h={0.14} mat={M.chrome} pos={[0, 0, -0.86]} rot={[HALF, 0, 0]} />
        </group>
      </group>
    </group>
  );
}

function TransmissionGears() {
  return (
    <group scale={0.85}>
      <GearStack x={-1.15} spin={0.4} />
      <GearStack x={1.15} spin={-0.4} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Engine                                                              */
/* ------------------------------------------------------------------ */

function AutomaticPulley() {
  return (
    <group scale={0.85} position={[-0.1, 0, 0]}>
      <Cyl r={0.78} h={0.5} mat={M.black} pos={[-0.7, 0.3, 0]} rot={[HALF, 0, 0]} />
      <Cyl r={0.62} h={0.08} mat={M.chrome} pos={[-0.7, 0.3, 0.29]} rot={[HALF, 0, 0]} />
      <Cyl r={0.2} h={0.62} mat={M.steel} pos={[-0.7, 0.3, 0.02]} rot={[HALF, 0, 0]} />
      <Box size={[1.7, 0.3, 0.34]} mat={M.dark} pos={[0.1, -0.1, -0.1]} rot={[0, 0, -0.22]} />
      <Cyl r={0.64} h={0.6} mat={M.blueSteel} pos={[0.9, -0.28, 0]} rot={[HALF, 0, 0]} />
      <Cyl r={0.34} h={0.62} mat={M.dark} pos={[0.9, -0.28, 0]} rot={[HALF, 0, 0]} />
      <Cyl r={0.14} h={0.66} mat={M.steel} pos={[0.9, -0.28, 0]} rot={[HALF, 0, 0]} />
      <Box size={[0.2, 0.3, 0.24]} mat={M.dark} pos={[-1.5, 0.4, 0]} />
    </group>
  );
}

const OIL_PUMP_OUTLINE: [number, number][] = [
  [-0.95, -0.7],
  [0.75, -0.95],
  [1.0, -0.2],
  [0.95, 0.6],
  [0.55, 1.15],
  [0.15, 1.1],
  [-0.25, 0.55],
  [-0.95, 0.35],
];

function OilPump() {
  const body = useMemo(() => {
    const s = new THREE.Shape();
    OIL_PUMP_OUTLINE.forEach(([x, y], i) => (i === 0 ? s.moveTo(x, y) : s.lineTo(x, y)));
    s.closePath();
    ([[0.45, 0.98, 0.1], [-0.72, 0.1, 0.09], [0.55, -0.7, 0.1]] as const).forEach(([x, y, r]) => {
      const h = new THREE.Path();
      h.absarc(x, y, r, 0, TAU, true);
      s.holes.push(h);
    });
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
    g.translate(0, 0, -0.17);
    return g;
  }, []);
  const gear = useMemo(() => buildGear({ teeth: 30, module: 0.04, depth: 0.2, bore: 0.16, holes: 0 }), []);
  const spin = useRef<THREE.Group>(null!);
  useFrame((_, d) => {
    spin.current.rotation.z += Math.min(d, 0.05) * 0.5;
  });
  return (
    <group scale={0.9} position={[0, -0.1, 0]}>
      <mesh geometry={body}>
        <meshStandardMaterial {...M.cast} />
      </mesh>
      <group position={[-0.05, -0.1, 0.28]}>
        <group ref={spin}>
          <mesh geometry={gear.geo}>
            <meshStandardMaterial {...M.steel} />
          </mesh>
        </group>
        <Cyl r={0.2} h={0.3} mat={M.chrome} pos={[0, 0, 0.1]} rot={[HALF, 0, 0]} />
        <Cyl r={0.09} h={0.34} mat={M.dark} pos={[0, 0, 0.12]} rot={[HALF, 0, 0]} />
      </group>
      <Cyl r={0.13} h={0.45} mat={M.cast} pos={[1.1, -0.3, 0]} rot={[0, 0, HALF]} />
      {([[0.45, 0.98], [-0.72, 0.1], [0.55, -0.7]] as const).map(([x, y]) => (
        <Cyl key={`${x}${y}`} r={0.14} h={0.07} mat={M.steel} pos={[x, y, 0.2]} rot={[HALF, 0, 0]} seg={6} />
      ))}
    </group>
  );
}

function FuelPump() {
  return (
    <group scale={0.88} position={[0, -0.3, 0]}>
      <Box size={[1.5, 0.12, 1.5]} mat={M.cast} pos={[0, -0.65, 0]} />
      {([[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]] as const).map(([x, z]) => (
        <group key={`${x}${z}`}>
          <Cyl r={0.06} h={0.5} mat={M.steel} pos={[x, -0.7, z]} />
          <Cyl r={0.12} h={0.1} mat={M.steel} pos={[x, -0.5, z]} seg={6} />
        </group>
      ))}
      <Cyl r={0.62} h={0.9} mat={M.cast} pos={[0, -0.1, 0]} />
      <Cyl r={0.56} h={0.7} mat={M.cast} pos={[0, 0.7, 0]} />
      <Torus r={0.6} tube={0.04} mat={M.steel} pos={[0, 0.34, 0]} rot={[HALF, 0, 0]} />
      <Box size={[0.9, 0.3, 0.12]} mat={M.cast} pos={[0.1, 0.3, 0.6]} />
      <Cyl r={0.2} h={0.12} mat={M.dark} pos={[0, 1.08, 0]} />
      <mesh position={[0, 1.12, 0]}>
        <sphereGeometry args={[0.24, 32, 16, 0, TAU, 0, HALF]} />
        <meshStandardMaterial {...M.black} />
      </mesh>
      {[0.55, 0.1].map((y) => (
        <group key={y}>
          <Cyl r={0.2} h={0.5} mat={M.cast} pos={[-0.7, y - 0.1, 0]} rot={[0, 0, HALF]} />
          <Cyl r={0.17} h={0.14} mat={M.brass} pos={[-0.98, y - 0.1, 0]} rot={[0, 0, HALF]} seg={6} />
        </group>
      ))}
      <Box size={[0.45, 0.3, 0.45]} mat={M.cast} pos={[0.72, 0.2, 0]} />
    </group>
  );
}

function PistonMini({ x }: { x: number }) {
  return (
    <group position={[x, 0.35, -0.2]} scale={0.7}>
      <Cyl r={0.7} h={0.9} mat={M.chrome} pos={[0, 0.25, 0]} />
      <Cyl r={0.66} h={0.6} mat={M.steel} pos={[0, -0.5, 0]} />
      {[0.55, 0.42, 0.29].map((y) => (
        <Torus key={y} r={0.7} tube={0.03} mat={M.dark} pos={[0, y, 0]} rot={[HALF, 0, 0]} />
      ))}
      <Cyl r={0.18} h={1.5} mat={M.dark} pos={[0, -0.42, 0]} rot={[0, 0, HALF]} />
    </group>
  );
}

function EngineSpareParts() {
  const lobes = useMemo(() => Array.from({ length: 8 }, (_, i) => ({ x: -1.15 + i * 0.33, a: i * 1.9 })), []);
  return (
    <group scale={0.85} position={[0, 0.1, 0]}>
      {[-1.2, 0, 1.2].map((x) => (
        <PistonMini key={x} x={x} />
      ))}
      <group position={[0, -0.85, 0.55]}>
        <Cyl r={0.08} h={2.9} mat={M.steel} rot={[0, 0, HALF]} />
        {lobes.map((l) => (
          <group key={l.x} position={[l.x, 0, 0]} rotation={[l.a, 0, 0]}>
            <mesh position={[0, 0.09, 0]} scale={[1, 1.5, 1]} rotation={[0, 0, HALF]}>
              <cylinderGeometry args={[0.16, 0.16, 0.14, 24]} />
              <meshStandardMaterial {...M.steel} />
            </mesh>
          </group>
        ))}
        {[-1.3, -0.5, 0.35, 1.3].map((x) => (
          <Cyl key={x} r={0.13} h={0.14} mat={M.chrome} pos={[x, 0, 0]} rot={[0, 0, HALF]} />
        ))}
      </group>
      <Torus r={0.45} tube={0.04} mat={M.dark} pos={[1.75, -0.25, 0.4]} rot={[1.1, 0.3, 0]} />
      <Torus r={0.45} tube={0.04} mat={M.dark} pos={[1.75, -0.4, 0.4]} rot={[1.1, 0.3, 0]} />
      {[0.1, 0.35].map((z) => (
        <Cyl key={z} r={0.09} h={0.7} mat={M.chrome} pos={[-1.7, -0.6, z]} rot={[0, 0, HALF]} />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Filters                                                             */
/* ------------------------------------------------------------------ */

function SpinOn({ r, h, x, cap = false }: { r: number; h: number; x: number; cap?: boolean }) {
  return (
    <group position={[x, h / 2 - 0.9, 0]}>
      <Cyl r={r} h={h} mat={M.paint} />
      <Cyl r={r * 1.02} h={0.12} mat={M.paint} pos={[0, h / 2 - 0.06, 0]} />
      {[h / 2 - 0.16, h / 2 - 0.22].map((y) => (
        <Torus key={y} r={r * 1.01} tube={0.018} mat={M.paint} pos={[0, y, 0]} rot={[HALF, 0, 0]} />
      ))}
      <Cyl r={r * 1.005} h={0.03} mat={M.black} pos={[0, 0.05, 0]} />
      <Cyl r={r * 1.005} h={0.03} mat={M.black} pos={[0, -0.25, 0]} />
      <group position={[0, -0.1, r + 0.005]}>
        <Torus r={0.17} tube={0.025} mat={M.black} />
        <Torus r={0.1} tube={0.015} mat={M.black} />
      </group>
      <Cyl r={r * 1.03} h={0.12} mat={M.dark} pos={[0, -h / 2 + 0.06, 0]} />
      <Torus r={r * 0.78} tube={0.035} mat={M.rubber} pos={[0, -h / 2 - 0.01, 0]} rot={[HALF, 0, 0]} />
      <Cyl r={0.2} h={0.14} mat={M.steel} pos={[0, -h / 2 - 0.02, 0]} />
      {Array.from({ length: 8 }).map((_, i) => (
        <Radial key={i} a={(i / 8) * TAU} r={r * 0.5} y={-h / 2 - 0.02}>
          <Cyl r={0.035} h={0.15} mat={M.dark} seg={16} />
        </Radial>
      ))}
      {cap && (
        <>
          <Cyl r={0.2} h={0.1} mat={M.black} pos={[0, h / 2 + 0.05, 0]} />
          <Cyl r={0.12} h={0.1} mat={M.black} pos={[0, h / 2 + 0.14, 0]} />
        </>
      )}
    </group>
  );
}

function OilFilters() {
  return (
    <group scale={0.88}>
      <SpinOn r={0.45} h={1.25} x={-1.2} />
      <SpinOn r={0.56} h={1.75} x={0} />
      <SpinOn r={0.42} h={1.1} x={1.2} />
    </group>
  );
}

function FuelFilters() {
  return (
    <group scale={0.85}>
      <SpinOn r={0.5} h={1.45} x={-0.75} cap />
      <SpinOn r={0.56} h={1.95} x={0.75} cap />
    </group>
  );
}

function Cartridge({ r, h, x, accent = false }: { r: number; h: number; x: number; accent?: boolean }) {
  const helix = useMemo(() => new THREE.TubeGeometry(new Helix(r + 0.012, h, 7), 320, 0.014, 8, false), [r, h]);
  return (
    <group position={[x, h / 2 - 0.95, 0]}>
      <Cyl r={r} h={h} mat={M.media} />
      <mesh geometry={helix}>
        <meshStandardMaterial {...M.chrome} />
      </mesh>
      <Cyl r={r + 0.06} h={0.14} mat={M.black} pos={[0, h / 2 + 0.07, 0]} />
      <Torus r={r * 0.82} tube={0.035} mat={M.black} pos={[0, h / 2 + 0.15, 0]} rot={[HALF, 0, 0]} />
      {accent && <Torus r={r + 0.02} tube={0.02} mat={M.red} pos={[0, h / 2 + 0.01, 0]} rot={[HALF, 0, 0]} />}
      <Cyl r={r + 0.05} h={0.14} mat={M.black} pos={[0, -h / 2 - 0.07, 0]} />
    </group>
  );
}

function AirFilters() {
  return (
    <group scale={0.82}>
      <Cartridge r={0.46} h={1.5} x={-0.85} accent />
      <Cartridge r={0.62} h={1.85} x={0.8} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Suspension and steering                                             */
/* ------------------------------------------------------------------ */

const BJ_HOUSING: [number, number][] = [[0.001, 0], [0.45, 0], [0.5, 0.12], [0.5, 0.55], [0.4, 0.72], [0.2, 0.74]];
const BJ_BOOT: [number, number][] = [[0.2, 0.7], [0.34, 0.78], [0.4, 0.92], [0.3, 1.06], [0.2, 1.16]];

function BallJoint() {
  return (
    <group scale={0.8} position={[0, -0.15, 0]}>
      <Cyl r={0.13} h={1.5} mat={M.steel} pos={[0, -0.75, 0]} />
      {[-0.25, -0.4, -0.55, -0.7, -0.85, -1.0, -1.15, -1.3].map((y) => (
        <Torus key={y} r={0.135} tube={0.018} mat={M.chrome} pos={[0, y, 0]} rot={[HALF, 0, 0]} />
      ))}
      <Lathe pts={BJ_HOUSING} mat={M.dark} />
      <Lathe pts={BJ_BOOT} mat={M.rubber} />
      <Ball r={0.27} mat={M.chrome} pos={[0, 1.0, 0]} />
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.1, 0.17, 0.55, 32]} />
        <meshStandardMaterial {...M.steel} />
      </mesh>
      <Cyl r={0.24} h={0.22} mat={M.steel} pos={[0, 1.72, 0]} seg={6} />
      <Box size={[0.5, 0.05, 0.07]} mat={M.dark} pos={[0, 1.84, 0]} />
      <Torus r={0.1} tube={0.015} mat={M.brass} pos={[0, 1.72, 0]} rot={[HALF, 0, 0]} />
    </group>
  );
}

function ShockEye({ x }: { x: number }) {
  return (
    <group position={[x, 0, 0]}>
      <Cyl r={0.42} h={0.6} mat={M.black} rot={[HALF, 0, 0]} />
      <Cyl r={0.24} h={0.64} mat={M.brass} rot={[HALF, 0, 0]} />
      <Cyl r={0.14} h={0.66} mat={M.dark} rot={[HALF, 0, 0]} />
    </group>
  );
}

function ShockAbsorber() {
  return (
    <group scale={0.62} position={[-0.1, 0, 0]}>
      <ShockEye x={-1.7} />
      <ShockEye x={1.95} />
      <Cyl r={0.32} h={1.5} mat={M.black} pos={[-0.5, 0, 0]} rot={[0, 0, HALF]} />
      <Cyl r={0.42} h={0.8} mat={M.black} pos={[0.65, 0, 0]} rot={[0, 0, HALF]} />
      <Torus r={0.43} tube={0.04} mat={M.steel} pos={[0.27, 0, 0]} rot={[0, HALF, 0]} />
      <Torus r={0.43} tube={0.03} mat={M.steel} pos={[1.0, 0, 0]} rot={[0, HALF, 0]} />
      <Cyl r={0.1} h={0.55} mat={M.chrome} pos={[1.3, 0, 0]} rot={[0, 0, HALF]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Axle and differential                                               */
/* ------------------------------------------------------------------ */

function DifferentialAssembly() {
  return (
    <group scale={0.72} position={[0, -0.35, 0]}>
      <Cyl r={0.85} h={0.22} mat={M.steel} pos={[0, -1.0, 0]} />
      <Cyl r={0.65} h={0.14} mat={M.chrome} pos={[0, -1.14, 0]} />
      <Cyl r={1.0} h={0.75} mat={M.steel} pos={[0, -0.35, 0]} />
      <Torus r={1.0} tube={0.03} mat={M.dark} pos={[0, -0.35, 0]} rot={[HALF, 0, 0]} />
      {[0.7, 3.84].map((a) => (
        <Radial key={a} a={a} r={1.0} y={-0.35}>
          <Cyl r={0.13} h={0.07} mat={M.dark} rot={[0, 0, HALF]} />
        </Radial>
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <Radial key={i} a={(i / 14) * TAU} r={0.88} y={0.06}>
          <Cyl r={0.055} h={0.07} mat={M.dark} seg={6} />
        </Radial>
      ))}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.45, 0.85, 0.74, 48]} />
        <meshStandardMaterial {...M.cast} />
      </mesh>
      <Cyl r={0.3} h={0.25} mat={M.steel} pos={[0, 0.88, 0]} />
      <Cyl r={0.26} h={0.9} mat={M.chrome} pos={[0, 1.4, 0]} />
      {Array.from({ length: 20 }).map((_, i) => (
        <Radial key={i} a={(i / 20) * TAU} r={0.27} y={1.55}>
          <Box size={[0.05, 0.6, 0.06]} mat={M.steel} />
        </Radial>
      ))}
      <Cyl r={0.13} h={0.3} mat={M.steel} pos={[0, 2.0, 0]} />
    </group>
  );
}

function Bevel({ y, phase }: { y: number; phase: number }) {
  return (
    <group position={[0, y, 0]} rotation={[0, phase, 0]}>
      <mesh>
        <cylinderGeometry args={[0.86, 0.46, 0.34, 48]} />
        <meshStandardMaterial {...M.gear} />
      </mesh>
      {Array.from({ length: 20 }).map((_, i) => (
        <Radial key={i} a={(i / 20) * TAU} r={0.7}>
          <Box size={[0.1, 0.46, 0.17]} mat={M.gear} rot={[0, 0, -0.85]} />
        </Radial>
      ))}
      <Cyl r={0.42} h={0.3} mat={M.chrome} pos={[0, -0.31, 0]} />
    </group>
  );
}

function DifferentialGears() {
  const g = useRef<THREE.Group>(null!);
  useFrame((_, d) => {
    g.current.rotation.y += Math.min(d, 0.05) * 0.2;
  });
  return (
    <group scale={0.72} position={[0, 0.15, 0]}>
      {[-1.05, 1.05].map((x, col) => (
        <group key={x} position={[x, 0, 0]} ref={col === 0 ? g : undefined}>
          {[0, 1, 2, 3].map((i) => (
            <Bevel key={i} y={(i - 1.5) * 0.58} phase={i * 0.2 + col * 0.1} />
          ))}
          {col === 1 && <Cyl r={0.5} h={0.4} mat={M.chrome} pos={[0, -1.25, 0]} />}
        </group>
      ))}
    </group>
  );
}

function TruckBearing() {
  const outer = useMemo(() => annulus(1.1, 0.88, 0.4), []);
  const inner = useMemo(() => annulus(0.72, 0.46, 0.5), []);
  const g = useRef<THREE.Group>(null!);
  useFrame((_, d) => {
    g.current.rotation.z += Math.min(d, 0.05) * 0.4;
  });
  return (
    <group rotation={[-0.15, 0, 0]} scale={0.95}>
      <group ref={g}>
        <mesh geometry={outer}>
          <meshStandardMaterial {...M.chrome} />
        </mesh>
        <mesh geometry={inner}>
          <meshStandardMaterial {...M.steel} />
        </mesh>
        {Array.from({ length: 18 }).map((_, i) => (
          <RadialZ key={i} a={(i / 18) * TAU} r={0.79}>
            <group rotation={[0, 0.12, 0]}>
              <mesh rotation={[HALF, 0, 0]}>
                <cylinderGeometry args={[0.075, 0.092, 0.44, 24]} />
                <meshStandardMaterial {...M.steel} />
              </mesh>
            </group>
          </RadialZ>
        ))}
        <Torus r={0.79} tube={0.025} mat={M.dark} pos={[0, 0, 0.2]} />
        <Torus r={0.79} tube={0.025} mat={M.dark} pos={[0, 0, -0.2]} />
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Cabin                                                               */
/* ------------------------------------------------------------------ */

function CabTiltPump() {
  return (
    <group scale={0.8} position={[0, -0.1, 0]}>
      <Box size={[1.9, 1.5, 1.0]} mat={M.beige} />
      <Box size={[1.94, 0.1, 1.04]} mat={M.cast} pos={[0, 0.7, 0]} />
      <mesh position={[0, -0.05, 0.505]}>
        <planeGeometry args={[1.5, 0.85]} />
        <meshStandardMaterial {...M.label} />
      </mesh>
      <mesh position={[0.62, -0.05, 0.508]}>
        <planeGeometry args={[0.3, 0.85]} />
        <meshStandardMaterial color="#d8161f" roughness={0.5} />
      </mesh>
      <mesh position={[-0.3, 0.05, 0.508]}>
        <planeGeometry args={[0.5, 0.3]} />
        <meshStandardMaterial color="#d8161f" roughness={0.5} />
      </mesh>
      <Box size={[0.5, 0.55, 0.45]} mat={M.cast} pos={[0.55, 1.0, 0]} />
      <Torus r={0.22} tube={0.06} mat={M.dark} pos={[0.55, 1.12, 0.23]} />
      {[-0.7, -0.2].map((x) => (
        <Cyl key={x} r={0.1} h={0.12} mat={M.steel} pos={[x, 0.82, 0.25]} />
      ))}
      <Cyl r={0.15} h={0.3} mat={M.cast} pos={[-1.05, 0.2, 0]} rot={[0, 0, HALF]} seg={6} />
      <Cyl r={0.06} h={0.7} mat={M.steel} pos={[-0.6, 0.78, -0.3]} rot={[0, 0, 0.9]} />
      <Ball r={0.1} mat={M.steel} pos={[-0.3, 1.08, -0.3]} />
      <Cyl r={0.13} h={0.18} mat={M.cast} pos={[1.0, 0.15, 0]} rot={[0, 0, HALF]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

const MODELS: Record<ProductSlug, { Model: () => React.JSX.Element; scale?: number; tilt?: number }> = {
  "hollow-shaft": { Model: HollowShaft },
  "automatic-pulley": { Model: AutomaticPulley, tilt: -0.1 },
  "ball-joint": { Model: BallJoint },
  "oil-filter": { Model: OilFilters },
  "fuel-filter": { Model: FuelFilters },
  "air-filter": { Model: AirFilters },
  "oil-pump": { Model: OilPump, tilt: -0.1 },
  "fuel-pump": { Model: FuelPump },
  "shock-absorber": { Model: ShockAbsorber, scale: 1.3, tilt: -0.12 },
  "differential-assembly": { Model: DifferentialAssembly },
  "truck-bearing": { Model: TruckBearing, tilt: -0.1 },
  "transmission-gears": { Model: TransmissionGears },
  "differential-gears": { Model: DifferentialGears },
  "cab-tilt-pump": { Model: CabTiltPump, tilt: -0.1 },
  "engine-spare-parts": { Model: EngineSpareParts, tilt: -0.15 },
};

export function ProductModel({ slug }: { slug: ProductSlug }) {
  const { Model, scale = 1, tilt = 0 } = MODELS[slug];
  return (
    <group scale={scale} rotation={[tilt, 0, 0]}>
      <Model />
    </group>
  );
}
