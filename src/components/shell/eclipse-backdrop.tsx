"use client";

export function EclipseBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="ns-eclipse-orb absolute -top-44 right-[8%] h-[420px] w-[560px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle at 55% 45%, rgba(139,92,246,0.28), rgba(79,70,229,0.12) 45%, transparent 72%)" }}
      />
      <div
        className="ns-eclipse-orb absolute -top-28 right-[14%] h-[260px] w-[260px] rounded-full border border-violet-400/20 opacity-70"
        style={{
          animationDelay: "-7s",
          boxShadow: "inset 0 0 40px rgba(139,92,246,0.22), 0 0 60px rgba(124,58,237,0.18)",
          background: "radial-gradient(circle at 30% 30%, rgba(15,12,28,0.92), rgba(7,6,13,0.98) 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 h-72 w-72 rounded-full blur-3xl opacity-30"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.18), transparent 70%)" }}
      />
    </div>
  );
}
