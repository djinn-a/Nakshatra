import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cormorant, dmSans, ibmPlexSans, mulish, playfair, plusJakartaSans, poppins } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "NakshatraStudio — Visual UI Composition & AI Handoff",
  description: "Compose web pages from reusable sections and hand off to AI via MCP.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const FONT_VARS = `${playfair.variable} ${dmSans.variable} ${cormorant.variable} ${plusJakartaSans.variable} ${poppins.variable} ${ibmPlexSans.variable} ${mulish.variable}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={FONT_VARS}>
      <body className="min-h-dvh overflow-x-hidden antialiased">{children}</body>
    </html>
  );
}
