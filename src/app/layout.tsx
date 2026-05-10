import type { Metadata } from "next";
import { Cormorant_Garamond, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { RevealRoot } from "@/components/motion/RevealRoot";
import { SkipLink } from "@/components/layout/SkipLink";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Leticia Villaverde Sicairos — Background Painter",
    template: "%s · Leticia Villaverde Sicairos",
  },
  description:
    "Atmospheric environments and concept painting for animation, film, and games.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-paper="cream"
      data-accent="rust"
      className={`${cormorant.variable} ${archivo.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SkipLink />
        <RevealRoot>{children}</RevealRoot>
      </body>
    </html>
  );
}
