import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CertificatesPageView } from "@/components/pages/SecondaryPagesViews";
import { buildPageMetadata } from "@/components/layout/SEO";
import { isNonDefaultLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const pageMeta = getMessages(locale).meta.pages.certificates;
  return buildPageMetadata({
    locale,
    basePath: "/certificates",
    title: pageMeta.title,
    description: pageMeta.description,
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <CertificatesPageView locale={locale} />;
}
