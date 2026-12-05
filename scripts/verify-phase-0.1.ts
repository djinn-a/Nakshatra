import assert from "node:assert/strict";
import { verified, visualRef, unspecified } from "../src/types";
import { THEME_PRESETS, surfaceToCssVars } from "../src/lib/theme";
import { buildIntegrityEnvelope, computeCompositionHash } from "../src/lib/hash";
import { SAAS_HOMEPAGE_PRESET, instantiatePreset } from "../src/lib/presets";

assert.equal(verified("#0F172A").authority, "verified");
assert.equal(visualRef("auto").authority, "visual-ref");
assert.equal(unspecified().authority, "unspecified");

assert.equal(Object.keys(THEME_PRESETS).length, 3);
const vars = surfaceToCssVars("minimal-light", "dark") as Record<string, string>;
assert.equal(vars["--ns-bg"], "#0F172A");

const page = instantiatePreset(SAAS_HOMEPAGE_PRESET, "Homepage", (type) => ({
  heading: `Default ${type}`,
}));
assert.equal(page.sections.length, 6);
assert.equal(page.sections[4].surface, "dark");

const recomputed = computeCompositionHash(page.themePresetId, page.sections);
assert.equal(recomputed, page.compositionHash);

assert.equal(buildIntegrityEnvelope(recomputed, null).status, "missing");
assert.equal(buildIntegrityEnvelope(recomputed, "old-hash").status, "stale");
assert.equal(buildIntegrityEnvelope(recomputed, recomputed).status, "fresh");

console.log("Phase 0.1 verification passed: types, themes, presets, hash & integrity OK.");
