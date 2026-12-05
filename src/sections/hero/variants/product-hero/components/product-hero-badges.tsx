// Single responsibility: Floating Help Chat & Client Served trust badges for Product Hero.
import type { ClientServedData, HelpChatData } from "../constants/product-hero.data";
import styles from "../styles/product-hero-media.module.css";
import { FloatingInfoCard } from "./floating-info-card";

interface ProductHeroBadgesProps {
  helpChat: HelpChatData;
  clientServed: ClientServedData;
}

export function ProductHeroBadges({ helpChat, clientServed }: Readonly<ProductHeroBadgesProps>) {
  return (
    <>
      <div className={styles.topBadge}>
        <div className={styles.badgeMobile}>
          <FloatingInfoCard variant="help-chat" name={helpChat.mobileName} message={helpChat.message} avatarSrc={helpChat.avatarSrc} />
        </div>
        <div className={styles.badgeDesktop}>
          <FloatingInfoCard variant="help-chat" name={helpChat.desktopName} message={helpChat.message} avatarSrc={helpChat.avatarSrc} />
        </div>
      </div>

      <div className={styles.bottomBadge}>
        <FloatingInfoCard variant="client-served" count={clientServed.count} label={clientServed.label} avatars={clientServed.avatars} />
      </div>
    </>
  );
}
