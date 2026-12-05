import type { ThemePreset } from "@/types";

export const MIDNIGHT_DARK_PRESET: ThemePreset = {
  id: "midnight-dark",
  name: "Midnight Dark",
  description: "Precision dark studio palette inspired by modern developer tools.",
  defaultSurface: "dark",
  radius: "0.75rem",
  fontDisplay: "Inter, ui-sans-serif, system-ui, sans-serif",
  fontBody: "Inter, ui-sans-serif, system-ui, sans-serif",
  surfaces: {
    dark: {
      bg: "#09090B",
      fg: "#FAFAFA",
      mutedFg: "#A1A1AA",
      cardBg: "#18181B",
      border: "#27272A",
      accentBg: "#6366F1",
      accentFg: "#FFFFFF",
    },
    light: {
      bg: "#FAFAFA",
      fg: "#09090B",
      mutedFg: "#52525B",
      cardBg: "#FFFFFF",
      border: "#E4E4E7",
      accentBg: "#18181B",
      accentFg: "#FAFAFA",
    },
    accent: {
      bg: "#4F46E5",
      fg: "#FFFFFF",
      mutedFg: "#E0E7FF",
      cardBg: "#4338CA",
      border: "#818CF8",
      accentBg: "#09090B",
      accentFg: "#FAFAFA",
    },
  },
};
