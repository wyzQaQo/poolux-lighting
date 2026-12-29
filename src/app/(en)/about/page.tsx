import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.about;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/about",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <AboutPageView locale="en" />;
}
