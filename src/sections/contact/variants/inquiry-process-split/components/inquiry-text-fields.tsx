"use client";
// Single responsibility: Stacked 1-column text inputs for Inquiry & Process Split form.
import type { ChangeEvent } from "react";
import { INQUIRY_FORM_FIELDS } from "../constants/inquiry-form-data";
import type { InquiryFormState } from "../constants/inquiry-types";
import styles from "../styles/inquiry-form.module.css";

interface InquiryTextFieldsProps {
  idPrefix: string;
  formData: InquiryFormState;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export function InquiryTextFields({
  idPrefix,
  formData,
  onChange,
}: Readonly<InquiryTextFieldsProps>) {
  return (
    <div className={styles.fields}>
      {INQUIRY_FORM_FIELDS.map((field) => {
        const inputId = `${idPrefix}-${field.name}`;
        return (
          <div key={field.name}>
            <label htmlFor={inputId} className={styles.label}>
              {field.label}
              {field.required && <span className={styles.req}>*</span>}
            </label>
            <input
              id={inputId}
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              onChange={onChange}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              className={styles.input}
            />
          </div>
        );
      })}
    </div>
  );
}
