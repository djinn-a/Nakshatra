import type { SectionCategory, SurfaceVariant, ThemePresetId } from "@/types";

export interface SectionRow {
  instance_id: string;
  section_type_id: SectionCategory;
  variant_id: string;
  position: number;
  surface: SurfaceVariant;
  config: Record<string, unknown>;
  reference_url: string | null;
  reference_hash: string | null;
}

export interface PageRow {
  id: string;
  owner_id: string;
  project_id: string | null;
  name: string;
  description: string;
  theme_preset_id: ThemePresetId;
  viewport_width: number;
  composition_hash: string;
  version: number;
  full_page_reference_url: string | null;
  full_page_reference_hash: string | null;
  created_at: string;
  updated_at: string;
  page_sections?: SectionRow[];
}

export type PageSummaryRow = PageRow & { page_sections?: { count: number }[] };
