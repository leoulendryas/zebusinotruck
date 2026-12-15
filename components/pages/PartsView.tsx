"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProductShowroom } from "@/components/ProductShowroom";
import { PartsCatalog } from "@/components/PartsCatalog";
import { useLanguage } from "@/components/LanguageProvider";
import { getSite, ui } from "@/lib/i18n";

function CatalogFallback() {
  return (
    <div className="bg-paper pb-24 pt-10 sm:pb-32 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-36 animate-pulse rounded-3xl bg-white ring-1 ring-line dark:bg-[#161b22] dark:ring-white/10" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-3xl bg-white ring-1 ring-line dark:bg-[#161b22] dark:ring-white/10" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PartsView() {
  const { lang } = useLanguage();
  const site = getSite(lang);
  const t = ui[lang].partsPage;
  const common = ui[lang].common;

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        crumbs={[{ label: common.home, href: "/" }, { label: t.crumb }]}
      >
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
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {t.whatsappDesk}
          </a>
        </div>
      </PageHeader>

      {/* Interactive 3D Product Showroom */}
      <section aria-labelledby="showroom-heading" className="bg-white py-16 sm:py-24 dark:bg-[#11161d]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
              <span className="h-px w-6 bg-zebu" aria-hidden="true" />
              {t.showroomEyebrow}
            </p>
            <h2 id="showroom-heading" className="display-sm text-3xl sm:text-4xl">
              {t.showroomTitle}
            </h2>
            <p className="measure mt-3 text-steel">{t.showroomDesc}</p>
          </div>
          <ProductShowroom />
        </div>
      </section>

      <Suspense fallback={<CatalogFallback />}>
        <PartsCatalog />
      </Suspense>

      {/* Closing CTA strip */}
      <section className="bg-white py-16 sm:py-20 dark:border-t dark:border-line dark:bg-[#11161d]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="display-sm text-2xl sm:text-3xl">{t.oemTitle}</h2>
            <p className="measure mt-2 text-steel">{t.oemBody}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.phone.href}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-colors hover:bg-zebu dark:bg-zebu dark:hover:bg-zebu-deep"
            >
              <Phone className="size-4" aria-hidden="true" />
              {site.phone.label}
            </a>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 font-semibold text-ink transition-colors hover:border-ink hover:bg-paper dark:border-white/15 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/10"
            >
              {t.openQuoteForm}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
