// Single responsibility: Default Cloud Defense-in-Depth 4-layer stack data & resolver.
import { TECHNICAL_SPECS_DEFAULT_CONFIG, type TechnicalSpecsConfig } from "../../../schema";

export interface LayerCardItem {
  stepNumber: string;
  title: string;
  description: string;
}

export interface StackedLayersData {
  eyebrow: string;
  title: string;
  description: string;
  panelEyebrow: string;
  statusText: string;
  cards: LayerCardItem[];
}

const DEFAULT_LAYERS_DATA: StackedLayersData = {
  eyebrow: "DEFENSE IN DEPTH",
  title: "Protect every cloud operational layer.",
  description:
    "Enforce consistent security boundaries across compute nodes, service meshes, data stores, and runtime egress without slowing delivery.",
  panelEyebrow: "LAYERED ARCHITECTURE",
  statusText: "DEFENSE_MODEL",
  cards: [
    { stepNumber: "LAYER 01 // COMPUTE", title: "INFRASTRUCTURE", description: "Hardened compute nodes, containers, and runtime hosts" },
    { stepNumber: "LAYER 02 // SERVICES", title: "APPLICATIONS", description: "API gateways, microservices, and internal message queues" },
    { stepNumber: "LAYER 03 // STORAGE", title: "DATA STORES", description: "Encrypted object buckets, databases, and secret vaults" },
    { stepNumber: "LAYER 04 // OUTCOME", title: "UNIFIED BOUNDARY", description: "End-to-end hardened runtime and zero-egress posture" },
  ],
};

export function resolveLayersData(config: TechnicalSpecsConfig): StackedLayersData {
  const cfg = { ...TECHNICAL_SPECS_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.title === TECHNICAL_SPECS_DEFAULT_CONFIG.title;
  return {
    ...DEFAULT_LAYERS_DATA,
    eyebrow: isDefault ? DEFAULT_LAYERS_DATA.eyebrow : cfg.eyebrow,
    title: isDefault ? DEFAULT_LAYERS_DATA.title : cfg.title,
    description: isDefault ? DEFAULT_LAYERS_DATA.description : cfg.description,
  };
}
