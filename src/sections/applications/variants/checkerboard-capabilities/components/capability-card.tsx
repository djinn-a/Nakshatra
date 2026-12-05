// Single responsibility: Capability card with checkerboard theming and inverted-corner notch.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CapabilityItem } from "../constants/capabilities-data";
import cardStyles from "../styles/capability-card.module.css";
import notchStyles from "../styles/capability-notch.module.css";

type CapabilityCardProps = {
  capability: CapabilityItem;
  index: number;
  gridClassName?: string;
};

const MOBILE_BLUE_INDICES = [0, 3, 4, 7];

export function CapabilityCard({ capability, index, gridClassName }: Readonly<CapabilityCardProps>) {
  const mobileTheme = MOBILE_BLUE_INDICES.includes(index) ? cardStyles.mobileBlue : cardStyles.mobileDark;
  const desktopTheme = capability.theme === "blue" ? cardStyles.desktopBlue : cardStyles.desktopDark;
  const themeClasses = `${mobileTheme} ${desktopTheme}`;

  return (
    <article className={`${cardStyles.card} ${themeClasses} ${gridClassName ?? ""}`}>
      <div className={cardStyles.top}>
        <div className={cardStyles.titleRow}>
          <span className={cardStyles.iconWrap}>
            <img src={capability.iconPath} alt="" className={cardStyles.icon} />
          </span>
          <h3 className={cardStyles.title}>{capability.title}</h3>
        </div>
        <p className={cardStyles.desc}>{capability.description}</p>
      </div>

      <div className={notchStyles.cutout}>
        <div className={notchStyles.curveTopLeft} aria-hidden="true" />
        <div className={notchStyles.curveBottomRight} aria-hidden="true" />
        <Link href={capability.href} className={`${notchStyles.link} ${themeClasses}`}>
          Explore Now <ArrowRight className={notchStyles.arrow} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
