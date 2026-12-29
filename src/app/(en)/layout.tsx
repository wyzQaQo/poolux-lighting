import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { BASE_URL } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import "../globals.css";

const meta = getMessages("en").meta;

export const metadata: Metadata = {
  verification: {
    google: "VpvZuxgZqJym24sD5I3EuUeQnAsGNTQyyYqEIjTc5D0",
  },
  title: {
    default: meta.defaultTitle,
    template: meta.titleTemplate,
  },
  description: meta.defaultDescription,
  metadataBase: new URL(BASE_URL),
  openGraph: {
    type: "website",
    siteName: meta.siteName,
    locale: "en_US",
    title: meta.defaultTitle,
    description: meta.defaultDescription,
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.defaultTitle,
    description: meta.defaultDescription,
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
