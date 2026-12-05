"use client";
// Single responsibility: Inline newsletter form with focus-revealed compact CAPTCHA & live status.
import { useId } from "react";
import { useBlogSubscribe } from "../hooks/use-blog-subscribe";
import styles from "../styles/blog-subscribe-form.module.css";
import { BlogCaptchaBox } from "./blog-captcha-box";

interface BlogSubscribeFormProps {
  readonly placeholder: string;
  readonly buttonText: string;
}

export function BlogSubscribeForm({ placeholder, buttonText }: Readonly<BlogSubscribeFormProps>) {
  const inputId = useId();
  const { status, message, showCaptcha, captchaResetKey, revealCaptcha, handleEmailChange, handleCaptchaChange, handleSubmit } = useBlogSubscribe();
  const isDisabled = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.row}>
        <div className={styles.inputWrap}>
          <label htmlFor={inputId} className={styles.srOnly}>{placeholder}</label>
          <input
            id={inputId}
            name="email"
            type="email"
            placeholder={placeholder}
            disabled={isDisabled}
            onFocus={revealCaptcha}
            onChange={handleEmailChange}
            className={styles.input}
          />
        </div>
        <button type="submit" disabled={isDisabled} className={styles.button}>
          {status === "submitting" ? "..." : buttonText}
        </button>
      </div>
      {showCaptcha && <BlogCaptchaBox key={captchaResetKey} disabled={isDisabled} onTokenChange={handleCaptchaChange} />}
      {message && status !== "idle" && (
        <div role="status" aria-live="polite" className={status === "success" ? styles.statusSuccess : styles.statusError}>
          {message}
        </div>
      )}
    </form>
  );
}
