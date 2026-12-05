// Single responsibility: Renders the responsive 2-column Playfair heading and DM Sans subheading.

interface PanoramicHeaderProps {
  readonly headingLine1: string;
  readonly headingLine2: string;
  readonly subheading: string;
}

export function PanoramicHeader({ headingLine1, headingLine2, subheading }: PanoramicHeaderProps) {
  return (
    <div className="mx-auto mb-5 flex w-full max-w-[1320px] flex-col items-center justify-between gap-3 px-4 text-center sm:mb-6 sm:px-0 lg:mb-[56px] lg:flex-row lg:items-end lg:gap-10 lg:text-left">
      <div className="flex max-w-[440px] flex-col items-center gap-2.5 sm:gap-3.5 lg:items-start">
        <h2
          aria-label={`${headingLine1} ${headingLine2}`}
          className="font-(family-name:--font-playfair) text-2xl font-semibold leading-[1.2] text-(--pc-heading) transition-colors duration-300 sm:text-3xl lg:text-[48px] lg:leading-[68px]"
        >
          {headingLine1}
          <br className="hidden lg:block" />{" "}
          {headingLine2}
        </h2>
      </div>
      <p className="max-w-[320px] font-(family-name:--font-dm-sans) text-xs font-normal leading-5 text-(--pc-sub) transition-colors duration-300 sm:max-w-[540px] sm:text-sm sm:leading-6 lg:max-w-[620px] lg:text-lg lg:leading-8 xl:text-xl">
        {subheading}
      </p>
    </div>
  );
}
