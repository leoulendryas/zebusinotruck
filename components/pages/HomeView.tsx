"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ProductIcon } from "@/components/icons";
import { useLanguage } from "@/components/LanguageProvider";
import { getProducts, getSite, ui } from "@/lib/i18n";

export function HomeView() {
  const { lang } = useLanguage();
  const products = getProducts(lang);
  const site = getSite(lang);
  const t = ui[lang].home;
  const common = ui[lang].common;

  return (
    <>
      <Hero />

      {/* Parts Hub Section (flows directly out of the Hero swoosh) */}
      <section className="bg-ink pb-24 pt-10 text-white sm:pb-32 sm:pt-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
                <span className="h-px w-6 bg-zebu" aria-hidden="true" />
                {t.catalogEyebrow}
              </p>
              <h2 className="display max-w-2xl text-[clamp(2rem,4.4vw,3.5rem)]">
                {t.catalogTitle}
              </h2>
            </div>
            <Link
              href="/parts"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
            >
              {t.openFullCatalog}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {products.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/parts/${p.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zebu/60 hover:bg-white/[0.08]"
                >
                  <div>
                    <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-white transition-colors group-hover:bg-zebu">
                      <ProductIcon id={p.id} className="size-5" />
                    </span>
                    <h3 className="display-sm mt-5 text-lg leading-snug">{p.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/60">{p.blurb}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-white/75 transition-colors group-hover:text-zebu">
                    {t.viewParts}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Explore Pages Hub */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {t.hubPages.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-3xl bg-white p-8 shadow-lift ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-ink/20 dark:bg-[#161b22] dark:ring-white/10 dark:hover:ring-white/25"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
                    {card.eyebrow}
                  </p>
                  <h2 className="display-sm mt-3 text-2xl text-ink dark:text-white">{card.title}</h2>
                  <p className="mt-3 text-steel">{card.text}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-zebu dark:text-white">
                  {card.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA Banner */}
      <section className="bg-white py-20 sm:py-24 dark:border-t dark:border-line dark:bg-[#11161d]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-ink p-8 text-white sm:p-12 lg:flex-row lg:items-center dark:bg-[#1b2027] dark:ring-1 dark:ring-white/10">
            <div className="max-w-2xl">
              <h2 className="display text-[clamp(1.9rem,4vw,3rem)]">{t.bannerTitle}</h2>
              <p className="measure mt-4 text-white/75">{t.bannerBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
              >
                {common.requestQuote}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={`https://wa.me/${site.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {common.whatsapp}
              </a>
              <a
                href={site.phone.href}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                <Phone className="size-4" aria-hidden="true" />
                {common.call}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
