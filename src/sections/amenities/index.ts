import { defineSection } from "@/lib/registry";
import { AMENITIES_FIELDS } from "./fields";
import { AMENITIES_DEFAULT_CONFIG, amenitiesConfigSchema } from "./schema";
import { resolveAmenitiesSpec } from "./spec";

export const amenitiesSection = defineSection({
  id: "amenities",
  name: "Amenities",
  category: "amenities",
  description: "Signature 6-card editorial Spine Accordion with 200svh scroll-stepped desktop choreography and mobile click-to-expand flow.",
  variants: [
    {
      id: "spine-accordion",
      label: "Spine Accordion",
      layoutSummary: "6-card physical flex spine accordion with concave-notch photography & Ken Burns settle",
    },
    {
      id: "tabbed-accordion",
      label: "Tabbed Accordion",
      layoutSummary: "Sliding-pill category tabs with horizontal hover/click accordion, ticket-notched media & zero-JS mobile stack",
    },
  ],
  fields: AMENITIES_FIELDS,
  configSchema: amenitiesConfigSchema,
  defaultConfig: AMENITIES_DEFAULT_CONFIG,
  resolveSpec: resolveAmenitiesSpec,
});
