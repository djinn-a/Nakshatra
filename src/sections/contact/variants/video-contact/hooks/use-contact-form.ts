"use client";

// Single responsibility: Syncs post-interaction ARIA validation state and submits the contact form.

import { useState, type FocusEvent, type FormEvent } from "react";
import styles from "../styles/contact-form.module.css";

export type ContactFormStatus = "idle" | "submitting" | "sent" | "error";

function syncControlAria(el: HTMLInputElement | HTMLSelectElement): boolean {
  const valid = el.validity.valid;
  el.setAttribute("aria-invalid", valid ? "false" : "true");
  el.classList.toggle(styles.invalidFallback, !valid);
  const errId = el.dataset.error;
  if (errId) {
    if (!valid) el.setAttribute("aria-describedby", errId);
    else el.removeAttribute("aria-describedby");
  }
  return valid;
}

export function useContactForm(endpointUrl?: string) {
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const onFieldBlur = (e: FocusEvent<HTMLFormElement>) => {
    const t = e.target;
    if ((t instanceof HTMLInputElement || t instanceof HTMLSelectElement) && t.value.length > 0) syncControlAria(t);
  };
  const onFieldInput = (e: FormEvent<HTMLFormElement>) => {
    const t = e.target;
    if ((t instanceof HTMLInputElement || t instanceof HTMLSelectElement) && t.getAttribute("aria-invalid") === "true") syncControlAria(t);
  };
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const controls = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input[required], input[type='email']"));
    const invalid = controls.filter((c) => !syncControlAria(c));
    if (invalid[0]) { invalid[0].focus(); return; }
    const fd = new FormData(form);
    if (String(fd.get("company_website") ?? "").length > 0) { setStatus("sent"); return; }
    setStatus("submitting");
    try {
      const target = endpointUrl?.trim();
      const payload = { name: String(fd.get("name") ?? "").trim(), email: String(fd.get("email") ?? "").trim(), phone: String(fd.get("phone") ?? "").trim(), intent: String(fd.get("intent") ?? "Buy a home") };
      const ok = target ? (await fetch(target, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })).ok : await new Promise<boolean>((r) => setTimeout(() => r(true), 260));
      if (ok) { form.reset(); setStatus("sent"); } else setStatus("error");
    } catch { setStatus("error"); }
  };
  return { status, onFieldBlur, onFieldInput, onSubmit };
}
