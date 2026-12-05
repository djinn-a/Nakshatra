import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

export function writeVariantLoaders(sectionsDir: string, outFile: string): number {
  const dirs = readdirSync(sectionsDir)
    .filter((d) => d !== "shared" && statSync(path.join(sectionsDir, d)).isDirectory())
    .sort();
  const catEntries: string[] = [];
  const validKeys: string[] = [];
  let count = 0;

  for (const cat of dirs) {
    const vDir = path.join(sectionsDir, cat, "variants");
    if (!existsSync(vDir) || !statSync(vDir).isDirectory()) continue;
    const variants = readdirSync(vDir).filter((v) => statSync(path.join(vDir, v)).isDirectory()).sort();
    const mapItems: string[] = [];
    let first: { v: string; exp: string } | null = null;
    for (const v of variants) {
      const idxPath = path.join(vDir, v, "index.tsx");
      if (!existsSync(idxPath)) continue;
      const exp = readFileSync(idxPath, "utf8").match(/export\s+function\s+([A-Z][A-Za-z0-9_]*)/)?.[1];
      if (!exp) continue;
      if (!first) first = { v, exp };
      mapItems.push(`"${v}": () => import("./variants/${v}").then((m) => ({ default: m.${exp} as AnySectionComp }))`);
      validKeys.push(`"${cat}:${v}"`);
      count++;
    }
    if (!first) continue;
    validKeys.push(`"${cat}"`);
    const catFile = path.join(sectionsDir, cat, "loaders.ts");
    writeFileSync(catFile, [
      "// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.",
      "import type { AnySectionComp, VariantLoader } from \"../section-variant-loaders\";",
      `export const LOADERS: Record<string, VariantLoader> = { ${mapItems.join(", ")} };`,
      `export const DEFAULT_KEY = "${first.v}";`, "",
    ].join("\n"), "utf8");
    catEntries.push(`"${cat}": () => import("./${cat}/loaders")`);
  }

  writeFileSync(outFile, [
    "// Auto-generated 2-stage O(1) lazy loader map via `npm run sync:sources`.",
    "import type { ComponentType } from \"react\";",
    "import type { SectionRendererProps } from \"@/types\";",
    "// eslint-disable-next-line @typescript-eslint/no-explicit-any",
    "export type AnySectionComp = ComponentType<SectionRendererProps<any>>;",
    "export type VariantLoader = () => Promise<{ default: AnySectionComp }>;",
    "type CatMod = { LOADERS: Record<string, VariantLoader>; DEFAULT_KEY: string };",
    `const CAT_LOADERS: Record<string, () => Promise<CatMod>> = { ${catEntries.join(", ")} };`,
    `const VALID_KEYS = new Set<string>([${validKeys.join(", ")}]);`,
    "export function hasSectionVariantLoader(category: string, variantId?: string): boolean { return Boolean((variantId && VALID_KEYS.has(`${category}:${variantId}`)) || VALID_KEYS.has(category)); }",
    "export function getSectionVariantLoader(category: string, variantId?: string): VariantLoader | undefined {",
    "  const loadCat = CAT_LOADERS[category]; if (!loadCat) return undefined;",
    "  return async () => { const mod = await loadCat(); const fn = (variantId ? mod.LOADERS[variantId] : undefined) ?? mod.LOADERS[mod.DEFAULT_KEY]; return fn(); };",
    "}", "",
  ].join("\n"), "utf8");
  return count;
}