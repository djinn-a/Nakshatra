import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { NextRequest } from "next/server";
import { DELETE, GET, OPTIONS, POST } from "../src/app/api/mcp/route";
import { LocalAuthService } from "../src/lib/auth/local-auth";
import { LocalPageRepository } from "../src/lib/db/local/local-page-repo";
import { LocalProjectRepository } from "../src/lib/db/local/local-project-repo";
import { buildCodeBundle } from "../src/lib/handoff/build-code-bundle";
import { instantiatePreset, SAAS_HOMEPAGE_PRESET } from "../src/lib/presets";
import { THEME_PRESETS } from "../src/lib/theme";
import { sectionRegistry } from "../src/sections";
import { SECTION_EXPORT_MANIFESTS } from "../src/sections/section-export-manifests";
import { SECTION_SOURCE_FILES, SHARED_FONTS_SOURCE } from "../src/sections/section-source-meta";
import { SECTION_SOURCES } from "../src/sections/section-sources";
import { verifyAllVariantsExportCompile } from "./lib/verify-export-compile";

function walkFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

function startMcpHttpServer(): Promise<{ server: http.Server; url: string }> {
  const server = http.createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(Buffer.from(chunk));
    const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}${req.url ?? "/api/mcp"}`;
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) if (v) headers.set(k, Array.isArray(v) ? v.join(", ") : v);
    const body = chunks.length > 0 && req.method !== "GET" && req.method !== "HEAD" ? Buffer.concat(chunks) : undefined;
    const nextReq = new NextRequest(url, { method: req.method ?? "GET", headers, body });
    const handler = req.method === "OPTIONS" ? OPTIONS : req.method === "POST" ? POST : req.method === "DELETE" ? DELETE : GET;
    const response = await handler(nextReq);
    res.writeHead(response.status, Object.fromEntries(response.headers.entries()));
    res.end(Buffer.from(await response.arrayBuffer()));
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve({ server, url: `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/mcp` })));
}

async function main() {
  const srcRoot = path.join(process.cwd(), "src");
  const allSrcFiles = walkFiles(srcRoot);
  for (const full of allSrcFiles) {
    const lines = readFileSync(full, "utf8").trimEnd().split(/\r?\n/).length;
    const rel = path.relative(process.cwd(), full);
    assert.ok(lines <= 50, `${rel} exceeds 50-line limit (${lines} lines)`);
  }

  assert.ok(SECTION_SOURCES["hero:arch-portal"]?.includes("arch-hero-track.module.css"), "hero:arch-portal bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["hero:arch-portal"]?.includes("export function ArchPortalHero"), "hero:arch-portal bundle must include ArchPortalHero");
  assert.ok(SECTION_SOURCES["hero:bento-expand"]?.includes("bento-track.module.css"), "hero:bento-expand bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["hero:bento-expand"]?.includes("export function BentoExpandHero"), "hero:bento-expand bundle must include BentoExpandHero");
  assert.ok(SECTION_SOURCES["projects:lifestyle-stack"]?.includes("lifestyle-track.module.css"), "projects:lifestyle-stack bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["projects:lifestyle-stack"]?.includes("export function LifestyleStackProjects"), "projects:lifestyle-stack bundle must include LifestyleStackProjects");
  assert.ok(SECTION_SOURCES["projects:enclave-manifesto"]?.includes("enclave-manifesto-track.module.css"), "projects:enclave-manifesto bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["projects:enclave-manifesto"]?.includes("export function EnclaveManifestoProjects"), "projects:enclave-manifesto bundle must include EnclaveManifestoProjects");
  assert.ok(SECTION_SOURCES["faq:botanical-editorial"]?.includes("faq-card.module.css"), "faq:botanical-editorial bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["faq:botanical-editorial"]?.includes("export function BotanicalEditorialFaq"), "faq:botanical-editorial bundle must include BotanicalEditorialFaq");
  assert.ok(SECTION_SOURCES["projects:film-triptych"]?.includes("triptych-track.module.css"), "projects:film-triptych bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["projects:film-triptych"]?.includes("export function FilmTriptychProjects"), "projects:film-triptych bundle must include FilmTriptychProjects");
  assert.ok(SECTION_SOURCES["pricing:curtain-valuation"]?.includes("curtain-window.module.css"), "pricing:curtain-valuation bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["pricing:curtain-valuation"]?.includes("export function CurtainValuationPricing"), "pricing:curtain-valuation bundle must include CurtainValuationPricing");
  assert.ok(SECTION_SOURCES["site-map:orbital-expand"]?.includes("site-map-track.module.css"), "site-map:orbital-expand bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["site-map:orbital-expand"]?.includes("site-map-scan.module.css"), "site-map:orbital-expand bundle must include golden scan-line CSS Module");
  assert.ok(SECTION_SOURCES["site-map:orbital-expand"]?.includes("export function OrbitalExpandSiteMap"), "site-map:orbital-expand bundle must include OrbitalExpandSiteMap");
  assert.ok(SECTION_SOURCES["amenities:spine-accordion"]?.includes("amenities-track.module.css"), "amenities:spine-accordion bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["amenities:spine-accordion"]?.includes("export function SpineAccordionAmenities"), "amenities:spine-accordion bundle must include SpineAccordionAmenities");
  assert.ok(!SECTION_SOURCES["amenities:spine-accordion"]?.includes("tabbed-accordion"), "amenities:spine-accordion must have zero coupling to tabbed-accordion");
  assert.ok(SECTION_SOURCES["amenities:tabbed-accordion"]?.includes("desktop-card.module.css"), "amenities:tabbed-accordion bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["amenities:tabbed-accordion"]?.includes("export function TabbedAccordionAmenities"), "amenities:tabbed-accordion bundle must include TabbedAccordionAmenities");
  assert.ok(!SECTION_SOURCES["amenities:tabbed-accordion"]?.includes("spine-accordion"), "amenities:tabbed-accordion must have zero coupling to spine-accordion");
  assert.ok(SECTION_SOURCES["gallery:collection-cards"]?.includes("collection-cards.module.css"), "gallery:collection-cards bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["gallery:collection-cards"]?.includes("export function CollectionCardsGallery"), "gallery:collection-cards bundle must include CollectionCardsGallery");
  assert.ok(!SECTION_SOURCES["gallery:collection-cards"]?.includes("editorial-spotlight"), "gallery:collection-cards must have zero coupling to editorial-spotlight");
  assert.ok(SECTION_SOURCES["gallery:editorial-spotlight"]?.includes("spotlight-stage.module.css"), "gallery:editorial-spotlight bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["gallery:editorial-spotlight"]?.includes("export function EditorialSpotlightGallery"), "gallery:editorial-spotlight bundle must include EditorialSpotlightGallery");
  assert.ok(!SECTION_SOURCES["gallery:editorial-spotlight"]?.includes("collection-cards"), "gallery:editorial-spotlight must have zero coupling to collection-cards");
  assert.ok(SECTION_SOURCES["about:cards-reveal"]?.includes("about-track.module.css"), "about:cards-reveal bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["about:cards-reveal"]?.includes("export function CardsRevealAbout"), "about:cards-reveal bundle must include CardsRevealAbout");
  assert.ok(SECTION_SOURCES["about:bento-showcase"]?.includes("slingshot-droplet.module.css"), "about:bento-showcase bundle must include Slingshot CSS Modules");
  assert.ok(SECTION_SOURCES["about:bento-showcase"]?.includes("export function BentoShowcaseAbout"), "about:bento-showcase bundle must include BentoShowcaseAbout");
  assert.ok(!SECTION_SOURCES["about:bento-showcase"]?.includes("cards-reveal"), "about:bento-showcase must have zero coupling to cards-reveal");
  assert.ok(SECTION_SOURCES["philosophy:cylinder-drum"]?.includes("philosophy-track.module.css"), "philosophy:cylinder-drum bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["philosophy:cylinder-drum"]?.includes("export function CylinderDrumPhilosophy"), "philosophy:cylinder-drum bundle must include CylinderDrumPhilosophy");
  assert.ok(SECTION_SOURCES["philosophy:louver-pillars"]?.includes("louver-track.module.css"), "philosophy:louver-pillars bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["philosophy:louver-pillars"]?.includes("export function LouverPillarsPhilosophy"), "philosophy:louver-pillars bundle must include LouverPillarsPhilosophy");
  assert.ok(!SECTION_SOURCES["philosophy:louver-pillars"]?.includes("cylinder-drum"), "philosophy:louver-pillars must have zero coupling to cylinder-drum");
  assert.ok(SECTION_SOURCES["projects:prelude-aperture"]?.includes("prelude-bridge.module.css"), "projects:prelude-aperture bundle must include bridge CSS Module");
  assert.ok(SECTION_SOURCES["projects:prelude-aperture"]?.includes("export function PreludeApertureProjects"), "projects:prelude-aperture bundle must include PreludeApertureProjects");
  assert.ok(!SECTION_SOURCES["projects:prelude-aperture"]?.includes("cards-reveal"), "projects:prelude-aperture must have zero coupling to cards-reveal");
  assert.ok(SECTION_SOURCES["projects:ascent-film"]?.includes("ascent-curtain.module.css"), "projects:ascent-film bundle must include curtain CSS Module");
  assert.ok(SECTION_SOURCES["projects:ascent-film"]?.includes("export function AscentFilmProjects"), "projects:ascent-film bundle must include AscentFilmProjects");
  assert.ok(!SECTION_SOURCES["projects:ascent-film"]?.includes("prelude-aperture"), "projects:ascent-film must have zero coupling to prelude-aperture");
  assert.ok(SECTION_SOURCES["lifestyle:harmony-deck"]?.includes("harmony-track.module.css"), "lifestyle:harmony-deck bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["lifestyle:harmony-deck"]?.includes("export function HarmonyDeckLifestyle"), "lifestyle:harmony-deck bundle must include HarmonyDeckLifestyle");
  assert.ok(!SECTION_SOURCES["lifestyle:harmony-deck"]?.includes("sticky-editorial"), "lifestyle:harmony-deck must have zero coupling to sticky-editorial");
  assert.ok(SECTION_SOURCES["contact:video-contact"]?.includes("aperture-track.module.css"), "contact:video-contact bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["contact:video-contact"]?.includes("export function VideoContactSection"), "contact:video-contact bundle must include VideoContactSection");
  assert.ok(SECTION_SOURCES["hero:contact-wave-hero"]?.includes("contact-wave-hero.module.css"), "hero:contact-wave-hero bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["hero:contact-wave-hero"]?.includes("export function ContactWaveHero"), "hero:contact-wave-hero bundle must include ContactWaveHero");
  assert.ok(SECTION_SOURCES["hero:split-contact-hero"]?.includes("split-contact-hero.module.css"), "hero:split-contact-hero bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["hero:split-contact-hero"]?.includes("export function SplitContactHero"), "hero:split-contact-hero bundle must include SplitContactHero");
  assert.ok(SECTION_SOURCES["contact:inquiry-process-split"]?.includes("inquiry-layout.module.css"), "contact:inquiry-process-split bundle must include layout CSS Module");
  assert.ok(SECTION_SOURCES["contact:inquiry-process-split"]?.includes("export function InquiryProcessSplitContact"), "contact:inquiry-process-split bundle must include InquiryProcessSplitContact");
  assert.ok(!SECTION_SOURCES["contact:inquiry-process-split"]?.includes("split-pebble-form"), "contact:inquiry-process-split must have zero coupling to split-pebble-form");
  assert.ok(SECTION_SOURCES["contact:standalone-form"]?.includes("slingshot-cta.module.css"), "contact:standalone-form bundle must include Slingshot CSS Module");
  assert.ok(SECTION_SOURCES["contact:standalone-form"]?.includes("export function StandaloneFormContact"), "contact:standalone-form bundle must include StandaloneFormContact");
  assert.ok(!SECTION_SOURCES["contact:standalone-form"]?.includes("visit-cards"), "contact:standalone-form must have zero coupling to visit-cards");
  assert.ok(SECTION_SOURCES["contact:visit-cards"]?.includes("visit-cards.module.css"), "contact:visit-cards bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["contact:visit-cards"]?.includes("export function VisitCardsContact"), "contact:visit-cards bundle must include VisitCardsContact");
  assert.ok(!SECTION_SOURCES["contact:visit-cards"]?.includes("standalone-form"), "contact:visit-cards must have zero coupling to standalone-form");
  assert.ok(SECTION_SOURCES["contact:split-pebble-form"]?.includes("split-pebble-layout.module.css"), "contact:split-pebble-form bundle must include layout CSS Module");
  assert.ok(SECTION_SOURCES["contact:split-pebble-form"]?.includes("pebble-info-card.module.css"), "contact:split-pebble-form bundle must include pebble card CSS Module");
  assert.ok(SECTION_SOURCES["contact:split-pebble-form"]?.includes("slingshot-cta.module.css"), "contact:split-pebble-form bundle must include Slingshot CSS Module");
  assert.ok(SECTION_SOURCES["contact:split-pebble-form"]?.includes("export function SplitPebbleContact"), "contact:split-pebble-form bundle must include SplitPebbleContact");
  assert.ok(!SECTION_SOURCES["contact:split-pebble-form"]?.includes("standalone-form"), "contact:split-pebble-form must have zero coupling to standalone-form");
  assert.ok(!SECTION_SOURCES["contact:split-pebble-form"]?.includes("visit-cards"), "contact:split-pebble-form must have zero coupling to visit-cards");
  assert.ok(SECTION_SOURCES["lifestyle:panoramic-curtain"]?.includes("panoramic-curtain.module.css"), "lifestyle:panoramic-curtain bundle must include curtain CSS Module");
  assert.ok(SECTION_SOURCES["lifestyle:panoramic-curtain"]?.includes("export function PanoramicCurtainLifestyle"), "lifestyle:panoramic-curtain bundle must include PanoramicCurtainLifestyle");
  assert.ok(SECTION_SOURCES["navbar:floating-pill-mega"]?.includes("nav-core.module.css"), "navbar:floating-pill-mega bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["navbar:floating-pill-mega"]?.includes("export function FloatingPillMegaNavbar"), "navbar:floating-pill-mega bundle must include FloatingPillMegaNavbar");
  assert.ok(SECTION_SOURCES["trusted-by:infinite-marquee"]?.includes("infinite-slider.module.css"), "trusted-by:infinite-marquee bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["trusted-by:infinite-marquee"]?.includes("export function InfiniteMarqueeTrustedBy"), "trusted-by:infinite-marquee bundle must include InfiniteMarqueeTrustedBy");
  assert.ok(SECTION_SOURCES["why-choose-us:numbered-watermark-cards"]?.includes("header-grid.module.css"), "why-choose-us:numbered-watermark-cards bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["why-choose-us:numbered-watermark-cards"]?.includes("export function NumberedWatermarkCardsWhyChooseUs"), "why-choose-us:numbered-watermark-cards bundle must include NumberedWatermarkCardsWhyChooseUs");
  assert.ok(SECTION_SOURCES["industries:marquee-cards"]?.includes("infinite-slider.module.css"), "industries:marquee-cards bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["industries:marquee-cards"]?.includes("export function MarqueeCardsIndustries"), "industries:marquee-cards bundle must include MarqueeCardsIndustries");
  assert.ok(SECTION_SOURCES["footer:glassmorphic-backdrop"]?.includes("footer-shell.module.css"), "footer:glassmorphic-backdrop bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["footer:glassmorphic-backdrop"]?.includes("export function GlassmorphicBackdropFooter"), "footer:glassmorphic-backdrop bundle must include GlassmorphicBackdropFooter");
  assert.ok(SECTION_SOURCES["hero:pipe-product-hero"]?.includes("export function PipeProductHero"), "hero:pipe-product-hero bundle must include PipeProductHero");
  assert.ok(SECTION_SOURCES["about:about-product"]?.includes("export function AboutProduct"), "about:about-product bundle must include AboutProduct");
  assert.ok(SECTION_SOURCES["technical-specs:diagram-showcase"]?.includes("export function DiagramShowcaseTechnicalSpecs"), "technical-specs:diagram-showcase bundle must include DiagramShowcaseTechnicalSpecs");
  assert.ok(SECTION_SOURCES["why-choose-us:angled-benefit-cards"]?.includes("export function AngledBenefitCardsWhyChooseUs"), "why-choose-us:angled-benefit-cards bundle must include AngledBenefitCardsWhyChooseUs");
  assert.ok(SECTION_SOURCES["cta:product-get-started"]?.includes("export function ProductGetStartedCta"), "cta:product-get-started bundle must include ProductGetStartedCta");
  assert.ok(SECTION_SOURCES["applications:split-numbered-grid"]?.includes("export function SplitNumberedGridApplications"), "applications:split-numbered-grid bundle must include SplitNumberedGridApplications");
  assert.ok(SECTION_SOURCES["faq:split-card-accordion"]?.includes("export function SplitCardAccordionFaq"), "faq:split-card-accordion bundle must include SplitCardAccordionFaq");
  assert.ok(SECTION_SOURCES["hero:category-wave"]?.includes("wave-shell.module.css"), "hero:category-wave bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["hero:category-wave"]?.includes("export function CategoryWaveHero"), "hero:category-wave bundle must include CategoryWaveHero");
  assert.ok(!SECTION_SOURCES["hero:category-wave"]?.includes("curved-split"), "hero:category-wave must have zero coupling to curved-split");
  assert.ok(SECTION_SOURCES["products:pipe-grid"]?.includes("pipe-card.module.css"), "products:pipe-grid bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["products:pipe-grid"]?.includes("export function PipeGridProducts"), "products:pipe-grid bundle must include PipeGridProducts");
  assert.ok(SECTION_SOURCES["hero:granule-product-hero"]?.includes("granule-hero-slingshot.module.css"), "hero:granule-product-hero bundle must include slingshot CSS Modules");
  assert.ok(SECTION_SOURCES["hero:granule-product-hero"]?.includes("export function GranuleProductHero"), "hero:granule-product-hero bundle must include GranuleProductHero");
  assert.ok(SECTION_SOURCES["products:granule-grid"]?.includes("granule-card.module.css"), "products:granule-grid bundle must include card CSS Modules");
  assert.ok(SECTION_SOURCES["products:granule-grid"]?.includes("export function GranuleGridProducts"), "products:granule-grid bundle must include GranuleGridProducts");
  assert.ok(SECTION_SOURCES["why-choose-us:granule-why-us"]?.includes("granule-why-grid.module.css"), "why-choose-us:granule-why-us bundle must include grid CSS Modules");
  assert.ok(SECTION_SOURCES["why-choose-us:granule-why-us"]?.includes("export function GranuleWhyUs"), "why-choose-us:granule-why-us bundle must include GranuleWhyUs");
  assert.ok(SECTION_SOURCES["cta:pipe-get-started"]?.includes("banner-floats.module.css"), "cta:pipe-get-started bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["cta:pipe-get-started"]?.includes("export function PipeGetStartedCta"), "cta:pipe-get-started bundle must include PipeGetStartedCta");
  assert.ok(SECTION_SOURCES["hero:blog-hero"]?.includes("blog-hero-shell.module.css"), "hero:blog-hero bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["hero:blog-hero"]?.includes("export function BlogHero"), "hero:blog-hero bundle must include BlogHero");
  assert.ok(!SECTION_SOURCES["hero:blog-hero"]?.includes("granule-product-hero"), "hero:blog-hero must have zero coupling to other hero variants");
  assert.ok(SECTION_SOURCES["blogs:blog-insights"]?.includes("blog-insights-shell.module.css"), "blogs:blog-insights bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["blogs:blog-insights"]?.includes("export function BlogInsights"), "blogs:blog-insights bundle must include BlogInsights");
  assert.ok(!SECTION_SOURCES["blogs:blog-insights"]?.includes("blog-detail-article"), "blogs:blog-insights must have zero coupling to blog-detail-article");
  assert.ok(SECTION_SOURCES["blogs:blog-detail-article"]?.includes("blog-detail-shell.module.css"), "blogs:blog-detail-article bundle must include CSS Modules");
  assert.ok(SECTION_SOURCES["blogs:blog-detail-article"]?.includes("export function BlogDetailArticle"), "blogs:blog-detail-article bundle must include BlogDetailArticle");
  assert.ok(!SECTION_SOURCES["blogs:blog-detail-article"]?.includes("blog-insights"), "blogs:blog-detail-article must have zero coupling to blog-insights");
  assert.ok(!SECTION_SOURCES["lifestyle:panoramic-curtain"]?.includes("harmony-deck"), "lifestyle:panoramic-curtain must have zero coupling to harmony-deck");
  assert.ok(!SECTION_SOURCES["lifestyle:panoramic-curtain"]?.includes("sticky-editorial"), "lifestyle:panoramic-curtain must have zero coupling to sticky-editorial");
  assert.ok(SECTION_SOURCES["navbar:gradient-mega-bar"]?.includes("export function GradientMegaBarNavbar"), "navbar:gradient-mega-bar bundle must include GradientMegaBarNavbar");
  assert.ok(SECTION_SOURCES["hero:glass-overlay-hero"]?.includes("export function GlassOverlayHero"), "hero:glass-overlay-hero bundle must include GlassOverlayHero");
  assert.ok(SECTION_SOURCES["applications:bordered-service-grid"]?.includes("export function BorderedServiceGridApplications"), "applications:bordered-service-grid bundle must include BorderedServiceGridApplications");
  assert.ok(SECTION_SOURCES["blogs:overlay-insights-grid"]?.includes("export function OverlayInsightsGridBlogs"), "blogs:overlay-insights-grid bundle must include OverlayInsightsGridBlogs");
  assert.ok(SECTION_SOURCES["philosophy:checkerboard-steps"]?.includes("export function CheckerboardStepsPhilosophy"), "philosophy:checkerboard-steps bundle must include CheckerboardStepsPhilosophy");
  assert.ok(SECTION_SOURCES["why-choose-us:expandable-recognition-cards"]?.includes("export function ExpandableRecognitionCardsWhyUs"), "why-choose-us:expandable-recognition-cards bundle must include ExpandableRecognitionCardsWhyUs");
  assert.ok(SECTION_SOURCES["trusted-by:peek-video-testimonials"]?.includes("export function PeekVideoTestimonialsTrustedBy"), "trusted-by:peek-video-testimonials bundle must include PeekVideoTestimonialsTrustedBy");
  assert.ok(SECTION_SOURCES["cta:expert-glass-banner"]?.includes("export function ExpertGlassBannerCta"), "cta:expert-glass-banner bundle must include ExpertGlassBannerCta");
  assert.ok(SECTION_SOURCES["footer:floating-card-media-footer"]?.includes("export function FloatingCardMediaFooter"), "footer:floating-card-media-footer bundle must include FloatingCardMediaFooter");
  assert.ok(SECTION_SOURCES["navbar:scroll-morph-pill"]?.includes("export function ScrollMorphPillNavbar"), "navbar:scroll-morph-pill bundle must include ScrollMorphPillNavbar");
  assert.ok(SECTION_SOURCES["navbar:scroll-morph-pill"]?.includes("button-3d.module.css"), "navbar:scroll-morph-pill bundle must include Button3D CSS Module");
  assert.ok(!SECTION_SOURCES["navbar:scroll-morph-pill"]?.includes("floating-pill-mega"), "navbar:scroll-morph-pill must have zero coupling to floating-pill-mega");
  assert.ok(SECTION_SOURCES["footer:canopy-silhouette-footer"]?.includes("export function CanopySilhouetteFooter"), "footer:canopy-silhouette-footer bundle must include CanopySilhouetteFooter");
  assert.ok(SECTION_SOURCES["footer:canopy-silhouette-footer"]?.includes("shell.module.css"), "footer:canopy-silhouette-footer bundle must include shell CSS Module");
  assert.ok(!SECTION_SOURCES["footer:canopy-silhouette-footer"]?.includes("glassmorphic-backdrop"), "footer:canopy-silhouette-footer must have zero coupling to glassmorphic-backdrop");
  assert.ok(SHARED_FONTS_SOURCE.includes("--font-playfair"), "SHARED_FONTS_SOURCE must export Playfair Display");
  for (const def of sectionRegistry.list()) {
    for (const v of def.variants) {
      const key = `${def.id}:${v.id}`;
      const files = SECTION_SOURCE_FILES[key] ?? [];
      const manifest = SECTION_EXPORT_MANIFESTS[key];
      assert.ok(files.length > 0, `Missing SECTION_SOURCE_FILES for ${key} — run npm run sync:sources`);
      assert.ok(manifest, `Missing SECTION_EXPORT_MANIFESTS for ${key}`);
      assert.deepEqual(manifest.disallowedImports, [], `${key} has disallowed internal imports: ${manifest.disallowedImports.join(", ")}`);
      assert.ok(files.some((f) => f.path === "schema.ts"), `${key} handoff files must include schema.ts`);

      for (const f of files) {
        if (f.lang === "css") {
          assert.ok(!f.content.includes("data-static-preview"), `${key}/${f.path} leaked data-static-preview into portable export`);
          const opens = (f.content.match(/\{/g) || []).length;
          const closes = (f.content.match(/\}/g) || []).length;
          assert.equal(opens, closes, `${key}/${f.path} has unbalanced CSS braces after stripping`);
        } else {
          assert.ok(!/from\s+["']@\/(types|lib\/fonts)["']/.test(f.content), `${key}/${f.path} still has raw @/ import in portable export`);
          const maxUp = f.path.split("/").length;
          assert.ok(!new RegExp(`from\\s+["'](?:\\.\\.\\/){${maxUp},}schema["']`).test(f.content), `${key}/${f.path} escapes variant root via ../schema`);
          if (f.path !== "schema.ts" && (/\buse[A-Z][A-Za-z0-9_]*\s*\(/.test(f.content) || /\bon[A-Z][A-Za-z0-9_]*\s*=/.test(f.content))) {
            assert.ok(/^["']use client["']/.test(f.content.trimStart()), `${key}/${f.path} uses hooks/handlers without "use client"`);
          }
        }
      }

      const rawCssFiles = walkFiles(path.join(process.cwd(), "src", "sections", def.id, "variants", v.id)).filter((p) => p.endsWith(".css"));
      const rawCssAll = rawCssFiles.map((p) => readFileSync(p, "utf8")).join("\n");
      if (/animation-timeline|view-timeline/.test(rawCssAll)) {
        assert.ok(rawCssAll.includes('data-static-preview="true"'), `${key} uses scroll-driven timelines and MUST define [data-static-preview="true"] 100svh rules`);
      }
    }
  }
  const compiledCount = verifyAllVariantsExportCompile();
  assert.ok(compiledCount >= 30, `Expected >=30 isolated compiled variants, got ${compiledCount}`);

  assert.deepEqual(Object.keys(THEME_PRESETS).sort(), ["midnight-dark", "minimal-light"], "Only Light & Dark themes allowed");

  const { server, url } = await startMcpHttpServer();
  const auth = new LocalAuthService();
  const projectRepo = new LocalProjectRepository();
  const repo = new LocalPageRepository();
  const ownerId = "verify-1e-owner";
  const createdToken = await auth.createMcpToken(ownerId, "Verify 1E Client");
  const project = await projectRepo.create({ ownerId, name: "Verify Project", description: "Multi-page test" });
  const seed = instantiatePreset(SAAS_HOMEPAGE_PRESET, "Verify 1E Page", (id) => (sectionRegistry.get(id)?.defaultConfig as Record<string, unknown>) ?? {});
  const page = await repo.create({ ownerId, projectId: project.id, name: "Verify 1E Page", themePresetId: "minimal-light", sections: seed.sections });
  const emptyPage = await repo.create({ ownerId, projectId: project.id, name: "Verify 1E Empty", themePresetId: "midnight-dark", sections: [] });
  const s0 = page.sections[0];

  try {
    assert.equal((await fetch(url, { method: "OPTIONS" })).status, 204);
    assert.equal((await fetch(url, { method: "GET" })).status, 405);
    assert.equal((await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })).status, 401);

    const client = new Client({ name: "verify-1e-client", version: "1.0.0" });
    const transport = new StreamableHTTPClientTransport(new URL(url), { requestInit: { headers: { Authorization: `Bearer ${createdToken.rawToken}` } } });
    await client.connect(transport);

    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((t) => t.name).sort(), ["get_page", "get_page_handoff", "get_section", "list_pages", "list_projects"]);
    assert.ok(tools.every((t) => t.annotations?.readOnlyHint === true));

    const projData = JSON.parse(((await client.callTool({ name: "list_projects", arguments: {} })).content as { text: string }[])[0].text);
    assert.ok(projData.projects.some((p: { id: string; pageCount: number }) => p.id === project.id && p.pageCount === 2));

    const listData = JSON.parse(((await client.callTool({ name: "list_pages", arguments: { projectId: project.id } })).content as { text: string }[])[0].text);
    assert.equal(listData.pages.length, 2);

    const pageData = JSON.parse(((await client.callTool({ name: "get_page", arguments: { pageId: page.id } })).content as { text: string }[])[0].text);
    assert.equal(pageData.sections.length, page.sections.length);
    assert.equal("sourceCode" in pageData.sections[0], false, "get_page must stay lightweight without sourceCode dump");

    const secBlocks = (await client.callTool({ name: "get_section", arguments: { pageId: page.id, instanceId: s0.instanceId } })).content as { text: string }[];
    const secData = JSON.parse(secBlocks[1].text);
    assert.ok(secData.themeCss.includes(":root"), "get_section must include themeCss");
    assert.ok(secBlocks[0].text.includes("export function ArchPortalHero"), "get_section markdown must include exact variant TSX source");
    assert.equal("sourceCode" in secData.section, false, "get_section JSON must not duplicate sourceCode");
    assert.ok(secData.section.exportManifest, "get_section JSON must include exportManifest");

    const handoffBlocks = (await client.callTool({ name: "get_page_handoff", arguments: { pageId: page.id } })).content as { text: string }[];
    assert.equal(handoffBlocks.length, 2);
    assert.ok(handoffBlocks[0].text.includes("```tsx"), "Markdown handoff must embed exact TSX blocks");
    assert.ok(handoffBlocks[0].text.includes("```css"), "Markdown handoff must embed theme & module CSS");
    assert.ok(handoffBlocks[0].text.includes("cormorant.variable"), "Markdown handoff must include cormorant.variable");
    assert.ok(handoffBlocks[0].text.includes("lib/section-types.ts"), "Markdown handoff must embed portable lib/section-types.ts");
    assert.ok(handoffBlocks[0].text.includes("overflow-x: clip"), "Markdown handoff must include sticky overflow-x: clip guardrail");
    assert.ok(handoffBlocks[0].text.includes("/schema.ts`"), "Markdown handoff must embed schema.ts");
    const handoffData = JSON.parse(handoffBlocks[1].text);
    assert.ok(handoffData.codeBundle.pageTsx.includes("ArchPortalHero"), "Page.tsx must use exact exported variant component names");
    assert.ok(handoffData.codeBundle.pageTsx.includes("theme={THEME_PRESET}"), "Page.tsx must pass resolved theme prop");
    assert.ok(handoffData.codeBundle.pageTsx.includes("resolvedTokens={SURFACE_TOKENS["), "Page.tsx must pass resolvedTokens prop");
    assert.ok(handoffData.sections.every((s: Record<string, unknown>) => !("sourceCode" in s) && Boolean(s.exportManifest)), "get_page_handoff JSON must deduplicate sourceCode and include exportManifest");

    const bridgedPage = {
      ...page,
      sections: [
        { instanceId: "b1", sectionTypeId: "about" as const, variantId: "cards-reveal", order: 0, surface: "inherit" as const, config: {}, referenceUrl: null, referenceHash: null },
        { instanceId: "b2", sectionTypeId: "projects" as const, variantId: "prelude-aperture", order: 1, surface: "inherit" as const, config: {}, referenceUrl: null, referenceHash: null },
        { instanceId: "b3", sectionTypeId: "projects" as const, variantId: "ascent-film", order: 2, surface: "inherit" as const, config: {}, referenceUrl: null, referenceHash: null },
      ],
    };
    const bridgedBundle = buildCodeBundle(bridgedPage, []);
    assert.ok(bridgedBundle.pageTsx.includes('timelineScope: "--ns-pf, --ns-pf-projects"'), "3-section bridged pageTsx must emit both timelineScopes on <main>");

    const emptyErr = await client.callTool({ name: "get_page_handoff", arguments: { pageId: emptyPage.id } });
    assert.equal(emptyErr.isError, true);
    assert.equal(JSON.parse((emptyErr.content as { text: string }[])[0].text).code, "COMPOSITION_EMPTY");

    const missingErr = await client.callTool({ name: "get_page", arguments: { pageId: "does-not-exist" } });
    assert.equal(missingErr.isError, true);
    assert.equal(JSON.parse((missingErr.content as { text: string }[])[0].text).code, "PAGE_NOT_FOUND");

    await client.close();
    await auth.revokeMcpToken(ownerId, createdToken.record.id);
    assert.equal((await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${createdToken.rawToken}`, "Content-Type": "application/json" }, body: "{}" })).status, 401);

    console.log(`Phase 1E verification PASSED (${allSrcFiles.length} src files <=50 lines, 5 custom variant TSX sources, 5 sharp MCP tools, Code-First Handoff E2E)!`);
  } finally {
    server.close();
    await projectRepo.delete(ownerId, project.id);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
