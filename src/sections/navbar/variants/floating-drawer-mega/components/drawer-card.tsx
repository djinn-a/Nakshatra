"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DrawerBusiness } from "../data";
import drawer from "../styles/drawer.module.css";
import mobile from "../styles/mobile.module.css";

export function DrawerCard({ item, onClose }: { item: DrawerBusiness; onClose: () => void }) {
  return (
    <li>
      <Link href={item.href} className={`${drawer.card} ${mobile.card}`} onClick={onClose}>
        <span className={`${drawer.thumb} ${mobile.thumb}`}>
          <img src={item.image} alt={item.name} />
        </span>
        <span className={`${drawer.cardBody} ${mobile.cardBody}`}>
          <span className={`${drawer.cardText} ${mobile.cardText}`}>
            <span className={`${drawer.cardTitle} ${mobile.cardTitle}`}>{item.name}</span>
            <span className={`${drawer.cardDesc} ${mobile.cardDesc}`}>{item.summary}</span>
          </span>
          <span className={`${drawer.cardLink} ${mobile.cardLink}`}>
            Learn More <ArrowRight className={drawer.cardArrow} />
          </span>
        </span>
      </Link>
    </li>
  );
}
