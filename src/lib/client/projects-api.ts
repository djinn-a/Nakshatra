import type { Project, ProjectSummary } from "@/types";

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
    throw new Error(body.message ?? body.error ?? `Request failed (${res.status})`);
  }
  return (await res.json()) as T;
}

export async function listProjectsApi(): Promise<ProjectSummary[]> {
  const res = await fetch("/api/projects");
  return (await parseJson<{ projects: ProjectSummary[] }>(res)).projects;
}

export async function createProjectApi(input: { name: string; description?: string }): Promise<Project> {
  const res = await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return (await parseJson<{ project: Project }>(res)).project;
}

export async function renameProjectApi(projectId: string, name: string): Promise<Project> {
  const res = await fetch(`/api/projects/${projectId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  return (await parseJson<{ project: Project }>(res)).project;
}

export async function deleteProjectApi(projectId: string): Promise<void> {
  const res = await fetch(`/api/projects/${projectId}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Delete failed (${res.status})`);
}
