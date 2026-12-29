import type { Metadata } from "next";
import { TermsOfServiceView } from "@/components/pages/SecondaryPagesViews";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.terms;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/terms-of-service",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <TermsOfServiceView locale="en" />;
}
