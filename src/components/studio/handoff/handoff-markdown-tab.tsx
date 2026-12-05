"use client";

export function HandoffMarkdownTab({ markdown }: { markdown: string }) {
  return (
    <pre className="h-[58vh] overflow-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-zinc-200">
      {markdown}
    </pre>
  );
}
