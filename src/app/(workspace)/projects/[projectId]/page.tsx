import { notFound } from "next/navigation";
import { requireAuthUser } from "@/lib/auth";
import { getPageRepository, getProjectRepository } from "@/lib/db";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";

export const dynamic = "force-dynamic";

export default async function ProjectPagesPage({ params }: { params: Promise<{ projectId: string }> }) {
  const [user, { projectId }] = await Promise.all([requireAuthUser(), params]);
  const [project, pages] = await Promise.all([
    getProjectRepository().getById(user.id, projectId),
    getPageRepository().listByOwner(user.id, projectId),
  ]);
  if (!project) notFound();
  return <WorkspaceShell project={project} initialPages={pages} userEmail={user.email} />;
}
