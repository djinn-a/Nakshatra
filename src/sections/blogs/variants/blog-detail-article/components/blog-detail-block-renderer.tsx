// Single responsibility: Renders all 5 discriminated article content block types.
import type { BlogArticleContentBlock } from "../constants/blog-detail-types";
import listStyles from "../styles/blog-detail-lists.module.css";
import typoStyles from "../styles/blog-detail-typography.module.css";

interface BlogDetailBlockRendererProps {
  readonly block: BlogArticleContentBlock;
}

export function BlogDetailBlockRenderer({ block }: Readonly<BlogDetailBlockRendererProps>) {
  switch (block.type) {
    case "paragraph":
      return <p className={typoStyles.bodyText}>{block.text}</p>;
    case "rich-paragraph":
      return (
        <p className={typoStyles.bodyText}>
          {block.segments.map((seg, i) => (
            <span key={`${seg.text.slice(0, 16)}-${i}`} className={`${seg.tone === "primary" ? typoStyles.tonePrimary : typoStyles.toneSecondary} ${seg.bold ? typoStyles.bold : typoStyles.normal}`}>
              {seg.text}
            </span>
          ))}
        </p>
      );
    case "subheading":
      return <h3 className={typoStyles.subheading}>{block.text}</h3>;
    case "definition-list":
      return (
        <dl className={listStyles.defList}>
          {block.items.map((item) => (
            <div key={item.label} className={listStyles.defRow}>
              <dt className={listStyles.defTerm}>{item.label} </dt>
              <dd className={item.descriptionTone === "secondary" ? listStyles.defDescSecondary : listStyles.defDescPrimary}>{item.description}</dd>
            </div>
          ))}
        </dl>
      );
    case "bullet-list":
      return (
        <ul className={listStyles.bulletList}>
          {block.items.map((item) => (
            <li key={item} className={listStyles.bulletItem}>
              <span aria-hidden="true" className={listStyles.bulletDot} />
              <span className={listStyles.bulletText}>{item}</span>
            </li>
          ))}
        </ul>
      );
  }
}
