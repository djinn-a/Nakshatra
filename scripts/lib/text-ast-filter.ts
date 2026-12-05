import type { TextSlotRole } from "../../src/types/text-content";

export const SKIP_PROPS = new Set([
  "id", "key", "href", "url", "src", "image", "imageSrc", "imageUrl", "lightSrc", "blueSrc",
  "videoSrc", "poster", "className", "style", "type", "role", "rel", "target", "platform",
  "icon", "variant", "surface", "slug", "color", "bg", "background", "viewBox", "d", "fill",
  "stroke", "width", "height", "aspectRatio", "gridArea", "fontFamily", "clipPath", "mask",
  "dataTestId", "ariaControls", "ariaLabelledby", "htmlFor", "name", "autoComplete",
]);

export const JSX_TEXT_ATTRS = new Set([
  "placeholder", "title", "label", "ctaLabel", "eyebrow", "heading", "subtitle", "description", "badge",
]);

const REJECT_RE = [
  /^(https?:\/\/|\/assets\/|\/[a-z0-9/_-]+|#[0-9a-f]{3,8}|mailto:|tel:|data:)/i,
  /^--[a-z0-9-]+$/i,
  /\.(webp|png|jpe?g|svg|gif|mp4|webm|woff2?|css|tsx?)$/i,
  /^(rgb|rgba|hsl|hsla|var|calc|clamp|cubic-bezier|linear-gradient|radial-gradient|url)\(/i,
  /^[a-z0-9_-]+:[a-z0-9_/-]+$/i,
  /^[\d.,\s/%+-]+px$|^[\d.]+(rem|em|vh|vw|svh|cqi|ms|s|deg|fr)$/i,
  /^(flex|grid|block|inline|hidden|relative|absolute|fixed|sticky|w-|h-|p-|px-|py-|m-|mx-|my-|text-|bg-|border-|rounded-|gap-|items-|justify-|col-span)/,
];

export function isHumanCopy(raw: string, propName?: string): boolean {
  const s = raw.replace(/\s+/g, " ").trim();
  if (s.length < 2 || s.length > 600) return false;
  if (!/[a-zA-Z0-9]/.test(s)) return false;
  if (propName && (SKIP_PROPS.has(propName) || /variant$/i.test(propName))) return false;
  if (REJECT_RE.some((re) => re.test(s))) return false;
  if (!/\s/.test(s) && /^[a-z][a-z0-9-_]+$/.test(s) && !propName) return false;
  if (s.includes("className") || s.includes("--ns-") || s.startsWith("M0 ") || s.startsWith("M1 ")) return false;
  return true;
}

export function inferSlotMeta(propName: string | undefined, text: string): { label: string; role: TextSlotRole; multiline: boolean } {
  const key = (propName ?? "").toLowerCase();
  const label = propName
    ? propName.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/^\w/, (c) => c.toUpperCase())
    : text.length > 48 ? "Body Copy" : "Text";
  const role: TextSlotRole =
    /head|title|h1|h2|h3|line1|line2/.test(key) ? "heading"
    : /cta|btn|button|action/.test(key) ? "cta"
    : /badge|eyebrow|tag|kicker|pill/.test(key) ? "badge"
    : /nav|menu|link/.test(key) ? "nav"
    : /desc|body|copy|summary|answer|quote|bio|paragraph/.test(key) || text.length > 70 ? "body"
    : /stat|metric|price|unit|date|meta|location|email|phone/.test(key) ? "meta"
    : "label";
  return { label, role, multiline: role === "body" || text.includes("\n") || text.length > 65 };
}
