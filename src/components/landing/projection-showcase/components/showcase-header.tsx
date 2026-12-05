export function ShowcaseHeader() {
  return (
    <header className="mx-auto max-w-3xl text-center">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8B758]/30 bg-[#E8B758]/[0.08] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2CA78]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E8B758]" aria-hidden="true" />
        Samrat Yantra · Zero-Drift Projection
      </p>
      <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-medium tracking-tight text-[#F6F8FC] sm:text-5xl sm:leading-[1.1]">
        Every visual plane projects{" "}
        <span className="bg-gradient-to-r from-[#F9E0A2] via-[#E8B758] to-[#D49B38] bg-clip-text text-transparent">
          1:1 exact code
        </span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#9CA5B8] sm:text-base">
        Stop prompting AI with vague screenshots. Lock your composition to fixed coordinates,
        unfold the exact React + Tailwind stratum beneath it, and hand off over MCP with zero drift.
      </p>
    </header>
  );
}

