export default function PlaygroundLoading() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="h-14 shrink-0 border-b border-white/[0.08] bg-[#090812]/80" />
      <div className="h-11 shrink-0 border-b border-white/[0.07] bg-[#0b0a15]/80" />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="flex flex-1 items-center justify-center bg-[#06050c] p-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500/25 border-t-violet-400" />
        </div>
        <div className="hidden w-96 shrink-0 border-l border-white/[0.08] bg-[#0b0a15] p-4 lg:block">
          <div className="h-9 w-full animate-pulse rounded-xl bg-white/[0.06]" />
          <div className="mt-4 space-y-2">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-5 animate-pulse rounded bg-white/[0.04]" />)}</div>
        </div>
      </div>
    </div>
  );
}
