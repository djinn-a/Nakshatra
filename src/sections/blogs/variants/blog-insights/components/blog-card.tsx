// Single responsibility: Responsive editorial article card for BlogInsights.
import type { BlogArticleItemData } from "../../../schema";
import { BlogCardMeta } from "./blog-card-meta";
import { BlogReadMoreLink } from "./blog-read-more-link";
import actionStyles from "../styles/blog-card-actions.module.css";
import styles from "../styles/blog-card.module.css";

interface Props {
  readonly article: BlogArticleItemData;
  readonly indexLabel: string;
}

export function BlogCard({ article, indexLabel }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.leftCluster}>
        <span className={styles.index}>{indexLabel}</span>
        <div className={styles.thumbWrap}>
          <img src={article.imageSrc} alt={article.imageAlt} className={styles.thumbImg} loading="lazy" />
        </div>
      </div>

      <div className={styles.rightCluster}>
        <div className={styles.copyCol}>
          <span className={styles.category}>{article.categoryLabel}</span>
          <div className={styles.textStack}>
            <h3 className={styles.title}>{article.title}</h3>
            <p className={styles.desc}>{article.description}</p>
          </div>
        </div>

        <div className={actionStyles.actionsCol}>
          <BlogCardMeta readTime={article.readTime} publishedDate={article.publishedDate} />
          <BlogReadMoreLink href={article.href} label={article.ctaLabel} />
        </div>
      </div>
    </article>
  );
}
