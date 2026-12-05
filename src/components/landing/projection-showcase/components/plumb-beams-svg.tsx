import { PLUMB_X_POSITIONS } from "../../data/astrolabe-geometry";
import type { MotionPhase } from "../../data/studio-composition";
import styles from "../styles/plumb-pulses.module.css";

interface PlumbBeamsSvgProps {
  phase: MotionPhase;
}

const DELAY_CLASSES = [styles.delay0, styles.delay1, styles.delay2, styles.delay3] as const;

export function PlumbBeamsSvg({ phase }: PlumbBeamsSvgProps) {
  const visible = phase === "unfold" || phase === "handoff";
  const fast = phase === "handoff";

  return (
    <svg
      viewBox="0 0 540 310"
      fill="none"
      aria-hidden="true"
      data-visible={visible}
      data-fast={fast}
      className={`${styles.plumbWrap} pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible`}
    >
      {PLUMB_X_POSITIONS.map((x, idx) => (
        <g key={x}>
          <line
            x1={x}
            y1={72}
            x2={x}
            y2={240}
            stroke="rgba(232,183,88,0.48)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <circle
            cx={x}
            cy={76}
            r={fast ? 3.2 : 2.3}
            fill="#FCE2A6"
            className={`${styles.pulse} ${DELAY_CLASSES[idx]}`}
          />
        </g>
      ))}
    </svg>
  );
}

