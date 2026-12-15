import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { WhyZebuView } from "@/components/pages/WhyZebuView";

export const metadata: Metadata = {
  title: "Why Zebu",
  description:
    "Discover why fleets, contractors, mining operators and government organizations across Ethiopia rely on Zebu Trading PLC for genuine Sinotruk and HOWO parts.",
};

export default function WhyZebuPage() {
  return (
    <PageShell>
      <WhyZebuView />
    </PageShell>
  );
}
