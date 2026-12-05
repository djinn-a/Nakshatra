// Single responsibility: Progressive responsive section header with zero tablet clipping.

import shellStyles from "../styles/section-shell.module.css";

interface Props {
  eyebrowDesktop: string;
  eyebrowMobile: string;
  heading: string;
  description: string;
  headingId: string;
}

export function TabbedHeader({ eyebrowDesktop, eyebrowMobile, heading, description, headingId }: Readonly<Props>) {
  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-full text-center">
      <span
        className="inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] border"
        style={{
          color: "var(--ta-accent)",
          borderColor: "var(--ta-border)",
          backgroundColor: "var(--ta-surface)",
        }}
      >
        <span className="hidden md:inline">{eyebrowDesktop}</span>
        <span className="inline md:hidden">{eyebrowMobile}</span>
      </span>

      <h2
        id={headingId}
        className="w-full max-w-[1040px] font-bold text-[26px] leading-[1.2] sm:text-[32px] md:text-[36px] lg:text-[46px] lg:leading-[1.16] text-balance break-words"
        style={{ fontFamily: "var(--font-playfair, Georgia, serif)" }}
      >
        {heading}
      </h2>

      <p className={`${shellStyles.headerDesc} text-[14px] md:text-[16px] leading-[1.65]`}>
        {description}
      </p>
    </div>
  );
}
