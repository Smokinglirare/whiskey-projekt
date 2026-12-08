import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const detail = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400"],
  variable: "--font-detail",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mörkvik Distillery — The Quiet Fire",
  description: "A single malt shaped by oak, smoke and time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${detail.variable}`}>
      <body>{children}</body>
    </html>
  );
}
