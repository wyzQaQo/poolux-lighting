import type { Metadata } from "next";
import { CertificatesPageView } from "@/components/pages/SecondaryPagesViews";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.certificates;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/certificates",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <CertificatesPageView locale="en" />;
}
