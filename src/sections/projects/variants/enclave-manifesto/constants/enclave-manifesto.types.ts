// Single responsibility: TypeScript types for Enclave Land Manifesto chapters.

export interface ManifestoRelayChapter {
  readonly index: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly body: string;
  readonly specs: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}
