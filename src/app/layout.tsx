import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Citifarm - Urban Farming Systems for Modern Living",
  description: "Smart, sustainable urban farming solutions designed for modern living. Grow fresh food anywhere with Citifarm's innovative hydroponic and aquaponic systems.",
  keywords: ["urban farming", "hydroponics", "aquaponics", "sustainable agriculture", "smart farming", "vertical farming"],
  authors: [{ name: "Citifarm" }],
  openGraph: {
    title: "Citifarm - Urban Farming Systems",
    description: "Smart, sustainable urban farming solutions designed for modern living.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning={true}
    >
      <body 
        className="min-h-full flex flex-col"
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}
