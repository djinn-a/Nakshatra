// Single responsibility: Split Narrative Media About variant shell.
import type { SectionRendererProps } from "@/types";
import type { AboutConfig } from "../../schema";
import { resolveSplitNarrativeData } from "./constants/split-data";
import { resolveSplitThemeVars } from "./constants/split-theme";
import layout from "./styles/split-layout.module.css";
import typeStyles from "./styles/split-type.module.css";

export function SplitNarrativeMediaAbout({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<AboutConfig>>) {
  const data = resolveSplitNarrativeData(config);
  const themeVars = resolveSplitThemeVars(theme, resolvedTokens);

  return (
    <section id="about-split" aria-label={data.title} style={themeVars} className={layout.section}>
      <div className={layout.container}>
        <div className={layout.mediaCol}>
          <div className={layout.imageFrame}>
            <img src={data.imageSrc} alt={data.imageAlt} className={layout.image} />
          </div>
        </div>
        <div className={layout.contentCol}>
          <div className={layout.contentInner}>
            <p className={typeStyles.eyebrow}>{data.eyebrow}</p>
            <h2 className={typeStyles.title}>{data.title}</h2>
            <div className={typeStyles.paragraphs}>
              {data.paragraphs.map((text, idx) => (
                <p key={idx} className={typeStyles.paragraph}>
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
