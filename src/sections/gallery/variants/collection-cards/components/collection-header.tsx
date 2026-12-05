// Single responsibility: Editorial Playfair + DM Sans header for collection-cards variant.

interface CollectionHeaderProps {
  readonly title: string;
  readonly subtitle: string;
  readonly isDark: boolean;
}

export function CollectionHeader({ title, subtitle, isDark }: Readonly<CollectionHeaderProps>) {
  return (
    <header className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-4 px-4 text-center">
      <h2 className={`font-[family-name:var(--font-playfair)] text-3xl leading-tight font-semibold tracking-tight transition-colors duration-300 sm:text-5xl sm:leading-[60px] ${isDark ? "text-stone-100" : "text-stone-900"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`font-[family-name:var(--font-dm-sans)] text-base leading-7 transition-colors duration-300 sm:text-lg sm:leading-8 ${isDark ? "text-stone-400" : "text-stone-600"}`}>
          {subtitle}
        </p>
      )}
    </header>
  );
}
