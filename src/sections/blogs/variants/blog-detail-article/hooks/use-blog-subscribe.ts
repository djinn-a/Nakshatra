"use client";
// Single responsibility: Client-side newsletter subscription state, validation & CAPTCHA flow.
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

export type SubscribeStatus = "idle" | "submitting" | "success" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useBlogSubscribe() {
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaResetKey, setCaptchaResetKey] = useState(0);
  const [status, setStatus] = useState<SubscribeStatus>("idle");
  const [message, setMessage] = useState("");
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.trim().length > 0) setShowCaptcha(true);
    if (status !== "idle") { setStatus("idle"); setMessage(""); }
  };

  const handleCaptchaChange = (token: string) => {
    setCaptchaToken(token);
    if (token && status === "error") { setStatus("idle"); setMessage(""); }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!EMAIL_RE.test(email)) { setStatus("error"); setMessage("Please enter a valid work email address."); return; }
    if (!captchaToken) { setShowCaptcha(true); setStatus("error"); setMessage("Please check 'I'm not a robot' below to subscribe."); return; }
    setStatus("submitting");
    setMessage("");
    timerRef.current = window.setTimeout(() => {
      setStatus("success");
      setMessage("Subscribed! Engineering insights are on their way.");
      setCaptchaToken("");
      setCaptchaResetKey((k) => k + 1);
      setShowCaptcha(false);
      form.reset();
    }, 400);
  };

  return { status, message, showCaptcha, captchaResetKey, revealCaptcha: () => setShowCaptcha(true), handleEmailChange, handleCaptchaChange, handleSubmit };
}
