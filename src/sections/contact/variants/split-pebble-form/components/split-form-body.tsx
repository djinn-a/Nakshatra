// Single responsibility: Interactive UI-only Split Pebble Contact form body & instant toast.
"use client";

import { useState, type FormEvent } from "react";
import styles from "../styles/form-controls.module.css";
import { FormFieldsGrid } from "./form-fields-grid";
import { MockCaptchaWidget } from "./mock-captcha-widget";
import { SlingshotSubmitButton } from "./slingshot-submit-button";

interface SplitFormBodyProps {
  heading: string;
  submitButtonText: string;
  ctaIconSrc: string;
  captchaIconSrc: string;
}

export function SplitFormBody(props: Readonly<SplitFormBodyProps>) {
  const [submitted, setSubmitted] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setResetKey((k) => k + 1);
    e.currentTarget.reset();
  }

  return (
    <div className={styles.stack}>
      <h2 className={styles.heading}>{props.heading}</h2>
      {submitted && (
        <div role="status" aria-live="polite" className={styles.toast}>
          <span>Thank you! Your message has been sent.</span>
          <button type="button" onClick={() => setSubmitted(false)} className={styles.toastDismiss}>
            Dismiss
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit} className={styles.stack} noValidate>
        <FormFieldsGrid key={resetKey} />
        <MockCaptchaWidget iconSrc={props.captchaIconSrc} />
        <div className={styles.submitRow}>
          <SlingshotSubmitButton label={props.submitButtonText} iconSrc={props.ctaIconSrc} />
        </div>
      </form>
    </div>
  );
}
