export type MotionPhase = "drift" | "lock" | "unfold" | "handoff";

export type LayoutRecipeId = "hero" | "bento" | "mobile";

export interface PhaseMeta {
  id: MotionPhase;
  step: string;
  label: string;
  caption: string;
}

export interface LayoutRecipe {
  id: LayoutRecipeId;
  label: string;
  coordinate: string;
  viewport: string;
  mcpAction: string;
  componentTag: string;
  tailwindClasses: string;
  themeToken: string;
  copyCode: string;
}

