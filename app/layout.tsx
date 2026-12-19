import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { SkipLink } from "@/components/layout/skip-link";
import { siteConfig } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ironvault.example"),
  title: {
    default: "IRONVAULT — Premium Fitness Club (Fictional Demo)",
    template: "%s | IRONVAULT Demo",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: "IRONVAULT — Premium Fitness Club (Fictional Demo)",
    description: siteConfig.description,
    type: "website",
    images: [
      {
        url: "/images/brand/ironvault-og.jpg",
        width: 1200,
        height: 630,
        alt: "IRONVAULT — Build Your Legacy. Fictional demonstration website.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IRONVAULT — Premium Fitness Club (Fictional Demo)",
    description: siteConfig.description,
    images: ["/images/brand/ironvault-og.jpg"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080808",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${manrope.variable}`}>
      <body>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
