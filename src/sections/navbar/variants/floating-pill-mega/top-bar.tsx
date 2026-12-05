import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import type { ContactInfo, SocialPlatform } from "./types";

const SOCIAL_ICON_MAP: Record<SocialPlatform, typeof Facebook> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
};

export interface TopBarProps { contactInfo: ContactInfo; }

export function TopBar({ contactInfo }: Readonly<TopBarProps>) {
  return (
    <div
      data-top-bar="true"
      className="flex w-full items-center justify-between bg-[#011D46] px-4 py-2 text-[10px] leading-[14px] tracking-[0.6px] text-white lg:px-12 lg:text-base lg:leading-6 lg:tracking-normal"
    >
      <div className="flex flex-1 items-center justify-start">
        <span className="text-[10px] leading-[14px] tracking-[0.6px] md:text-base md:leading-6 md:tracking-normal">
          {contactInfo.locationLabel}{" "}
          <span className="uppercase">{contactInfo.locations.join(" | ")}</span>
        </span>
      </div>
      {contactInfo.email && (
        <div className="hidden flex-1 items-center justify-center text-center lg:flex">
          <span className="text-white/90">{contactInfo.emailLabel}</span>
          <Link href={`mailto:${contactInfo.email}`} className="ml-1 text-white hover:underline">
            {contactInfo.email}
          </Link>
        </div>
      )}
      <div className="flex items-center justify-end gap-2 lg:flex-1 lg:gap-4">
        {contactInfo.socials.map((social) => {
          const Icon = SOCIAL_ICON_MAP[social.platform];
          return (
            <Link key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.platform} className="block text-white transition-opacity hover:opacity-80">
              <Icon className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
