// Single responsibility: Theme-adaptive botanical compass framing ring behind the 3D concave image drum.

export function BotanicalCompassRing() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -inset-4 hidden rounded-[40px] lg:block">
      <svg viewBox="0 0 640 420" fill="none" className="h-full w-full opacity-55">
        <ellipse cx="320" cy="210" rx="295" ry="185" stroke="var(--ph-brand)" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 6" />
        <ellipse cx="320" cy="210" rx="265" ry="160" stroke="var(--ph-gold)" strokeOpacity="0.28" strokeWidth="0.75" />
        <line x1="0" y1="210" x2="28" y2="210" stroke="var(--ph-brand)" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="612" y1="210" x2="640" y2="210" stroke="var(--ph-gold)" strokeOpacity="0.6" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
