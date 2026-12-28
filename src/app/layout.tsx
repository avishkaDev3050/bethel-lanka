import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bethel Lanka Tours — Private Tours & TAXI 4 YOU Transfers",
  description:
    "Tailor-made Sri Lanka tours, wildlife safaris, homestay hospitality, and chauffeur transfers rooted in Kandy.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-obsidian text-ivory selection:bg-gold selection:text-obsidian">
        {children}
      </body>
    </html>
  );
}