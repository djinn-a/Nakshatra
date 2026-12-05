export default function LibraryLoading() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="h-14 shrink-0 border-b border-white/[0.08] bg-[#090812]/80" />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="hidden w-52 shrink-0 border-r border-white/[0.07] p-3 lg:block">
          <div className="space-y-2">{Array.from({ length: 10 }).map((_, i) => <div key={i} className="h-7 animate-pulse rounded-lg bg-white/[0.04]" />)}</div>
        </div>
        <div className="flex-1 overflow-hidden px-4 py-5 sm:px-6 lg:px-8">
          <div className="mb-5 h-10 w-full animate-pulse rounded-xl bg-white/[0.04]" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0f0d1b]/80">
                <div className="aspect-[16/10] animate-pulse bg-white/[0.04]" />
                <div className="space-y-2 p-3"><div className="h-4 w-1/2 animate-pulse rounded bg-white/[0.06]" /><div className="h-3 w-3/4 animate-pulse rounded bg-white/[0.04]" /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
