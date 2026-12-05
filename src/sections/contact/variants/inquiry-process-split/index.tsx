"use client";
// Single responsibility: Inquiry & Process Split contact section shell composing 5/12 form, 7/12 directory & modal.
import { useState } from "react";
import type { SectionRendererProps } from "@/types";
import type { ContactConfig } from "../../schema";
import { InquiryFormCard } from "./components/inquiry-form-card";
import { InquirySuccessModal } from "./components/inquiry-success-modal";
import { ProcessDirectoryColumn } from "./components/process-directory-column";
import { resolveInquiryFormCopy } from "./constants/inquiry-form-data";
import { resolveInquiryThemeVars } from "./constants/inquiry-theme";
import styles from "./styles/inquiry-layout.module.css";

export function InquiryProcessSplitContact({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<ContactConfig>>) {
  const [isSuccess, setIsSuccess] = useState(false);
  const copy = resolveInquiryFormCopy(config);
  const themeVars = resolveInquiryThemeVars(theme, surface);

  return (
    <section
      id="contact-inquiry"
      aria-label="Contact enquiry form and directory"
      style={themeVars}
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.split}>
          <div className={styles.formCol}>
            <InquiryFormCard copy={copy} onSubmitSuccess={() => setIsSuccess(true)} />
          </div>
          <div className={styles.infoCol}>
            <ProcessDirectoryColumn />
          </div>
        </div>
      </div>
      <InquirySuccessModal isOpen={isSuccess} onClose={() => setIsSuccess(false)} />
    </section>
  );
}
