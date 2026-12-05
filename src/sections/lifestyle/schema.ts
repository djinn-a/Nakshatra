import { z } from "zod";

export const lifestyleDifferenceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
});

export const lifestyleConfigSchema = z.object({
  tag: z.string().min(1),
  titleLine1: z.string().min(1),
  titleLine2: z.string(),
  description: z.string(),
  items: z.array(lifestyleDifferenceSchema).min(1).max(8),
});

export type LifestyleDifference = z.infer<typeof lifestyleDifferenceSchema>;
export type LifestyleConfig = z.infer<typeof lifestyleConfigSchema>;

export const LIFESTYLE_DEFAULT_CONFIG: LifestyleConfig = {
  tag: "WHAT SETS US APART",
  titleLine1: "A Scenic Four-Hour",
  titleLine2: "Drive from Delhi NCR",
  description:
    "Set in Uttarakhand's Kumaon foothills, the Corbett region brings together forest landscapes, river valleys, wildlife and a rich cultural heritage.",
  items: [
    { id: "01", title: "A World Away from Routine", description: "From forest surroundings to quiet river landscapes, discover a different rhythm of living." },
    { id: "02", title: "A Slower Way of Life", description: "Discover regional cuisine, local festivals and the quieter rhythms of life in the foothills." },
    { id: "03", title: "Within Reach of Delhi NCR", description: "A scenic drive from the capital brings you to the foothills and forest landscapes of the Corbett region." },
    { id: "04", title: "More Than a Safari", description: "Forest landscapes, wildlife, rivers and regional culture make the wider Corbett region worth exploring beyond a single experience." },
    { id: "05", title: "The Land of Gods", description: "Known as Devbhoomi, Uttarakhand is shaped by sacred rivers, revered shrines and centuries of pilgrimage traditions." },
  ],
};
