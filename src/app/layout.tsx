import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif-display",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Trailward | Sports, Educational & Leisure Tours in Sri Lanka",
    template: "%s | Trailward",
  },
  description:
    "Trailward designs sports, educational and leisure group tours across Sri Lanka for schools, clubs and travellers.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <head>
        {/* Clash Display, used only for the Serenode credit in the footer */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@700&display=swap" />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
