import type { Page } from "@/types";
import { resetVariantTextOverrides, setVariantTextOverride } from "@/lib/text-content";
import { sectionRegistry } from "@/sections";

export function updateSectionText(
  page: Page,
  instanceId: string,
  slotId: string,
  value: string,
  defaultText: string,
  configKey?: string,
): Page {
  return {
    ...page,
    sections: page.sections.map((s) =>
      s.instanceId === instanceId
        ? { ...s, config: setVariantTextOverride(s.config, s.variantId, slotId, value, defaultText, configKey) }
        : s,
    ),
  };
}

export function resetSectionText(
  page: Page,
  instanceId: string,
  slotId?: string,
  configKey?: string,
): Page {
  return {
    ...page,
    sections: page.sections.map((s) => {
      if (s.instanceId !== instanceId) return s;
      const defaults = sectionRegistry.get(s.sectionTypeId)?.defaultConfig as Record<string, unknown> | undefined;
      return { ...s, config: resetVariantTextOverrides(s.config, s.variantId, defaults, slotId, configKey) };
    }),
  };
}
