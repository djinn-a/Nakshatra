// Single responsibility: Article header combining Breadcrumb and responsive H1 title.
import type { BlogBreadcrumbItem } from "../constants/blog-detail-types";
import styles from "../styles/blog-detail-typography.module.css";
import { BlogBreadcrumb } from "./blog-breadcrumb";

interface BlogDetailHeaderProps {
  readonly breadcrumbItems: readonly BlogBreadcrumbItem[];
  readonly title: string;
}

export function BlogDetailHeader({ breadcrumbItems, title }: Readonly<BlogDetailHeaderProps>) {
  return (
    <header className={styles.header}>
      <BlogBreadcrumb items={breadcrumbItems} />
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}
