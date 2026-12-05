import trackStyles from "../styles/lifestyle-track.module.css";

interface Props {
  readonly headingPrefix: string;
  readonly headingAccent: string;
  readonly description: string;
}

export function LifestyleHeader({ headingPrefix, headingAccent, description }: Props) {
  return (
    <div className={`${trackStyles.v2HeaderTop} mx-auto flex w-full max-w-[1313px] flex-col items-center justify-between gap-2 px-4 pb-2 text-center sm:gap-3 sm:px-6 lg:flex-row lg:items-end lg:px-0 lg:pb-0 lg:text-left`}>
      <div className="flex w-full flex-col items-center justify-start lg:w-[46%] lg:items-start">
        <h2
          aria-label={`${headingPrefix} ${headingAccent}`}
          className="self-stretch font-(family-name:--font-playfair) text-lg font-semibold leading-snug tracking-tight transition-colors duration-300 sm:text-2xl lg:text-3xl lg:leading-[1.18] xl:text-[34px]"
          style={{ color: "var(--ls-heading, #24251f)" }}
        >
          {headingPrefix}{" "}
          <span className={`block ${trackStyles.fluidNatureText}`}>{headingAccent}</span>
        </h2>
      </div>
      <div className="flex w-full flex-col items-center justify-start lg:w-[48%] lg:items-start">
        <p
          className="self-stretch font-(family-name:--font-dm-sans) text-xs font-normal leading-5 transition-colors duration-300 sm:text-sm sm:leading-6 lg:text-[15px] lg:leading-6"
          style={{ color: "var(--ls-body, #666666)" }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
