// Single responsibility: Render labeled items, custom-dot bullets, closing copy & H3 subsections.
import type { BlogTocBlock } from "../constants/blog-toc-types";
import styles from "../styles/blog-content.module.css";
import { MultilineText } from "./multiline-text";

export function BlogBlockLists({ block }: Readonly<{ block: BlogTocBlock }>) {
  return (
    <>
      {block.labeledItems && block.labeledItems.length > 0 && (
        <div className={styles.stackList}>
          {block.labeledItems.map((item) => (
            <p key={item.id} className={styles.labeledLine}>
              <span className={styles.labeledKey}>{item.label} </span>
              <MultilineText text={item.description} />
            </p>
          ))}
        </div>
      )}

      {block.bulletItems && block.bulletItems.length > 0 && (
        <ul className={styles.bulletList}>
          {block.bulletItems.map((bullet, idx) => (
            <li key={`${idx}-${bullet.slice(0, 18)}`} className={styles.bulletItem}>
              <span className={styles.bulletDotWrap} aria-hidden="true"><span className={styles.bulletDot} /></span>
              <span className={styles.bulletText}><MultilineText text={bullet} /></span>
            </li>
          ))}
        </ul>
      )}

      {block.closingBoldText && <p className={styles.boldLead}><MultilineText text={block.closingBoldText} /></p>}
      {block.closingParagraphs?.map((text, idx) => (
        <p key={`close-${idx}`} className={styles.paragraph}><MultilineText text={text} /></p>
      ))}

      {block.subSections?.map((sub) => (
        <div key={sub.id} className={styles.subSection}>
          <h3 className={styles.h3}>{sub.subHeading}</h3>
          {sub.paragraphs.map((text, idx) => (
            <p key={`${sub.id}-p-${idx}`} className={styles.paragraph}><MultilineText text={text} /></p>
          ))}
        </div>
      ))}
    </>
  );
}
