// Single responsibility: Interactive UI-only CAPTCHA checkbox with spinner & emblem.
"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import styles from "../styles/form-controls.module.css";

interface MockCaptchaWidgetProps {
  iconSrc: string;
}

export function MockCaptchaWidget({ iconSrc }: Readonly<MockCaptchaWidgetProps>) {
  const [status, setStatus] = useState<"idle" | "solving" | "verified">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  function handleToggle() {
    if (status === "solving") return;
    if (status === "verified") {
      setStatus("idle");
      return;
    }
    setStatus("solving");
    timerRef.current = window.setTimeout(() => setStatus("verified"), 450);
  }

  return (
    <div className={styles.captchaBox}>
      <button type="button" onClick={handleToggle} className={styles.captchaTrigger} aria-pressed={status === "verified"}>
        <span className={`${styles.checkBox} ${status === "verified" ? styles.checkVerified : ""}`.trim()}>
          {status === "solving" && <span className={styles.spinner} aria-hidden="true" />}
          {status === "verified" && <Check size={16} strokeWidth={2.5} aria-hidden="true" />}
        </span>
        <span>{status === "verified" ? "Verified" : "I'm not a robot"}</span>
      </button>
      <img src={iconSrc} alt="" width={36} height={36} className={styles.captchaIcon} />
    </div>
  );
}

