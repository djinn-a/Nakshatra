import type { LogoItemProps } from "../types";

export function LogoItem({ logo, isDecorative = false }: Readonly<LogoItemProps>) {
  const altText = isDecorative ? "" : logo.name;
  return (
    <div className="group relative flex shrink-0 cursor-pointer items-center justify-center">
      {logo.colorSrc ? (
        <>
          <img
            src={logo.src}
            alt={altText}
            width={logo.width}
            height={logo.height}
            loading="eager"
            decoding="sync"
            className="h-6 w-auto max-w-none select-none object-contain transition-opacity duration-300 ease-out group-hover:opacity-0 md:h-10"
          />
          <img
            src={logo.colorSrc}
            alt=""
            aria-hidden="true"
            width={logo.width}
            height={logo.height}
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-6 w-auto max-w-none select-none object-contain opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 md:h-10"
          />
        </>
      ) : (
        <img
          src={logo.src}
          alt={altText}
          width={logo.width}
          height={logo.height}
          loading="eager"
          decoding="sync"
          className="h-6 w-auto max-w-none select-none object-contain opacity-60 grayscale transition-all duration-300 ease-out group-hover:opacity-100 group-hover:grayscale-0 md:h-10"
        />
      )}
    </div>
  );
}
