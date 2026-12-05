import Link from "next/link";
import { ChevronRight } from "lucide-react";
import pill from "../styles/pill.module.css";

interface PillCtaProps {
  href: string;
  label: string;
}

export function PillCta({ href, label }: PillCtaProps) {
  return (
    <Link href={href} className={pill.pill}>
      <span className={pill.knob} aria-hidden="true">
        <ChevronRight className={pill.icon} />
      </span>
      <span>{label}</span>
    </Link>
  );
}
