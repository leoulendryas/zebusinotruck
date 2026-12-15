"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { type ProductSlug } from "@/lib/products";
import { useLanguage } from "./LanguageProvider";
import { getCatalogue, getProducts, ui } from "@/lib/i18n";
import { Studio } from "./three/shared";
import { ProductModel } from "./three/products";

const AUTO_INTERVAL_MS = 3000;

function PartRotator({ slug, speed }: { slug: ProductSlug; speed: number }) {
  const g = useRef<THREE.Group>(null!);
  const { viewport } = useThree();
  const scale = Math.min(1.05, viewport.width / 4.4, viewport.height / 3.5);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    g.current.rotation.y += dt * speed;
  });

  return (
    <group ref={g} scale={scale} rotation={[0.14, -0.45, 0]}>
      <ProductModel key={slug} slug={slug} />
    </group>
  );
}

export default function HeroPartsCarousel() {
  const { lang } = useLanguage();
  const catalogue = getCatalogue(lang);
  const products = getProducts(lang);
  const t = ui[lang].common;
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const current = catalogue[active] ?? catalogue[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);

    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (wrapRef.current) io.observe(wrapRef.current);

    return () => {
      mq.removeEventListener("change", apply);
      io.disconnect();
    };
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el) return;
      const wrapped = (index + catalogue.length) % catalogue.length;
      el.scrollTo({ left: wrapped * el.clientWidth, behavior: "smooth" });
      setActive(wrapped);
    },
    [catalogue.length],
  );

  // Auto-advance every 3 seconds when visible and not paused.
  useEffect(() => {
    if (!visible || paused || reducedMotion) return;
    const id = window.setInterval(() => {
      scrollToIndex(active + 1);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [active, paused, reducedMotion, scrollToIndex, visible]);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(catalogue.length - 1, idx));
    if (clamped !== active) setActive(clamped);
  }, [active, catalogue.length]);

  const familyName = (familyId: string) =>
    products.find((p) => p.id === familyId)?.shortName ?? familyId;

  return (
    <div
      ref={wrapRef}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative h-full w-full overflow-hidden rounded-3xl bg-[radial-gradient(closest-side,#ffffff,#eceef1)] shadow-lift ring-1 ring-line dark:bg-[radial-gradient(closest-side,#242c37,#13171e)] dark:ring-white/12"
    >
      {/* Single persistent 3D Canvas */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.35, 6.4], fov: 34 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ pointerEvents: "none" }}
        >
          <Suspense fallback={null}>
            <Studio />
            <PartRotator slug={current.slug} speed={reducedMotion ? 0 : 0.45} />
          </Suspense>
        </Canvas>
      </div>

      {/* Horizontal snap-scroll track for manual sideways scrolling + click-through */}
      <div
        ref={trackRef}
        onScroll={onScroll}
        role="region"
        aria-roledescription="carousel"
        aria-label="Stocked 3D spare parts"
        className="relative z-10 flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {catalogue.map((item, i) => (
          <Link
            key={item.slug}
            href={`/parts/${item.family}`}
            aria-label={`${item.name} — view ${familyName(item.family)} parts`}
            className="group relative flex h-full w-full shrink-0 snap-center flex-col justify-between p-4 sm:p-6"
          >
            {/* Top row: family tag + slide counter */}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm ring-1 ring-line/70 backdrop-blur dark:bg-[#1c232d]/90 dark:text-white dark:ring-white/15">
                <span className="size-1.5 rounded-full bg-zebu" aria-hidden="true" />
                {familyName(item.family)}
              </span>
              <span className="rounded-full bg-white/85 px-2.5 py-1 text-xs font-semibold tabular-nums text-steel ring-1 ring-line/70 backdrop-blur dark:bg-[#1c232d]/85 dark:text-white/75 dark:ring-white/15">
                {i + 1} / {catalogue.length}
              </span>
            </div>

            {/* Bottom info card */}
            <div className="mb-5 flex items-end justify-between gap-3 rounded-2xl bg-white/90 p-3.5 shadow-sm ring-1 ring-line/70 backdrop-blur transition-colors group-hover:bg-white sm:mb-6 sm:p-4 dark:bg-[#181e27]/90 dark:ring-white/12 dark:group-hover:bg-[#1f2733]">
              <div className="min-w-0">
                <p className="display-sm truncate text-base text-ink sm:text-xl dark:text-white">{item.name}</p>
                <p className="mt-0.5 truncate text-xs text-steel sm:text-sm">
                  {item.brand ? `${item.brand} · ` : ""}
                  {item.tagline}
                </p>
              </div>
              <span className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 text-xs font-semibold text-white transition-colors group-hover:bg-zebu sm:h-10 sm:px-4 sm:text-sm dark:bg-zebu dark:group-hover:bg-zebu-deep">
                {t.view}
                <ArrowRight className="size-3.5 sm:size-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Previous / Next controls */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          scrollToIndex(active - 1);
        }}
        aria-label={t.previousPart}
        className="absolute left-2.5 top-1/2 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink shadow-sm ring-1 ring-line backdrop-blur transition-colors hover:bg-ink hover:text-white sm:left-3 sm:size-10 dark:bg-[#1c232d]/85 dark:text-white dark:ring-white/15 dark:hover:bg-zebu"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          scrollToIndex(active + 1);
        }}
        aria-label={t.nextPart}
        className="absolute right-2.5 top-1/2 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink shadow-sm ring-1 ring-line backdrop-blur transition-colors hover:bg-ink hover:text-white sm:right-3 sm:size-10 dark:bg-[#1c232d]/85 dark:text-white dark:ring-white/15 dark:hover:bg-zebu"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      {/* Dot indicators */}
      <div
        className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 sm:bottom-2.5"
        role="tablist"
        aria-label="Choose a 3D part"
      >
        {catalogue.map((item, i) => {
          const isCurrent = i === active;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Show ${item.name}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                scrollToIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all ${
                isCurrent
                  ? "w-5 bg-zebu"
                  : "w-1.5 bg-ink/25 hover:bg-ink/50 dark:bg-white/30 dark:hover:bg-white/60"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
