import fbStyles from "../styles/arch-hero-fallback.module.css";
import veilStyles from "../styles/arch-portal-veil.module.css";

interface Props {
  readonly imageUrl: string;
  readonly alt: string;
}

export function ArchHeroMediaStage({ imageUrl, alt }: Props) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-zinc-950 select-none">
      <img
        src={imageUrl}
        alt={alt}
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className={`h-full w-full object-cover object-center ${veilStyles.videoSettle} ${fbStyles.fbVideoSettle}`}
      />
    </div>
  );
}
