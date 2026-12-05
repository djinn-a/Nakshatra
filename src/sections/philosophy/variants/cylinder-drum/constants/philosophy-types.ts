// Single responsibility: Typed data contracts for philosophy:cylinder-drum pillars and inline highlight segments.

export interface PhilosophyHighlightSegment {
  readonly text: string;
  readonly kind?: "plain" | "metric" | "usp" | "serif";
}

export interface PhilosophyTabItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly categoryTag: string;
  readonly uspMetric: string;
  readonly elevationLabel: string;
  readonly title: string;
  readonly description: string;
  readonly segments: readonly PhilosophyHighlightSegment[];
  readonly imageSrc: string;
  readonly imageAlt: string;
}
