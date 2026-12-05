"use client";

import { useId, useState, type FormEvent } from "react";
import styles from "../styles/footer-subscribe.module.css";

interface FooterSubscribeProps {
  heading: string;
  placeholder: string;
  buttonText: string;
}

export function FooterSubscribe({ heading, placeholder, buttonText }: FooterSubscribeProps) {
  const inputId = useId();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("success");
    setMessage("Subscribed successfully.");
    e.currentTarget.reset();
  };

  return (
    <div className={styles.subscribe}>
      <h3 className={styles.heading}>{heading}</h3>
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className={styles.row}>
          <div className={styles.inputWrap}>
            <label htmlFor={inputId} className="sr-only">{placeholder}</label>
            <input id={inputId} name="email" type="email" placeholder={placeholder} className={styles.input} />
          </div>
          <button type="submit" className={styles.button}>{buttonText}</button>
        </div>
        {message && status !== "idle" ? (
          <p role="status" aria-live="polite" className={status === "success" ? styles.statusOk : styles.statusErr}>
            {message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
