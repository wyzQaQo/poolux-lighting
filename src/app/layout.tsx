import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";
import GoogleAnalytics from './components/GoogleAnalytics';

export const metadata: Metadata = {
  verification: { google: "VpvZuxgZqJym24sD5I3EuUeQnAsGNTQyyYqEIjTc5D0" },
  title: {
    default: "Pool Light Manufacturer | IP68 SS316L Commercial Underwater LED",
    template: "%s | Poolux Lighting",
  },
  description:
    "Poolux is an IP68 SS316L pool light manufacturer supplying commercial underwater LED systems for pools, fountains, and marine projects.",
  keywords: [
    "IP68 pool light",
    "SS316L underwater light",
    "commercial pool lighting",
    "DMX512 fountain light",
    "marine grade LED",
    "underwater light manufacturer",
    "RGBW pool light",
    "12V pool light",
    "pool light wholesale",
  ],
  metadataBase: new URL("https://100poollight.com"),
  openGraph: {
    type: "website",
    siteName: "Poolux Lighting",
    title: "Pool Light Manufacturer | IP68 SS316L Commercial Underwater LED",
    description:
      "IP68 SS316L commercial underwater LED systems for pool, fountain, and marine lighting projects.",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pool Light Manufacturer | IP68 SS316L Commercial Underwater LED",
    description:
      "IP68 SS316L commercial underwater LED systems for pool, fountain, and marine lighting projects.",
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="flex min-h-full flex-col bg-[#040D18] text-white">
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
