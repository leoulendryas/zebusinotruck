"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */

type GearSpec = { teeth: number; module: number; depth: number; bore: number; holes: number };

/** A spur gear with real tooth spacing, a bore and lightening holes. */
function buildGear({ teeth, module: m, depth, bore, holes }: GearSpec) {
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
function buildRotor() {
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

/* ------------------------------------------------------------------ */
/* Parts                                                               */
/* ------------------------------------------------------------------ */

const MATERIALS = {
  red: { color: "#d8161f", metalness: 0.55, roughness: 0.3 },
  steel: { color: "#cfd4db", metalness: 1, roughness: 0.2 },
  dark: { color: "#3a414b", metalness: 0.9, roughness: 0.32 },
  rotor: { color: "#a3aab4", metalness: 1, roughness: 0.28 },
};

function Boss({ radius, length }: { radius: number; length: number }) {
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

type Rig = {
  speed: MutableRefObject<number>;
  pointer: MutableRefObject<{ x: number; y: number }>;
};

function Assembly({ speed, pointer }: Rig) {
  const root = useRef<THREE.Group>(null!);
  const gearA = useRef<THREE.Group>(null!);
  const gearB = useRef<THREE.Group>(null!);
  const gearC = useRef<THREE.Group>(null!);
  const rotor = useRef<THREE.Group>(null!);
  const clock = useRef(0);
  const { viewport } = useThree();

  const m = 0.12;
  const A = useMemo(() => buildGear({ teeth: 24, module: m, depth: 0.42, bore: 0.22, holes: 6 }), []);
  const B = useMemo(() => buildGear({ teeth: 14, module: m, depth: 0.42, bore: 0.16, holes: 5 }), []);
  const C = useMemo(() => buildGear({ teeth: 10, module: m, depth: 0.42, bore: 0.12, holes: 4 }), []);
  const rotorGeo = useMemo(() => buildRotor(), []);

  // Gear A sits at the origin; B meshes with A at angle phi, C meshes with B at angle psi.
  const phi = 0.66;
  const psi = -0.52;
  const posB = useMemo(() => {
    const d = A.pitch + B.pitch;
    return new THREE.Vector3(Math.cos(phi) * d, Math.sin(phi) * d, 0);
  }, [A.pitch, B.pitch]);
  const posC = useMemo(() => {
    const d = B.pitch + C.pitch;
    return new THREE.Vector3(posB.x + Math.cos(psi) * d, posB.y + Math.sin(psi) * d, 0);
  }, [B.pitch, C.pitch, posB, psi]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    clock.current += dt * speed.current;
    const thA = clock.current;

    // Tooth-accurate meshing: opposite rotation, ratio of tooth counts, phase-matched.
    const thB = -(A.teeth / B.teeth) * thA + phi * (1 + A.teeth / B.teeth) + Math.PI - Math.PI / B.teeth;
    const thC = -(B.teeth / C.teeth) * thB + psi * (1 + B.teeth / C.teeth) + Math.PI - Math.PI / C.teeth;

    gearA.current.rotation.z = thA;
    gearB.current.rotation.z = thB;
    gearC.current.rotation.z = thC;
    rotor.current.rotation.z += dt * speed.current * 0.9;

    // Gentle pointer parallax on the whole assembly.
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, -0.38 + pointer.current.x * 0.22, 3, dt);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, 0.18 - pointer.current.y * 0.14, 3, dt);
  });

  const narrow = viewport.width < 7.2;
  const scale = narrow
    ? Math.min(0.95, viewport.width / 7.8, viewport.height / 5.2)
    : Math.min(1.1, viewport.width / 8.4, viewport.height / 5.4);
  const offsetX = narrow ? 0.35 : -0.7;
  const offsetY = narrow ? -0.35 : -0.45;

  return (
    <group ref={root} scale={scale}>
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.35}>
        <group position={[offsetX, offsetY, 0]}>
          <group ref={gearA}>
            <mesh geometry={A.geo}>
              <meshStandardMaterial {...MATERIALS.red} />
            </mesh>
            <Boss radius={A.bore * 2.2} length={A.depth * 1.5} />
          </group>

          <group ref={gearB} position={posB}>
            <mesh geometry={B.geo}>
              <meshStandardMaterial {...MATERIALS.steel} />
            </mesh>
            <Boss radius={B.bore * 2.2} length={B.depth * 1.5} />
          </group>

          <group ref={gearC} position={posC}>
            <mesh geometry={C.geo}>
              <meshStandardMaterial {...MATERIALS.dark} />
            </mesh>
            <Boss radius={C.bore * 2.2} length={C.depth * 1.5} />
          </group>

          <group position={[-2.45, 1.95, -1.1]} rotation={[0.55, 0.45, 0]}>
            <group ref={rotor}>
              <mesh geometry={rotorGeo}>
                <meshStandardMaterial {...MATERIALS.rotor} />
              </mesh>
              <mesh position={[0, 0, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.38, 0.38, 0.24, 48]} />
                <meshStandardMaterial {...MATERIALS.dark} />
              </mesh>
            </group>
          </group>
        </group>
      </Float>
    </group>
  );
}

/** A soft studio: big light panels reflected in the metal, no network needed. */
function Studio() {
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

/* ------------------------------------------------------------------ */
/* Canvas                                                              */
/* ------------------------------------------------------------------ */

export default function Scene3D() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const speed = useRef(0.28);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotion = () => {
      speed.current = mq.matches ? 0.04 : 0.28;
    };
    applyMotion();
    mq.addEventListener("change", applyMotion);

    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Pause rendering when the hero is off-screen to save battery.
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (wrap.current) io.observe(wrap.current);

    return () => {
      mq.removeEventListener("change", applyMotion);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 10], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <Suspense fallback={null}>
          <Studio />
          <Assembly speed={speed} pointer={pointer} />
        </Suspense>
      </Canvas>
    </div>
  );
}
