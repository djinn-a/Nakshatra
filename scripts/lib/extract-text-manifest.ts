import ts from "typescript";
import type { TextSlotDescriptor, VariantTextManifest } from "../../src/types/text-content";
import { buildSlotId, normalizeTextKey } from "../../src/lib/text-content/slot-hash";
import type { RawSourceFile } from "./export-sanitizer";
import { inferSlotMeta, isHumanCopy, JSX_TEXT_ATTRS, SKIP_PROPS } from "./text-ast-filter";

function getPropName(node: ts.Node): string | undefined {
  const p = node.parent;
  if (ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name))) return p.name.text;
  if (ts.isJsxAttribute(p) && ts.isIdentifier(p.name)) return p.name.text;
  if (ts.isVariableDeclaration(p) && ts.isIdentifier(p.name)) return p.name.text;
  return undefined;
}

function isTopLevelConfigProp(node: ts.Node, filePath: string): boolean {
  if (filePath !== "schema.ts") return false;
  const prop = node.parent;
  const obj = prop?.parent;
  const decl = obj?.parent;
  return Boolean(ts.isPropertyAssignment(prop) && ts.isObjectLiteralExpression(obj) && ts.isVariableDeclaration(decl));
}

function shouldAcceptLiteral(node: ts.Node, propName?: string): boolean {
  const p = node.parent;
  if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isLiteralTypeNode(p)) return false;
  if (ts.isPropertyAssignment(p) && p.name === node) return false;
  if (ts.isJsxAttribute(p)) return Boolean(propName && JSX_TEXT_ATTRS.has(propName));
  if (ts.isPropertyAssignment(p)) return !propName || (!SKIP_PROPS.has(propName) && !/variant$/i.test(propName));
  if (ts.isJsxExpression(p) || ts.isArrayLiteralExpression(p) || ts.isVariableDeclaration(p)) return true;
  if (ts.isCallExpression(p)) {
    const callee = p.expression.getText();
    return !/^(useState|useRef|useId|querySelector|getElementById|setProperty|getAttribute|require|cn|clsx|twMerge|z\.)/.test(callee);
  }
  return false;
}

export function extractVariantTextManifest(category: string, variantId: string, files: RawSourceFile[]): VariantTextManifest {
  const slots: TextSlotDescriptor[] = [];
  const counts = new Map<string, number>();
  const sorted = [...files].sort((a, b) => (a.path === "schema.ts" ? 1 : b.path === "schema.ts" ? -1 : a.path.localeCompare(b.path)));

  for (const file of sorted) {
    if (file.lang === "css" || /theme|style|motion|scroll|hook|\.variants\./i.test(file.path)) continue;
    const sf = ts.createSourceFile(file.path, file.content, ts.ScriptTarget.Latest, true, file.lang === "tsx" ? ts.ScriptKind.TSX : ts.ScriptKind.TS);

    const pushSlot = (text: string, start: number, end: number, kind: TextSlotDescriptor["sourceSpan"]["kind"], propName?: string, topConfig = false) => {
      if (!isHumanCopy(text, propName)) return;
      const clean = text.trim();
      const norm = normalizeTextKey(clean);
      const occ = counts.get(norm) ?? 0;
      counts.set(norm, occ + 1);
      const meta = inferSlotMeta(propName, clean);
      slots.push({ id: buildSlotId(clean, occ), label: meta.label, role: meta.role, defaultText: clean, multiline: meta.multiline, configKey: topConfig ? propName : undefined, sourceSpan: { file: file.path, start, end, kind } });
    };

    const visit = (node: ts.Node) => {
      if (ts.isJsxText(node) && !node.containsOnlyTriviaWhiteSpaces) {
        pushSlot(node.getText(sf), node.getStart(sf), node.getEnd(), "jsx-text");
      } else if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
        const propName = getPropName(node);
        if (shouldAcceptLiteral(node, propName)) {
          pushSlot(node.text, node.getStart(sf), node.getEnd(), ts.isStringLiteral(node) ? "string-literal" : "template-literal", propName, isTopLevelConfigProp(node, file.path));
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
  return { category, variantId, slots };
}
