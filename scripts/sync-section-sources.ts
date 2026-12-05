import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { SectionExportManifest } from "../src/types/export-contract";
import type { VariantTextManifest } from "../src/types/text-content";
import { extractExportManifest, sanitizeVariantFiles, type RawSourceFile } from "./lib/export-sanitizer";
import { extractVariantTextManifest } from "./lib/extract-text-manifest";
import { writeDnaMeta } from "./lib/write-dna-meta";
import { writeTextManifests } from "./lib/write-text-manifests";
import { writeVariantLoaders } from "./lib/write-variant-loaders";

const SECTIONS_DIR = path.join(process.cwd(), "src", "sections");
const FONTS_FILE = path.join(process.cwd(), "src", "lib", "fonts.ts");
const OUT_FILE = path.join(SECTIONS_DIR, "section-sources.ts");
const META_FILE = path.join(SECTIONS_DIR, "section-source-meta.ts");
const DNA_META_FILE = path.join(SECTIONS_DIR, "section-dna-meta.ts");
const LOADERS_FILE = path.join(SECTIONS_DIR, "section-variant-loaders.ts");
const MANIFEST_FILE = path.join(SECTIONS_DIR, "section-export-manifests.ts");
const TEXT_MANIFEST_FILE = path.join(SECTIONS_DIR, "section-text-manifests.ts");
const PUBLIC_TEXT_DIR = path.join(process.cwd(), "public", "text-manifests");
const SKIP_ROOT = new Set(["index.ts", "schema.ts", "fields.ts", "spec.ts"]);

function collectFiles(root: string, dir = root): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) out.push(...collectFiles(root, full));
    else if (dir === root && SKIP_ROOT.has(name)) continue;
    else if (/-spec\.ts$/.test(name)) continue;
    else if (/\.(tsx|ts|css)$/.test(name)) out.push(full);
  }
  return out;
}

function readClean(file: string): string {
  return readFileSync(file, "utf8").replace(/\r\n/g, "\n").trim();
}

function toLang(rel: string): "tsx" | "ts" | "css" {
  return rel.endsWith(".css") ? "css" : rel.endsWith(".tsx") ? "tsx" : "ts";
}

function buildRawEntries(dir: string, schemaFile?: string): RawSourceFile[] {
  const entries: RawSourceFile[] = [];
  if (schemaFile && existsSync(schemaFile)) {
    entries.push({ path: "schema.ts", lang: "ts", content: readClean(schemaFile) });
  }
  for (const f of collectFiles(dir)) {
    const rel = path.relative(dir, f).replace(/\\/g, "/");
    entries.push({ path: rel, lang: toLang(rel), content: readClean(f) });
  }
  return entries;
}

