import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NarrativeItem } from "../data";
import grid from "../styles/grid.module.css";
import mobile from "../styles/mobile.module.css";

export function NarrativeCard({ item }: { item: NarrativeItem }) {
  return (
    <article className={`${grid.card} ${mobile.card}`} data-tall={item.tall}>
      <div className={`${grid.media} ${mobile.media}`}>
        <img src={item.image} alt={item.title} />
      </div>
      <div className={`${grid.body} ${mobile.body}`}>
        <div className={`${grid.copy} ${mobile.copy}`}>
          <h3>{item.title}</h3>
          <p>{item.excerpt}</p>
        </div>
        <Link href={item.href} className={`${grid.more} ${mobile.more}`}>
          View Detail
          <ArrowRight className={grid.moreArrow} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
