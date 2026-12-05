import { createSectionRegistry } from "@/lib/registry";
import { registerLiveSections } from "./register-sections";

export { SectionFrame } from "./shared/section-frame";

/** Singleton live Section Registry hydrated with all live signature sections. */
export const sectionRegistry = createSectionRegistry();

registerLiveSections(sectionRegistry);
