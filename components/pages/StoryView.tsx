"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Timeline } from "@/components/Timeline";
import { useLanguage } from "@/components/LanguageProvider";
import { getSite, getValues, ui } from "@/lib/i18n";

export function StoryView() {
  const { lang } = useLanguage();
  const site = getSite(lang);
  const values = getValues(lang);
  const t = ui[lang].storyPage;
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
            href="/warehouse"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            {t.seeWarehouse}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/parts"
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            {t.exploreCatalog}
          </Link>
        </div>
      </PageHeader>

      <Timeline />

      {/* Vision, Mission & Values */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl bg-ink p-8 text-white sm:p-10 lg:col-span-6 dark:bg-[#1b2027] dark:ring-1 dark:ring-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">{t.vision}</p>
              <p className="display-sm mt-3 text-2xl leading-snug">{site.vision}</p>
            </div>
            <div className="rounded-3xl bg-white p-8 ring-1 ring-line sm:p-10 lg:col-span-6 dark:bg-[#161b22] dark:ring-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">{t.mission}</p>
              <p className="mt-3 text-lg leading-relaxed text-steel">{site.mission}</p>
            </div>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="rounded-2xl bg-white p-6 ring-1 ring-line dark:bg-[#161b22] dark:ring-white/10">
                <h3 className="display-sm text-lg">{v.title}</h3>
                <p className="mt-1.5 text-sm text-steel">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
