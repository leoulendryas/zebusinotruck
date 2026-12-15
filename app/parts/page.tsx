import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PartsView } from "@/components/pages/PartsView";

export const metadata: Metadata = {
  title: "Spare Parts Catalog",
  description:
    "Browse 10 families of genuine Sinotruk and HOWO heavy-duty truck spare parts stocked in our 900 m² Addis Ababa warehouse.",
};

export default function PartsPage() {
  return (
    <PageShell>
      <PartsView />
    </PageShell>
  );
}
