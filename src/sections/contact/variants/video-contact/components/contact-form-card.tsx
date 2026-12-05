"use client";

// Single responsibility: Renders the frosted-glass contact form card with ARIA validation and honeypot protection.

import { useId } from "react";
import { CONTACT_FORM_MESSAGES } from "../constants/contact-data";
import { useContactForm } from "../hooks/use-contact-form";
import styles from "../styles/contact-form.module.css";
import { ContactTextFields } from "./contact-text-fields";
import { GoldSubmitButton } from "./gold-submit-button";
import { IntentDropdown } from "./intent-dropdown";

interface ContactFormCardProps {
  readonly formTitle: string;
  readonly submitLabel: string;
  readonly endpointUrl?: string;
}

export function ContactFormCard({ formTitle, submitLabel, endpointUrl }: ContactFormCardProps) {
  const uid = useId();
  const headingId = `${uid}-heading`;
  const { status, onFieldBlur, onFieldInput, onSubmit } = useContactForm(endpointUrl);

  return (
    <div className={`${styles.frostedCard} relative flex w-full max-w-[460px] flex-col items-start gap-3 px-4 py-5 text-left transition-colors duration-300 sm:gap-5 sm:p-6 lg:p-8`}>
      <h3 id={headingId} className="font-[family-name:var(--font-playfair)] text-xl font-semibold leading-7 text-white sm:text-2xl sm:leading-8">
        {formTitle}
      </h3>
      <form
        method="POST" action="#aperture-contact" aria-labelledby={headingId} noValidate
        onBlur={onFieldBlur} onInput={onFieldInput} onSubmit={onSubmit}
        className="flex w-full flex-col items-start gap-2.5 sm:gap-3.5"
      >
        <input type="text" name="company_website" tabIndex={-1} aria-hidden="true" autoComplete="off" className={styles.visuallyHidden} />
        <ContactTextFields idPrefix={uid} />
        <IntentDropdown idPrefix={uid} />
        <div className="w-full pt-1">
          <GoldSubmitButton disabled={status === "submitting"}>
            {status === "submitting" ? CONTACT_FORM_MESSAGES.submittingLabel : submitLabel}
          </GoldSubmitButton>
        </div>
        <p role="status" aria-live="polite" className={status === "sent" || status === "error" ? "font-[family-name:var(--font-dm-sans)] text-xs text-stone-100 sm:text-sm" : styles.visuallyHidden}>
          {status === "sent" ? CONTACT_FORM_MESSAGES.sentMessage : status === "error" ? CONTACT_FORM_MESSAGES.errorMessage : ""}
        </p>
      </form>
    </div>
  );
}
