"use client";
// Single responsibility: Compact interactive CAPTCHA widget with 450ms solving spinner.
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import styles from "../styles/blog-captcha-box.module.css";

interface BlogCaptchaBoxProps {
  readonly disabled: boolean;
  readonly onTokenChange: (token: string) => void;
}

export function BlogCaptchaBox({ disabled, onTokenChange }: Readonly<BlogCaptchaBoxProps>) {
  const [state, setState] = useState<"idle" | "solving" | "verified">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  const handleToggle = () => {
    if (disabled || state === "solving") return;
    if (state === "verified") { setState("idle"); onTokenChange(""); return; }
    setState("solving");
    timerRef.current = window.setTimeout(() => { setState("verified"); onTokenChange("verified-studio-token"); }, 450);
  };

  return (
    <div className={styles.box}>
      <button type="button" onClick={handleToggle} disabled={disabled} aria-pressed={state === "verified"} className={styles.trigger}>
        <span className={`${styles.check} ${state === "verified" ? styles.checkVerified : ""}`.trim()}>
          {state === "solving" && <span className={styles.spinner} aria-hidden="true" />}
          {state === "verified" && <Check size={14} strokeWidth={2.6} aria-hidden="true" />}
        </span>
        <span>{state === "verified" ? "Verified" : "I'm not a robot"}</span>
      </button>
      <img src="/assets/contact-us/recaptcha-icon.svg" alt="" width={36} height={36} className={styles.icon} />
    </div>
  );
}
