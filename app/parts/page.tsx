import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { ProductShowroom } from "@/components/ProductShowroom";
import { PartsCatalog } from "@/components/PartsCatalog";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Spare Parts Catalog",
  description:
    "Browse 10 families of genuine Sinotruk and HOWO heavy-duty truck spare parts stocked in our 900 m² Addis Ababa warehouse.",
};

function CatalogFallback() {
  return (
    <div className="bg-paper pb-24 pt-10 sm:pb-32 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-36 animate-pulse rounded-3xl bg-white ring-1 ring-line" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-3xl bg-white ring-1 ring-line" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PartsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Spare Parts Catalog"
        title="Genuine Sinotruk & HOWO parts, organised by system"
        description="Search by component name, filter by truck series, or open any family to inspect what we stock in our Addis Ababa warehouse."
        crumbs={[{ label: "Home", href: "/" }, { label: "Parts" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-zebu px-7 font-semibold text-white transition-colors hover:bg-zebu-deep"
          >
            Request a quote
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={`https://wa.me/${site.whatsapp.number}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp parts desk
          </a>
        </div>
      </PageHeader>

      {/* Interactive 3D Product Showroom */}
      <section aria-labelledby="showroom-heading" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
              <span className="h-px w-6 bg-zebu" aria-hidden="true" />
              Interactive 3D Showroom
            </p>
            <h2 id="showroom-heading" className="display-sm text-3xl sm:text-4xl">
              Inspect 15 stocked products in 3D
            </h2>
            <p className="measure mt-3 text-steel">
              Pick any product below to rotate its 3D model, check printed brands and part numbers,
              and request a quote straight from our Addis Ababa counter.
            </p>
          </div>
          <ProductShowroom />
        </div>
      </section>

      <Suspense fallback={<CatalogFallback />}>
        <PartsCatalog />
      </Suspense>

      {/* Closing CTA strip */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="display-sm text-2xl sm:text-3xl">
              Have a Sinotruk OEM part number?
            </h2>
            <p className="measure mt-2 text-steel">
              Send the part number, truck model, or a clear photo on WhatsApp or via our quote form
              and our team will confirm stock and pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.phone.href}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-colors hover:bg-zebu"
            >
              <Phone className="size-4" aria-hidden="true" />
              {site.phone.label}
            </a>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 font-semibold text-ink transition-colors hover:border-ink hover:bg-paper"
            >
              Open quote form
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
