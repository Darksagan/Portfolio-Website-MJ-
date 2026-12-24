import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "LTP Media Agency: UGC videos and social media management", template: "%s | LTP Media Agency" },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  verification: { google: "8904CI3Xg6XRAu_5zs1a_V9JPx0i514j9s_rrbCXhRg" },
};

export const viewport: Viewport = { themeColor: "#0c171c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
