import type { MetadataRoute } from "next";
import { getAllProducts, getAllBlogPosts } from "@/lib/data";
import {
  LOCALES,
  DEFAULT_LOCALE,
  getAbsoluteUrl,
  type Locale,
} from "@/lib/i18n";

function buildSitemapAlternates(basePath: string) {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[locale] = getAbsoluteUrl(locale, basePath);
  }
  languages["x-default"] = getAbsoluteUrl(DEFAULT_LOCALE, basePath);
  return { languages };
}

function expandLocalizedEntries(
  basePath: string,
  lastModified: Date,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number
): MetadataRoute.Sitemap {
  const alternates = buildSitemapAlternates(basePath);
  return LOCALES.map((locale: Locale) => ({
    url: getAbsoluteUrl(locale, basePath),
    lastModified,
    changeFrequency,
    priority: locale === DEFAULT_LOCALE ? priority : Math.max(0.3, Number((priority - 0.05).toFixed(2))),
    alternates,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const staticRoutes: {
    path: string;
    freq: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", freq: "weekly", priority: 1.0 },
    { path: "/products", freq: "weekly", priority: 0.9 },
    { path: "/products/in-ground-pool-lights", freq: "weekly", priority: 0.85 },
    { path: "/products/fountain-water-feature-lights", freq: "weekly", priority: 0.85 },
    { path: "/products/marine-saltwater-lights", freq: "weekly", priority: 0.85 },
    { path: "/blog", freq: "weekly", priority: 0.8 },
    { path: "/contact", freq: "monthly", priority: 0.75 },
    { path: "/about", freq: "monthly", priority: 0.65 },
    { path: "/factory", freq: "monthly", priority: 0.55 },
    { path: "/quality", freq: "monthly", priority: 0.55 },
    { path: "/certificates", freq: "monthly", priority: 0.55 },
    { path: "/resources", freq: "monthly", priority: 0.55 },
    { path: "/privacy-policy", freq: "yearly", priority: 0.3 },
    { path: "/terms-of-service", freq: "yearly", priority: 0.3 },
  ];

  for (const route of staticRoutes) {
    entries.push(
      ...expandLocalizedEntries(route.path, now, route.freq, route.priority)
    );
  }

  // 全产品详情页（含 3 款新增蓝海盐水/DMX512 音乐喷泉 SKU）
  for (const product of getAllProducts("en")) {
    entries.push(
      ...expandLocalizedEntries(
        `/products/${product.slug}`,
        now,
        "monthly",
        product.blueOcean ? 0.9 : 0.8
      )
    );
  }

  // 全部技术博客文章
  for (const post of getAllBlogPosts("en")) {
    entries.push(
      ...expandLocalizedEntries(
        `/blog/${post.slug}`,
        new Date(post.date),
        "monthly",
        0.7
      )
    );
  }

  return entries;
}
