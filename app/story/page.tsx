import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { Timeline } from "@/components/Timeline";
import { site, values } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Founded in 2021 in Addis Ababa, Zebu Trading PLC has grown into a trusted importer and wholesale supplier of genuine Sinotruk and HOWO truck spare parts.",
};

export default function StoryPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Our Story"
        title="Founded in 2021 to keep Ethiopia's fleets moving"
        description="From day one, Zebu Trading PLC focused on one mission: making genuine Sinotruk and HOWO spare parts reliable, accessible and cost-effective across Ethiopia."
        crumbs={[{ label: "Home", href: "/" }, { label: "Our story" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/warehouse"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            See our warehouse
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/parts"
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            Explore parts catalog
          </Link>
        </div>
      </PageHeader>

      <Timeline />

      {/* Vision, Mission & Values */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl bg-ink p-8 text-white sm:p-10 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">Vision</p>
              <p className="display-sm mt-3 text-2xl leading-snug">{site.vision}</p>
            </div>
            <div className="rounded-3xl bg-white p-8 ring-1 ring-line sm:p-10 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zebu">Mission</p>
              <p className="mt-3 text-lg leading-relaxed text-steel">{site.mission}</p>
            </div>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="rounded-2xl bg-white p-6 ring-1 ring-line">
                <h3 className="display-sm text-lg">{v.title}</h3>
                <p className="mt-1.5 text-sm text-steel">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
