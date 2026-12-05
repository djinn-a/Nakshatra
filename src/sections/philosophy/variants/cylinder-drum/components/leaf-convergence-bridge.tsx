// Single responsibility: Decorative scroll-end convergence indicator at the bottom of the philosophy stage.

import trackStyles from "../styles/philosophy-track.module.css";

export function LeafConvergenceBridge({ label }: { readonly label: string }) {
  return (
    <div aria-hidden="true" className={trackStyles.leafConvergenceBridge}>
      <div className="flex flex-col items-center gap-1">
        <span className="font-mono text-[9px] font-semibold tracking-[0.2em] text-(--ph-brand-muted) uppercase">
          {label}
        </span>
        <span className="h-7 w-0.5 rounded-full bg-linear-to-b from-(--ph-brand) to-(--ph-gold)" />
        <span className="size-2 rounded-full bg-(--ph-gold) shadow-[0_0_8px_rgba(197,155,39,0.6)]" />
      </div>
    </div>
  );
}
