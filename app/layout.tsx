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
    default: "FootComfy — Jasa Cuci Sepatu Premium",
    template: "%s | FootComfy",
  },
  description:
    "FootComfy adalah jasa cuci sepatu profesional untuk sneakers, suede, kulit, sandal, dan flatshoes. Dari kotor ke kinclong, bareng FootComfy!",
  keywords: [
    "cuci sepatu",
    "jasa cuci sepatu",
    "cuci sneakers",
    "cuci suede",
    "cuci sepatu kulit",
    "cuci flatshoes",
    "laundry sepatu",
    "FootComfy",
  ],
  authors: [{ name: "FootComfy" }],
  icons: { icon: "/images/footcomfy-logo.png" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "FootComfy — Jasa Cuci Sepatu Premium",
    description:
      "Dari kotor ke kinclong, bareng FootComfy! Jasa cuci sepatu profesional untuk sneakers, suede, kulit, sandal, dan flatshoes.",
    siteName: "FootComfy",
  },
  twitter: {
    card: "summary_large_image",
    title: "FootComfy — Jasa Cuci Sepatu Premium",
    description:
      "Dari kotor ke kinclong, bareng FootComfy! Jasa cuci sepatu profesional untuk semua jenis sepatu.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#16264a",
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
