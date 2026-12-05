export default function WorkspaceLoading() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="h-14 shrink-0 border-b border-white/[0.08] bg-[#090812]/80" />
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 h-7 w-40 animate-pulse rounded-lg bg-white/[0.06]" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0f0d1b]/80">
              <div className="aspect-[16/10] animate-pulse bg-white/[0.04]" />
              <div className="space-y-2 p-4"><div className="h-4 w-2/3 animate-pulse rounded bg-white/[0.06]" /><div className="h-3 w-1/2 animate-pulse rounded bg-white/[0.04]" /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
