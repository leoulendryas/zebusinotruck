"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { ProductId } from "@/lib/data";
import { MATERIALS, buildGear, buildRotor } from "./shared";

export type Vec = [number, number, number];
export type Mat = { color: string; metalness: number; roughness: number };

export const EXTRA = {
  white: { color: "#f1f2f4", metalness: 0.15, roughness: 0.5 },
  friction: { color: "#4a3d34", metalness: 0.1, roughness: 0.85 },
  black: { color: "#16191d", metalness: 0.2, roughness: 0.6 },
  blade: { color: "#2b3138", metalness: 0.35, roughness: 0.45 },
} satisfies Record<string, Mat>;

export function Cyl({
  r,
  h,
  mat,
  pos = [0, 0, 0],
  rot = [0, 0, 0],
  seg = 48,
}: {
  r: number;
  h: number;
  mat: Mat;
  pos?: Vec;
  rot?: Vec;
  seg?: number;
}) {
  return (
    <mesh position={pos} rotation={rot}>
      <cylinderGeometry args={[r, r, h, seg]} />
      <meshStandardMaterial {...mat} />
    </mesh>
  );
}

export function Torus({ r, tube, mat, pos = [0, 0, 0], rot = [0, 0, 0] }: { r: number; tube: number; mat: Mat; pos?: Vec; rot?: Vec }) {
  return (
    <mesh position={pos} rotation={rot}>
      <torusGeometry args={[r, tube, 16, 72]} />
      <meshStandardMaterial {...mat} />
    </mesh>
  );
}

export function annulus(outer: number, inner: number, depth: number) {
  const s = new THREE.Shape();
  s.absarc(0, 0, outer, 0, Math.PI * 2, false);
  const h = new THREE.Path();
  h.absarc(0, 0, inner, 0, Math.PI * 2, true);
  s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 64 });
  g.translate(0, 0, -depth / 2);
  return g;
}

/* ---------------- engine: piston ---------------- */
function Piston() {
  return (
    <group>
      <Cyl r={0.78} h={1.0} mat={MATERIALS.steel} pos={[0, 0.3, 0]} />
      <Cyl r={0.74} h={0.75} mat={{ ...MATERIALS.steel, roughness: 0.4 }} pos={[0, -0.57, 0]} />
      {[0.62, 0.48, 0.34].map((y) => (
        <Torus key={y} r={0.78} tube={0.035} mat={MATERIALS.dark} pos={[0, y, 0]} rot={[Math.PI / 2, 0, 0]} />
      ))}
      <Cyl r={0.2} h={1.7} mat={MATERIALS.dark} pos={[0, -0.5, 0]} rot={[0, 0, Math.PI / 2]} />
      <Cyl r={0.5} h={0.04} mat={MATERIALS.red} pos={[0, 0.81, 0]} />
    </group>
  );
}

/* ---------------- filters: oil filter ---------------- */
function OilFilter() {
  return (
    <group>
      <Cyl r={0.8} h={1.7} mat={EXTRA.white} />
      <Cyl r={0.806} h={0.55} mat={MATERIALS.red} pos={[0, 0.05, 0]} />
      <Cyl r={0.78} h={0.08} mat={MATERIALS.dark} pos={[0, 0.88, 0]} />
      <Cyl r={0.86} h={0.14} mat={MATERIALS.dark} pos={[0, -0.9, 0]} />
      <Torus r={0.62} tube={0.05} mat={EXTRA.black} pos={[0, -0.98, 0]} rot={[Math.PI / 2, 0, 0]} />
      <Cyl r={0.3} h={0.16} mat={MATERIALS.steel} pos={[0, -0.92, 0]} />
      {[0.62, -0.58].map((y) => (
        <Torus key={y} r={0.8} tube={0.022} mat={EXTRA.white} pos={[0, y, 0]} rot={[Math.PI / 2, 0, 0]} />
      ))}
    </group>
  );
}

/* ---------------- clutch: friction disc ---------------- */
function ClutchDisc() {
  const ring = useMemo(() => annulus(1.05, 0.45, 0.12), []);
  const plate = useMemo(() => annulus(0.98, 0.3, 0.06), []);
  const g = useRef<THREE.Group>(null!);
  useFrame((_, d) => {
    g.current.rotation.z += Math.min(d, 0.05) * 0.35;
  });
  return (
    <group ref={g}>
      <mesh geometry={ring} position={[0, 0, 0.0]}>
        <meshStandardMaterial {...EXTRA.friction} />
      </mesh>
      <mesh geometry={plate} position={[0, 0, 0.09]}>
        <meshStandardMaterial {...MATERIALS.steel} />
      </mesh>
      <Cyl r={0.38} h={0.36} mat={MATERIALS.dark} pos={[0, 0, 0.2]} rot={[Math.PI / 2, 0, 0]} />
      <Cyl r={0.2} h={0.42} mat={MATERIALS.steel} pos={[0, 0, 0.2]} rot={[Math.PI / 2, 0, 0]} />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0.15]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.1, 0.26, 0.1]} />
            <meshStandardMaterial {...MATERIALS.red} />
          </mesh>
        );
      })}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.13;
        return (
          <Cyl key={i} r={0.035} h={0.1} mat={MATERIALS.steel} pos={[Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0.13]} rot={[Math.PI / 2, 0, 0]} seg={16} />
        );
      })}
    </group>
  );
}

