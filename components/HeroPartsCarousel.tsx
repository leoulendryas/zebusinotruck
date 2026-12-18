"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroIntroImage } from "@/lib/products";
import { useLanguage } from "./LanguageProvider";
import { getCatalogue, getProducts, ui } from "@/lib/i18n";

const AUTO_INTERVAL_MS = 3500;

type Slide = {
  key: string;
  href: string;
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  ariaLabel: string;
};

export function HeroPartsCarousel() {
  const { lang } = useLanguage();
  const catalogue = getCatalogue(lang);
  const products = getProducts(lang);
  const t = ui[lang].common;
  const siteTitle = ui[lang].hero.title;
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const familyName = (familyId: string) =>
    products.find((p) => p.id === familyId)?.shortName ?? familyId;

  const slides: Slide[] = [
    {
      key: "company-intro",
      href: "/parts",
      image: heroIntroImage,
      badge: "Zebu Trading",
      title: "Sinotruk & HOWO",
      subtitle: siteTitle,
      ariaLabel: "Zebu Trading — explore spare parts catalog",
    },
    ...catalogue.map((item) => ({
      key: item.slug,
      href: `/parts/${item.family}`,
      image: item.image,
      badge: familyName(item.family),
      title: item.name,
      subtitle: `${item.brand ? `${item.brand} · ` : ""}${item.tagline}`,
      ariaLabel: `${item.name} — view ${familyName(item.family)} parts`,
    })),
  ];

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
      const wrapped = (index + slides.length) % slides.length;
      el.scrollTo({ left: wrapped * el.clientWidth, behavior: "smooth" });
      setActive(wrapped);
    },
    [slides.length],
  );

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
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    if (clamped !== active) setActive(clamped);
  }, [active, slides.length]);

  return (
    <div
      ref={wrapRef}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative h-full w-full overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-line dark:bg-[#161b22] dark:ring-white/12"
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        role="region"
        aria-roledescription="carousel"
        aria-label="Stocked Sinotruk spare parts"
        className="relative z-10 flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <Link
            key={slide.key}
            href={slide.href}
            aria-label={slide.ariaLabel}
            className="group relative flex h-full w-full shrink-0 snap-center flex-col justify-between p-4 sm:p-6"
          >
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#f4f5f7] dark:bg-[#11161d]">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.02]"
              />
              {/* Top row: family tag + slide counter */}
              <div className="relative z-10 flex items-center justify-between gap-2 p-2.5 sm:p-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-ink shadow-sm ring-1 ring-line/70 backdrop-blur dark:bg-[#1c232d]/92 dark:text-white dark:ring-white/15">
                  <span className="size-1.5 rounded-full bg-zebu" aria-hidden="true" />
                  {slide.badge}
                </span>
                <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold tabular-nums text-steel ring-1 ring-line/70 backdrop-blur dark:bg-[#1c232d]/90 dark:text-white/75 dark:ring-white/15">
                  {i + 1} / {slides.length}
                </span>
              </div>
            </div>

            {/* Bottom info card */}
            <div className="mt-3 mb-4 flex items-end justify-between gap-3 rounded-2xl bg-paper p-3 ring-1 ring-line/70 transition-colors group-hover:bg-white sm:mb-5 sm:p-3.5 dark:bg-[#181e27] dark:ring-white/12 dark:group-hover:bg-[#1f2733]">
              <div className="min-w-0">
                <p className="display-sm truncate text-base text-ink sm:text-lg dark:text-white">{slide.title}</p>
                <p className="mt-0.5 truncate text-xs text-steel sm:text-sm">{slide.subtitle}</p>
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
        className="absolute left-2.5 top-[42%] z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-line backdrop-blur transition-colors hover:bg-ink hover:text-white sm:left-3 sm:size-10 dark:bg-[#1c232d]/90 dark:text-white dark:ring-white/15 dark:hover:bg-zebu"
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
        className="absolute right-2.5 top-[42%] z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-line backdrop-blur transition-colors hover:bg-ink hover:text-white sm:right-3 sm:size-10 dark:bg-[#1c232d]/90 dark:text-white dark:ring-white/15 dark:hover:bg-zebu"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      {/* Dot indicators */}
      <div
        className="absolute bottom-2 left-1/2 z-20 flex max-w-[90%] -translate-x-1/2 items-center gap-1 overflow-hidden sm:bottom-2.5"
        role="tablist"
        aria-label="Choose a part"
      >
        {slides.map((slide, i) => {
          const isCurrent = i === active;
          return (
            <button
              key={slide.key}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Show ${slide.title}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                scrollToIndex(i);
              }}
              className={`h-1.5 shrink-0 rounded-full transition-all ${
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
