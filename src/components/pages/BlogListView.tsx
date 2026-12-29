import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { FadeContent } from "@/components/shared/FadeContent";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";
import { getAllBlogPosts } from "@/lib/data";
import { generateFAQSchema } from "@/components/layout/SEO";
import { localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface BlogListViewProps {
  locale: Locale;
}

export function BlogListView({ locale }: BlogListViewProps) {
  const posts = getAllBlogPosts(locale);
  const t = getMessages(locale).blogSection;

  const faqs = [
    {
      question:
        locale === "es"
          ? "¿Qué temas cubre el blog técnico de Poolux Lighting?"
          : locale === "fr"
          ? "Quels sujets couvre le blog technique Poolux Lighting\u202F?"
          : locale === "de"
          ? "Welche Themen behandelt der Poolux Technik-Blog?"
          : locale === "ar"
          ? "ما المواضيع التي تغطيها مدونة Poolux الفنية؟"
          : "What technical topics does the Poolux engineering blog cover?",
      answer:
        locale === "es"
          ? "Metalurgia SS316L vs. SS304, seguridad eléctrica SELV 12V/24V DC, sincronización DMX512/RDM para fuentes musicales, ensayos IP68 y prevención de corrosión en agua salada."
          : locale === "fr"
          ? "Métallurgie SS316L vs SS304, sécurité SELV 12V/24V DC, pilotage DMX512/RDM de fontaines musicales, essais IP68 et protection en eau salée."
          : locale === "de"
          ? "SS316L vs. SS304 Werkstoffkunde, 12V/24V DC SELV-Sicherheit, DMX512/RDM-Fontänensteuerung, IP68-Druckprüfungen und Salzwasser-Korrosionsschutz."
          : locale === "ar"
          ? "مقارنة معادن SS316L مقابل SS304 وسلامة الجهد المنخفض 12V/24V DC SELV والتحكم DMX512/RDM للنوافير الموسيقية واختبارات IP68 ومقاومة التآكل الملحي."
          : "SS316L vs SS304 corrosion science, 12V/24V DC SELV electrical safety, DMX512/RDM musical fountain control, IP68 pressure testing, and saltwater pool engineering.",
    },
  ];

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }}
      />
      <div className="min-h-screen">
        <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <FadeContent>
              <span className="mb-3 inline-block rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
                {t.label}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
                {t.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
                {t.description}
              </p>
            </FadeContent>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <FadeContent key={post.slug} delay={i * 0.08}>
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
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                        <h2 className="mb-2 line-clamp-2 text-lg font-semibold text-white transition-colors group-hover:text-[#38BDF8]">
                          {post.title}
                        </h2>
                        <p className="mb-4 flex-1 line-clamp-3 text-sm leading-relaxed text-white/55">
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
          </div>
        </section>
      </div>
    </>
  );
}
