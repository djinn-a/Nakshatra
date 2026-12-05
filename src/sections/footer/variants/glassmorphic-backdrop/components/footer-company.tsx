import type { FooterLink } from "../../../schema";
import styles from "../styles/footer-blocks.module.css";

interface FooterCompanyProps {
  heading: string;
  links: FooterLink[];
}

export function FooterCompany({ heading, links }: FooterCompanyProps) {
  return (
    <div className={styles.company}>
      <h3 className={styles.colHeading}>{heading}</h3>
      <ul className={styles.companyList}>
        {links.map((link) => (
          <li key={`${link.label}-${link.href}`} className={styles.companyItem}>
            <a href={link.href} className={styles.companyLink}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
