// Single responsibility: Default credentials banner content & certification definitions.
import { TRUSTED_BY_DEFAULT_CONFIG, type TrustedByConfig } from "../../../schema";

export interface CertificationBadgeItem {
  id: string;
  code: string;
  label: string;
  sublabel: string;
  desktopWidth: number;
}

export interface CredentialsBannerData {
  eyebrow: string;
  title: string;
  subtitle: string;
  certificationHeading: string;
  backgroundSrc: string;
  backgroundAlt: string;
  certifications: CertificationBadgeItem[];
}

const DEFAULTS: CredentialsBannerData = {
  eyebrow: "OUR CREDENTIALS",
  title: "Cybersecurity expertise built for confident change",
  subtitle:
    "We bring together security expertise, practical experience and a risk-led approach to help organisations protect what matters most across cloud, applications, identity, data and emerging technologies.",
  certificationHeading: "Company certification",
  backgroundSrc: "/assets/images/misty-mountain-lake.webp",
  backgroundAlt: "Abstract atmospheric backdrop",
  certifications: [
    { id: "crest", code: "CREST", label: "CREST", sublabel: "Approved Member", desktopWidth: 148 },
    { id: "iso-9000", code: "ISO 9001", label: "ISO 9000", sublabel: "Quality Certified", desktopWidth: 150 },
    { id: "iso-27001", code: "ISO 27001", label: "ISO 27001", sublabel: "InfoSec Standard", desktopWidth: 168 },
    { id: "nis2", code: "NIS2", label: "NIS2 Accredited", sublabel: "EU Directive Ready", desktopWidth: 210 },
  ],
};

export function resolveCredentialsData(config?: Partial<TrustedByConfig>): CredentialsBannerData {
  const cfg = { ...TRUSTED_BY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === TRUSTED_BY_DEFAULT_CONFIG.heading;
  return {
    ...DEFAULTS,
    title: isDefault ? DEFAULTS.title : cfg.heading,
  };
}
