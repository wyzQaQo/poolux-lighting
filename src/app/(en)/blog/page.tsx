import type { Metadata } from "next";
import { BlogListView } from "@/components/pages/BlogListView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.blog;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/blog",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <BlogListView locale="en" />;
}
