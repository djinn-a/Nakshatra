import type { PagePresetItem } from "./page";
import type { ThemePresetId } from "./theme";

export interface StudioTemplate {
  id: string;
  ownerId: string | null;
  name: string;
  description: string;
  themePresetId: ThemePresetId;
  items: PagePresetItem[];
  isBuiltIn: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTemplateInput {
  ownerId: string;
  name: string;
  description?: string;
  themePresetId: ThemePresetId;
  items: PagePresetItem[];
}

