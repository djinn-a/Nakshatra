// Single responsibility: Centered flanking-line eyebrow for GranuleWhyUs.
import shell from "../styles/granule-why-shell.module.css";

interface Props {
  readonly text: string;
}

export function GranuleWhyEyebrow({ text }: Readonly<Props>) {
  return (
    <div className={shell.eyebrowRow}>
      <span className={shell.eyebrowLine} aria-hidden="true" />
      <span className={shell.eyebrowText}>{text}</span>
      <span className={shell.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
