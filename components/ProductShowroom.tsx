"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, GripVertical } from "lucide-react";
import { products as families } from "@/lib/data";
import { catalogue, type Product } from "@/lib/products";
import { quoteHref } from "@/lib/prefill";
import { PartViewerLoader } from "./PartViewerLoader";
import { ProductIcon } from "./icons";

/**
 * One 3D viewer, many products. Pick a product from the rail and the
 * model, name, part numbers and highlights all change together.
 */
export function ProductShowroom({
  items = catalogue,
  showFamily = true,
}: {
  items?: Product[];
  showFamily?: boolean;
}) {
  const [slug, setSlug] = useState(items[0].slug);
  const current = items.find((p) => p.slug === slug) ?? items[0];
  const family = families.find((f) => f.id === current.family);
  const query = [current.name, current.partNumbers?.[0]].filter(Boolean).join(" ");

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(closest-side,#ffffff,#eceef1)] shadow-lift ring-1 ring-line">
          <PartViewerLoader product={current.slug} />
          <p className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm text-steel backdrop-blur">
            <GripVertical className="size-4" aria-hidden="true" />
            Drag to rotate
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Choose a product"
          className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {items.map((p) => {
            const active = p.slug === slug;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSlug(p.slug)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[0.95rem] font-semibold transition-colors ${
                  active ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink"
                }`}
              >
                <ProductIcon id={p.family} className="size-4" />
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5" role="tabpanel" aria-live="polite">
        {showFamily && family && <p className="text-sm font-medium text-zebu">{family.name}</p>}
        <h3 className="display mt-2 text-[clamp(1.8rem,3.4vw,2.8rem)]">{current.name}</h3>
        <p className="display-sm mt-3 text-lg text-steel">{current.tagline}</p>
        <p className="measure mt-4 text-steel">{current.description}</p>

        {(current.brand || current.partNumbers) && (
          <dl className="mt-6 grid gap-4 border-y border-line py-5 sm:grid-cols-2">
            {current.brand && (
              <div>
                <dt className="text-sm text-steel">Brand</dt>
                <dd className="font-semibold">{current.brand}</dd>
              </div>
            )}
            {current.partNumbers && (
              <div>
                <dt className="text-sm text-steel">Part numbers</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {current.partNumbers.map((n) => (
                    <span key={n} className="rounded-md bg-paper px-2 py-0.5 text-sm font-semibold tabular-nums">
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

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={quoteHref({ part: query, category: current.family })}
            className="inline-flex h-12 items-center rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            Request this part
          </Link>
          {showFamily && (
            <Link
              href={`/parts/${current.family}`}
              className="inline-flex h-12 items-center rounded-full border border-ink/20 px-7 font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              More in this family
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
