import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  BASE_URL,
  LOCALE_CONFIG,
  NON_DEFAULT_LOCALES,
  isNonDefaultLocale,
} from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import "../globals.css";

// 严格禁用未声明语种（确保 /zh 等非法语种直接返回 404）
export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) {
    return {};
  }
  const meta = getMessages(locale).meta;
  const ogLocale = LOCALE_CONFIG[locale].ogLocale;

  return {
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
      locale: ogLocale,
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
}

export default async function LocaleRootLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) {
    notFound();
  }

  return <SiteShell locale={locale}>{children}</SiteShell>;
}
