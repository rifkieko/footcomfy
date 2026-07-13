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

const siteUrl = "https://footcomfy.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FootComfy — Premium Shoe Cleaning & Restoration",
    template: "%s | FootComfy",
  },
  description:
    "FootComfy offers professional shoe cleaning, restoration, repaint, unyellowing, and protection services with experienced technicians. Free pick-up & delivery.",
  keywords: [
    "shoe cleaning",
    "sneaker cleaning",
    "shoe restoration",
    "repaint",
    "unyellowing",
    "leather care",
    "suede cleaning",
    "FootComfy",
  ],
  authors: [{ name: "FootComfy" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "FootComfy — Premium Shoe Cleaning & Restoration",
    description:
      "Bring your favorite shoes back to life with professional cleaning, restoration, and protection services.",
    siteName: "FootComfy",
  },
  twitter: {
    card: "summary_large_image",
    title: "FootComfy — Premium Shoe Cleaning & Restoration",
    description:
      "Bring your favorite shoes back to life with professional cleaning, restoration, and protection services.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-background`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
