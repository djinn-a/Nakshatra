// Single responsibility: Interactive UI-only Standalone Contact Form card body & instant toast.
"use client";

import { useState, type FormEvent } from "react";
import formStyles from "../styles/form-controls.module.css";
import styles from "../styles/standalone-form.module.css";
import { FormFieldsGrid } from "./form-fields-grid";
import { MockCaptchaWidget } from "./mock-captcha-widget";
import { SlingshotSubmitButton } from "./slingshot-submit-button";

interface StandaloneFormBodyProps {
  heading: string;
  submitButtonText: string;
  ctaIconSrc: string;
  captchaIconSrc: string;
}

export function StandaloneFormBody(props: Readonly<StandaloneFormBodyProps>) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <div className={styles.stack}>
      <h2 className={styles.heading}>{props.heading}</h2>
      {submitted && (
        <div role="status" aria-live="polite" className={formStyles.toast}>
          <span>Thank you! Your message has been sent.</span>
          <button type="button" onClick={() => setSubmitted(false)} className={formStyles.toastDismiss}>
            Dismiss
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit} className={styles.stack} noValidate>
        <FormFieldsGrid />
        <MockCaptchaWidget iconSrc={props.captchaIconSrc} />
        <div className={styles.submitRow}>
          <SlingshotSubmitButton label={props.submitButtonText} iconSrc={props.ctaIconSrc} />
        </div>
      </form>
    </div>
  );
}
