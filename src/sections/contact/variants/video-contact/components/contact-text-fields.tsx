// Single responsibility: Renders accessible Full name, Phone (optional), and Email inputs with autofill hints.

import styles from "../styles/contact-form.module.css";

interface ContactTextFieldsProps {
  readonly idPrefix: string;
}

export function ContactTextFields({ idPrefix }: ContactTextFieldsProps) {
  const inputCls = `${styles.glassInput} h-10 sm:h-12 w-full rounded-[6px] border border-white/25 px-3 sm:px-3.5 font-[family-name:var(--font-dm-sans)] text-sm sm:text-base text-white placeholder:text-white/75`;
  const labelCls = "font-[family-name:var(--font-dm-sans)] text-xs sm:text-sm font-normal leading-4 sm:leading-5 text-white/95";

  return (
    <>
      <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        <div className="flex flex-col items-start gap-1 text-left sm:gap-1.5">
          <label htmlFor={`${idPrefix}-name`} className={labelCls}>Full name</label>
          <input
            id={`${idPrefix}-name`} name="name" type="text" required minLength={2} maxLength={80}
            autoComplete="name" enterKeyHint="next" placeholder="Enter your full name"
            aria-invalid="false" data-error={`${idPrefix}-name-err`} className={inputCls}
          />
          <p id={`${idPrefix}-name-err`} className={styles.errorMsg}>Error: Enter your full name.</p>
        </div>
        <div className="flex flex-col items-start gap-1 text-left sm:gap-1.5">
          <label htmlFor={`${idPrefix}-phone`} className={labelCls}>Phone (optional)</label>
          <input
            id={`${idPrefix}-phone`} name="phone" type="tel" inputMode="tel" maxLength={24}
            autoComplete="tel" enterKeyHint="next" placeholder="Enter your phone number"
            aria-invalid="false" className={inputCls}
          />
        </div>
      </div>
      <div className="flex w-full flex-col items-start gap-1 text-left sm:gap-1.5">
        <label htmlFor={`${idPrefix}-email`} className={labelCls}>Email</label>
        <input
          id={`${idPrefix}-email`} name="email" type="email" required maxLength={120}
          autoComplete="email" autoCorrect="off" autoCapitalize="none" spellCheck={false}
          enterKeyHint="next" placeholder="Enter your email address"
          aria-invalid="false" data-error={`${idPrefix}-email-err`} className={inputCls}
        />
        <p id={`${idPrefix}-email-err`} className={styles.errorMsg}>Error: Enter a valid email address.</p>
      </div>
    </>
  );
}
