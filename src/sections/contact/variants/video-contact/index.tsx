// Single responsibility: Theme-adaptive pure-CSS SVG-mask aperture contact section variant.

import type { SectionRendererProps } from "@/types";
import { CONTACT_DEFAULT_CONFIG, type ContactConfig } from "../../schema";
import { ApertureStage } from "./components/aperture-stage";
import { ContactCopy } from "./components/contact-copy";
import { ContactFormCard } from "./components/contact-form-card";
import { resolveContactThemeVars } from "./constants/contact-theme";

export function VideoContactSection({
  config, theme, surface, resolvedTokens,
}: SectionRendererProps<ContactConfig>) {
  const c = { ...CONTACT_DEFAULT_CONFIG, ...config };
  const themeVars = resolveContactThemeVars(theme, surface, resolvedTokens);

  return (
    <ApertureStage label={c.sectionLabel} imageUrl={c.backdropImageUrl} themeVars={themeVars}>
      <div
        id="aperture-contact"
        className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-center gap-3.5 px-4 py-8 sm:gap-4 sm:px-10 sm:py-12 lg:min-h-[680px] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-[60px] lg:py-10"
      >
        <ContactCopy
          headingLine1={c.headingLine1}
          headingLine2={c.headingLine2}
          subtitle={c.subtitle}
          phonePrefix={c.phonePrefix}
          phoneDisplay={c.phoneDisplay}
          phoneHref={c.phoneHref}
        />
        <ContactFormCard
          formTitle={c.formTitle}
          submitLabel={c.submitLabel}
          endpointUrl={c.endpointUrl}
        />
      </div>
    </ApertureStage>
  );
}
