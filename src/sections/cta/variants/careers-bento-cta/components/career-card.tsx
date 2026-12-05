import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CareerBentoCard } from "../data";
import grid from "../styles/grid.module.css";
import mobile from "../styles/mobile.module.css";

export function CareerCard({ card }: { card: CareerBentoCard }) {
  return (
    <Link href={card.href} className={`${grid.card} ${mobile.card}`} data-size={card.size}>
      <img src={card.image} alt={card.title} className={grid.media} />
      <span className={grid.scrim} aria-hidden="true" />
      <span className={`${grid.caption} ${mobile.caption}`}>
        <span className={`${grid.text} ${mobile.text}`}>
          <span className={`${grid.eyebrow} ${mobile.eyebrow}`}>{card.eyebrow}</span>
          <span className={`${grid.cardTitle} ${mobile.cardTitle}`}>{card.title}</span>
        </span>
        <span className={`${grid.arrow} ${mobile.arrow}`} aria-hidden="true">
          <ArrowUpRight className={grid.arrowIcon} />
        </span>
      </span>
    </Link>
  );
}