/* ---------------- transmission: meshing gear pair ---------------- */
function GearPair() {
  const A = useMemo(() => buildGear({ teeth: 20, module: 0.12, depth: 0.4, bore: 0.2, holes: 5 }), []);
  const B = useMemo(() => buildGear({ teeth: 12, module: 0.12, depth: 0.4, bore: 0.14, holes: 4 }), []);
  const a = useRef<THREE.Group>(null!);
  const b = useRef<THREE.Group>(null!);
  const t = useRef(0);
  const dist = A.pitch + B.pitch;
  useFrame((_, d) => {
    t.current += Math.min(d, 0.05) * 0.4;
    a.current.rotation.z = t.current;
    // direction from A to B is 0 rad, so the phase term reduces to this.
    b.current.rotation.z = -(A.teeth / B.teeth) * t.current + Math.PI - Math.PI / B.teeth;
  });
  return (
    <group position={[-dist / 2, 0, 0]}>
      <group ref={a}>
        <mesh geometry={A.geo}>
          <meshStandardMaterial {...MATERIALS.red} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.44, 0.44, 0.6, 40]} />
          <meshStandardMaterial {...MATERIALS.dark} />
        </mesh>
      </group>
      <group ref={b} position={[dist, 0, 0]}>
        <mesh geometry={B.geo}>
          <meshStandardMaterial {...MATERIALS.steel} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.31, 0.31, 0.6, 40]} />
          <meshStandardMaterial {...MATERIALS.dark} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------------- brakes: ventilated rotor ---------------- */
function Rotor() {
  const geo = useMemo(() => buildRotor(), []);
  const g = useRef<THREE.Group>(null!);
  useFrame((_, d) => {
    g.current.rotation.z += Math.min(d, 0.05) * 0.5;
  });
  return (
    <group ref={g}>
      <mesh geometry={geo}>
        <meshStandardMaterial {...MATERIALS.rotor} />
      </mesh>
      <Cyl r={0.38} h={0.26} mat={MATERIALS.dark} pos={[0, 0, 0.17]} rot={[Math.PI / 2, 0, 0]} />
    </group>
  );
}

/* ---------------- axle: driveshaft with flanges ---------------- */
function Driveshaft() {
  const g = useRef<THREE.Group>(null!);
  useFrame((_, d) => {
    g.current.rotation.x += Math.min(d, 0.05) * 0.9;
  });
  return (
    <group ref={g}>
      <Cyl r={0.2} h={3.1} mat={MATERIALS.steel} rot={[0, 0, Math.PI / 2]} />
      <Cyl r={0.32} h={0.5} mat={MATERIALS.dark} rot={[0, 0, Math.PI / 2]} />
      {[-1.5, 1.5].map((x) => (
        <group key={x}>
          <Cyl r={0.58} h={0.13} mat={MATERIALS.dark} pos={[x, 0, 0]} rot={[0, 0, Math.PI / 2]} />
          <Cyl r={0.32} h={0.28} mat={MATERIALS.steel} pos={[x - Math.sign(x) * 0.18, 0, 0]} rot={[0, 0, Math.PI / 2]} />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <Cyl key={i} r={0.06} h={0.2} mat={MATERIALS.red} pos={[x, Math.cos(a) * 0.43, Math.sin(a) * 0.43]} rot={[0, 0, Math.PI / 2]} seg={6} />
            );
          })}
        </group>
      ))}
    </group>
  );
}

/* ---------------- suspension: coil spring ---------------- */
export class Helix extends THREE.Curve<THREE.Vector3> {
  constructor(
    private radius: number,
    private height: number,
    private turns: number,
  ) {
    super();
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const a = t * this.turns * Math.PI * 2;
    return target.set(Math.cos(a) * this.radius, (t - 0.5) * this.height, Math.sin(a) * this.radius);
  }
}

function Spring() {
  const geo = useMemo(() => new THREE.TubeGeometry(new Helix(0.62, 2.0, 7), 420, 0.09, 16, false), []);
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial {...MATERIALS.red} />
      </mesh>
      <Cyl r={0.82} h={0.08} mat={MATERIALS.dark} pos={[0, 1.08, 0]} />
      <Cyl r={0.82} h={0.08} mat={MATERIALS.dark} pos={[0, -1.08, 0]} />
      <Cyl r={0.12} h={2.4} mat={MATERIALS.steel} />
    </group>
  );
}

