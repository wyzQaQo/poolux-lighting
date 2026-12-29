import type { Metadata } from "next";
import { QualityPageView } from "@/components/pages/SecondaryPagesViews";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.quality;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/quality",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <QualityPageView locale="en" />;
}
