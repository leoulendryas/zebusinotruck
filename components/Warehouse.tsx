"use client";

import { Check } from "lucide-react";
import { products } from "@/lib/data";
import { Counter } from "./Counter";
import { useLanguage } from "./LanguageProvider";
import { getCoverage, getSite, getWarehousePoints, ui } from "@/lib/i18n";

/** Concentric rings: Addis Ababa at the centre, spreading outward. */
function Radar() {
  const { lang } = useLanguage();
  const coverage = getCoverage(lang);
  const rings = [
    { r: 56, label: coverage[0].ring },
    { r: 100, label: coverage[1].ring },
    { r: 146, label: coverage[2].ring },
    { r: 188, label: coverage[3].ring },
  ];
  const nodes = [
    { a: 200, r: 100 },
    { a: 320, r: 100 },
    { a: 70, r: 100 },
    { a: 25, r: 146 },
    { a: 150, r: 146 },
    { a: 250, r: 146 },
    { a: 95, r: 188 },
    { a: 300, r: 188 },
    { a: 355, r: 188 },
  ];
  const pt = (deg: number, r: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: 200 + Math.sin(rad) * r, y: 200 - Math.cos(rad) * r };
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <div
        aria-hidden="true"
        className="absolute inset-[2%] rounded-full [animation:sweep_9s_linear_infinite]"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(224,27,36,0) 0deg, rgba(224,27,36,0.32) 70deg, rgba(224,27,36,0) 71deg)",
        }}
      />
      <svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="Coverage map: Addis Ababa at the centre, then Ethiopia, East Africa and the wider region"
        className="relative h-full w-full"
      >
        {rings.map((ring) => (
          <g key={ring.label}>
            <circle cx="200" cy="200" r={ring.r} fill="none" stroke="rgba(255,255,255,0.2)" />
            <text
              x="200"
              y={200 - ring.r - 5}
              textAnchor="middle"
              fontSize="11"
              fill="rgba(255,255,255,0.72)"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {ring.label}
            </text>
          </g>
        ))}
        {nodes.map((n, i) => {
          const p = pt(n.a, n.r);
          return <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#fff" opacity="0.85" />;
        })}
        <circle cx="200" cy="200" r="7" fill="#e01b24" />
      </svg>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zebu [animation:ping-soft_2.6s_ease-out_infinite]"
      />
    </div>
  );
}

export function Warehouse() {
  const { lang } = useLanguage();
  const site = getSite(lang);
  const warehousePoints = getWarehousePoints(lang);
  const coverage = getCoverage(lang);
  const t = ui[lang].warehousePage;

  return (
    <section id="warehouse" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="display text-[clamp(2rem,4.4vw,3.5rem)]">{t.sectionTitle}</h2>
          <p className="measure mt-6 text-lg text-white/70">{t.sectionBody}</p>

          <dl className="mt-12 grid grid-cols-3 gap-3 border-t border-white/15 pt-8 sm:gap-6">
            <div>
              <dt className="text-xs text-white/60 sm:text-sm">{t.servingSince}</dt>
              <dd className="display mt-2 whitespace-nowrap text-[clamp(1.4rem,3.6vw,3rem)]">{site.established}</dd>
            </div>
            <div>
              <dt className="text-xs text-white/60 sm:text-sm">{t.warehouseSpace}</dt>
              <dd className="display mt-2 whitespace-nowrap text-[clamp(1.4rem,3.6vw,3rem)]">
                <Counter to={site.warehouseM2} suffix={t.unitSqM} />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-white/60 sm:text-sm">{t.partFamilies}</dt>
              <dd className="display mt-2 whitespace-nowrap text-[clamp(1.4rem,3.6vw,3rem)]">
                <Counter to={products.length} />
              </dd>
            </div>
          </dl>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {warehousePoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-zebu">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-white/90">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <Radar />
          <ul className="mx-auto mt-10 grid max-w-[34rem] gap-x-8 gap-y-4 sm:grid-cols-2">
            {coverage.map((c) => (
              <li key={c.ring}>
                <p className="display-sm text-lg">{c.ring}</p>
                <p className="text-[0.95rem] text-white/65">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
