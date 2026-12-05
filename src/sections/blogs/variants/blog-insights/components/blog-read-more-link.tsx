// Single responsibility: Directional Read More link with hover arrow glide for BlogCard.
import styles from "../styles/blog-card-actions.module.css";

interface Props {
  readonly href: string;
  readonly label: string;
}

export function BlogReadMoreLink({ href, label }: Props) {
  return (
    <a href={href} className={styles.ctaLink}>
      <span>{label}</span>
      <svg viewBox="0 0 30 30" fill="none" className={styles.ctaArrow} aria-hidden="true">
        <path
          d="M5 15H25M16.25 23.75L25 15L16.25 6.25"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
