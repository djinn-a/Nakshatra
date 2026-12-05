// Single responsibility: Default HDPE Pipes copy and 4 benefit cards for AngledBenefitCardsWhyChooseUs.

export interface AngledBenefitCardData {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export const ANGLED_CARDS_DEFAULTS = {
  eyebrow: "Why Choose Us",
  heading: "Why Choose Our HDPE Pipes?",
  cards: [
    {
      id: "tensile-strength",
      number: "01",
      title: "Strength Under Pressure",
      description:
        "Designed to handle demanding pressure conditions, our HDPE pipes support dependable water transportation across agricultural, industrial and infrastructure projects.",
    },
    {
      id: "leak-proof-joints",
      number: "02",
      title: "Resists Rust and Corrosion",
      description:
        "Unlike conventional metal piping, our HDPE pipes do not rust, making them a practical choice for water systems exposed to moisture and soil.",
    },
    {
      id: "chemical-resistance",
      number: "03",
      title: "Secure, Leak-Resistant Joints",
      description:
        "Properly joined HDPE pipes help minimise leakage, reduce water loss and support efficient distribution across connected piping networks.",
    },
    {
      id: "long-lifespan",
      number: "04",
      title: "Flexible for Easier Installation",
      description:
        "Their flexibility helps accommodate changes in direction and site conditions, making installation more practical across varied project layouts.",
    },
  ] as readonly AngledBenefitCardData[],
} as const;
