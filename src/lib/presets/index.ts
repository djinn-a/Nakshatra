export { SAAS_HOMEPAGE_PRESET } from "./saas-homepage";
export { RPP_GRANULE_PRESET } from "./rpp-granule";
export { BLOGS_PAGE_PRESET } from "./blogs-page";
import { BLOGS_PAGE_PRESET } from "./blogs-page";
import { RPP_GRANULE_PRESET } from "./rpp-granule";
import { SAAS_HOMEPAGE_PRESET } from "./saas-homepage";
import type { PagePreset } from "@/types";

export const PAGE_PRESETS: PagePreset[] = [
  SAAS_HOMEPAGE_PRESET,
  RPP_GRANULE_PRESET,
  BLOGS_PAGE_PRESET,
];
export {
  instantiatePreset,
  type DefaultConfigResolver,
} from "./instantiate-preset";
