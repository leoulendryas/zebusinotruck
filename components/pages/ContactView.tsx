"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Quote } from "@/components/Quote";
import { useLanguage } from "@/components/LanguageProvider";
import { ui } from "@/lib/i18n";

function QuoteFallback() {
  return (
    <div className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-[34rem] animate-pulse rounded-3xl bg-white ring-1 ring-line dark:bg-[#161b22] dark:ring-white/10" />
      </div>
    </div>
  );
}

export function ContactView() {
  const { lang } = useLanguage();
  const t = ui[lang].contactPage;
  const common = ui[lang].common;

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        crumbs={[{ label: common.home, href: "/" }, { label: t.crumb }]}
        tone="light"
      />

      <Suspense fallback={<QuoteFallback />}>
        <Quote />
      </Suspense>
    </>
  );
}
