"use client";
// Single responsibility: Post-submit SuccessModal overlay with backdrop/Escape close & CTAs.
import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import styles from "../styles/inquiry-modal.module.css";

interface InquirySuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InquirySuccessModal({ isOpen, onClose }: Readonly<InquirySuccessModalProps>) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry confirmation"
      className={styles.backdrop}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className={styles.panel}>
        <div className={styles.badge}>
          <Check className={styles.checkIcon} strokeWidth={3.5} aria-hidden="true" />
        </div>
        <h2 className={styles.title}>Thank you — we have received your enquiry</h2>
        <p className={styles.subtitle}>
          We will be in touch soon. A copy of your request has been sent to your email.
        </p>
        <div className={styles.ctaRow}>
          <Link href="/solutions" onClick={onClose} className={styles.ctaPrimary}>
            Explore Solutions <span className={styles.arrow}>&rarr;</span>
          </Link>
          <Link href="/insights" onClick={onClose} className={styles.ctaSecondary}>
            View Insights <span className={styles.arrow}>&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
