// Single responsibility: Color-coded Motion Bridge & capability badges for Showroom cards.

import { Link2, Sparkles } from "lucide-react";
import type { LibraryCapability, LibraryVariantItem } from "@/lib/library";

const CAP_LABELS: Record<LibraryCapability, string> = {
  "scroll-driven": "Scroll-Driven",
  "motion-bridge": "Motion Bridge",
  interactive: "Interactive",
  "media-rich": "Media",
};

export function ShowroomCardBadges({ item }: { item: LibraryVariantItem }) {
  const emits = item.motionBridge?.emits ?? [];
  const consumes = item.motionBridge?.consumes ?? [];
  const extraCaps = item.capabilities.filter((c) => c !== "motion-bridge").slice(0, 2);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {emits.map((role) => (
        <span key={`e-${role}`} className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-200">
          <Link2 className="h-2.5 w-2.5" />Emits {role}
        </span>
      ))}
      {consumes.map((role) => (
        <span key={`c-${role}`} className="inline-flex items-center gap-1 rounded-full border border-violet-400/35 bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-200">
          <Sparkles className="h-2.5 w-2.5" />Consumes {role}
        </span>
      ))}
      {extraCaps.map((cap) => (
        <span key={cap} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-400">
          {CAP_LABELS[cap]}
        </span>
      ))}
    </div>
  );
}
