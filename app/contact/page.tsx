import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ContactView } from "@/components/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Request a quote for genuine Sinotruk and HOWO truck spare parts in Addis Ababa. Reach Zebu Trading PLC by phone, WhatsApp, Telegram or visit us in Gofa Gebreal.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactView />
    </PageShell>
  );
}
