// Single responsibility: Orchestrates container-responsive editorial copy panels for all 6 relay chapters.

import { ENCLAVE_MANIFESTO_HERO, type ManifestoRelayChapter } from "../constants/enclave-manifesto.data";
import eStyles from "../styles/enclave-manifesto-editorial.module.css";
import rStyles from "../styles/enclave-manifesto-relay.module.css";
import { getRelayStyle } from "../utils/manifesto-relay-styles";
import { ManifestoEditorialCard } from "./manifesto-editorial-card";

interface ManifestoRelayEditorialProps {
  readonly chapters: readonly ManifestoRelayChapter[];
}

export function ManifestoRelayEditorial({ chapters }: Readonly<ManifestoRelayEditorialProps>) {
  return (
    <>
      {chapters.map((chapter, idx) => {
        const isFirst = idx === 0;
        const isFinal = idx === chapters.length - 1;
        const copyAnimation = isFirst ? rStyles.copy01 : isFinal ? rStyles.copy03 : rStyles.copy02;

        return (
          <div
            key={chapter.index}
            className={`pointer-events-none absolute inset-0 z-30 ${rStyles.copyPanel} ${copyAnimation}`}
            style={getRelayStyle(idx, chapters.length)}
          >
            <ManifestoEditorialCard chapter={chapter} />
            <div className={`${eStyles.desktopFooter} absolute bottom-10 left-[4cqi] items-center gap-4 font-(family-name:--font-dm-sans) text-[10.5px] tracking-[0.16em] uppercase transition-colors duration-300`}>
              <span className="font-medium" style={{ color: "var(--em-label)" }}>{ENCLAVE_MANIFESTO_HERO.sectionLabel}</span>
              <span style={{ color: "var(--em-index)" }}>{chapter.index}</span>
            </div>
          </div>
        );
      })}
    </>
  );
}
