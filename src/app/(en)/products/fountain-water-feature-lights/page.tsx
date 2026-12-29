import type { Metadata } from "next";
import { CategoryPageView } from "@/components/pages/CategoryPageView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.fountain;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/products/fountain-water-feature-lights",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <CategoryPageView locale="en" categorySlug="fountain-water-feature-lights" />;
}
