"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { FLOATING_FOOTER_DATA } from "../data";
import styles from "../styles/footer-newsletter.module.css";

export function FooterNewsletter() {
  const emailId = useId();
  const errorId = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const content = FLOATING_FOOTER_DATA.newsletter;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) { setError("Please enter a valid work email."); return; }
    if (!consent) { setError("Please accept the privacy terms to continue."); return; }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.copy}>
        <h4 className={styles.heading}>{content.heading}</h4>
        <p className={styles.desc}>{content.description}</p>
      </div>
      {submitted ? (
        <p role="status" className={styles.success}>
          <CheckCircle2 className={styles.checkIcon} aria-hidden /> {content.successText}
        </p>
      ) : (
        <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Newsletter signup">
          <div className={styles.inputRow}>
            <input id={emailId} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={content.placeholder} aria-label={content.placeholder} aria-describedby={error ? errorId : undefined} className={styles.input} required />
            <button type="submit" className={styles.submitBtn}>{content.buttonText}</button>
          </div>
          <label className={styles.consent}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className={styles.checkbox} />
            <span>{content.consentText} <a href="#footer" className={styles.privacyLink}>{content.privacyLabel}</a>.</span>
          </label>
          {error ? <p id={errorId} role="alert" className={styles.error}>{error}</p> : null}
        </form>
      )}
    </div>
  );
}
