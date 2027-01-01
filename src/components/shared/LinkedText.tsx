import Link from "next/link";
import { localizePath, type Locale } from "@/lib/i18n";
import { getParagraphLink } from "@/lib/internal-links";

interface LinkedTextProps {
  slug: string;
  locale: Locale;
  para: "p1" | "p2" | "tag" | "desc";
  text: string;
}

/**
 * 把段落原文中「已存在的连续子串」包成指向真实产品页的站内链接。
 * 只包裹锚文本，不新增、不改写、不删除任何原有字符；找不到锚文本时原样输出纯文本。
 */
export function LinkedText({ slug, locale, para, text }: LinkedTextProps) {
  const link = getParagraphLink(slug, locale, para);
  if (!link || !text) return <>{text}</>;
  const idx = text.indexOf(link.anchor);
  if (idx < 0) return <>{text}</>;
  const before = text.slice(0, idx);
  const after = text.slice(idx + link.anchor.length);
  return (
    <>
      {before}
      <Link
        href={localizePath(locale, link.url)}
        className="text-[#38BDF8] underline decoration-[#38BDF8]/40 underline-offset-4 transition-colors hover:text-[#7DD3FC] hover:decoration-[#7DD3FC]"
      >
        {link.anchor}
      </Link>
      {after}
    </>
  );
}
