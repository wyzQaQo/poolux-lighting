import type { Metadata } from "next";
import { ContactPageView } from "@/components/pages/ContactPageView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.contact;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/contact",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <ContactPageView locale="en" />;
}
