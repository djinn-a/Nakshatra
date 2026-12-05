import { playfair } from "@/lib/fonts";
import fbStyles from "../styles/arch-hero-fallback.module.css";
import typoStyles from "../styles/arch-hero-typography.module.css";

export function ArchInvertedTitle({ title }: { readonly title: string }) {
  return (
    <h1 className={`${playfair.className} ${typoStyles.titleGlyphs} ${typoStyles.insideBlueTitle} ${fbStyles.fbInsideTitle} select-none`}>
      {title}
    </h1>
  );
}
