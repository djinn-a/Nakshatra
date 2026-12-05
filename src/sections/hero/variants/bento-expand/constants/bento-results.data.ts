// Single responsibility: Static copy and metric figures for the Phase 4 Results panel.

export interface BentoResultMetric {
  readonly id: string;
  readonly value: string;
  readonly line1: string;
  readonly line2: string;
}

export const BENTO_RESULTS_DATA = {
  title: "Results we are proud of",
  subtitle: "Figures reflect completed residences and estate offerings across our portfolio.",
  metrics: [
    {
      id: "private-villas",
      value: "17",
      line1: "PRIVATE VILLAS",
      line2: "Forest Enclave Residences",
    },
    {
      id: "planned-plots",
      value: "54",
      line1: "PLANNED PLOTS",
      line2: "Highland Valley Estate",
    },
    {
      id: "development-offerings",
      value: "3",
      line1: "DEVELOPMENT OFFERINGS",
      line2: "Villas / Estates / Plots",
    },
  ] satisfies readonly BentoResultMetric[],
} as const;
