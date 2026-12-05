import Link from "next/link";
import { FOOTER_GROUPS } from "../data";
import content from "../styles/content.module.css";
import mobile from "../styles/mobile.module.css";

export function FooterLinks() {
  return (
    <nav className={`${content.links} ${mobile.links}`} aria-label="Footer">
      {FOOTER_GROUPS.map((group) => (
        <div key={group.title} className={`${content.group} ${mobile.group}`}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
