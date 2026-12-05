import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { VariantTextManifest } from "../../src/types/text-content";

export function writeTextManifests(
  manifests: Record<string, VariantTextManifest>,
  publicDir: string,
  serverOutFile: string,
): number {
  rmSync(publicDir, { recursive: true, force: true });
  let written = 0;

  for (const [key, manifest] of Object.entries(manifests)) {
    if (!key.includes(":")) continue;
    const catDir = path.join(publicDir, manifest.category);
    mkdirSync(catDir, { recursive: true });
    writeFileSync(path.join(catDir, `${manifest.variantId}.json`), JSON.stringify(manifest), "utf8");
    written++;
  }

  writeFileSync(
    serverOutFile,
    [
      "// Auto-generated Variant Text Manifests via `npm run sync:sources`.",
      'import type { VariantTextManifest } from "@/types";',
      `export const SECTION_TEXT_MANIFESTS: Record<string, VariantTextManifest> = ${JSON.stringify(manifests)};`,
      "export function getSectionTextManifest(id: string, variantId?: string): VariantTextManifest | null {",
      "  return (variantId ? SECTION_TEXT_MANIFESTS[`${id}:${variantId}`] : undefined) ?? SECTION_TEXT_MANIFESTS[id] ?? null;",
      "}",
      "",
    ].join("\n"),
    "utf8",
  );
  return written;
}