/* ---------------- cooling: fan ---------------- */
function Fan() {
  const blade = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.1, 0);
    s.bezierCurveTo(-0.22, 0.35, -0.2, 0.75, 0, 0.95);
    s.bezierCurveTo(0.26, 0.8, 0.3, 0.4, 0.12, 0);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false });
  }, []);
  const g = useRef<THREE.Group>(null!);
  useFrame((_, d) => {
    g.current.rotation.z -= Math.min(d, 0.05) * 1.4;
  });
  return (
    <group>
      <group ref={g}>
        {Array.from({ length: 9 }).map((_, i) => (
          <group key={i} rotation={[0, 0, (i / 9) * Math.PI * 2]}>
            <mesh geometry={blade} position={[0, 0.25, 0]} rotation={[0, 0.5, 0]}>
              <meshStandardMaterial {...EXTRA.blade} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
        <Cyl r={0.3} h={0.28} mat={MATERIALS.dark} rot={[Math.PI / 2, 0, 0]} />
        <Cyl r={0.16} h={0.32} mat={MATERIALS.red} rot={[Math.PI / 2, 0, 0]} />
      </group>
      <Torus r={1.24} tube={0.05} mat={MATERIALS.steel} />
    </group>
  );
}

/* ---------------- electrical: alternator ---------------- */
function Alternator() {
  return (
    <group>
      <Cyl r={0.8} h={0.9} mat={MATERIALS.dark} rot={[Math.PI / 2, 0, 0]} />
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.82, Math.sin(a) * 0.82, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.1, 0.09, 0.84]} />
            <meshStandardMaterial {...MATERIALS.dark} />
          </mesh>
        );
      })}
      <Cyl r={0.7} h={0.25} mat={MATERIALS.steel} pos={[0, 0, 0.55]} rot={[Math.PI / 2, 0, 0]} />
      <Cyl r={0.38} h={0.3} mat={MATERIALS.steel} pos={[0, 0, 0.8]} rot={[Math.PI / 2, 0, 0]} />
      {[0.72, 0.8, 0.88].map((z) => (
        <Torus key={z} r={0.38} tube={0.03} mat={MATERIALS.dark} pos={[0, 0, z]} />
      ))}
      <Cyl r={0.14} h={0.1} mat={MATERIALS.red} pos={[0, 0, 0.99]} rot={[Math.PI / 2, 0, 0]} seg={6} />
      <Cyl r={0.1} h={0.3} mat={MATERIALS.red} pos={[0.38, 0.38, -0.55]} rot={[Math.PI / 2, 0, 0]} seg={24} />
      <mesh position={[0, -0.9, 0]}>
        <boxGeometry args={[0.7, 0.2, 0.5]} />
        <meshStandardMaterial {...MATERIALS.steel} />
      </mesh>
    </group>
  );
}

/* ---------------- cabin & body: headlamp ---------------- */
function Headlamp() {
  return (
    <group>
      <Cyl r={0.95} h={0.5} mat={MATERIALS.dark} pos={[0, 0, -0.1]} rot={[Math.PI / 2, 0, 0]} />
      <mesh position={[0, 0, 0.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <sphereGeometry args={[0.85, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial {...MATERIALS.steel} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <sphereGeometry args={[0.12, 24, 16]} />
        <meshStandardMaterial color="#fff6d6" emissive="#fff0b8" emissiveIntensity={2.2} />
      </mesh>
      <mesh position={[0, 0, 0.42]} scale={[1, 1, 0.26]}>
        <sphereGeometry args={[0.92, 64, 32]} />
        <meshPhysicalMaterial color="#ffffff" transmission={0.92} thickness={0.35} roughness={0.04} ior={1.4} transparent />
      </mesh>
      <Torus r={0.93} tube={0.07} mat={MATERIALS.steel} pos={[0, 0, 0.4]} />
      <Torus r={0.35} tube={0.03} mat={MATERIALS.red} pos={[0, 0, 0.12]} />
    </group>
  );
}

const MODELS: Record<ProductId, { Model: () => React.JSX.Element; scale: number; tilt?: number }> = {
  engine: { Model: Piston, scale: 1 },
  filters: { Model: OilFilter, scale: 1.05 },
  clutch: { Model: ClutchDisc, scale: 1.05, tilt: -0.25 },
  transmission: { Model: GearPair, scale: 0.88 },
  brakes: { Model: Rotor, scale: 1.05, tilt: -0.25 },
  axle: { Model: Driveshaft, scale: 0.78 },
  suspension: { Model: Spring, scale: 0.95 },
  cooling: { Model: Fan, scale: 0.85, tilt: -0.2 },
  electrical: { Model: Alternator, scale: 1 },
  cabin: { Model: Headlamp, scale: 1.05, tilt: -0.2 },
};

export function PartModel({ id }: { id: ProductId }) {
  const { Model, scale, tilt = 0 } = MODELS[id];
  return (
    <group scale={scale} rotation={[tilt, 0, 0]}>
      <Model />
    </group>
  );
}
