// Single responsibility: Primary CTA link with dual-arrow fly-out/fly-in hover animation.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "../styles/arrow-cta.module.css";

interface AnimatedCtaLinkProps {
  label: string;
  href: string;
}

export function AnimatedCtaLink({ label, href }: Readonly<AnimatedCtaLinkProps>) {
  return (
    <Link href={href} className={styles.btn}>
      <span className={styles.inner}>
        <span className={styles.textAnim}>
          <span className={styles.arrowLeft} aria-hidden="true">
            <ArrowRight size={16} />
          </span>
          {label}
        </span>
        <span className={styles.arrowRight} aria-hidden="true">
          <ArrowRight size={16} />
        </span>
      </span>
    </Link>
  );
}
