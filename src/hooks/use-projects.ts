"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ProjectSummary } from "@/types";
import { createProjectApi, deleteProjectApi, renameProjectApi } from "@/lib/client/projects-api";

export function useProjects(initialProjects: ProjectSummary[]) {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectSummary[]>(initialProjects);
  const [toast, setToast] = useState<string | null>(null);
  const notify = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(null), 2400); };

  const create = async (name: string, description: string) => {
    const created = await createProjectApi({ name, description });
    router.push(`/projects/${created.id}`);
  };
  const rename = async (id: string, name: string) => {
    const updated = await renameProjectApi(id, name);
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, name: updated.name, updatedAt: updated.updatedAt } : p)));
    notify("Project renamed");
  };
  const remove = async (id: string) => {
    await deleteProjectApi(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    notify("Project deleted");
  };

  return { projects, toast, create, rename, remove };
}
