import type { Metadata } from "next";
import { FactoryPageView } from "@/components/pages/SecondaryPagesViews";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.factory;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/factory",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <FactoryPageView locale="en" />;
}
