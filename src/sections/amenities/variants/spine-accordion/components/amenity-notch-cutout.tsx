// Single responsibility: Seamless theme-adaptive bottom-right architectural cutout dock with concave fillets.

interface AmenityNotchCutoutProps {
  readonly number: string;
  readonly title: string;
}

function ConcaveFilletSvg({ className }: Readonly<{ className: string }>) {
  return (
    <svg viewBox="0 0 29 29" aria-hidden="true" className={`pointer-events-none absolute h-[29px] w-[29px] ${className}`}>
      <path d="M28 0H29V29H0V28A28 28 0 0 0 28 0Z" fill="var(--ea-bg)" />
    </svg>
  );
}

export function AmenityNotchCutout({ number, title }: Readonly<AmenityNotchCutoutProps>) {
  return (
    <div className="absolute right-0 bottom-0 z-20 flex max-w-[85%] min-w-[148px] flex-col items-start justify-end rounded-tl-[24px] bg-[var(--ea-bg)] pt-2.5 pr-2 pb-1 pl-4 shadow-[2px_2px_0_2px_var(--ea-bg)] transition-colors duration-300 sm:min-w-[215px] sm:rounded-tl-[28px] sm:pt-3.5 sm:pl-6 lg:min-w-[235px] xl:min-w-[265px] xl:pt-4 xl:pl-7">
      <ConcaveFilletSvg className="-top-[28px] -right-[1px]" />
      <ConcaveFilletSvg className="-bottom-[1px] -left-[28px]" />
      <span className="font-(family-name:--font-playfair) text-3xl font-normal leading-none tracking-tight text-[var(--ea-ink)] transition-colors duration-300 sm:text-4xl lg:text-[46px] xl:text-[54px]">
        {number}
      </span>
      <span className="mt-1.5 max-w-full truncate font-(family-name:--font-dm-sans) text-xs font-semibold leading-snug text-[var(--ea-accent)] transition-colors duration-300 sm:text-sm lg:text-base xl:text-[18px]">
        {title}
      </span>
    </div>
  );
}
