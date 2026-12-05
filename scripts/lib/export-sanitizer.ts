import type { MotionContract, SectionExportManifest } from "../../src/types/export-contract";

export interface RawSourceFile {
  path: string;
  lang: "tsx" | "ts" | "css";
  content: string;
}

const ALLOWED_AT_IMPORTS = new Set(["@/types", "@/lib/fonts"]);

export function stripStaticPreviewCss(css: string): string {
  let out = css;
  while (out.includes("data-static-preview")) {
    const hit = out.indexOf("data-static-preview");
    let start = hit;
    while (start > 0 && !/[{};]/.test(out[start - 1])) {
      if (out[start - 1] === "/" && out[start - 2] === "*") break;
      start--;
    }
    const open = out.indexOf("{", hit);
    if (open === -1) break;
    let depth = 1;
    let end = open + 1;
    while (end < out.length && depth > 0) {
      if (out[end] === "{") depth++;
      else if (out[end] === "}") depth--;
      end++;
    }
    out = out.slice(0, start) + out.slice(end);
  }
  return out.replace(/\n{3,}/g, "\n\n").trim();
}

export function needsUseClient(content: string): boolean {
  return (
    /\buse[A-Z][A-Za-z0-9_]*\s*\(/.test(content) ||
    /\bon[A-Z][A-Za-z0-9_]*\s*=/.test(content)
  );
}

function prependUseClient(content: string): string {
  return /^["']use client["']/.test(content.trimStart()) ? content : `"use client";\n${content}`;
}

export function normalizePortableImports(content: string, relPath: string): string {
  const depth = relPath.split("/").length - 1;
  const toLib = `${"../".repeat(depth + 3)}lib/`;
  const toVariantRoot = depth === 0 ? "./" : "../".repeat(depth);
  return content
    .replace(/from\s+(["'])@\/types\1/g, `from $1${toLib}section-types$1`)
    .replace(/from\s+(["'])@\/lib\/fonts\1/g, `from $1${toLib}fonts$1`)
    .replace(/from\s+(["'])(?:\.\.\/)+schema\1/g, `from $1${toVariantRoot}schema$1`);
}

function detectMotion(allCss: string, allCode: string): MotionContract {
  const hasTimeline = /animation-timeline|view-timeline/.test(allCss);
  const hasSticky = /position:\s*sticky|\bsticky\b/.test(allCss + "\n" + allCode);
  const hasJsFallback = /CSS\.supports|scroll-fallback|ScrollFallback|addEventListener\(["']scroll/.test(allCode);
  const scopes = new Set<string>();
  for (const m of (allCss + "\n" + allCode).matchAll(/(--ns-pf(?:-projects)?)\b/g)) scopes.add(m[1]);
  const engine = scopes.size > 0 ? "motion-bridge" : hasTimeline ? "css-scroll-timeline" : hasJsFallback ? "js-scroll" : "css-transitions";
  const browserFallback = hasTimeline ? (hasJsFallback ? "js-fallback" : "graceful-static") : "universal";
  return { engine, requiresStickyClip: hasTimeline || hasSticky, browserFallback, timelineScopes: [...scopes].sort() };
}

export function extractExportManifest(rawFiles: RawSourceFile[]): SectionExportManifest {
  const deps = new Set<string>();
  const fonts = new Set<string>();
  const assets = new Set<string>();
  const disallowed = new Set<string>();
  let usesNextImage = false;
  let usesTailwindV4Vars = false;

  for (const f of rawFiles) {
    if (f.lang !== "css") {
      for (const m of f.content.matchAll(/from\s+["']([^"']+)["']/g)) {
        const spec = m[1];
        if (spec === "next/image") usesNextImage = true;
        else if (spec.startsWith("@/")) {
          if (!ALLOWED_AT_IMPORTS.has(spec)) disallowed.add(spec);
          if (spec === "@/lib/fonts") fonts.add("playfair");
        } else if (!spec.startsWith(".") && !spec.startsWith("react") && !spec.startsWith("next/")) {
          deps.add(spec.split("/")[0].startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0]);
        }
      }
      for (const m of f.content.matchAll(/["'](\/(?:assets|images|videos|media)\/[^"']+)["']/g)) assets.add(m[1]);
    }
    if (/[a-z]-\(--[a-zA-Z0-9_-]+\)/.test(f.content)) usesTailwindV4Vars = true;
    if (/--font-playfair\b/.test(f.content)) fonts.add("playfair");
    if (/--font-dm-sans\b/.test(f.content)) fonts.add("dmSans");
    if (/--font-cormorant\b/.test(f.content)) fonts.add("cormorant");
    if (/--font-plus-jakarta-sans\b/.test(f.content)) fonts.add("plusJakartaSans");
    if (/--font-poppins\b/.test(f.content)) fonts.add("poppins");
    if (/--font-ibm-plex-sans\b/.test(f.content)) fonts.add("ibmPlexSans");
  }

  const allCss = rawFiles.filter((f) => f.lang === "css").map((f) => f.content).join("\n");
  const allCode = rawFiles.filter((f) => f.lang !== "css").map((f) => f.content).join("\n");
  return {
    dependencies: [...deps].sort(),
    fonts: [...fonts].sort(),
    usesNextImage,
    usesTailwindV4Vars,
    localAssets: [...assets].sort(),
    motion: detectMotion(allCss, allCode),
    disallowedImports: [...disallowed].sort(),
  };
}

export function sanitizeVariantFiles(rawFiles: RawSourceFile[]): RawSourceFile[] {
  let anyClient = false;
  const pass1 = rawFiles.map((f) => {
    if (f.lang === "css") return { ...f, content: stripStaticPreviewCss(f.content) };
    let content = normalizePortableImports(f.content, f.path);
    if (f.path !== "schema.ts" && (needsUseClient(content) || /^["']use client["']/.test(content.trimStart()))) {
      content = prependUseClient(content);
      anyClient = true;
    }
    return { ...f, content };
  });
  return anyClient
    ? pass1.map((f) => (f.path === "index.tsx" || f.path === "view.tsx" ? { ...f, content: prependUseClient(f.content) } : f))
    : pass1;
}
