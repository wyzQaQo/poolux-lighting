import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/pages/ProductDetailView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getAllProducts, getProductBySlug } from "@/lib/data";
import { NON_DEFAULT_LOCALES, isNonDefaultLocale } from "@/lib/i18n";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const products = getAllProducts("en");
  return NON_DEFAULT_LOCALES.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const product = getProductBySlug(slug, locale);
  if (!product) return { title: "Product Not Found" };
  return buildPageMetadata({
    locale,
    basePath: `/products/${product.slug}`,
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    ogImage: product.images[0],
  });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <ProductDetailView locale={locale} slug={slug} />;
}
