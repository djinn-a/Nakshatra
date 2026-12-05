// Single responsibility: 2x2 responsive contact field grid + full-width message textarea.
"use client";

import { useId } from "react";
import { MESSAGE_FIELD, TOP_CONTACT_FIELDS } from "../constants/standalone-form-data";
import styles from "../styles/form-controls.module.css";

export function FormFieldsGrid() {
  const prefix = useId();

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
              <input
                id={fieldId}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                className={styles.input}
              />
            </div>
          );
        })}
      </div>
      <div className={styles.field}>
        <label htmlFor={`${prefix}-${MESSAGE_FIELD.name}`} className={styles.label}>
          {MESSAGE_FIELD.label}
        </label>
        <textarea
          id={`${prefix}-${MESSAGE_FIELD.name}`}
          name={MESSAGE_FIELD.name}
          rows={4}
          placeholder={MESSAGE_FIELD.placeholder}
          className={`${styles.input} ${styles.textarea}`}
        />
      </div>
    </>
  );
}

