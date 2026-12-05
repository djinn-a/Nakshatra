// Single responsibility: 2-column soft-gradient inline newsletter card with accessible validation.
"use client";

import { useId } from "react";
import { CheckCircle2 } from "lucide-react";
import type { BlogTocNewsletterData } from "../constants/blog-toc-types";
import { useInlineNewsletter } from "../hooks/use-inline-newsletter";
import styles from "../styles/blog-newsletter.module.css";

export function BlogInlineNewsletter({ callout }: Readonly<{ callout: BlogTocNewsletterData }>) {
  const errorId = `${useId()}-email-error`;
  const { email, emailError, submitted, onEmailChange, handleSubmit } = useInlineNewsletter();

  return (
    <div className={styles.card}>
      <div className={styles.col}>
        <h3 className={styles.title}>{callout.title}</h3>
        <p className={styles.desc}>{callout.description}</p>
      </div>
      <div className={styles.col}>
        {submitted ? (
          <div role="status" className={styles.successBox}>
            <CheckCircle2 className={styles.successIcon} aria-hidden="true" />
            <span>{callout.consentText}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            <div className={styles.inputRow}>
              <input
                type="email"
                name="email"
                autoComplete="email"
                aria-label={callout.placeholder}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? errorId : undefined}
                placeholder={callout.placeholder}
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                className={`${styles.input} ${emailError ? styles.inputError : ""}`}
              />
              <button type="submit" className={styles.submitBtn}>{callout.buttonText}</button>
            </div>
            {emailError && <p id={errorId} className={styles.errorText}>{emailError}</p>}
            <p className={styles.consent}>{callout.consentText}</p>
          </form>
        )}
      </div>
    </div>
  );
}
