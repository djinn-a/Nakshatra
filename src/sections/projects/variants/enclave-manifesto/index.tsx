// Single responsibility: Theme-adaptive Pure-CSS 6-chapter diagonal card-relay Manifesto variant.

import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { PROJECTS_DEFAULT_CONFIG, type ProjectsConfig } from "../../schema";
import { ManifestoRelayCards } from "./components/manifesto-relay-cards";
import { ManifestoRelayEditorial } from "./components/manifesto-relay-editorial";
import { ENCLAVE_MANIFESTO_CHAPTERS } from "./constants/enclave-manifesto.data";
import stageStyles from "./styles/enclave-manifesto-stage.module.css";
import trackStyles from "./styles/enclave-manifesto-track.module.css";

export function EnclaveManifestoProjects({ config, theme, surface, resolvedTokens }: SectionRendererProps<ProjectsConfig>) {
  const c = { ...PROJECTS_DEFAULT_CONFIG, ...config };
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const vars = {
    "--em-track-bg": isAccent ? resolvedTokens.bg : isDark ? "#09090b" : "#ffffff",
    "--em-canvas-bg": isAccent ? "#3730a3" : isDark ? "#141417" : "#eae5d9",
    "--em-heading": isAccent ? "#ffffff" : isDark ? "#fafafa" : "#24251f",
    "--em-body": isAccent ? "#e0e7ff" : isDark ? "#a1a1aa" : "#666666",
    "--em-eyebrow": isAccent ? "#c7d2fe" : isDark ? "#a1a1aa" : "#57534e",
    "--em-label": isAccent ? "#ffffff" : isDark ? "#fafafa" : "#262522",
    "--em-index": isAccent ? "#c7d2fe" : isDark ? "#a1a1aa" : "#78716c",
    "--em-card-border": isDark || isAccent ? "rgba(255, 255, 255, 0.1)" : "rgba(28, 25, 23, 0.08)",
    "--em-shadow": isDark || isAccent ? "0 14px 36px rgba(0, 0, 0, 0.55)" : "0 14px 32px rgba(28, 25, 23, 0.18)",
  } as CSSProperties;

  return (
    <section aria-label={c.sectionLabel || "Advaitam Enclave Land Manifesto"} style={vars} className={trackStyles.manifestoTrack}>
      <div className={trackStyles.stickyStage}>
        <div className={`${trackStyles.warmCanvas} ${stageStyles.warmCanvasAnim}`} />
        <ManifestoRelayCards chapters={ENCLAVE_MANIFESTO_CHAPTERS} />
        <ManifestoRelayEditorial chapters={ENCLAVE_MANIFESTO_CHAPTERS} />
      </div>
    </section>
  );
}
