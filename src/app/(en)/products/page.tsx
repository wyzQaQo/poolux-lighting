import type { Metadata } from "next";
import { ProductsPageView } from "@/components/pages/ProductsPageView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.products;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/products",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <ProductsPageView locale="en" />;
}
