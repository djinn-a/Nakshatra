// Single responsibility: Exact YashPipe SVG icon renderer for Get Started floating badges.
import type { CtaBadgeItem } from "../../../schema";
import styles from "../styles/get-started-floats.module.css";

interface GetStartedBadgeIconProps {
  iconType: CtaBadgeItem["iconType"];
}

const BADGE_ICON_MAP: Record<CtaBadgeItem["iconType"], string> = {
  irrigation: "/assets/tarpaulin/irrigation-icon.svg",
  industrial: "/assets/tarpaulin/industrial-icon.svg",
  "water-supply": "/assets/tarpaulin/water-drop-icon.svg",
  selection: "/assets/tarpaulin/irrigation-icon.svg",
  bulk: "/assets/tarpaulin/industrial-icon.svg",
  custom: "/assets/tarpaulin/water-drop-icon.svg",
};

export function GetStartedBadgeIcon({ iconType }: Readonly<GetStartedBadgeIconProps>) {
  const src = BADGE_ICON_MAP[iconType] ?? "/assets/tarpaulin/water-drop-icon.svg";
  return <img src={src} alt="" width={20} height={20} aria-hidden="true" className={styles.badgeIcon} />;
}
