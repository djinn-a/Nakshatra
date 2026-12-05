// Single responsibility: Discriminated-union ContactCard (person, info, links) with Lucide icons.
import { Briefcase, Handshake, Newspaper, Send } from "lucide-react";
import Link from "next/link";
import type { DirectoryCardItem, DirectoryIconKey } from "../constants/inquiry-types";
import styles from "../styles/inquiry-directory.module.css";

const CARD_ICONS: Record<DirectoryIconKey, typeof Briefcase> = {
  business: Briefcase, media: Newspaper, partnerships: Handshake, careers: Send,
};

export function DirectoryCard({ card }: Readonly<{ card: DirectoryCardItem }>) {
  const Icon = CARD_ICONS[card.icon];
  return (
    <div className={styles.dirCard}>
      <div className={styles.cardRow}>
        <Icon className={styles.cardIcon} aria-hidden="true" />
        <div className={styles.cardBody}>
          <h4 className={card.type === "links" ? styles.cardTitleLinks : styles.cardTitle}>{card.title}</h4>
          {card.type === "person" && (
            <>
              <div className={styles.cardMeta}>
                <p>{card.name}</p>
                <p>{card.role}</p>
                <p className={styles.cardEmailInline}>{card.email}</p>
              </div>
              <Link href="#" className={styles.ctaLink}>{card.ctaText} <span className={styles.arrow}>&rarr;</span></Link>
            </>
          )}
          {card.type === "info" && (
            <>
              <p className={styles.cardDesc}>{card.description}</p>
              <p className={styles.cardEmail}>{card.email}</p>
              <Link href="#" className={styles.ctaLink}>{card.ctaText} <span className={styles.arrow}>&rarr;</span></Link>
            </>
          )}
          {card.type === "links" && (
            <div className={styles.cardLinks}>
              {card.links.map((item) => (
                <Link key={item.text} href={item.href} className={styles.ctaLink}>{item.text} <span className={styles.arrow}>&rarr;</span></Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
