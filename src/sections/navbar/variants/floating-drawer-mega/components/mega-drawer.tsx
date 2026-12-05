"use client";
import Link from "next/link";
import { DRAWER_BUSINESSES, DRAWER_COLUMNS, DRAWER_NAV } from "../data";
import drawer from "../styles/drawer.module.css";
import mobile from "../styles/mobile.module.css";
import { DrawerCard } from "./drawer-card";

const byId = Object.fromEntries(DRAWER_BUSINESSES.map((b) => [b.id, b]));

export function MegaDrawer({ id, open, onClose }: { id: string; open: boolean; onClose: () => void }) {
  return (
    <nav id={id} className={`${drawer.menu} ${mobile.menu}`} aria-label="Primary" hidden={!open}>
      <div className={`${drawer.menuInner} ${mobile.menuInner}`}>
        <ul className={`${drawer.nav} ${mobile.nav}`}>
          {DRAWER_NAV.map((item) => (
            <li key={item.label}>
              {item.href ? (
                <Link href={item.href} className={`${drawer.navItem} ${mobile.navItem}`} onClick={onClose}>
                  {item.label}
                </Link>
              ) : (
                <span className={`${drawer.navItem} ${mobile.navItem}`} aria-current="true">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ul>
        <div className={`${drawer.columns} ${mobile.columns}`}>
          {DRAWER_COLUMNS.map((col, idx) => (
            <ul key={idx} className={`${drawer.column} ${mobile.column}`}>
              {col.map((bid) => (
                <DrawerCard key={bid} item={byId[bid]} onClose={onClose} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </nav>
  );
}
