import type { MissingInfoItem, SectionHandoffItem } from "@/types";
import { splitLargeSection } from "./split-large-section";

export interface HandoffChunk {
  id: string;
  index: number;
  total: number;
  title: string;
  summary: string;
  chars: number;
  markdown: string;
}

export function buildHandoffChunks(foundationMd: string, sections: SectionHandoffItem[], missingInfo: MissingInfoItem[], maxChars = 18_000): HandoffChunk[] {
  const raw: { title: string; summary: string; body: string }[] = [
    { title: "Foundation & Page Shell", summary: "Rules, Theme CSS, Fonts, Types & Page.tsx", body: foundationMd },
  ];
  const pieces = sections.flatMap((s) => splitLargeSection(s, maxChars));
  let curBody = "";
  let curLabels: string[] = [];
  const flush = () => {
    if (!curBody) return;
    raw.push({
      title: curLabels.length === 1 ? curLabels[0] : `Sections: ${curLabels.join(", ")}`,
      summary: `${curLabels.length} section block${curLabels.length > 1 ? "s" : ""}`,
      body: curBody,
    });
    curBody = "";
    curLabels = [];
  };
  for (const p of pieces) {
    if (curBody && curBody.length + p.body.length + 2 > maxChars) flush();
    curBody = curBody ? `${curBody}\n\n${p.body}` : p.body;
    curLabels.push(p.label);
  }
  flush();
  const missingBlock = missingInfo.length
    ? `\n\n## Missing Items (H5)\n${missingInfo.map((m) => `- \`${m.fieldPath}\`: ${m.reason}`).join("\n")}`
    : "";
  const total = raw.length;
  return raw.map((r, i) => {
    const isLast = i === total - 1;
    const footer = isLast
      ? `${missingBlock}\n\n> **FINAL PART (${i + 1}/${total}):** All files delivered. Wire final imports in \`Page.tsx\` and verify build.`
      : `\n\n> **END OF PART ${i + 1}/${total}:** Create these files now, then reply **READY** for Part ${i + 2}/${total}.`;
    const markdown = `# NakshatraStudio Handoff — Part ${i + 1} of ${total}: ${r.title}\n\n${r.body}${footer}`;
    return { id: `part-${i + 1}`, index: i + 1, total, title: r.title, summary: r.summary, chars: markdown.length, markdown };
  });
}
