import { writeFileSync } from "node:fs";
import type { BundleDna } from "../../src/lib/library/catalog-types";
import type { RawSourceFile } from "./export-sanitizer";

const FONT_PATTERNS: readonly (readonly [RegExp, string])[] = [
  [/--font-playfair|Playfair/i, "Playfair Display"],
  [/--font-dm-sans|DM_Sans/i, "DM Sans"],
  [/--font-cormorant|Cormorant/i, "Cormorant Garamond"],
  [/--font-plus-jakarta-sans|Plus_Jakarta/i, "Plus Jakarta Sans"],
  [/--font-poppins|Poppins/i, "Poppins"],
  [/--font-ibm-plex-sans|IBM_Plex/i, "IBM Plex Sans"],
  [/--font-mulish|Mulish/i, "Mulish"],
];

function computeDna(files: readonly RawSourceFile[]): BundleDna {
  let cssModuleCount = 0;
  let hookCount = 0;
  let totalLines = 0;
  let hasScrollTimeline = false;
  let hasScrollListener = false;
  const fonts = new Set<string>();
  for (const f of files) {
    if (f.path.endsWith(".module.css")) cssModuleCount++;
    if (f.path.includes("hooks/")) hookCount++;
    totalLines += f.content.split("\n").length;
    if (/animation-timeline\s*:/.test(f.content)) hasScrollTimeline = true;
    if (/addEventListener\(["']scroll["']/.test(f.content)) hasScrollListener = true;
    for (const [re, name] of FONT_PATTERNS) if (re.test(f.content)) fonts.add(name);
  }
  return { fileCount: files.length, cssModuleCount, hookCount, totalLines, fonts: [...fonts], isPureCssScroll: hasScrollTimeline && !hasScrollListener };
}

export function writeDnaMeta(fileMap: Record<string, RawSourceFile[]>, outFile: string): void {
  const dnaMap: Record<string, BundleDna> = {};
  for (const [key, files] of Object.entries(fileMap)) dnaMap[key] = computeDna(files);
  writeFileSync(outFile, [
    "// Auto-generated lightweight Bundle DNA metadata (<5 KB) via `npm run sync:sources`.",
    "import type { BundleDna } from \"@/lib/library/catalog-types\";",
    `export const SECTION_DNA_META: Record<string, BundleDna> = ${JSON.stringify(dnaMap)};`,
    "export function getSectionDnaMeta(id: string, variantId?: string): BundleDna {",
    "  return (variantId ? SECTION_DNA_META[`${id}:${variantId}`] : undefined) ?? SECTION_DNA_META[id] ?? { fileCount: 0, cssModuleCount: 0, hookCount: 0, totalLines: 0, fonts: [], isPureCssScroll: false };",
    "}", "",
  ].join("\n"), "utf8");
}
