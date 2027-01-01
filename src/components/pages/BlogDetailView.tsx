import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FadeContent } from "@/components/shared/FadeContent";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Send,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/components/layout/SEO";
import {
  BASE_URL,
  getAbsoluteUrl,
  localizePath,
  type Locale,
} from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { LinkedText } from "@/components/shared/LinkedText";

interface BlogDetailViewProps {
  locale: Locale;
  slug: string;
}

export function BlogDetailView({ locale, slug }: BlogDetailViewProps) {
  const post = getBlogPostBySlug(slug, locale);
  if (!post) notFound();

  const msg = getMessages(locale);
  const t = msg.blogSection;
  const allPosts = getAllBlogPosts(locale);
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const postUrl = getAbsoluteUrl(locale, `/blog/${post.slug}`);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: msg.nav.home, url: getAbsoluteUrl(locale, "/") },
    { name: msg.nav.blog, url: getAbsoluteUrl(locale, "/blog") },
    { name: post.title, url: postUrl },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${BASE_URL}${post.coverImage}`,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Poolux Lighting",
      url: BASE_URL,
    },
    mainEntityOfPage: postUrl,
  };

  return (
    <>
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="min-h-screen pt-16">
        <div className="border-b border-white/10 bg-[#0A1628]/50">
          <div className="mx-auto max-w-7xl px-4 py-3 md:px-8">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-white/45">
              <Link href={localizePath(locale, "/")} className="hover:text-white">
                {msg.nav.home}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              <Link
                href={localizePath(locale, "/blog")}
                className="hover:text-white"
              >
                {msg.nav.blog}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              <span className="inline-block max-w-[260px] truncate text-white/85">
                {post.title}
              </span>
            </nav>
          </div>
        </div>

        <article className="py-14">
          <div className="mx-auto max-w-3xl px-4 md:px-8">
            <FadeContent>
              <Link
                href={localizePath(locale, "/blog")}
                className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.backToBlog}</span>
              </Link>

              <div className="mb-4 flex flex-wrap items-center gap-3">
                <Badge className="border-[#0EA5E9]/30 bg-[#0EA5E9]/10 text-[#38BDF8]">
                  {post.category}
                </Badge>
                <span className="flex items-center gap-1 text-xs text-white/45" dir="ltr">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1 text-xs text-white/45">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readTime} {t.readMore}
                </span>
                <span className="flex items-center gap-1 text-xs text-white/45">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.author}
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              <div className="mt-4 flex flex-wrap gap-2" dir="ltr">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/55"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A1628]">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>

              <Separator className="my-8 bg-white/10" />

              {/* 真实工程技术正文 */}
              <div className="space-y-8 text-base leading-relaxed text-white/75">
                <p className="text-lg text-white/80">
                  <LinkedText slug={post.slug} locale={locale} para="p1" text={post.excerpt} />
                </p>

                {post.sections?.map((sec, secIdx) => (
                  <section key={sec.heading} className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">
                      {sec.heading}
                    </h2>
                    {sec.paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="text-white/70">
                        {secIdx === 0 && pIdx === 0 ? (
                          <LinkedText slug={post.slug} locale={locale} para="p2" text={para} />
                        ) : (
                          para
                        )}
                      </p>
                    ))}
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-5">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-sm text-white/80">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* 底部询盘卡片 */}
              <div className="mt-12 rounded-2xl border border-[#0EA5E9]/25 bg-gradient-to-br from-[#0EA5E9]/10 to-transparent p-6 text-center md:p-8">
                <h3 className="text-xl font-semibold text-white">{t.ctaTitle}</h3>
                <p className="mt-2 text-sm text-white/60">{t.ctaDesc}</p>
                <div className="mt-5 flex justify-center">
                  <Link
                    href={localizePath(locale, "/contact")}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-white"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.ctaButton}</span>
                  </Link>
                </div>
              </div>
            </FadeContent>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="section-defer border-t border-white/10 py-16">
            <div className="mx-auto max-w-7xl px-4 md:px-8">
              <h2 className="mb-8 text-2xl font-bold text-white">
                {t.relatedArticles}
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {relatedPosts.map((rp) => (
                  <Link
                    key={rp.slug}
                    href={localizePath(locale, `/blog/${rp.slug}`)}
                    className="group block rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-[#0EA5E9]/30"
                  >
                    <Badge className="mb-3 border-[#0EA5E9]/30 bg-[#0EA5E9]/10 text-[#38BDF8]">
                      {rp.category}
                    </Badge>
                    <h3 className="mb-2 line-clamp-2 text-base font-semibold text-white transition-colors group-hover:text-[#38BDF8]">
                      {rp.title}
                    </h3>
                    <p className="text-xs text-white/45" dir="ltr">
                      {rp.date} · {rp.readTime} min
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
