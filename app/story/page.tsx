import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { StoryView } from "@/components/pages/StoryView";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Founded in 2021 in Addis Ababa, Zebu Trading PLC has grown into a trusted importer and wholesale supplier of genuine Sinotruk and HOWO truck spare parts.",
};

export default function StoryPage() {
  return (
    <PageShell>
      <StoryView />
    </PageShell>
  );
}
