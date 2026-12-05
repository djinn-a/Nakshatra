// Single responsibility: Coordinate-locked pebble contact info card (Light WebP & Dark SVG).
import { Mail, Phone } from "lucide-react";
import { SOCIAL_LINKS } from "../constants/split-pebble-data";
import styles from "../styles/pebble-info-card.module.css";
import { DarkMobilePebbleBg } from "./dark-mobile-pebble-bg";
import { SocialSvgIcon } from "./social-icons";

interface PebbleInfoCardProps {
  logoSrc: string; slogan: string; phone: string; phoneHref: string;
  email: string; emailHref: string; mobileBgSrc: string; isDark: boolean;
}

export function PebbleInfoCard(props: Readonly<PebbleInfoCardProps>) {
  const items = [
    { id: "phone", href: props.phoneHref, label: `Call us at ${props.phone}`, Icon: Phone, text: props.phone },
    { id: "email", href: props.emailHref, label: `Email us at ${props.email}`, Icon: Mail, text: props.email },
  ];

  return (
    <div className={styles.card}>
      <div className={styles.mobilePebbleBg} aria-hidden="true">
        {props.isDark ? <DarkMobilePebbleBg /> : <img src={props.mobileBgSrc} alt="" width={390} height={1109} className={styles.mobilePebbleImg} />}
      </div>
      <div className={styles.content}>
        <div className={styles.brandBlock}>
          <div className={styles.logoWrap}><img src={props.logoSrc} alt="NakshatraStudio Logo" className={styles.logo} /></div>
          <p className={styles.sloganDesktop}>{props.slogan}</p>
          <p className={styles.sloganMobile}>{props.slogan}</p>
        </div>
        <div className={styles.detailsWrap}>
          <div className={styles.linksList}>
            {items.map(({ id, href, label, Icon, text }) => (
              <a key={id} href={href} className={styles.contactLink} aria-label={label}>
                <span className={styles.iconBox}><Icon size={18} aria-hidden="true" /></span>
                <span className={styles.linkText}>{text}</span>
              </a>
            ))}
          </div>
          <div className={styles.socials}>
            {SOCIAL_LINKS.map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={styles.socialBtn}>
                <SocialSvgIcon platform={s.id} className={styles.socialIcon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
