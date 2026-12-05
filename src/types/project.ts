import type { PagePreviewSnap } from "./repository";
import type { ThemePresetId } from "./theme";

export interface Project {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectSummary {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  pageCount: number;
  totalSections?: number;
  leadThemePresetId?: ThemePresetId;
  leadSection?: PagePreviewSnap | null;
  updatedAt: string;
}

export interface CreateProjectInput {
  ownerId: string;
  name: string;
  description?: string;
}

export interface ProjectRepository {
  listByOwner(ownerId: string): Promise<ProjectSummary[]>;
  getById(ownerId: string, projectId: string): Promise<Project | null>;
  create(input: CreateProjectInput): Promise<Project>;
  rename(ownerId: string, projectId: string, name: string): Promise<Project>;
  delete(ownerId: string, projectId: string): Promise<void>;
}
