import { Layers } from "lucide-react";

export function BoardEmpty() {
  return (
    <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 p-10 text-center">
      <Layers className="h-8 w-8 text-indigo-400" />
      <h2 className="mt-3 text-base font-semibold text-white">Your canvas is empty</h2>
      <p className="mt-1 max-w-sm text-xs text-zinc-400">
        Pick any signature section from the left Visual Library to start composing your page.
      </p>
    </div>
  );
}
