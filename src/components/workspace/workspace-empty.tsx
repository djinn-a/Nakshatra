"use client";

export function WorkspaceEmpty({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="mt-16 flex flex-col items-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 p-14 text-center">
      <h2 className="text-base font-semibold text-white">No pages yet</h2>
      <p className="mt-1 max-w-sm text-xs text-zinc-400">
        Start with a Blank Canvas or the 6-section SaaS Homepage recipe.
      </p>
      <button
        type="button"
        onClick={onCreate}
        className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
      >
        Create First Page
      </button>
    </div>
  );
}
