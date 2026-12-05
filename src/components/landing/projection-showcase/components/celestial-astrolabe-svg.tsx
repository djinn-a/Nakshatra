import { useId } from "react";
import { ASTROLABE_CX, ASTROLABE_CY, ASTROLABE_R, NAKSHATRA_TICKS, PLANE_RAY_TARGETS, YOGATARA_DEG } from "../../data/astrolabe-geometry";
import type { LayoutRecipeId, MotionPhase } from "../../data/studio-composition";
import styles from "../styles/astrolabe.module.css";

interface CelestialAstrolabeSvgProps {
  phase: MotionPhase;
  recipeId: LayoutRecipeId;
}

export function CelestialAstrolabeSvg({ phase, recipeId }: CelestialAstrolabeSvgProps) {
  const uid = useId();
  const isLocked = phase !== "drift";
  const targetDeg = YOGATARA_DEG[recipeId];
  const rayOpacity = isLocked ? (phase === "handoff" ? 0.52 : 0.38) : 0.1;

  return (
    <svg viewBox="0 0 800 660" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id={`${uid}-orb`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF2C6" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#E8B758" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#E8B758" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={ASTROLABE_CX} cy={ASTROLABE_CY} r={ASTROLABE_R} stroke="rgba(232,183,88,0.28)" strokeWidth="1.2" />
      <circle cx={ASTROLABE_CX} cy={ASTROLABE_CY} r={ASTROLABE_R * 0.84} stroke="rgba(226,234,248,0.16)" strokeWidth="1" strokeDasharray="4 10" className={styles.innerRing} />
      {NAKSHATRA_TICKS.map((t) => (
        <line key={t.id} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={t.isMajor ? "rgba(232,183,88,0.62)" : "rgba(242,244,248,0.2)"} strokeWidth={t.isMajor ? 1.5 : 1} />
      ))}
      <g className={styles.yogataraGroup} style={{ transform: `rotate(${targetDeg}deg)` }}>
        {PLANE_RAY_TARGETS.map((pt) => (
          <line key={pt.id} x1={400} y1={62} x2={pt.x} y2={pt.y} stroke="rgba(246,212,134,0.85)" strokeWidth="1" opacity={rayOpacity} />
        ))}
        {isLocked && <circle cx={400} cy={62} r={16} stroke="rgba(246,212,134,0.65)" strokeWidth="1.4" className={styles.lockRipple} />}
        <circle cx={400} cy={62} r={isLocked ? 18 : 12} stroke="rgba(246,212,134,0.45)" strokeWidth="1" />
        <path d="M400 50 L403 59 L412 62 L403 65 L400 74 L397 65 L388 62 L397 59 Z" fill="#FCE2A6" className={styles.starFlare} />
      </g>
      <g className={styles.chandraOrbit} style={{ transform: `rotate(${targetDeg}deg)` }}>
        <g className={isLocked ? undefined : styles.chandraDrift}>
          <circle cx={400} cy={62} r={22} fill={`url(#${uid}-orb)`} />
          <circle cx={400} cy={62} r={4} fill="#FFF7DF" />
        </g>
      </g>
    </svg>
  );
}
