import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Page, PageSectionInstance, SectionHandoffItem } from "../../src/types";
import { buildAdaptiveThemeHookSnippet } from "../../src/lib/handoff/adaptive-theme-snippet";
import { buildCodeBundle } from "../../src/lib/handoff/build-code-bundle";
import { buildSectionItem } from "../../src/lib/handoff/build-section-item";
import { PORTABLE_SECTION_TYPES_SNIPPET } from "../../src/lib/handoff/portable-types-snippet";
import { sectionRegistry } from "../../src/sections";
import { SECTION_SOURCE_FILES, SHARED_FONTS_SOURCE } from "../../src/sections/section-source-meta";

export function verifyAllVariantsExportCompile(): number {
  const tmpDir = path.join(process.cwd(), ".tmp-export-verify");
  rmSync(tmpDir, { recursive: true, force: true });
  mkdirSync(path.join(tmpDir, "lib"), { recursive: true });

  try {
    writeFileSync(path.join(tmpDir, "lib", "section-types.ts"), PORTABLE_SECTION_TYPES_SNIPPET, "utf8");
    writeFileSync(path.join(tmpDir, "lib", "fonts.ts"), SHARED_FONTS_SOURCE, "utf8");
    writeFileSync(path.join(tmpDir, "lib", "use-adaptive-theme.ts"), buildAdaptiveThemeHookSnippet("minimal-light"), "utf8");
    writeFileSync(
      path.join(tmpDir, "css-modules.d.ts"),
      'declare module "*.module.css" { const styles: Record<string, string>; export default styles; }\n',
      "utf8",
    );

    const instances: PageSectionInstance[] = [];
    let order = 0;
    for (const def of sectionRegistry.list()) {
      for (const v of def.variants) {
        const key = `${def.id}:${v.id}`;
        const files = SECTION_SOURCE_FILES[key] ?? [];
        for (const f of files) {
          const outPath = path.join(tmpDir, "sections", def.id, v.id, f.path);
          mkdirSync(path.dirname(outPath), { recursive: true });
          writeFileSync(outPath, f.content, "utf8");
        }
        instances.push({
          instanceId: `v-${order}`,
          sectionTypeId: def.id,
          variantId: v.id,
          order: order++,
          surface: "inherit",
          config: (def.defaultConfig as Record<string, unknown>) ?? {},
          referenceUrl: null,
          referenceHash: null,
        });
      }
    }

    const dummyPage: Page = {
      id: "export-compile-check",
      ownerId: "verify",
      projectId: "verify",
      name: "All Variants Compile Check",
      description: "",
      themePresetId: "minimal-light",
      sections: instances,
      compositionHash: "check",
      viewportWidth: 1440,
      fullPageReferenceUrl: null,
      fullPageReferenceHash: null,
      version: 1,
      createdAt: "",
      updatedAt: "",
    };
    const items: SectionHandoffItem[] = instances.map((s) => buildSectionItem(dummyPage, s, sectionRegistry));
    const bundle = buildCodeBundle(dummyPage, items);
    writeFileSync(path.join(tmpDir, "Page.tsx"), bundle.pageTsx, "utf8");

    const tsconfigPath = path.join(tmpDir, "tsconfig.json");
    writeFileSync(
      tsconfigPath,
      JSON.stringify({
        compilerOptions: {
          target: "ES2022",
          lib: ["dom", "dom.iterable", "esnext"],
          jsx: "preserve",
          module: "esnext",
          moduleResolution: "bundler",
          strict: true,
          noEmit: true,
          skipLibCheck: true,
          esModuleInterop: true,
          resolveJsonModule: true,
          isolatedModules: true,
        },
        include: ["**/*.ts", "**/*.tsx", "css-modules.d.ts"],
      }, null, 2),
      "utf8",
    );

    const tscJs = path.join(process.cwd(), "node_modules", "typescript", "bin", "tsc");
    execFileSync(process.execPath, [tscJs, "--noEmit", "-p", tsconfigPath], { encoding: "utf8", stdio: "pipe" });
    return instances.length;
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}
