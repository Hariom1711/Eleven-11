import type { Metadata } from "next";
import { Playfair_Display, Dancing_Script, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  weight: ["500", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Eleven:11 Unisex Salon — Premium Hair & Spa",
  description: "Premium unisex salon offering hair color, gloss, spa treatments and soft highlights. Crafted with care at The Eleven:11.",
  openGraph: {
    title: "The Eleven:11 Unisex Salon",
    description: "Premium hair, color & spa for everyone.",
    images: ["/assets/logo.png"],
  },
  icons: {
    icon: "/assets/logo.png",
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
      className={`${inter.variable} ${playfair.variable} ${dancing.variable} scroll-smooth`}
    >
      <body className="overflow-x-hidden bg-[#fbf5ea] text-[#2a1e14] antialiased">
        {children}
      </body>
    </html>
  );
}
