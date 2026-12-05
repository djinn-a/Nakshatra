"use client";

import Link from "next/link";
import { NakshatraLogo } from "./nakshatra-logo";
import "./styles/wordmark-motion.css";

export function BrandMark({ compact = false, hideWordmarkMobile = false }: { compact?: boolean; hideWordmarkMobile?: boolean }) {
  return (
    <Link href="/" className="home-brand inline-flex shrink-0 items-center gap-2.5 select-none">
      <NakshatraLogo size={30} />
      {!compact && (
        <span className={`${hideWordmarkMobile ? "hidden sm:inline-flex" : "inline-flex"} items-baseline text-[15px] font-semibold tracking-tight`}>
          <span className="home-wordmark">Nakshatra</span>
          <span className="bg-gradient-to-r from-violet-300 to-indigo-400 bg-clip-text text-transparent">Studio</span>
        </span>
      )}
    </Link>
  );
}
