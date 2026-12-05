import {
  Cormorant_Garamond,
  DM_Sans,
  IBM_Plex_Sans,
  Mulish,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Poppins,
} from "next/font/google";

export const playfair = Playfair_Display({
  subsets: ["latin"], variable: "--font-playfair", display: "swap",
});

export const dmSans = DM_Sans({
  subsets: ["latin"], variable: "--font-dm-sans", display: "swap",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap",
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"], variable: "--font-plus-jakarta-sans", display: "swap",
});

export const poppins = Poppins({
  subsets: ["latin"], weight: ["400", "600"], variable: "--font-poppins", display: "swap",
});

export const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"], variable: "--font-ibm-plex-sans", display: "swap",
});

export const mulish = Mulish({
  subsets: ["latin"], variable: "--font-mulish", display: "swap",
});
