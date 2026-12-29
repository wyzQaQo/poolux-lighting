import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeContent } from "@/components/shared/FadeContent";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { getAllBlogPosts } from "@/lib/data";
import { localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface BlogPreviewProps {
  locale: Locale;
}

export function BlogPreview({ locale }: BlogPreviewProps) {
  const posts = getAllBlogPosts(locale).slice(0, 3);
  const t = getMessages(locale).blogSection;

  return (
    <section className="section-defer py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          label={t.label}
          title={t.title}
          description={t.description}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <FadeContent key={post.slug} delay={i * 0.1}>
              <SpotlightCard className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all hover:border-[#0EA5E9]/25">
                <Link
                  href={localizePath(locale, `/blog/${post.slug}`)}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0A1628]">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3">
                      <Badge
                        variant="secondary"
                        className="border-[#0EA5E9]/30 bg-[#0EA5E9]/10 text-[#38BDF8]"
                      >
                        {post.category}
                      </Badge>
                    </div>
                    <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-white transition-colors group-hover:text-[#38BDF8]">
                      {post.title}
                    </h3>
                    <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-white/55">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 border-t border-white/10 pt-4 text-xs text-white/45">
                      <span className="flex items-center gap-1" dir="ltr">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readTime} {t.readMore}
                      </span>
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>

        <FadeContent className="mt-10 text-center">
          <Link
            href={localizePath(locale, "/blog")}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            <span>{t.viewAll}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </FadeContent>
      </div>
    </section>
  );
}
