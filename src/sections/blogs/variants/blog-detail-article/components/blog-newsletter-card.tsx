// Single responsibility: Mid-article inline newsletter card with split responsive layout.
import type { BlogNewsletterBannerData } from "../constants/blog-detail-types";
import styles from "../styles/blog-newsletter-card.module.css";
import { BlogSubscribeForm } from "./blog-subscribe-form";

interface BlogNewsletterCardProps {
  readonly banner: BlogNewsletterBannerData;
}

export function BlogNewsletterCard({ banner }: Readonly<BlogNewsletterCardProps>) {
  return (
    <aside aria-label={banner.heading} className={styles.card}>
      <div className={styles.copyCol}>
        <h2 className={styles.heading}>{banner.heading}</h2>
        <p className={styles.description}>{banner.description}</p>
      </div>
      <div className={styles.formCol}>
        <BlogSubscribeForm placeholder={banner.emailPlaceholder} buttonText={banner.buttonText} />
        <p className={styles.disclaimer}>{banner.disclaimer}</p>
      </div>
    </aside>
  );
}
