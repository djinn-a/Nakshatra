import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { ProjectsConfig } from "./schema";
import { AscentFilmProjects } from "./variants/ascent-film";
import { EnclaveManifestoProjects } from "./variants/enclave-manifesto";
import { FilmTriptychProjects } from "./variants/film-triptych";
import { LifestyleStackProjects } from "./variants/lifestyle-stack";
import { PreludeApertureProjects } from "./variants/prelude-aperture";
import { RelatedProjectsVariant } from "./variants/related-projects";

const PROJECTS_VARIANTS: Record<string, ComponentType<SectionRendererProps<ProjectsConfig>>> = {
  "lifestyle-stack": LifestyleStackProjects,
  "enclave-manifesto": EnclaveManifestoProjects,
  "film-triptych": FilmTriptychProjects,
  "related-projects": RelatedProjectsVariant,
  "prelude-aperture": PreludeApertureProjects,
  "ascent-film": AscentFilmProjects,
};

export function ProjectsView(props: SectionRendererProps<ProjectsConfig>) {
  const Variant = PROJECTS_VARIANTS[props.variantId] ?? LifestyleStackProjects;
  return <Variant {...props} />;
}
