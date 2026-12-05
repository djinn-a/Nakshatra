import { requireAuthUser } from "@/lib/auth";
import { getProjectRepository } from "@/lib/db";
import { ProjectsShell } from "@/components/projects/projects-shell";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await requireAuthUser();
  const projects = await getProjectRepository().listByOwner(user.id);
  return <ProjectsShell initialProjects={projects} userEmail={user.email} />;
}
