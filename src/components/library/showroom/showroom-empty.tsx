// Single responsibility: Empty search/filter state for the /library Showroom grid.

export function ShowroomEmpty({ onReset }: { onReset: () => void }) {
  return (
    <div className="mt-12 rounded-2xl border border-dashed border-white/[0.1] bg-[#0e0c18]/70 p-12 text-center">
      <p className="text-sm font-medium text-white">No matching variants</p>
      <p className="mt-1 text-xs text-zinc-400">Try clearing your search query or switching category/capability filters.</p>
      <button type="button" onClick={onReset} className="mt-4 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500">
        Reset Filters
      </button>
    </div>
  );
}
