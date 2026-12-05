import type { CreateTemplateInput, PageRepository, ProjectRepository, StudioTemplate } from "@/types";
import { getRuntimeMode } from "@/lib/env/runtime-mode";
import { LocalPageRepository } from "./local/local-page-repo";
import { LocalProjectRepository } from "./local/local-project-repo";
import { createUserTemplate, deleteUserTemplate, listTemplatesByOwner } from "./local/local-template-repo";
import { SupabasePageRepository } from "./supabase/supabase-page-repo";
import { SupabaseProjectRepository } from "./supabase/supabase-project-repo";
import { SupabaseTemplateRepository } from "./supabase/supabase-template-repo";

export interface RepositoryOptions {
  /** Use service-role client (owner-scoped) for Bearer-token MCP calls without cookies. */
  admin?: boolean;
}

export interface TemplateRepository {
  listByOwner(ownerId: string): Promise<StudioTemplate[]>;
  create(input: CreateTemplateInput): Promise<StudioTemplate>;
  delete(ownerId: string, templateId: string): Promise<void>;
}

export function getPageRepository(options?: RepositoryOptions): PageRepository {
  return getRuntimeMode() === "supabase"
    ? new SupabasePageRepository(Boolean(options?.admin))
    : new LocalPageRepository();
}

export function getProjectRepository(options?: RepositoryOptions): ProjectRepository {
  return getRuntimeMode() === "supabase"
    ? new SupabaseProjectRepository(Boolean(options?.admin))
    : new LocalProjectRepository();
}

export function getTemplateRepository(options?: RepositoryOptions): TemplateRepository {
  if (getRuntimeMode() === "supabase") return new SupabaseTemplateRepository(Boolean(options?.admin));
  return { listByOwner: listTemplatesByOwner, create: createUserTemplate, delete: deleteUserTemplate };
}
