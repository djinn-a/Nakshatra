// Single responsibility: Renders the self-contained 3D gold submit button with circular arrow knob.

import type { ReactNode } from "react";
import styles from "../styles/contact-form.module.css";

interface GoldSubmitButtonProps {
  readonly disabled?: boolean;
  readonly children: ReactNode;
}

export function GoldSubmitButton({ disabled, children }: GoldSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`${styles.goldSubmitBtn} inline-flex h-11 w-full cursor-pointer items-center justify-center gap-3 rounded-full px-5 font-[family-name:var(--font-dm-sans)] text-sm font-semibold tracking-wide text-[#F6F2EA] disabled:cursor-not-allowed disabled:opacity-65 sm:h-12 sm:text-base`}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="inline-flex size-6 items-center justify-center rounded-full bg-white/20">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
          <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
