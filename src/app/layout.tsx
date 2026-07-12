import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://screendiff-amber.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ScreenDiff Compare — Compare screen sizes side by side",
    template: "%s | ScreenDiff Compare",
  },
  description:
    "Free tool to visually compare the real-world size of monitors, laptops, and phones. Enter diagonal and aspect ratio to see screens drawn to scale.",
  keywords: [
    "screen size comparison",
    "monitor size comparison",
    "aspect ratio calculator",
    "diagonal to dimensions",
    "compare monitors",
  ],
  openGraph: {
    title: "ScreenDiff Compare — Compare screen sizes side by side",
    description:
      "Free tool to visually compare the real-world size of monitors, laptops, and phones.",
    url: SITE_URL,
    siteName: "ScreenDiff Compare",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScreenDiff Compare — Compare screen sizes side by side",
    description:
      "Free tool to visually compare the real-world size of monitors, laptops, and phones.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
