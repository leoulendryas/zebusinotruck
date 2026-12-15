"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Search, Sparkles, X } from "lucide-react";
import { truckModels, type ProductId, type TruckModel } from "@/lib/data";
import { ProductIcon } from "./icons";
import { useLanguage } from "./LanguageProvider";
import { getProducts, ui } from "@/lib/i18n";

export function PartsCatalog() {
  const { lang } = useLanguage();
  const products = useMemo(() => getProducts(lang), [lang]);
  const t = ui[lang].catalog;
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = (searchParams.get("category") ?? "all") as "all" | ProductId;

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProductId>(
    products.some((p) => p.id === initialCategory) ? initialCategory : "all",
  );
  const [selectedModel, setSelectedModel] = useState<"All" | TruckModel>("All");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredFamilies = useMemo(() => {
    return products.filter((p) => {
      if (selectedCategory !== "all" && p.id !== selectedCategory) return false;
      if (selectedModel !== "All" && !p.models.includes(selectedModel)) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        p.name,
        p.shortName,
        p.blurb,
        p.summary,
        ...p.models,
        ...p.includes,
        ...p.items.flatMap((i) => [i.name, i.note]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery, products, selectedCategory, selectedModel]);

  const matchedItems = useMemo(() => {
    if (!normalizedQuery) return [];
    const results: { familyId: ProductId; familyName: string; name: string; note: string }[] = [];
    for (const p of products) {
      if (selectedCategory !== "all" && p.id !== selectedCategory) continue;
      if (selectedModel !== "All" && !p.models.includes(selectedModel)) continue;
      for (const item of p.items) {
        if (
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.note.toLowerCase().includes(normalizedQuery)
        ) {
          results.push({
            familyId: p.id,
            familyName: p.name,
            name: item.name,
            note: item.note,
          });
        }
      }
    }
    return results;
  }, [normalizedQuery, products, selectedCategory, selectedModel]);

  const totalComponents = useMemo(
    () => products.reduce((sum, p) => sum + p.items.length, 0),
    [products],
  );

  const hasFilters = Boolean(normalizedQuery || selectedCategory !== "all" || selectedModel !== "All");

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedModel("All");
  };

  return (
    <div className="bg-paper pb-24 pt-10 sm:pb-32 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Search & filter bar */}
        <div className="rounded-3xl bg-white p-5 shadow-lift ring-1 ring-line sm:p-6 dark:bg-[#161b22] dark:ring-white/10">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="relative min-w-0 lg:col-span-6">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-steel"
                aria-hidden="true"
              />
              <label htmlFor="catalog-search" className="sr-only">
                {t.searchLabel}
              </label>
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                autoComplete="off"
                className="w-full rounded-2xl border border-line bg-paper/60 py-3.5 pl-12 pr-10 text-base text-ink outline-none transition-colors placeholder:text-steel/80 focus:border-zebu focus:bg-white focus:ring-4 focus:ring-zebu/15 dark:border-white/12 dark:bg-[#0d1117] dark:text-white dark:focus:bg-[#0d1117]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t.clearSearch}
                  className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-steel transition-colors hover:bg-line/60 hover:text-ink dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-2 lg:col-span-6 lg:justify-end">
              <span className="mr-1 text-sm font-medium text-steel">{t.truckLabel}</span>
              {(["All", ...truckModels] as const).map((model) => {
                const active = selectedModel === model;
                return (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setSelectedModel(model)}
                    className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-ink text-white dark:bg-white dark:text-ink"
                        : "bg-paper text-ink/80 hover:bg-line/70 hover:text-ink dark:bg-[#0d1117] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
                    }`}
                  >
                    {model === "All" ? t.allTrucks : model}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Family filter pills */}
          <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto border-t border-line px-5 pt-4 pb-1 sm:mx-0 sm:px-0">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                selectedCategory === "all"
                  ? "bg-zebu text-white"
                  : "bg-paper text-ink/80 hover:bg-line/70 hover:text-ink dark:bg-[#0d1117] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
              }`}
            >
              {t.allFamilies} ({products.length})
            </button>
            {products.map((p) => {
              const active = selectedCategory === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedCategory(active ? "all" : p.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-zebu text-white"
                      : "bg-paper text-ink/80 hover:bg-line/70 hover:text-ink dark:bg-[#0d1117] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  <ProductIcon id={p.id} className="size-4" strokeWidth={2} />
                  {p.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary count row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-steel">
            {t.showing}{" "}
            <span className="font-bold text-ink dark:text-white">{filteredFamilies.length}</span> {t.of}{" "}
            {products.length} {t.partFamilies}
            {!hasFilters && (
              <>
                {" "}
                &middot; <span className="font-bold text-ink dark:text-white">{totalComponents}+</span>{" "}
                {t.coreLinesStocked}
              </>
            )}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-zebu underline decoration-zebu/40 underline-offset-4 hover:decoration-zebu"
            >
              {t.clearAllFilters}
            </button>
          )}
        </div>

        {/* Direct component matches when searching */}
        {matchedItems.length > 0 && (
          <section aria-label={t.directMatches} className="mt-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink dark:text-white">
              <Sparkles className="size-4 text-zebu" aria-hidden="true" />
              {t.directMatches} ({matchedItems.length})
            </div>
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {matchedItems.map((item) => (
                <li
                  key={`${item.familyId}-${item.name}`}
                  className="flex flex-col justify-between rounded-2xl bg-ink p-5 text-white shadow-lift dark:bg-[#1c232d] dark:ring-1 dark:ring-white/12"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zebu">
                      {item.familyName}
                    </p>
                    <h3 className="display-sm mt-1.5 text-lg">{item.name}</h3>
                    <p className="mt-1.5 text-sm text-white/70">{item.note}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <Link
                      href={`/parts/${item.familyId}`}
                      className="text-sm font-semibold text-white/80 hover:text-white"
                    >
                      {t.viewFamily}
                    </Link>
                    <Link
                      href={`/contact?category=${item.familyId}&part=${encodeURIComponent(item.name)}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-zebu px-4 text-sm font-semibold text-white transition-colors hover:bg-zebu-deep"
                    >
                      {t.requestQuote}
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Families grid */}
        {filteredFamilies.length > 0 ? (
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredFamilies.map((p) => (
              <li
                key={p.id}
                className="group flex flex-col justify-between rounded-3xl bg-white p-5 shadow-lift ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-ink/20 sm:p-7 dark:bg-[#161b22] dark:ring-white/10 dark:hover:ring-white/25"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <Link
                      href={`/parts/${p.id}`}
                      aria-label={`Open ${p.name}`}
                      className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink text-white transition-colors duration-300 group-hover:bg-zebu dark:bg-white/10"
                    >
                      <ProductIcon id={p.id} className="size-6" />
                    </Link>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        p.availability === "In stock"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          p.availability === "In stock" ? "bg-emerald-500" : "bg-amber-500"
                        }`}
                        aria-hidden="true"
                      />
                      {p.availabilityLabel}
                    </span>
                  </div>

                  <h2 className="display-sm mt-6 text-2xl text-ink dark:text-white">
                    <Link href={`/parts/${p.id}`} className="transition-colors hover:text-zebu">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-[0.97rem] leading-relaxed text-steel">{p.blurb}</p>

                  {/* Component preview */}
                  <ul className="mt-5 space-y-2 border-t border-line pt-4">
                    {p.items.slice(0, 3).map((item) => (
                      <li key={item.name} className="flex items-start gap-2.5 text-sm text-ink/85 dark:text-white/85">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-zebu"
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                        <span>{item.name}</span>
                      </li>
                    ))}
                    {p.items.length > 3 && (
                      <li className="pl-6.5 text-xs font-semibold text-steel">
                        {t.moreInsidePrefix} {p.items.length - 3} {t.moreInsideSuffix}
                      </li>
                    )}
                  </ul>

                  {/* Compatible models */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.models.map((m) => (
                      <span
                        key={m}
                        className="rounded-md bg-paper px-2.5 py-1 text-xs font-semibold text-ink/70 dark:bg-[#0d1117] dark:text-white/75"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-3 pt-2">
                  <Link
                    href={`/parts/${p.id}`}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-zebu dark:bg-white dark:text-ink dark:hover:bg-zebu dark:hover:text-white"
                  >
                    {t.exploreFamily}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?category=${p.id}`}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper dark:border-white/15 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/10"
                  >
                    {t.quote}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 rounded-3xl bg-white p-10 text-center ring-1 ring-line sm:p-14 dark:bg-[#161b22] dark:ring-white/10">
            <h2 className="display-sm text-2xl">{t.noMatchTitle}</h2>
            <p className="mx-auto mt-3 max-w-md text-steel">
              {t.noMatchBody.replace("{query}", query.trim() || t.yourPart)}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href={query.trim() ? `/contact?part=${encodeURIComponent(query.trim())}` : "/contact"}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
              >
                {t.askAboutPart}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-12 items-center rounded-full border border-line px-7 font-semibold text-ink transition-colors hover:bg-paper dark:border-white/15 dark:text-white dark:hover:bg-white/10"
              >
                {t.resetFilters}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
