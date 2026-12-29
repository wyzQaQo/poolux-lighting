import type { Metadata } from "next";
import { PrivacyPolicyView } from "@/components/pages/SecondaryPagesViews";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getMessages } from "@/lib/messages";

const pageMeta = getMessages("en").meta.pages.privacy;

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  basePath: "/privacy-policy",
  title: pageMeta.title,
  description: pageMeta.description,
});

export default function Page() {
  return <PrivacyPolicyView locale="en" />;
}
