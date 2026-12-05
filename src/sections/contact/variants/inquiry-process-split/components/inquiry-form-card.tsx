"use client";
// Single responsibility: Left 5/12 soft-gradient inquiry form card with demo submit handler.
import { type ChangeEvent, type FormEvent, useId, useState } from "react";
import { INITIAL_FORM_STATE, type resolveInquiryFormCopy } from "../constants/inquiry-form-data";
import ctrl from "../styles/inquiry-controls.module.css";
import styles from "../styles/inquiry-form.module.css";
import { ConsentCheckboxes } from "./consent-checkboxes";
import { InquiryTextFields } from "./inquiry-text-fields";
import { InterestPills } from "./interest-pills";

interface InquiryFormCardProps {
  copy: ReturnType<typeof resolveInquiryFormCopy>;
  onSubmitSuccess: () => void;
}

export function InquiryFormCard({ copy, onSubmitSuccess }: Readonly<InquiryFormCardProps>) {
  const idPrefix = useId();
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const next = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: next }));
  };
  const toggleInterest = (item: string) =>
    setSelectedInterests((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); onSubmitSuccess(); };

  return (
    <div className={styles.card}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <InquiryTextFields idPrefix={idPrefix} formData={formData} onChange={handleChange} />
        <InterestPills title={copy.interestTitle} selected={selectedInterests} onToggle={toggleInterest} />
        <div className={styles.blockPad}>
          <label htmlFor={`${idPrefix}-details`} className={styles.reqLabel}>{copy.requirementLabel} <span className={styles.req}>*</span></label>
          <textarea id={`${idPrefix}-details`} name="helpDetails" value={formData.helpDetails} onChange={handleChange} placeholder={copy.requirementPlaceholder} rows={4} maxLength={5000} className={styles.textarea} />
        </div>
        <ConsentCheckboxes idPrefix={idPrefix} introCall={formData.introCall} privacy={formData.privacy} introCallLabel={copy.introCallLabel} privacyPart1={copy.privacyPart1} privacyLink={copy.privacyLink} privacyPart2={copy.privacyPart2} onChange={handleChange} />
        <div className={ctrl.actions}>
          <button type="submit" className={ctrl.btnPrimary}>{copy.submitLabel}</button>
          <button type="button" onClick={onSubmitSuccess} className={ctrl.btnSecondary}>{copy.scheduleLabel}</button>
        </div>
      </form>
    </div>
  );
}