function bundleEntries(files: RawSourceFile[]): string {
  if (files.length === 1) return files[0].content;
  return files.map((f) => `${f.lang === "css" ? `/* --- ${f.path} --- */` : `// --- ${f.path} ---`}\n${f.content}`).join("\n\n");
}

function detectExportName(files: RawSourceFile[], fallback: string): string {
  const entry = files.find((f) => f.path === "index.tsx" || f.path === "view.tsx") ?? files[0];
  return entry?.content.match(/export\s+function\s+([A-Z][A-Za-z0-9_]*)/)?.[1] ?? fallback;
}

function main() {
  const sources: Record<string, string> = {};
  const fileMap: Record<string, RawSourceFile[]> = {};
  const exportNames: Record<string, string> = {};
  const manifests: Record<string, SectionExportManifest> = {};
  const textManifests: Record<string, VariantTextManifest> = {};
  const dirs = readdirSync(SECTIONS_DIR).filter((d) => d !== "shared" && statSync(path.join(SECTIONS_DIR, d)).isDirectory()).sort();

  const register = (key: string, dir: string, schemaPath: string, fallbackName: string, catId: string, varId: string) => {
    const raw = buildRawEntries(dir, schemaPath);
    const clean = sanitizeVariantFiles(raw);
    sources[key] = bundleEntries(clean);
    fileMap[key] = clean;
    exportNames[key] = detectExportName(clean, fallbackName);
    manifests[key] = extractExportManifest(raw);
    textManifests[key] = extractVariantTextManifest(catId, varId, clean);
  };

  for (const id of dirs) {
    const secDir = path.join(SECTIONS_DIR, id);
    const schemaPath = path.join(secDir, "schema.ts");
    const variantsDir = path.join(secDir, "variants");
    const fallbackName = id.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join("") + "View";
    if (existsSync(variantsDir) && statSync(variantsDir).isDirectory()) {
      const variants = readdirSync(variantsDir).filter((v) => statSync(path.join(variantsDir, v)).isDirectory()).sort();
      for (const v of variants) register(`${id}:${v}`, path.join(variantsDir, v), schemaPath, fallbackName, id, v);
      if (variants[0]) register(id, path.join(variantsDir, variants[0]), schemaPath, fallbackName, id, variants[0]);
    } else {
      register(id, secDir, schemaPath, fallbackName, id, id);
    }
  }

  writeFileSync(OUT_FILE, [
    "// Auto-generated from src/sections/<id> via `npm run sync:sources`.",
    `export const SECTION_SOURCES: Record<string, string> = ${JSON.stringify(sources)};`,
    "export function getSectionSource(sectionTypeId: string, variantId?: string): string {",
    "  return (variantId ? SECTION_SOURCES[`${sectionTypeId}:${variantId}`] : undefined) ?? SECTION_SOURCES[sectionTypeId] ?? \"\";",
    "}", "",
  ].join("\n"), "utf8");

  const fontsSource = existsSync(FONTS_FILE) ? readClean(FONTS_FILE) : "";
  writeFileSync(META_FILE, [
    "// Auto-generated structured section metadata via `npm run sync:sources`.",
    "export interface SourceFileEntry { path: string; lang: \"tsx\" | \"ts\" | \"css\"; content: string; }",
    `export const SHARED_FONTS_SOURCE = ${JSON.stringify(fontsSource)};`,
    `export const SECTION_EXPORT_NAMES: Record<string, string> = ${JSON.stringify(exportNames)};`,
    `export const SECTION_SOURCE_FILES: Record<string, SourceFileEntry[]> = ${JSON.stringify(fileMap)};`,
    "export function getSectionSourceFiles(id: string, variantId?: string): SourceFileEntry[] { return (variantId ? SECTION_SOURCE_FILES[`${id}:${variantId}`] : undefined) ?? SECTION_SOURCE_FILES[id] ?? []; }",
    "export function getSectionExportName(id: string, variantId?: string): string { return (variantId ? SECTION_EXPORT_NAMES[`${id}:${variantId}`] : undefined) ?? SECTION_EXPORT_NAMES[id] ?? \"SectionView\"; }", "",
  ].join("\n"), "utf8");

  writeFileSync(MANIFEST_FILE, [
    "// Auto-generated Portable Export Contract manifests via `npm run sync:sources`.",
    "import type { SectionExportManifest } from \"@/types\";",
    `export const SECTION_EXPORT_MANIFESTS: Record<string, SectionExportManifest> = ${JSON.stringify(manifests)};`,
    "export function getSectionExportManifest(id: string, variantId?: string): SectionExportManifest | null { return (variantId ? SECTION_EXPORT_MANIFESTS[`${id}:${variantId}`] : undefined) ?? SECTION_EXPORT_MANIFESTS[id] ?? null; }", "",
  ].join("\n"), "utf8");

  writeDnaMeta(fileMap, DNA_META_FILE);
  const loaderCount = writeVariantLoaders(SECTIONS_DIR, LOADERS_FILE);
  const textCount = writeTextManifests(textManifests, PUBLIC_TEXT_DIR, TEXT_MANIFEST_FILE);
  console.log(`Synced ${Object.keys(sources).length} entries + ${loaderCount} lazy loaders + ${textCount} text manifests + DNA meta -> src/sections`);
}

main();
