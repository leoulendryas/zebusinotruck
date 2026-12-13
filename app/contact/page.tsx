import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { Quote } from "@/components/Quote";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Request a quote for genuine Sinotruk and HOWO truck spare parts in Addis Ababa. Reach Zebu Trading PLC by phone, WhatsApp, Telegram or visit us in Gofa Gebreal.",
};

function QuoteFallback() {
  return (
    <div className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-[34rem] animate-pulse rounded-3xl bg-white ring-1 ring-line" />
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact & Quotes"
        title="Ask our parts desk for availability & pricing"
        description="Fill in the truck model and part you need, then send your request directly via WhatsApp, Telegram or phone."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        tone="light"
      />

      <Suspense fallback={<QuoteFallback />}>
        <Quote />
      </Suspense>
    </PageShell>
  );
}
