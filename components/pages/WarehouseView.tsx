"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Warehouse } from "@/components/Warehouse";
import { useLanguage } from "@/components/LanguageProvider";
import { getSite, ui } from "@/lib/i18n";

export function WarehouseView() {
  const { lang } = useLanguage();
  const site = getSite(lang);
  const t = ui[lang].warehousePage;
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
          <a
            href={site.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            <MapPin className="size-4" aria-hidden="true" />
            {t.openMaps}
          </a>
          <a
            href={site.secondBranch.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            <MapPin className="size-4" aria-hidden="true" />
            {site.secondBranch.label}
          </a>
          <Link
            href="/parts"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            {t.browseStocked}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </PageHeader>

      <Warehouse />

      {/* Visit us CTA */}
      <section className="bg-white py-16 sm:py-20 dark:border-t dark:border-line dark:bg-[#11161d]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="display-sm text-2xl sm:text-3xl">{t.visitTitle}</h2>
            <p className="mt-2 text-steel">
              {site.address[0]}, {site.address[1]}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 font-semibold text-white transition-colors hover:bg-zebu dark:bg-zebu dark:hover:bg-zebu-deep"
          >
            {t.arrangeCta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
