"use client";
import Link from "next/link";
import type { NavbarConfig } from "../../../schema";
import styles from "../styles/drawer.module.css";
import { Button3D } from "./button-3d";

interface MobileDrawerProps {
  readonly id: string;
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly items: NavbarConfig["items"];
  readonly cta: NavbarConfig["cta"];
  readonly closeLabel: string;
}

export function MobileDrawer({ id, isOpen, onClose, items, cta, closeLabel }: MobileDrawerProps) {
  return (
    <div id={id} data-open={isOpen} aria-hidden={!isOpen} className={styles.overlay}>
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        tabIndex={isOpen ? 0 : -1}
        className={styles.scrim}
      />
      <aside className={styles.panel}>
        <nav className={styles.list} aria-label="Mobile navigation">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href || "/"}
              onClick={onClose}
              tabIndex={isOpen ? 0 : -1}
              className={styles.drawerLink}
            >
              {item.mobileLabel || item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.drawerCta}>
          <Button3D href={cta.href} fullWidth onClick={onClose}>
            {cta.label}
          </Button3D>
        </div>
      </aside>
    </div>
  );
}
