import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailView } from "@/components/pages/BlogDetailView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/data";
import { NON_DEFAULT_LOCALES, isNonDefaultLocale } from "@/lib/i18n";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts("en");
  return NON_DEFAULT_LOCALES.flatMap((locale) =>
    posts.map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const post = getBlogPostBySlug(slug, locale);
  if (!post) return { title: "Article Not Found" };
  return buildPageMetadata({
    locale,
    basePath: `/blog/${post.slug}`,
    title: post.seo.title,
    description: post.seo.description,
    keywords: post.seo.keywords,
    ogImage: post.coverImage,
    type: "article",
    publishedTime: post.date,
    authors: [post.author],
  });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <BlogDetailView locale={locale} slug={slug} />;
}
