import type { CreateProjectInput, Project, ProjectRepository, ProjectSummary } from "@/types";
import { NotFoundError } from "@/lib/http/api-errors";
import { createSupabaseDataClient } from "./client";

interface ProjectRow {
  id: string; owner_id: string; name: string; description: string;
  created_at: string; updated_at: string; pages?: [{ count: number }];
}
const mapRow = (r: ProjectRow): Project => ({
  id: r.id, ownerId: r.owner_id, name: r.name, description: r.description ?? "", createdAt: r.created_at, updatedAt: r.updated_at,
});

export class SupabaseProjectRepository implements ProjectRepository {
  constructor(private readonly useAdmin = false) {}
  async listByOwner(ownerId: string): Promise<ProjectSummary[]> {
    const { data, error } = await (await createSupabaseDataClient(this.useAdmin)).from("projects")
      .select("*, pages(count)").eq("owner_id", ownerId).order("updated_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => { const row = r as ProjectRow; return { ...mapRow(row), pageCount: row.pages?.[0]?.count ?? 0 }; });
  }
  async getById(ownerId: string, projectId: string): Promise<Project | null> {
    const { data, error } = await (await createSupabaseDataClient(this.useAdmin)).from("projects")
      .select("*").eq("id", projectId).eq("owner_id", ownerId).maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapRow(data as ProjectRow) : null;
  }
  async create(input: CreateProjectInput): Promise<Project> {
    const { data, error } = await (await createSupabaseDataClient(this.useAdmin)).from("projects")
      .insert({ owner_id: input.ownerId, name: input.name.trim(), description: input.description ?? "" }).select("*").single();
    if (error) throw new Error(error.message);
    return mapRow(data as ProjectRow);
  }
  async rename(ownerId: string, projectId: string, name: string): Promise<Project> {
    const { data, error } = await (await createSupabaseDataClient(this.useAdmin)).from("projects")
      .update({ name: name.trim(), updated_at: new Date().toISOString() }).eq("id", projectId).eq("owner_id", ownerId).select("*").maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) throw new NotFoundError("Project not found");
    return mapRow(data as ProjectRow);
  }
  async delete(ownerId: string, projectId: string): Promise<void> {
    const { error } = await (await createSupabaseDataClient(this.useAdmin)).from("projects").delete().eq("id", projectId).eq("owner_id", ownerId);
    if (error) throw new Error(error.message);
  }
}
