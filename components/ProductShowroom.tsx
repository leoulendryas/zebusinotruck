"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, GripVertical } from "lucide-react";
import { type Product } from "@/lib/products";
import { quoteHref } from "@/lib/prefill";
import { PartViewerLoader } from "./PartViewerLoader";
import { ProductIcon } from "./icons";
import { useLanguage } from "./LanguageProvider";
import { getCatalogue, getProducts, ui } from "@/lib/i18n";

/**
 * One 3D viewer, many products. Pick a product from the rail and the
 * model, name, part numbers and highlights all change together.
 */
export function ProductShowroom({
  items,
  showFamily = true,
}: {
  items?: Product[];
  showFamily?: boolean;
}) {
  const { lang } = useLanguage();
  const localizedCatalogue = getCatalogue(lang);
  const families = getProducts(lang);
  const t = ui[lang].showroom;

  const list = items
    ? items.map((item) => localizedCatalogue.find((c) => c.slug === item.slug) ?? item)
    : localizedCatalogue;

  const [slug, setSlug] = useState(list[0].slug);
  const current = list.find((p) => p.slug === slug) ?? list[0];
  const family = families.find((f) => f.id === current.family);
  const query = [current.name, current.partNumbers?.[0]].filter(Boolean).join(" ");

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-8 lg:gap-12">
      <div className="min-w-0 md:col-span-6 lg:col-span-7">
        <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(closest-side,#ffffff,#eceef1)] shadow-lift ring-1 ring-line dark:bg-[radial-gradient(closest-side,#242c37,#13171e)] dark:ring-white/12">
          <PartViewerLoader product={current.slug} />
          <p className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/85 px-3 py-1.5 text-xs text-steel backdrop-blur sm:bottom-4 sm:px-3.5 sm:text-sm dark:bg-[#1c232d]/85 dark:text-white/80 dark:ring-1 dark:ring-white/15">
            <GripVertical className="size-3.5 sm:size-4" aria-hidden="true" />
            {t.dragToRotate}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t.chooseProduct}
          className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-5 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {list.map((p) => {
            const active = p.slug === slug;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSlug(p.slug)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors sm:px-4 sm:py-2.5 sm:text-[0.95rem] ${
                  active
                    ? "bg-ink text-white dark:bg-zebu dark:text-white"
                    : "bg-white text-ink ring-1 ring-line hover:ring-ink dark:bg-[#161b22] dark:text-white/85 dark:ring-white/15 dark:hover:ring-white/40"
                }`}
              >
                <ProductIcon id={p.family} className="size-4" />
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-w-0 md:col-span-6 lg:col-span-5" role="tabpanel" aria-live="polite">
        {showFamily && family && <p className="text-sm font-medium text-zebu">{family.name}</p>}
        <h3 className="display mt-2 text-[clamp(1.8rem,3.4vw,2.8rem)]">{current.name}</h3>
        <p className="display-sm mt-3 text-lg text-steel">{current.tagline}</p>
        <p className="measure mt-4 text-steel">{current.description}</p>

        {(current.brand || current.partNumbers) && (
          <dl className="mt-6 grid gap-4 border-y border-line py-5 sm:grid-cols-2">
            {current.brand && (
              <div>
                <dt className="text-sm text-steel">{t.brand}</dt>
                <dd className="font-semibold">{current.brand}</dd>
              </div>
            )}
            {current.partNumbers && (
              <div>
                <dt className="text-sm text-steel">{t.partNumbers}</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {current.partNumbers.map((n) => (
                    <span key={n} className="rounded-md bg-paper px-2 py-0.5 text-sm font-semibold tabular-nums dark:bg-[#1f2630] dark:text-white/90">
                      {n}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        )}

        <ul className="mt-6 space-y-3">
          {current.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-zebu text-white">
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href={quoteHref({ part: query, category: current.family })}
            className="inline-flex h-12 items-center justify-center rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            {t.requestThisPart}
          </Link>
          {showFamily && (
            <Link
              href={`/parts/${current.family}`}
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink/20 px-7 font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white dark:border-white/20 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-ink"
            >
              {t.moreInFamily}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
