import { notFound } from "next/navigation";
import { requireAuthUser } from "@/lib/auth";
import { getPageRepository } from "@/lib/db";
import { StudioShell } from "@/components/studio/studio-shell";

export const dynamic = "force-dynamic";

interface StudioPageProps {
  params: Promise<{ pageId: string }>;
  searchParams: Promise<{ section?: string }>;
}

export default async function StudioPage({ params, searchParams }: StudioPageProps) {
  const [user, { pageId }, { section }] = await Promise.all([requireAuthUser(), params, searchParams]);
  const repo = getPageRepository();
  const page = await repo.getById(user.id, pageId);
  if (!page) notFound();
  const siblingPages = page.projectId ? await repo.listByOwner(user.id, page.projectId) : [];
  return <StudioShell initialPage={page} initialSelectedId={section ?? null} siblingPages={siblingPages} userEmail={user.email} />;
}
