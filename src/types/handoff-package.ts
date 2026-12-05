import type {
  HANDOFF_SCHEMA_VERSION,
  HandoffCodeBundle,
  HandoffThemeSummary,
  MissingInfoItem,
  SectionHandoffItem,
} from "./handoff";

export interface PageHandoffPackage {
  schemaVersion: typeof HANDOFF_SCHEMA_VERSION;
  mode: "reproduction";
  pageId: string;
  pageName: string;
  compositionHash: string;
  theme: HandoffThemeSummary;
  codeBundle: HandoffCodeBundle;
  sections: SectionHandoffItem[];
  missingInfo: MissingInfoItem[];
  markdown: string;
}

export interface SectionHandoffPackage {
  schemaVersion: typeof HANDOFF_SCHEMA_VERSION;
  mode: "reproduction";
  pageId: string;
  pageName: string;
  theme: HandoffThemeSummary;
  themeCss: string;
  section: SectionHandoffItem;
  missingInfo: MissingInfoItem[];
  markdown: string;
}
