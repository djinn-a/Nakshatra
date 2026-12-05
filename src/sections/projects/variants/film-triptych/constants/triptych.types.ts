// Single responsibility: TypeScript types for the Build · Live · Stay Film Triptych variant.

export type TriptychStatIconId =
  | "rupee"
  | "pin"
  | "plot"
  | "growth"
  | "road"
  | "villa"
  | "pool"
  | "turnkey"
  | "river";

export interface TriptychStatItem {
  readonly id: string;
  readonly iconId: TriptychStatIconId;
  readonly topText: string;
  readonly mainText: string;
  readonly mainAccent?: string;
}

export interface TriptychCardSpec {
  readonly id: "live" | "build" | "stay";
  readonly verb: string;
  readonly eyebrow: string;
  readonly wordmarkTitle: string;
  readonly wordmarkSub: string;
  readonly taglineWords?: readonly [string, string, string];
  readonly description: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly isCentered?: boolean;
  readonly stats: readonly TriptychStatItem[];
}

export type TriptychRange = readonly [number, number];
