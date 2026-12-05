import type { SectionHandoffItem } from "@/types";
import { getSectionExportManifest } from "@/sections/section-export-manifests";

export function renderExportManifestBlock(sections: SectionHandoffItem[]): string {
  const deps = new Set<string>(), fonts = new Set<string>(), assets = new Set<string>(), scopes = new Set<string>();
  let usesNextImage = false, usesTw4 = false, needsStickyClip = false, hasGracefulStatic = false, hasJsFallback = false;

  for (const s of sections) {
    const m = getSectionExportManifest(s.sectionTypeId, s.variantId);
    if (!m) continue;
    m.dependencies.forEach((d) => deps.add(d));
    m.fonts.forEach((f) => fonts.add(f));
    m.localAssets.forEach((a) => assets.add(a));
    m.motion.timelineScopes.forEach((sc) => scopes.add(sc));
    if (m.usesNextImage) usesNextImage = true;
    if (m.usesTailwindV4Vars) usesTw4 = true;
    if (m.motion.requiresStickyClip) needsStickyClip = true;
    if (m.motion.browserFallback === "graceful-static") hasGracefulStatic = true;
    if (m.motion.browserFallback === "js-fallback") hasJsFallback = true;
  }

  const lines = ["## 2. Portable Export Contract & Prerequisites"];
  const depList = [...deps].sort();
  lines.push(depList.length > 0
    ? `- **Packages:** \`npm install ${depList.join(" ")}\`${deps.has("zod") ? " *(Optional: if your repo avoids `zod`, replace `z.infer` in `schema.ts` with a plain TS interface matching `DEFAULT_CONFIG`.)*" : ""}`
    : "- **Packages:** None — zero extra runtime packages required.");
  const fontVars = [...fonts].sort().map((f) => `\`${f}.variable\``);
  lines.push(`- **Google Fonts (\`lib/fonts.ts\`):** Attach ${fontVars.length > 0 ? fontVars.join(", ") : "`playfair.variable`, `dmSans.variable`, `cormorant.variable`"} to \`<html>\`.`);
  if (usesNextImage) lines.push("- **Next.js `<Image>`:** Configure `images.remotePatterns` in `next.config` for external URLs (or swap `<Image fill />` for `<img className=\"absolute inset-0 h-full w-full object-cover\" />` in Vite/Remix).");
  if (usesTw4) lines.push("- **Tailwind v4 CSS Var Syntax:** Uses `bg-(--var)` / `text-(--var)` shorthand. If target repo uses Tailwind v3, translate to `bg-[var(--var)]` / `text-[var(--var)]`.");
  if (needsStickyClip) lines.push("- **Sticky Scroll-Timeline Guardrail (CRITICAL):** NEVER put `overflow-x: hidden` on `html`, `body`, or `<main>` — use `overflow-x: clip`, or `position: sticky` scroll animations will silently break.");
  if (hasGracefulStatic || hasJsFallback) {
    lines.push(`- **Browser Motion Honesty:** ${hasJsFallback && hasGracefulStatic ? "Mixed: some sections include JS scroll fallbacks while pure-CSS `animation-timeline: view()` sections degrade gracefully to static layout on unsupported browsers." : hasJsFallback ? "Includes JS scroll fallback for browsers without native CSS `animation-timeline: view()`." : "Pure-CSS `animation-timeline: view()` — smooth on Chrome/Edge/Safari 26+, degrades gracefully to static layout on Firefox/older Safari."}`);
  }
  if (scopes.size > 0) lines.push(`- **Cross-Section Motion Bridge:** Preserve \`timelineScope: "${[...scopes].sort().join(", ")}"\` and \`data-section-slot=""\` on the parent \`<main>\` wrapper.`);
  if (assets.size > 0) {
    lines.push("- **Local Studio Assets (H5 — Replace With Target Media):** The following paths exist only in NakshatraStudio's `public/` folder — replace them with your project's images/URLs:");
    for (const a of [...assets].sort()) lines.push(`  - \`${a}\``);
  }
  return lines.join("\n");
}
