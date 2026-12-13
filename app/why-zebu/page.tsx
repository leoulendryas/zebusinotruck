import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { Why } from "@/components/Why";
import { site, values } from "@/lib/data";

export const metadata: Metadata = {
  title: "Why Zebu",
  description:
    "Discover why fleets, contractors, mining operators and government organizations across Ethiopia rely on Zebu Trading PLC for genuine Sinotruk and HOWO parts.",
};

export default function WhyZebuPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Why Zebu Trading"
        title="Genuine parts, ready stock and honest service"
        description="We built Zebu around short lead times and durable Sinotruk & HOWO spare parts — so your repair takes hours, not weeks."
        crumbs={[{ label: "Home", href: "/" }, { label: "Why Zebu" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/parts"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            Browse parts catalog
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            Request a quote
          </Link>
        </div>
      </PageHeader>

      <Why />

      {/* Core Values */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="display-sm text-3xl sm:text-4xl">Our core values</h2>
            <p className="measure mt-3 text-steel">
              Every order, wholesale contract and counter pickup is guided by four commitments.
            </p>
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="rounded-3xl bg-white p-7 shadow-lift ring-1 ring-line">
                <span className="display text-3xl text-zebu">0{i + 1}</span>
                <h3 className="display-sm mt-4 text-xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{v.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-6 rounded-3xl bg-ink p-8 text-white md:grid-cols-2 sm:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
                Our vision
              </p>
              <p className="display-sm mt-3 text-xl leading-snug sm:text-2xl">{site.vision}</p>
            </div>
            <div className="border-t border-white/12 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
                Our mission
              </p>
              <p className="mt-3 text-white/80 leading-relaxed">{site.mission}</p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
