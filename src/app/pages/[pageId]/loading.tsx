export default function StudioLoading() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#07060d] text-white">
      <div className="h-14 shrink-0 border-b border-white/[0.08] bg-[#090812]" />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="hidden w-72 shrink-0 border-r border-white/[0.08] bg-[#0b0a15] p-3 lg:block">
          <div className="space-y-2">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-14 animate-pulse rounded-xl bg-white/[0.04]" />)}</div>
        </div>
        <div className="flex flex-1 items-center justify-center bg-[#06050c]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500/25 border-t-violet-400" />
        </div>
        <div className="hidden w-80 shrink-0 border-l border-white/[0.08] bg-[#0b0a15] p-3 xl:block">
          <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-10 animate-pulse rounded-xl bg-white/[0.04]" />)}</div>
        </div>
      </div>
    </div>
  );
}
