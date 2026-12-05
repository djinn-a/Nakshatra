import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { getPageRepository, getProjectRepository } from "../src/lib/db";
import { getPrototypeOwnerId, getRuntimeMode } from "../src/lib/env/runtime-mode";
import { sectionCategorySchema } from "../src/lib/validation/page-schema";

const root = process.cwd();
const sql005 = fs.readFileSync(path.join(root, "supabase/migrations/005_prototype_backend_ready.sql"), "utf8");
const seedSql = fs.readFileSync(path.join(root, "supabase/seed_prototype_user.sql"), "utf8");

assert.match(sql005, /create table if not exists public\.projects/i, "Missing public.projects table");
assert.match(sql005, /create policy projects_owner_all on public\.projects/i, "Missing projects RLS policy");
assert.match(sql005, /add constraint fk_pages_project/i, "Missing pages -> projects FK");
assert.match(sql005, /drop constraint if exists page_sections_section_type_id_check/i, "Must drop hardcoded category check");
assert.match(sql005, /drop constraint if exists pages_theme_preset_id_check/i, "Must drop hardcoded theme check");
assert.match(seedSql, /00000000-0000-4000-8000-000000000001/, "Missing deterministic prototype user UUID");

assert.equal(sectionCategorySchema.parse("navbar"), "navbar");
assert.equal(sectionCategorySchema.parse("future-stats-grid"), "future-stats-grid");
assert.throws(() => sectionCategorySchema.parse("Invalid Category!"), "Should reject invalid category slug");

assert.equal(getRuntimeMode(), "local", "Local dev without Supabase env must stay in local mode");
assert.equal(getPrototypeOwnerId(), null, "PROTOTYPE_OWNER_ID should default to null");
assert.ok(getPageRepository({ admin: true }), "Admin page repo option must work in local mode");
assert.ok(getProjectRepository({ admin: true }), "Admin project repo option must work in local mode");

const checkedFiles = [
  "supabase/migrations/005_prototype_backend_ready.sql",
  "supabase/seed_prototype_user.sql",
  "src/lib/env/runtime-mode.ts",
  "src/lib/db/supabase/client.ts",
  "src/lib/auth/supabase-auth.ts",
  "src/lib/db/supabase/supabase-page-repo.ts",
  "src/lib/db/supabase/supabase-page-mutations.ts",
  "src/lib/db/supabase/supabase-reference-update.ts",
  "src/lib/db/supabase/supabase-project-repo.ts",
  "src/lib/db/index.ts",
  "src/lib/mcp/server/tools-pages.ts",
  "src/lib/mcp/server/tools-handoff.ts",
  "src/lib/validation/page-schema.ts",
  "scripts/verify-phase-4.ts",
];
for (const rel of checkedFiles) {
  const lines = fs.readFileSync(path.join(root, rel), "utf8").trimEnd().split(/\r?\n/).length;
  assert.ok(lines <= 50, `${rel} exceeds 50-line limit (${lines} lines)`);
}

console.log("✅ Phase 4 verification passed (SQL 005, dynamic slug validation, admin MCP repo option, and ≤50-line gate).");
