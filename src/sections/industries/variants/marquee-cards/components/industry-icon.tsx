import { Building2, Factory, Radio, Sprout } from "lucide-react";
import type { IndustryIconType } from "../../../schema";

const INDUSTRY_ICONS = {
  agriculture: Sprout,
  infrastructure: Building2,
  telecom: Radio,
  industrial: Factory,
} as const;

interface IndustryIconProps {
  type: IndustryIconType | string;
  className: string;
}

export function IndustryIcon({ type, className }: Readonly<IndustryIconProps>) {
  const Icon = INDUSTRY_ICONS[type as IndustryIconType] ?? Sprout;
  return <Icon className={className} aria-hidden="true" />;
}
