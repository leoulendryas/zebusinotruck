"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Why } from "@/components/Why";
import { useLanguage } from "@/components/LanguageProvider";
import { getSite, getValues, ui } from "@/lib/i18n";

export function WhyZebuView() {
  const { lang } = useLanguage();
  const site = getSite(lang);
  const values = getValues(lang);
  const t = ui[lang].whyPage;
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
            href="/parts"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            {t.browseCatalog}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            {common.requestQuote}
          </Link>
        </div>
      </PageHeader>

      <Why />

      {/* Core Values */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="display-sm text-3xl sm:text-4xl">{t.coreValuesTitle}</h2>
            <p className="measure mt-3 text-steel">{t.coreValuesSub}</p>
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="rounded-3xl bg-white p-7 shadow-lift ring-1 ring-line dark:bg-[#161b22] dark:ring-white/10">
                <span className="display text-3xl text-zebu">0{i + 1}</span>
                <h3 className="display-sm mt-4 text-xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{v.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-6 rounded-3xl bg-ink p-8 text-white md:grid-cols-2 sm:p-12 dark:bg-[#1b2027] dark:ring-1 dark:ring-white/10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
                {t.ourVision}
              </p>
              <p className="display-sm mt-3 text-xl leading-snug sm:text-2xl">{site.vision}</p>
            </div>
            <div className="border-t border-white/12 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
                {t.ourMission}
              </p>
              <p className="mt-3 leading-relaxed text-white/80">{site.mission}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
