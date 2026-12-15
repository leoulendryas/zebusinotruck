"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { ProductIcon } from "@/components/icons";
import { ProductShowroom } from "@/components/ProductShowroom";
import { PartViewerLoader } from "@/components/PartViewerLoader";
import { useLanguage } from "@/components/LanguageProvider";
import { getCatalogue, getProducts, getSite, ui } from "@/lib/i18n";
import type { ProductId } from "@/lib/data";

export function PartDetailView({ familyId }: { familyId: ProductId }) {
  const { lang } = useLanguage();
  const products = getProducts(lang);
  const catalogue = getCatalogue(lang);
  const site = getSite(lang);
  const t = ui[lang].partDetail;
  const common = ui[lang].common;

  const family = products.find((p) => p.id === familyId) ?? products[0];
  const related = family.related
    .map((relId) => products.find((p) => p.id === relId))
    .filter((p): p is (typeof products)[number] => Boolean(p));
  const familyProducts = catalogue.filter((p) => p.family === family.id);
  const whatsappText = encodeURIComponent(t.whatsappPrefill.replace("{name}", family.name));

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink pt-[4.25rem] text-white dark:border-b dark:border-white/10 dark:bg-[#141922]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-zebu/20 blur-3xl"
        />

        <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/parts"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {t.allSpareParts}
            </Link>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                family.availability === "In stock"
                  ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30"
                  : "bg-amber-500/15 text-amber-200 ring-1 ring-amber-400/30"
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${
                  family.availability === "In stock" ? "bg-emerald-400" : "bg-amber-400"
                }`}
                aria-hidden="true"
              />
              {family.availabilityLabel} · {t.inAddis}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div className="mb-6 inline-flex size-16 items-center justify-center rounded-2xl bg-zebu text-white shadow-lift">
                <ProductIcon id={family.id} className="size-8" strokeWidth={1.75} />
              </div>
              <h1 className="enter display text-[clamp(2.4rem,5vw,4.25rem)]">{family.name}</h1>
              <p
                className="enter measure mt-5 text-lg text-white/75 sm:text-xl"
                style={{ ["--delay" as string]: "120ms" }}
              >
                {family.summary}
              </p>

              <div
                className="enter mt-7 flex flex-wrap items-center gap-2"
                style={{ ["--delay" as string]: "200ms" }}
              >
                <span className="mr-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/55">
                  {t.compatibleWith}
                </span>
                {family.models.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-sm font-medium text-white/90"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-4">
              <div className="rounded-3xl border border-white/12 bg-white/5 p-6 backdrop-blur-sm sm:p-7">
                <p className="display-sm text-xl">{t.needFastTitle}</p>
                <p className="mt-2 text-sm text-white/70">{t.needFastBody}</p>
                <div className="mt-6 grid gap-3">
                  <Link
                    href={`/contact?category=${family.id}`}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-zebu px-6 font-semibold text-white transition-colors hover:bg-zebu-deep"
                  >
                    {common.requestQuote}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://wa.me/${site.whatsapp.number}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    {t.askWhatsApp}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Showcase */}
      <section aria-labelledby="family-3d-heading" className="bg-white py-16 sm:py-24 dark:bg-[#11161d]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {familyProducts.length > 0 ? (
            <>
              <div className="mb-10 max-w-2xl">
                <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
                  <span className="h-px w-6 bg-zebu" aria-hidden="true" />
                  {t.viewerEyebrow}
                </p>
                <h2 id="family-3d-heading" className="display-sm text-3xl sm:text-4xl">
                  {t.inspectIn3D.replace("{name}", family.name.toLowerCase())}
                </h2>
                <p className="measure mt-3 text-steel">{t.viewerDesc}</p>
              </div>
              <ProductShowroom items={familyProducts} showFamily={false} />
            </>
          ) : (
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
              <div className="min-w-0 md:col-span-6">
                <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
                  <span className="h-px w-6 bg-zebu" aria-hidden="true" />
                  {t.systemEyebrow}
                </p>
                <h2 id="family-3d-heading" className="display-sm text-3xl sm:text-4xl">
                  {t.assemblyPreview.replace("{name}", family.name)}
                </h2>
                <p className="measure mt-4 text-steel">{t.systemDesc}</p>
              </div>
              <div className="min-w-0 md:col-span-6">
                <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(closest-side,#ffffff,#eceef1)] shadow-lift ring-1 ring-line dark:bg-[radial-gradient(closest-side,#242c37,#13171e)] dark:ring-white/12">
                  <PartViewerLoader family={family.id} />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Component lines */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display-sm text-3xl sm:text-4xl">{t.stockHeading}</h2>
              <p className="measure mt-3 text-steel">{t.stockSub}</p>
            </div>
            <p className="text-sm font-semibold text-steel">
              {t.coreLinesCount.replace("{count}", String(family.items.length))}
            </p>
          </div>

          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {family.items.map((item) => (
              <li
                key={item.name}
                className="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-lift ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:ring-ink/20 dark:bg-[#161b22] dark:ring-white/10 dark:hover:ring-white/25"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-1 size-5 shrink-0 text-zebu"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="display-sm text-xl text-ink dark:text-white">{item.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-steel">{item.note}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 border-t border-line pt-4">
                  <Link
                    href={`/contact?category=${family.id}&part=${encodeURIComponent(item.name)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-zebu dark:text-white dark:hover:text-zebu"
                  >
                    {t.requestThisPart}
                    <ArrowRight className="size-4 text-zebu" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          {/* Quality / Dispatch assurance strip */}
          <div className="mt-14 grid gap-6 rounded-3xl bg-white p-6 ring-1 ring-line md:grid-cols-2 sm:p-10 dark:bg-[#161b22] dark:ring-white/10">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-zebu/10 text-zebu dark:bg-zebu/15">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="display-sm text-xl">{t.qualityTitle}</h3>
                <p className="mt-1.5 text-sm text-steel">{t.qualityBody}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink/8 text-ink dark:bg-white/10 dark:text-white">
                <Truck className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="display-sm text-xl">{t.dispatchTitle}</h3>
                <p className="mt-1.5 text-sm text-steel">{t.dispatchBody}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related families */}
      <section className="bg-white py-20 sm:py-24 dark:border-t dark:border-line dark:bg-[#11161d]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="display-sm text-2xl sm:text-3xl">{t.relatedTitle}</h2>
            <Link
              href="/parts"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-zebu hover:underline"
            >
              {t.browseAll}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/parts/${p.id}`}
                  className="group flex h-full flex-col justify-between rounded-3xl bg-paper p-6 ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-lift dark:bg-[#161b22] dark:ring-white/10 dark:hover:bg-[#1c232d] dark:hover:ring-white/25"
                >
                  <div>
                    <span className="grid size-12 place-items-center rounded-xl bg-ink text-white transition-colors group-hover:bg-zebu dark:bg-white/10 dark:group-hover:bg-zebu">
                      <ProductIcon id={p.id} className="size-5" />
                    </span>
                    <h3 className="display-sm mt-5 text-xl text-ink dark:text-white">{p.name}</h3>
                    <p className="mt-2 text-sm text-steel">{p.blurb}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-zebu dark:text-white">
                    {t.exploreFamily}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
