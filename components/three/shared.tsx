"use client";

import * as THREE from "three";
import { Environment, Lightformer } from "@react-three/drei";

type GearSpec = { teeth: number; module: number; depth: number; bore: number; holes: number };

/** A spur gear with real tooth spacing, a bore and lightening holes. */
export function buildGear({ teeth, module: m, depth, bore, holes }: GearSpec) {
  const pitch = (teeth * m) / 2;
  const outer = pitch + m;
  const root = pitch - 1.2 * m;
  const step = (Math.PI * 2) / teeth;

  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts: [number, number][] = [
      [a - 0.26 * step, root],
      [a - 0.11 * step, outer],
      [a + 0.11 * step, outer],
      [a + 0.26 * step, root],
    ];
    pts.forEach(([ang, r], j) => {
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (i === 0 && j === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();

  const boreHole = new THREE.Path();
  boreHole.absarc(0, 0, bore, 0, Math.PI * 2, true);
  shape.holes.push(boreHole);

  if (holes > 0) {
    const thickness = root - bore;
    const ringR = bore + thickness * 0.5;
    const holeR = thickness * 0.2;
    for (let i = 0; i < holes; i++) {
      const a = (i / holes) * Math.PI * 2;
      const h = new THREE.Path();
      h.absarc(Math.cos(a) * ringR, Math.sin(a) * ringR, holeR, 0, Math.PI * 2, true);
      shape.holes.push(h);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: m * 0.18,
    bevelSize: m * 0.05,
    bevelSegments: 3,
    curveSegments: 32,
  });
  geo.translate(0, 0, -depth / 2);
  return { geo, pitch, teeth, bore, depth };
}

/** A ventilated brake rotor with a centre hat. */
export function buildRotor() {
  const R = 1.05;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, R, 0, Math.PI * 2, false);

  const centre = new THREE.Path();
  centre.absarc(0, 0, 0.3, 0, Math.PI * 2, true);
  shape.holes.push(centre);

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const p = new THREE.Path();
    p.absarc(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.055, 0, Math.PI * 2, true);
    shape.holes.push(p);
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + 0.07;
    const p = new THREE.Path();
    p.absarc(Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0.055, 0, Math.PI * 2, true);
    shape.holes.push(p);
  }

  const depth = 0.16;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 2,
    curveSegments: 48,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}


export const MATERIALS = {
  red: { color: "#d8161f", metalness: 0.55, roughness: 0.3 },
  steel: { color: "#cfd4db", metalness: 1, roughness: 0.2 },
  dark: { color: "#3a414b", metalness: 0.9, roughness: 0.32 },
  rotor: { color: "#a3aab4", metalness: 1, roughness: 0.28 },
};

export function Boss({ radius, length }: { radius: number; length: number }) {
  return (
    <>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius, radius, length, 48]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.55, radius * 0.55, length * 1.04, 32]} />
        <meshStandardMaterial {...MATERIALS.steel} />
      </mesh>
    </>
  );
}


/** A soft studio: big light panels reflected in the metal, no network needed. */
export function Studio() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} />
      <directionalLight position={[-6, -2, 4]} intensity={0.5} color="#ffd9d6" />
      <Environment resolution={256} frames={1}>
        <mesh scale={100}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#aeb5bf" side={THREE.BackSide} />
        </mesh>
        <Lightformer form="rect" intensity={5} position={[0, 5, -4]} scale={[14, 4, 1]} />
        <Lightformer form="rect" intensity={3} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2.5} position={[6, 0, 3]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} color="#ffe1de" />
        <Lightformer form="ring" intensity={2.5} position={[0, -3, 4]} scale={5} />
      </Environment>
    </>
  );
}

