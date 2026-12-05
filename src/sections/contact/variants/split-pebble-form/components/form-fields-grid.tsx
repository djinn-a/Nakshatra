// Single responsibility: 2x2 responsive contact field grid + message textarea with 0/200 word counter.
"use client";

import { useId, useState } from "react";
import { MESSAGE_FIELD, TOP_CONTACT_FIELDS } from "../constants/split-pebble-data";
import styles from "../styles/form-controls.module.css";

const MAX_WORDS = 200;

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function FormFieldsGrid() {
  const prefix = useId();
  const [message, setMessage] = useState("");
  const words = countWords(message);

  return (
    <>
      <div className={styles.grid}>
        {TOP_CONTACT_FIELDS.map((field) => {
          const fieldId = `${prefix}-${field.name}`;
          return (
            <div key={field.name} className={styles.field}>
              <label htmlFor={fieldId} className={styles.label}>
                {field.label}
                {field.required && <span className={styles.asterisk} aria-hidden="true">*</span>}
              </label>
              <input id={fieldId} name={field.name} type={field.type} placeholder={field.placeholder} className={styles.input} />
            </div>
          );
        })}
      </div>
      <div className={styles.field}>
        <label htmlFor={`${prefix}-${MESSAGE_FIELD.name}`} className={styles.label}>{MESSAGE_FIELD.label}</label>
        <textarea
          id={`${prefix}-${MESSAGE_FIELD.name}`} name={MESSAGE_FIELD.name} rows={4}
          value={message} onChange={(e) => setMessage(e.target.value)}
          placeholder={MESSAGE_FIELD.placeholder} className={`${styles.input} ${styles.textarea}`}
        />
        <span aria-live="polite" className={styles.wordCount}>{words}/{MAX_WORDS} words</span>
      </div>
    </>
  );
}
