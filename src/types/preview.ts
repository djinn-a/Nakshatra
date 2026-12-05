import type { Page, PageSectionInstance, ThemePresetId } from "./index";

export type CanvasMode = "compose" | "interactive";

export interface PreviewSyncMessage {
  type: "ns:preview-sync"; page: Page; selectedId: string | null; canvasMode: CanvasMode;
}
export interface PreviewSingleMessage {
  type: "ns:preview-single"; section: PageSectionInstance; themePresetId: ThemePresetId; canvasMode: CanvasMode;
}
export interface PreviewStackMessage {
  type: "ns:preview-stack"; sections: PageSectionInstance[]; themePresetId: ThemePresetId; canvasMode: CanvasMode;
}
export interface PreviewPatchTextMessage {
  type: "ns:preview-patch-text"; instanceId: string; variantId: string;
  slotId: string; value: string; defaultText: string; configKey?: string;
}
export interface PreviewHighlightSlotMessage {
  type: "ns:preview-highlight-slot"; instanceId: string; slotId: string | null;
}

export type StudioToPreviewMessage =
  | PreviewSyncMessage
  | PreviewSingleMessage
  | PreviewStackMessage
  | PreviewPatchTextMessage
  | PreviewHighlightSlotMessage;

export type PreviewToStudioMessage =
  | { type: "ns:preview-ready" }
  | { type: "ns:preview-select"; instanceId: string }
  | { type: "ns:preview-text-commit"; instanceId: string; slotId: string; value: string; defaultText: string; configKey?: string }
  | { type: "ns:preview-text-focus"; instanceId: string; slotId: string; defaultText: string };
