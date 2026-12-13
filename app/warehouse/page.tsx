import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { Warehouse } from "@/components/Warehouse";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Warehouse & Coverage",
  description:
    "Explore Zebu Trading's 900 m² Sinotruk and HOWO spare parts warehouse in Gofa Gebreal, Addis Ababa, and our supply reach across Ethiopia and East Africa.",
};

export default function WarehousePage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Addis Ababa Facility"
        title="900 m² organised for fast dispatch"
        description="Located in Gofa Gebreal, in front of Wegagen Bank, our warehouse holds genuine Sinotruk and HOWO spare parts sorted by system for rapid counter pickup and regional delivery."
        crumbs={[{ label: "Home", href: "/" }, { label: "Warehouse" }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={site.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            <MapPin className="size-4" aria-hidden="true" />
            Open in Google Maps
          </a>
          <Link
            href="/parts"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            Browse stocked parts
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </PageHeader>

      <Warehouse />

      {/* Visit us CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="display-sm text-2xl sm:text-3xl">Visit our counter in Addis Ababa</h2>
            <p className="mt-2 text-steel">
              {site.address[0]}, {site.address[1]}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 font-semibold text-white transition-colors hover:bg-zebu"
          >
            Arrange pickup or delivery
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
