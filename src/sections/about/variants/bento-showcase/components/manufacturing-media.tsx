// Single responsibility: Wide architectural banner media tile spanning cols 1–8 on tablet/desktop.

export interface ManufacturingMediaProps {
  readonly src: string;
}

export function ManufacturingMedia({ src }: ManufacturingMediaProps) {
  return (
    <div className="relative col-span-2 row-start-2 aspect-[358/257] w-full overflow-hidden rounded-3xl bg-(--ab-surface) transition-colors duration-300 md:col-span-8 md:col-start-1 md:aspect-[900/256]">
      <img
        src={src}
        alt="Architectural pavilion and estate grounds"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
