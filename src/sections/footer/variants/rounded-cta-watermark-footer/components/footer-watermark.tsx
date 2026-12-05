export function FooterWatermark({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 1440 320" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      <text
        x="50%"
        y="86%"
        textAnchor="middle"
        fill="currentColor"
        fillOpacity="0.08"
        fontSize="240"
        fontWeight="700"
        letterSpacing="12"
      >
        {label.toUpperCase()}
      </text>
    </svg>
  );
}
