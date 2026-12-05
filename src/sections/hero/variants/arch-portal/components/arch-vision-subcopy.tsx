import fbStyles from "../styles/arch-hero-fallback.module.css";
import typoStyles from "../styles/arch-hero-typography.module.css";

interface Props {
  readonly heading: string;
  readonly body: string;
}

export function ArchVisionSubcopy({ heading, body }: Props) {
  return (
    <div className={`${typoStyles.visionStage} ${fbStyles.fbVisionStage}`}>
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-start gap-2.5 text-center md:gap-4">
        <h2 className={`text-xl leading-7 font-semibold sm:text-2xl md:text-3xl md:leading-10 ${typoStyles.visionHeading}`}>
          {heading}
        </h2>
        <p className={`text-sm leading-6 font-normal sm:text-base md:text-xl md:leading-8 ${typoStyles.visionBody}`}>
          {body}
        </p>
      </div>
    </div>
  );
}
