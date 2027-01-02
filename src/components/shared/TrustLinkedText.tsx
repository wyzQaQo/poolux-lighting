import Link from "next/link";
import { localizePath, type Locale } from "@/lib/i18n";
import { getTrustLink } from "@/lib/internal-links-trust";

interface TrustLinkedTextProps {
  paragraph: string;
  locale: Locale;
  text: string;
}

/**
 * 信任页/公司页正文段落的行内链接渲染。
 * 只把该段原文中「已存在的连续子串」包成指向真实产品页的 <Link>，
 * 不新增、不改写、不删除任何原有字符；找不到锚文本时原样输出纯文本。
 */
export function TrustLinkedText({ paragraph, locale, text }: TrustLinkedTextProps) {
  const link = getTrustLink(paragraph, locale);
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
