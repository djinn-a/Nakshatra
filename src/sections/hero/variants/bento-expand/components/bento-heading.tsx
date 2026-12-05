// Single responsibility: Renders the Playfair Display H1 and DM Sans lead copy for hero:bento-expand.

interface BentoHeadingProps {
  readonly titleLine1: string;
  readonly titleLine2?: string;
  readonly description: string;
  readonly className?: string;
}

export function BentoHeading({ titleLine1, titleLine2, description, className = "" }: BentoHeadingProps) {
  return (
    <div className={`mx-auto flex w-full max-w-[705px] flex-col items-center px-4 pb-6 text-center ${className}`}>
      <div className="flex flex-col items-center gap-2 sm:gap-3.5 lg:gap-4">
        <h1
          className="font-(family-name:--font-playfair) text-[20px] font-bold leading-7 transition-colors duration-300 sm:text-4xl sm:leading-[44px] lg:text-[56px] lg:leading-[70px]"
          style={{ color: "var(--be-heading, #24251f)" }}
        >
          {titleLine1}
          {titleLine2 ? (
            <>
              <br />
              {titleLine2}
            </>
          ) : null}
        </h1>
        <p
          className="max-w-[358px] font-(family-name:--font-dm-sans) text-base font-normal leading-6 transition-colors duration-300 sm:max-w-[560px] lg:max-w-none lg:text-xl lg:leading-8"
          style={{ color: "var(--be-body, #666666)" }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
