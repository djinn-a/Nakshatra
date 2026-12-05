import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { applyTextOverridesToFiles } from "../src/lib/handoff/apply-text-overrides";
import { getSectionSourceFiles } from "../src/sections/section-source-meta";
import { SECTION_TEXT_MANIFESTS } from "../src/sections/section-text-manifests";

const PUBLIC_TEXT_DIR = path.join(process.cwd(), "public", "text-manifests");
const NEW_SRC_FILES = [
  "src/types/text-content.ts", "src/types/preview.ts",
  "src/lib/text-content/slot-hash.ts", "src/lib/text-content/override-store.ts",
  "src/lib/text-content/reset-overrides.ts", "src/lib/text-content/load-manifest.ts", "src/lib/text-content/index.ts",
  "src/lib/client/text-mutations.ts", "src/hooks/use-page-history.ts", "src/hooks/use-text-edit-actions.ts",
  "src/hooks/use-studio-controller.ts", "src/app/preview/text-editor/dom-text-scanner.ts",
  "src/app/preview/text-editor/apply-dom-overrides.ts", "src/app/preview/text-editor/use-inline-text-edit.ts",
  "src/app/preview/text-editor/text-override-layer.tsx", "src/app/preview/preview-stage.tsx", "src/app/preview/page.tsx",
  "src/components/studio/inspector/inspector-tabs.tsx", "src/components/studio/inspector/composition-inspector.tsx",
  "src/components/studio/inspector/content/content-empty-state.tsx", "src/components/studio/inspector/content/content-slot-field.tsx",
  "src/components/studio/inspector/content/content-editor-tab.tsx", "src/components/studio/board/responsive-preview-frame.tsx",
  "src/components/studio/studio-shell.tsx", "src/lib/handoff/apply-text-overrides.ts",
  "src/lib/handoff/render-section-markdown.ts", "src/lib/handoff/build-theme-bindings.ts",
];

let errors = 0;
const variantKeys = Object.keys(SECTION_TEXT_MANIFESTS).filter((k) => k.includes(":"));
if (variantKeys.length < 110) { console.error(`FAIL: expected >=110 variant manifests, got ${variantKeys.length}`); errors++; }

let zeroSlotVariants = 0;
for (const key of variantKeys) {
  const m = SECTION_TEXT_MANIFESTS[key];
  const jsonPath = path.join(PUBLIC_TEXT_DIR, m.category, `${m.variantId}.json`);
  if (!existsSync(jsonPath)) { console.error(`FAIL: missing JSON manifest ${jsonPath}`); errors++; }
  if (m.slots.length === 0) { zeroSlotVariants++; console.error(`FAIL: 0 text slots in ${key}`); errors++; }
}

const sampledByCat = new Map<string, string>();
for (const key of variantKeys) { const [cat] = key.split(":"); if (!sampledByCat.has(cat)) sampledByCat.set(cat, key); }

for (const key of sampledByCat.values()) {
  const m = SECTION_TEXT_MANIFESTS[key];
  const files = getSectionSourceFiles(m.category, m.variantId);
  const overrides = Object.fromEntries(m.slots.slice(0, 3).map((s, i) => [s.id, `Custom "Quote" 'Test' #${i}\nLine 2`]));
  const { files: baked, customized } = applyTextOverridesToFiles(files, m, overrides);
  if (customized.length === 0) { console.error(`FAIL: bake produced 0 customized entries for ${key}`); errors++; }
  for (const f of baked) {
    if (f.lang === "css") continue;
    const sf = ts.createSourceFile(f.path, f.content, ts.ScriptTarget.Latest, true, f.lang === "tsx" ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const parseDiags = (sf as unknown as { parseDiagnostics?: ts.Diagnostic[] }).parseDiagnostics ?? [];
    if (parseDiags.length > 0) { console.error(`FAIL: syntax error after baking ${key}/${f.path}: ${parseDiags[0].messageText}`); errors++; }
  }
}

for (const rel of NEW_SRC_FILES) {
  const full = path.join(process.cwd(), rel);
  if (!existsSync(full) || !statSync(full).isFile()) { console.error(`FAIL: missing file ${rel}`); errors++; continue; }
  const lines = readFileSync(full, "utf8").trimEnd().split("\n").length;
  if (lines > 50) { console.error(`FAIL: ${rel} has ${lines} lines (> 50 line limit)`); errors++; }
}

if (errors > 0) { console.error(`Phase 5 verification FAILED (${errors} errors)`); process.exit(1); }
const totalSlots = variantKeys.reduce((acc, k) => acc + SECTION_TEXT_MANIFESTS[k].slots.length, 0);
console.log(`PASS Phase 5: ${variantKeys.length} variants, ${totalSlots} editable text slots, ${sampledByCat.size}/22 categories bake-tested, all ${NEW_SRC_FILES.length} files <= 50 lines.`);
