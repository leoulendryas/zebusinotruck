"use client";

import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ProductId } from "@/lib/data";
import type { ProductSlug } from "@/lib/products";
import { Studio } from "./three/shared";
import { PartModel } from "./three/models";
import { ProductModel } from "./three/products";

type Drag = { angle: number; vel: number; active: boolean; lastX: number };

function Rotator({
  getAngle,
  children,
}: {
  getAngle: (dt: number) => number;
  children: ReactNode;
}) {
  const g = useRef<THREE.Group>(null!);
  const { viewport } = useThree();
  const scale = Math.min(1, viewport.width / 4.6, viewport.height / 3.7);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    g.current.rotation.y = getAngle(dt);
  });
  return (
    <group ref={g} scale={scale}>
      {children}
    </group>
  );
}

export default function PartViewer({ family, product }: { family?: ProductId; product?: ProductSlug }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const drag = useRef<Drag>({ angle: -0.5, vel: 0, active: false, lastX: 0 });
  const auto = useRef(0.35);

  const getAngle = useCallback((dt: number) => {
    const s = drag.current;
    if (!s.active) {
      s.angle += (s.vel + auto.current) * dt;
      s.vel *= Math.exp(-3 * dt);
    }
    return s.angle;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      auto.current = mq.matches ? 0 : 0.35;
    };
    apply();
    mq.addEventListener("change", apply);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    return () => {
      mq.removeEventListener("change", apply);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrap}
      role="img"
      aria-label="Interactive 3D model. Drag sideways to rotate."
      className="relative aspect-[4/3] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:aspect-[5/4]"
      onPointerDown={(e) => {
        drag.current.active = true;
        drag.current.lastX = e.clientX;
        drag.current.vel = 0;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const s = drag.current;
        if (!s.active) return;
        const dx = e.clientX - s.lastX;
        s.lastX = e.clientX;
        s.angle += dx * 0.009;
        s.vel = dx * 0.009 * 60;
      }}
      onPointerUp={() => (drag.current.active = false)}
      onPointerCancel={() => (drag.current.active = false)}
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 6.6], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <Suspense fallback={null}>
          <Studio />
          <Rotator getAngle={getAngle}>
            {product ? <ProductModel key={product} slug={product} /> : family ? <PartModel key={family} id={family} /> : null}
          </Rotator>
        </Suspense>
      </Canvas>
    </div>
  );
}
