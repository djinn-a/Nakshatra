import { notFound } from "next/navigation";
import type { SectionCategory } from "@/types";
import { requireAuthUser } from "@/lib/auth";
import { getProjectRepository } from "@/lib/db";
import { getLibraryVariant } from "@/lib/library";
import { VariantPlaygroundShell } from "@/components/library/playground/variant-playground-shell";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ category: string; variant: string }>;
}

export default async function VariantPlaygroundPage({ params }: PageProps) {
  const { category, variant } = await params;
  const entry = getLibraryVariant(category as SectionCategory, variant);
  if (!entry) notFound();
  const user = await requireAuthUser();
  const projects = await getProjectRepository().listByOwner(user.id);
  return <VariantPlaygroundShell category={entry.category} variantId={entry.variantId} initialProjects={projects} userEmail={user.email} />;
}
