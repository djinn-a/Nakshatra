import { randomUUID } from "node:crypto";
import type { CreateProjectInput, Project, ProjectRepository, ProjectSummary } from "@/types";
import { NotFoundError } from "@/lib/http/api-errors";
import { mutateLocalDb, readLocalDb } from "./local-store";

export class LocalProjectRepository implements ProjectRepository {
  async listByOwner(ownerId: string): Promise<ProjectSummary[]> {
    const db = await readLocalDb();
    if (db.pages.some((p) => p.ownerId === ownerId && !p.projectId)) {
      await mutateLocalDb((d) => {
        const now = new Date().toISOString();
        let def = d.projects.find((pr) => pr.ownerId === ownerId);
        if (!def) { def = { id: randomUUID(), ownerId, name: "My First Project", description: "Default workspace project", createdAt: now, updatedAt: now }; d.projects.push(def); }
        for (const p of d.pages) if (p.ownerId === ownerId && !p.projectId) p.projectId = def.id;
      });
    }
    const fresh = await readLocalDb();
    return fresh.projects.filter((pr) => pr.ownerId === ownerId).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map((pr) => {
      const pages = fresh.pages.filter((p) => p.ownerId === ownerId && p.projectId === pr.id).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      const lead = pages.find((p) => p.sections.length > 0) ?? pages[0];
      const f = lead?.sections[0];
      return { ...pr, pageCount: pages.length, totalSections: pages.reduce((n, p) => n + p.sections.length, 0), leadThemePresetId: lead?.themePresetId, leadSection: f ? { sectionTypeId: f.sectionTypeId, variantId: f.variantId, surface: f.surface, config: f.config } : null };
    });
  }
  async getById(ownerId: string, projectId: string): Promise<Project | null> {
    const found = (await readLocalDb()).projects.find((p) => p.id === projectId && p.ownerId === ownerId);
    return found ? structuredClone(found) : null;
  }
  create = (input: CreateProjectInput) => mutateLocalDb((db) => {
    const now = new Date().toISOString();
    const project: Project = { id: randomUUID(), ownerId: input.ownerId, name: input.name.trim(), description: input.description?.trim() ?? "", createdAt: now, updatedAt: now };
    db.projects.push(project);
    return structuredClone(project);
  });
  rename = (ownerId: string, projectId: string, name: string) => mutateLocalDb((db) => {
    const p = db.projects.find((x) => x.id === projectId && x.ownerId === ownerId);
    if (!p) throw new NotFoundError(`Project not found: ${projectId}`);
    p.name = name.trim();
    p.updatedAt = new Date().toISOString();
    return structuredClone(p);
  });
  delete = (ownerId: string, projectId: string) => mutateLocalDb((db) => {
    db.projects = db.projects.filter((p) => !(p.id === projectId && p.ownerId === ownerId));
    db.pages = db.pages.filter((p) => !(p.projectId === projectId && p.ownerId === ownerId));
  });
}
