import type { ComponentType } from "react";
import type { z } from "zod";
import type { SectionField } from "./section-field";
import type { SectionSpec, SpecResolveContext } from "./section-spec";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "./theme";

export type { SectionField, SectionFieldType } from "./section-field";
export type { SectionMediaSpec, SectionSpec, SpecResolveContext } from "./section-spec";

export type SectionCategory = "navbar" | "hero" | "about" | "philosophy" | "team" | "projects" | "products" | "pricing" | "faq" | "site-map" | "gallery" | "amenities" | "lifestyle" | "contact" | "trusted-by" | "why-choose-us" | "industries" | "technical-specs" | "cta" | "applications" | "blogs" | "footer";

export type MotionBridgeRole = "card" | "icon" | "media" | "curtain";

export interface SectionMotionBridgeMeta {
  readonly emits?: readonly MotionBridgeRole[];
  readonly consumes?: readonly MotionBridgeRole[];
  readonly timelineScopes?: readonly `--${string}`[];
}

export interface SectionVariantMeta {
  id: string;
  label: string;
  layoutSummary: string;
  motionBridge?: SectionMotionBridgeMeta;
}

export interface SectionRendererProps<TConfig = Record<string, unknown>> {
  variantId: string;
  config: TConfig;
  theme: ThemePreset;
  surface: SurfaceVariant;
  resolvedTokens: SurfaceTokens;
}

export interface SectionDefinition<TConfig = Record<string, unknown>> {
  id: SectionCategory;
  name: string;
  category: SectionCategory;
  description: string;
  variants: readonly SectionVariantMeta[];
  fields: readonly SectionField[];
  configSchema: z.ZodType<TConfig>;
  defaultConfig: TConfig;
  resolveSpec: (ctx: SpecResolveContext<TConfig>) => SectionSpec;
  /** User-authored React + CSS component plugged in during Phase 1. */
  Component?: ComponentType<SectionRendererProps<TConfig>>;
}
