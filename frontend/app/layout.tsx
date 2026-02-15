import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "OurFarm - Agricultural Marketplace Nigeria",
  description: "Buy quality agricultural products, machinery, seeds, fertilizers, and livestock at the best prices. Safe, transparent marketplace for Nigerian farmers.",
  keywords: ["agriculture", "farming", "Nigeria", "seeds", "fertilizers", "tractors", "livestock", "marketplace"],
  authors: [{ name: "OurFarm" }],
  creator: "OurFarm",
  publisher: "OurFarm",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: '/',
    title: 'OurFarm - Agricultural Marketplace Nigeria',
    description: 'Buy quality agricultural products, machinery, and inputs at the best prices',
    siteName: 'OurFarm',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OurFarm - Agricultural Marketplace Nigeria',
    description: 'Buy quality agricultural products, machinery, and inputs at the best prices',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#22c55e',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
