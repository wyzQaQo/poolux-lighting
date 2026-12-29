import type { Metadata } from "next";
import { BlogDetailView } from "@/components/pages/BlogDetailView";
import { buildPageMetadata } from "@/components/layout/SEO";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogPosts("en").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug, "en");
  if (!post) return { title: "Article Not Found" };
  return buildPageMetadata({
    locale: "en",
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
  const { slug } = await params;
  return <BlogDetailView locale="en" slug={slug} />;
}
