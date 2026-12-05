import type { MotionPhase } from "../../data/studio-composition";
import styles from "../styles/strata-planes.module.css";

interface AgentReceiverPillProps {
  phase: MotionPhase;
}

export function AgentReceiverPill({ phase }: AgentReceiverPillProps) {
  const active = phase === "handoff";

  return (
    <div
      data-active={active}
      className={`${styles.receiverPill} pointer-events-none absolute z-30 flex max-w-[calc(100%-1rem)] items-center gap-2 rounded-xl border border-[#E8B758]/75 bg-[#0D1018]/98 px-3 py-2 shadow-[0_16px_42px_-8px_rgba(232,183,88,0.48)] sm:gap-2.5 sm:px-4 sm:py-2.5`}
    >
      <svg viewBox="0 0 14 14" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
        <path d="M7 0.5L8.6 5.4L13.5 7L8.6 8.6L7 13.5L5.4 8.6L0.5 7L5.4 5.4L7 0.5Z" fill="#E8B758" />
      </svg>
      <span className="text-[11px] font-medium leading-tight text-[#F6F8FC] sm:whitespace-nowrap sm:text-[13px]">
        AI Coding Agent received exact composition
      </span>
    </div>
  );
}

