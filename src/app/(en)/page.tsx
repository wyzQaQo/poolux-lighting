import type { Metadata } from "next";
import { HomePageView } from "@/components/pages/HomePageView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.home;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <HomePageView locale="en" />;
}
