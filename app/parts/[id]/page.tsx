import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { PartDetailView } from "@/components/pages/PartDetailView";
import { products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const family = products.find((p) => p.id === id);
  if (!family) return { title: "Part family not found" };
  return {
    title: `${family.name} — Spare Parts`,
    description: family.summary,
  };
}

export default async function PartDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const family = products.find((p) => p.id === id);
  if (!family) notFound();

  return (
    <PageShell>
      <PartDetailView familyId={family.id} />
    </PageShell>
  );
}
