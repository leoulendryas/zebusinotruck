import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { WarehouseView } from "@/components/pages/WarehouseView";

export const metadata: Metadata = {
  title: "Warehouse & Coverage",
  description:
    "Explore Zebu Trading's 900 m² Sinotruk and HOWO spare parts warehouse in Gofa Gebreal, Addis Ababa, and our supply reach across Ethiopia and East Africa.",
};

export default function WarehousePage() {
  return (
    <PageShell>
      <WarehouseView />
    </PageShell>
  );
}
