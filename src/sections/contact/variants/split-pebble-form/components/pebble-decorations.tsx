// Single responsibility: Responsive wave backdrop layers (Light WebP vs Dark native SVG).
import styles from "../styles/split-pebble-layout.module.css";
import { DarkWaveDecorations } from "./dark-wave-decorations";

interface PebbleDecorationsProps {
  desktopBgSrc: string;
  mobileBgSrc: string;
  isDark: boolean;
}

export function PebbleDecorations({
  desktopBgSrc,
  mobileBgSrc,
  isDark,
}: Readonly<PebbleDecorationsProps>) {
  if (isDark) return <DarkWaveDecorations />;

  return (
    <>
      <div className={styles.desktopBg} aria-hidden="true">
        <img src={desktopBgSrc} alt="" width={1440} height={772} className={styles.desktopBgImg} />
      </div>
      <div className={styles.mobileTopSlice} aria-hidden="true">
        <div className={styles.mobileTopInner}>
          <img src={mobileBgSrc} alt="" width={390} height={1109} className={styles.mobileBgImg} />
        </div>
      </div>
    </>
  );
}
