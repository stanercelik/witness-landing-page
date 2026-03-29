import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, IBM_Plex_Sans, Geist } from "next/font/google";

import { siteConfig } from "@/lib/site-config";

import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Witness | Social Habit Tracker With Real Accountability",
  description:
    "Witness is a social habit tracker for iPhone where habits only count when someone else confirms them.",
  keywords: [
    "social habit tracker",
    "accountability app",
    "habit tracker with friends",
    "witness habit tracker",
    "iphone habit tracker",
    "streak app with friends",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Witness | Social Habit Tracker With Real Accountability",
    description:
      "Track habits with friends, send proof, get approved, and keep your streak honest.",
    url: siteConfig.siteUrl,
    siteName: "Witness",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Witness landing page preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Witness | Social Habit Tracker With Real Accountability",
    description:
      "Track habits with friends, send proof, get approved, and keep your streak honest.",
    images: ["/opengraph-image"],
  },
};

const themeInit = `
  (function() {
    try {
      var saved = localStorage.getItem('witness-theme');
      var theme = saved === 'light' || saved === 'dark'
        ? saved
        : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', theme === 'dark');
      document.documentElement.dataset.theme = theme;
    } catch (error) {
      document.documentElement.classList.remove('dark');
      document.documentElement.dataset.theme = 'light';
    }
  })();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className={`${display.variable} ${body.variable} font-body antialiased`}>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        {children}
      </body>
    </html>
  );
}
