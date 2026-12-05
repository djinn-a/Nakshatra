"use client";
// Single responsibility: Intro Call & Privacy Policy consent checkboxes with divider.
import Link from "next/link";
import type { ChangeEvent } from "react";
import styles from "../styles/inquiry-controls.module.css";

interface ConsentCheckboxesProps {
  idPrefix: string;
  introCall: boolean;
  privacy: boolean;
  introCallLabel: string;
  privacyPart1: string;
  privacyLink: string;
  privacyPart2: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export function ConsentCheckboxes({
  idPrefix, introCall, privacy, introCallLabel,
  privacyPart1, privacyLink, privacyPart2, onChange,
}: Readonly<ConsentCheckboxesProps>) {
  const introId = `${idPrefix}-intro-call`;
  const privacyId = `${idPrefix}-privacy`;
  return (
    <div className={styles.checks}>
      <div className={styles.checkRow}>
        <input id={introId} type="checkbox" name="introCall" checked={introCall} onChange={onChange} className={styles.checkbox} />
        <label htmlFor={introId} className={styles.checkLabel}>{introCallLabel}</label>
      </div>
      <hr className={styles.hr} />
      <div className={styles.checkRow}>
        <input id={privacyId} type="checkbox" name="privacy" checked={privacy} onChange={onChange} className={styles.checkbox} />
        <label htmlFor={privacyId} className={styles.privacyLabel}>
          {privacyPart1}
          <Link href="/privacy" className={styles.privacyLink}>{privacyLink}</Link>
          {privacyPart2}
        </label>
      </div>
    </div>
  );
}
