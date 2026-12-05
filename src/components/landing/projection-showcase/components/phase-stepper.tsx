import { MOTION_PHASES, type MotionPhase } from "../../data/studio-composition";

interface PhaseStepperProps {
  phase: MotionPhase;
  onSelectPhase: (phase: MotionPhase) => void;
}

export function PhaseStepper({ phase, onSelectPhase }: PhaseStepperProps) {
  return (
    <div
      role="group"
      aria-label="Projection stages"
      className="mx-auto mt-9 grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-4"
    >
      {MOTION_PHASES.map((item) => {
        const active = item.id === phase;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelectPhase(item.id)}
            className={`group rounded-xl border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B758] ${
              active
                ? "border-[#E8B758]/65 bg-[#E8B758]/[0.12] text-[#F8FAFC]"
                : "border-white/[0.08] bg-white/[0.02] text-[#8E97AA] hover:border-white/20 hover:bg-white/[0.04]"
            }`}
          >
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className={active ? "text-[#F3CB79]" : "text-[#6D7689]"}>{item.step}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-[#E8B758]" : "bg-white/15"}`} />
            </div>
            <div className="mt-1 text-sm font-semibold tracking-tight text-[#F4F6FA]">{item.label}</div>
            <div className="mt-0.5 truncate text-[11.5px] text-[#959FB3]">{item.caption}</div>
          </button>
        );
      })}
    </div>
  );
}

