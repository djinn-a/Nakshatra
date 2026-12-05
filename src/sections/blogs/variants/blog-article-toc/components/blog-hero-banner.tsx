// Single responsibility: Soft-gradient hero header card, responsive banner image & justified intro.
import type { BlogTocMediaImage } from "../constants/blog-toc-types";
import heroStyles from "../styles/blog-hero.module.css";
import mediaStyles from "../styles/blog-hero-media.module.css";
import { MultilineText } from "./multiline-text";

interface BlogHeroBannerProps {
  category: string;
  publishDate: string;
  articleTitle: string;
  bannerImage: BlogTocMediaImage;
  introText: string;
}

export function BlogHeroBanner({
  category,
  publishDate,
  articleTitle,
  bannerImage,
  introText,
}: Readonly<BlogHeroBannerProps>) {
  return (
    <div className={heroStyles.heroStack}>
      <div className={heroStyles.headerGroup}>
        <header className={heroStyles.headerCard}>
          <span className={heroStyles.badge}>{category}</span>
          <time className={heroStyles.date}>{publishDate}</time>
          <h1 className={heroStyles.title}>
            <MultilineText text={articleTitle} />
          </h1>
        </header>

        <div className={mediaStyles.bannerWrap}>
          <div className={mediaStyles.bannerFrame}>
            <img src={bannerImage.url} alt={bannerImage.alt} className={mediaStyles.bannerImg} />
          </div>
        </div>
      </div>

      <p className={mediaStyles.intro}>
        <MultilineText text={introText} />
      </p>
    </div>
  );
}
