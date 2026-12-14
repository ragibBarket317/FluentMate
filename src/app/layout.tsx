import type { Metadata } from "next";
import { Geist, Lilita_One, Noto_Sans_Bengali } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const displayFont = Lilita_One({ variable: "--font-display", subsets: ["latin"], weight: "400" });
const banglaFont = Noto_Sans_Bengali({ variable: "--font-bangla", subsets: ["bengali"] });

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fontClasses = `${geistSans.variable} ${displayFont.variable} ${banglaFont.variable}`;
  return (
    <html lang="en" className={`${fontClasses} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
