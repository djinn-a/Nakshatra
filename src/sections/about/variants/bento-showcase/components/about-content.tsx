// Single responsibility: Responsive Bento header (eyebrow, heading, supporting paragraph) via display:contents.

import { SectionEyebrow } from "./section-eyebrow";

export interface AboutContentProps {
  readonly headingId: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly supportingText: string;
}

export function AboutContent({ headingId, eyebrow, heading, supportingText }: AboutContentProps) {
  return (
    <header className="contents">
      <div className="col-span-2 row-start-1 flex flex-col items-center gap-2 text-center md:col-span-5 md:col-start-1 md:row-start-1 md:items-start md:gap-4 md:text-left">
        <SectionEyebrow text={eyebrow} textClassName="uppercase md:capitalize" />
        <h2
          id={headingId}
          className="text-2xl font-bold leading-8 text-(--ab-heading) transition-colors duration-300 sm:text-3xl md:text-3xl md:leading-[1.2] lg:text-5xl lg:leading-[1.25]"
        >
          {heading}
        </h2>
      </div>
      <p className="col-span-2 row-start-5 text-center text-base font-normal leading-6 text-(--ab-muted) transition-colors duration-300 md:col-span-6 md:col-start-7 md:row-start-1 md:self-end md:text-left md:text-base md:leading-7 lg:text-lg lg:leading-[30px]">
        {supportingText}
      </p>
    </header>
  );
}
