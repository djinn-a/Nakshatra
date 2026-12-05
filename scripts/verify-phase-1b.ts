import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { instantiatePreset, SAAS_HOMEPAGE_PRESET } from "../src/lib/presets";
import { resolveSurfaceTokens } from "../src/lib/theme";
import { sectionRegistry } from "../src/sections";

function collectFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const all = sectionRegistry.list();
assert.equal(all.length, 3, `Expected 3 sections, got ${all.length}`);

const presetErrors = sectionRegistry.validatePreset(SAAS_HOMEPAGE_PRESET);
assert.deepEqual(presetErrors, [], `Preset validation errors: ${presetErrors.join(", ")}`);

for (const def of all) {
  assert.ok(def.Component, `Section ${def.id} missing Component`);
  for (const v of def.variants) {
    const { preset, tokens } = resolveSurfaceTokens("minimal-light", "inherit");
    const spec = def.resolveSpec({ variantId: v.id, config: def.defaultConfig, theme: preset, surface: "inherit", resolvedTokens: tokens });
    assert.ok(spec.layout.value && spec.layout.authority === "verified", `Invalid spec for ${def.id}:${v.id}`);
  }
}

const hydrated = instantiatePreset(
  SAAS_HOMEPAGE_PRESET,
  "Verify SaaS",
  (t) => (sectionRegistry.get(t)?.defaultConfig as Record<string, unknown>) ?? {},
);
assert.equal(hydrated.sections.length, 3);
for (const s of hydrated.sections) {
  assert.ok(Object.keys(s.config).length > 0, `Preset section ${s.sectionTypeId} config not hydrated`);
}

const oversized: string[] = [];
for (const file of collectFiles(path.join(process.cwd(), "src"))) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/).length;
  if (lines > 55) oversized.push(`${path.relative(process.cwd(), file)} (${lines} lines)`);
}
assert.deepEqual(oversized, [], `Oversized source files found: ${oversized.join(", ")}`);

console.log(`Phase 1B verification PASSED: ${all.length} sections, ${hydrated.sections.length} preset items hydrated, all H1 specs verified.`);
