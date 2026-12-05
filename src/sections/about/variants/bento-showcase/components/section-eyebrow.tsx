// Single responsibility: Theme-adaptive decorative section eyebrow with flanking hairlines.

export interface SectionEyebrowProps {
  readonly text: string;
  readonly className?: string;
  readonly textClassName?: string;
  readonly theme?: "auto" | "light";
}

export function SectionEyebrow({
  text,
  className = "",
  textClassName = "uppercase",
  theme = "auto",
}: SectionEyebrowProps) {
  const lineColor = theme === "light" ? "bg-white" : "bg-(--ab-heading)";
  const textColor = theme === "light" ? "text-white" : "text-(--ab-heading)";

  return (
    <div className={`inline-flex items-center gap-2 rounded-[32px] px-0 py-1 md:py-2 ${className}`.trim()}>
      <span className={`h-px w-[25px] shrink-0 transition-colors duration-300 ${lineColor}`} aria-hidden="true" />
      <span className={`select-none text-[10px] font-semibold leading-4 tracking-[1px] transition-colors duration-300 md:text-base md:leading-4 ${textColor} ${textClassName}`.trim()}>
        {text}
      </span>
      <span className={`h-px w-[25px] shrink-0 transition-colors duration-300 ${lineColor}`} aria-hidden="true" />
    </div>
  );
}
