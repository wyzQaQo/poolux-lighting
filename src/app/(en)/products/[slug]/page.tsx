import type { Metadata } from "next";
import { ProductDetailView } from "@/components/pages/ProductDetailView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getAllProducts, getProductBySlug } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts("en").map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug, "en");
  if (!product) return { title: "Product Not Found" };
  return buildPageMetadata({
    locale: "en",
    basePath: `/products/${product.slug}`,
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    ogImage: product.images[0],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ProductDetailView locale="en" slug={slug} />;
}
