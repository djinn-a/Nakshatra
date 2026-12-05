// Single responsibility: Renders the left-aligned Playfair heading, reply promise, and phone CTA.

interface ContactCopyProps {
  readonly headingLine1: string;
  readonly headingLine2: string;
  readonly subtitle: string;
  readonly phonePrefix: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
}

export function ContactCopy({
  headingLine1, headingLine2, subtitle, phonePrefix, phoneDisplay, phoneHref,
}: ContactCopyProps) {
  return (
    <div className="flex w-full max-w-[540px] flex-col items-start gap-1.5 text-left sm:gap-2.5 lg:gap-4">
      <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold leading-tight tracking-tight text-stone-100 sm:text-3xl lg:text-[56px] lg:leading-[70px] lg:text-[#F6F2EA] lg:whitespace-nowrap">
        {headingLine1}
        <br className="hidden sm:inline" />{" "}
        {headingLine2}
      </h2>
      <p className="hidden max-w-[430px] font-[family-name:var(--font-dm-sans)] text-xs font-normal leading-relaxed text-stone-100/95 sm:block sm:text-base lg:text-[20px] lg:leading-[32px] lg:text-[#F6F2EA]">
        {subtitle}
      </p>
      <p className="font-[family-name:var(--font-dm-sans)] text-xs font-normal text-stone-100/90 sm:text-sm lg:text-base">
        {phonePrefix}
        <a href={phoneHref} className="underline-offset-4 hover:underline">
          {phoneDisplay}
        </a>
      </p>
    </div>
  );
}
