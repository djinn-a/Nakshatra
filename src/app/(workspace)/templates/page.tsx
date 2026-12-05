import { requireAuthUser } from "@/lib/auth";
import { getProjectRepository, getTemplateRepository } from "@/lib/db";
import { TemplatesShell } from "@/components/templates/templates-shell";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const user = await requireAuthUser();
  const [templates, projects] = await Promise.all([
    getTemplateRepository().listByOwner(user.id),
    getProjectRepository().listByOwner(user.id),
  ]);
  return <TemplatesShell initialTemplates={templates} initialProjects={projects} userEmail={user.email} />;
}
