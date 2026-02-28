import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Robin Delta — Bionic Health Protocol",
  description:
    "Clinical precision meets ancestral warmth. Your private health protocol.",
  openGraph: {
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
