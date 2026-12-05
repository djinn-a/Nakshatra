export type MotionEngine =
  | "css-scroll-timeline"
  | "js-scroll"
  | "css-transitions"
  | "motion-bridge";

export interface MotionContract {
  engine: MotionEngine;
  requiresStickyClip: boolean;
  browserFallback: "js-fallback" | "graceful-static" | "universal";
  timelineScopes: string[];
}

export interface SectionExportManifest {
  dependencies: string[];
  fonts: string[];
  usesNextImage: boolean;
  usesTailwindV4Vars: boolean;
  localAssets: string[];
  motion: MotionContract;
  disallowedImports: string[];
}
