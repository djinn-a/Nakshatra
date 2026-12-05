// Single responsibility: Structured article block item with H2, body, table & inline callouts.
import type { BlogTocBlock } from "../constants/blog-toc-types";
import styles from "../styles/blog-content.module.css";
import { BlogBlockLists } from "./blog-block-lists";
import { BlogComparisonTable } from "./blog-comparison-table";
import { BlogInlineMediaCallout } from "./blog-inline-media-callout";
import { BlogInlineNewsletter } from "./blog-inline-newsletter";
import { MultilineText } from "./multiline-text";

interface BlogContentBlockProps {
  sectionId: string;
  block: BlogTocBlock;
}

export function BlogContentBlock({ sectionId, block }: Readonly<BlogContentBlockProps>) {
  return (
    <div className={styles.blockWrap}>
      <article id={sectionId} className={styles.article}>
        <h2 className={styles.h2}>
          <MultilineText text={block.heading} />
        </h2>

        {block.leadBoldText && (
          <p className={styles.boldLead}>
            <MultilineText text={block.leadBoldText} />
          </p>
        )}

        {block.paragraphs?.map((paragraph, idx) => (
          <p key={`${block.id}-p-${idx}`} className={styles.paragraph}>
            <MultilineText text={paragraph} />
          </p>
        ))}

        <BlogBlockLists block={block} />

        {block.table && block.table.rows.length > 0 && (
          <div className={styles.tableSlot}>
            <BlogComparisonTable table={block.table} />
          </div>
        )}
      </article>

      {block.newsletterCallout && <BlogInlineNewsletter callout={block.newsletterCallout} />}
      {block.mediaCallout && <BlogInlineMediaCallout callout={block.mediaCallout} />}
    </div>
  );
}
