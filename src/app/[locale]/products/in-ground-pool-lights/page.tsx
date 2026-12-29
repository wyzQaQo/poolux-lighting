import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPageView } from "@/components/pages/CategoryPageView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { isNonDefaultLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const pageMeta = getMessages(locale).meta.pages.inGround;
  return buildPageMetadata({
    locale,
    basePath: "/products/in-ground-pool-lights",
    title: pageMeta.title,
    description: pageMeta.description,
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <CategoryPageView locale={locale} categorySlug="in-ground-pool-lights" />;
}
