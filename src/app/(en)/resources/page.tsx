import type { Metadata } from "next";
import { ResourcesPageView } from "@/components/pages/SecondaryPagesViews";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.resources;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/resources",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <ResourcesPageView locale="en" />;
}
