import productsData from "@/data/products.json";
import type {
  Product,
  ProductCategoryMeta,
  BlogPost,
  CompanyInfo,
} from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import {
  localizeProduct,
  localizeCategory,
  localizeBlogPost,
  EN_BLOG_SECTIONS,
} from "@/lib/localized-content";
import { readFileSync, readdirSync, existsSync } from "fs";
import path from "path";

// 产品数据访问层（支持多语言实时投影）

export function getAllProducts(locale: Locale = "en"): Product[] {
  return (productsData.products as Product[]).map((p) =>
    localizeProduct(p, locale)
  );
}

export function getBlueOceanProducts(locale: Locale = "en"): Product[] {
  return getAllProducts(locale).filter((p) => p.blueOcean);
}

export function getProductBySlug(
  slug: string,
  locale: Locale = "en"
): Product | undefined {
  const found = (productsData.products as Product[]).find(
    (p) => p.slug === slug
  );
  return found ? localizeProduct(found, locale) : undefined;
}

export function getProductsByCategory(
  category: string,
  locale: Locale = "en"
): Product[] {
  return getAllProducts(locale).filter((p) => p.category === category);
}

export function getRelatedProducts(
  slugs: string[],
  locale: Locale = "en"
): Product[] {
  return getAllProducts(locale).filter((p) => slugs.includes(p.slug));
}

export function getCategories(locale: Locale = "en"): ProductCategoryMeta[] {
  return (productsData.categories as ProductCategoryMeta[]).map((c) =>
    localizeCategory(c, locale)
  );
}

export function getCategoryBySlug(
  slug: string,
  locale: Locale = "en"
): ProductCategoryMeta | undefined {
  const found = (productsData.categories as ProductCategoryMeta[]).find(
    (c) => c.slug === slug
  );
  return found ? localizeCategory(found, locale) : undefined;
}

export function getCertifications() {
  return productsData.certifications;
}

export function getCompanyInfo(): CompanyInfo {
  return productsData.company as CompanyInfo;
}

// 博客数据访问层（内置技术文章 + 可选 MDX 扩展）

const blogPosts: BlogPost[] = [
  {
    slug: "ss316-vs-ss304-underwater-pool-lights",
    title:
      "SS316L vs SS304 Underwater Pool Lights: Why Material Grade Is Decisive",
    excerpt:
      "Why SS304 pool lights corrode within months in chlorinated or saltwater basins, and how SS316L molybdenum metallurgy prevents rust staining.",
    date: "2026-05-15",
    author: "Poolux Engineering Team",
    category: "Material Science",
    tags: ["SS316L", "corrosion", "material science", "saltwater"],
    readTime: 8,
    coverImage: "/images/blog/ss316-vs-ss304.jpg",
    coverAlt:
      EN_BLOG_SECTIONS["ss316-vs-ss304-underwater-pool-lights"].coverAlt,
    sections:
      EN_BLOG_SECTIONS["ss316-vs-ss304-underwater-pool-lights"].sections,
    seo: {
      title: "SS316L vs SS304 Underwater Pool Lights | Material Guide",
      description:
        "Metallurgical comparison of SS316L vs SS304 for chlorinated and saltwater underwater pool lights. Prevent chloride pitting and tile rust stains.",
      keywords: [
        "SS316L vs SS304",
        "underwater pool light material",
        "marine grade stainless steel",
        "pool light corrosion",
        "saltwater pool LED",
      ],
    },
  },
  {
    slug: "12v-24v-low-voltage-commercial-pool-lighting-safety",
    title:
      "12V vs 24V Low-Voltage Pool Lighting: Complete Safety & Wiring Guide",
    excerpt:
      "Engineering reference for SELV safety under IEC 60364-7-702 and NEC 680, copper AWG voltage-drop sizing, and commercial transformer margins.",
    date: "2026-05-10",
    author: "Poolux Engineering Team",
    category: "Safety & Compliance",
    tags: ["12V DC", "24V DC", "SELV", "electrical safety", "transformer"],
    readTime: 10,
    coverImage: "/images/blog/low-voltage-safety.jpg",
    coverAlt:
      EN_BLOG_SECTIONS["12v-24v-low-voltage-commercial-pool-lighting-safety"]
        .coverAlt,
    sections:
      EN_BLOG_SECTIONS["12v-24v-low-voltage-commercial-pool-lighting-safety"]
        .sections,
    seo: {
      title: "12V vs 24V DC SELV Commercial Pool Lighting Safety",
      description:
        "Guide to 12V/24V DC SELV underwater pool lighting safety, IEC 60364-7-702 compliance, transformer sizing, and AWG voltage-drop calculations.",
      keywords: [
        "12V 24V low voltage commercial pool lighting",
        "SELV pool light safety",
        "IP68 certified underwater lights",
        "pool light transformer sizing",
        "voltage drop calculation pool",
      ],
    },
  },
  {
    slug: "dmx512-programmable-resort-pool-lighting-guide",
    title:
      "DMX512 Programmable Resort Pool & Musical Fountain Lighting Explained",
    excerpt:
      "How coastal resorts synchronize 50+ underwater RGBW luminaires using DMX512-A, RDM remote addressing, and high-frequency flicker-free PWM.",
    date: "2026-05-05",
    author: "Poolux Engineering Team",
    category: "Control Systems",
    tags: ["DMX512", "RDM", "RGBW", "musical fountain", "resort"],
    readTime: 9,
    coverImage: "/images/blog/dmx512-control.jpg",
    coverAlt:
      EN_BLOG_SECTIONS["dmx512-programmable-resort-pool-lighting-guide"]
        .coverAlt,
    sections:
      EN_BLOG_SECTIONS["dmx512-programmable-resort-pool-lighting-guide"]
        .sections,
    seo: {
      title: "DMX512 Resort Pool & Musical Fountain RGBW Sync Guide",
      description:
        "Design synchronized RGBW underwater lighting for resort pools and musical fountains using DMX512-A, RDM addressing, and flicker-free PWM.",
      keywords: [
        "DMX512 programmable resort pool lighting",
        "RGBW musical fountain controller",
        "DMX512 pool light control",
        "RDM underwater lighting",
        "resort water feature DMX",
      ],
    },
  },
  {
    slug: "ip68-certified-underwater-lights-factory-testing",
    title:
      "IP68 Waterproofing Verification: 100% Air-Tightness & 48h Pressure Testing",
    excerpt:
      "Why vacuum resin potting, pneumatic micro-leak checks, and 48-hour submerged pressure chambers outperform batch sampling for underwater LEDs.",
    date: "2026-04-28",
    author: "Poolux Quality Team",
    category: "Quality & Testing",
    tags: ["IP68", "quality control", "pressure testing", "resin potting"],
    readTime: 7,
    coverImage: "/images/blog/ip68-testing.jpg",
    coverAlt:
      EN_BLOG_SECTIONS["ip68-certified-underwater-lights-factory-testing"]
        .coverAlt,
    sections:
      EN_BLOG_SECTIONS["ip68-certified-underwater-lights-factory-testing"]
        .sections,
    seo: {
      title: "IP68 Underwater LED Air-Tightness & Pressure Testing",
      description:
        "How every IP68 underwater pool and fountain light is verified with 100% pneumatic leak screening, vacuum resin potting, and 48h pressure tests.",
      keywords: [
        "IP68 underwater lights testing",
        "pool light air-tightness test",
        "underwater light quality control",
        "IP68 resin potting",
      ],
    },
  },
  {
    slug: "how-to-prevent-corrosion-in-saltwater-pools",
    title:
      "How to Prevent Corrosion in Saltwater Pools & Coastal Resort Basins",
    excerpt:
      "Five essential specification rules for salt-chlorinated (3,500–5,000 ppm) and seawater (35,000 ppm) pools: passivated SS316L, FKM seals, and ASTM B117.",
    date: "2026-04-20",
    author: "Poolux Engineering Team",
    category: "Saltwater Engineering",
    tags: ["saltwater", "corrosion prevention", "SS316L", "ASTM B117"],
    readTime: 9,
    coverImage: "/images/blog/saltwater-corrosion.jpg",
    coverAlt:
      EN_BLOG_SECTIONS["how-to-prevent-corrosion-in-saltwater-pools"].coverAlt,
    sections:
      EN_BLOG_SECTIONS["how-to-prevent-corrosion-in-saltwater-pools"].sections,
    seo: {
      title: "Prevent Corrosion in Saltwater Pools | SS316L Guide",
      description:
        "Five critical specs to prevent underwater LED corrosion in salt-chlorinated and seawater resort pools: passivated SS316L, FKM, and ASTM B117.",
      keywords: [
        "how to prevent corrosion in saltwater pools",
        "saltwater pool LED lights",
        "SS316L underwater light",
        "ASTM B117 pool lighting",
      ],
    },
  },
];

function parseFrontmatter(
  raw: string
): { data: Record<string, unknown>; content: string } | null {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;

  const frontmatterStr = match[1];
  const content = match[2];
  const data: Record<string, unknown> = {};
  const lines = frontmatterStr.split("\n");
  let currentKey: string | null = null;
  let currentArray: string[] = [];

  for (const line of lines) {
    const arrayMatch = line.match(/^\s+-\s+"(.*)"$/);
    if (arrayMatch && currentKey) {
      currentArray.push(arrayMatch[1]);
      continue;
    } else if (currentKey) {
      if (currentArray.length > 0) {
        data[currentKey] = currentArray;
      }
      currentKey = null;
      currentArray = [];
    }

    const kvMatch = line.match(/^(\w+):\s*"(.*)"$/);
    if (kvMatch) {
      data[kvMatch[1]] = kvMatch[2];
      currentKey = kvMatch[1];
      currentArray = [];
      continue;
    }

    const unquotedKv = line.match(/^(\w+):\s*(.+)$/);
    if (unquotedKv) {
      data[unquotedKv[1]] = unquotedKv[2].trim();
    }
  }

  if (currentKey && currentArray.length > 0) {
    data[currentKey] = currentArray;
  }

  return { data, content };
}

function loadMdxBlogPosts(): BlogPost[] {
  const blogDir = path.join(process.cwd(), "src", "data", "blog");
  if (!existsSync(blogDir)) return [];

  try {
    const files = readdirSync(blogDir).filter((f) => f.endsWith(".mdx"));
    return files
      .map((file) => {
        try {
          const raw = readFileSync(path.join(blogDir, file), "utf-8");
          const parsed = parseFrontmatter(raw);
          if (!parsed) return null;

          const { data } = parsed;
          const wordCount = parsed.content.split(/\s+/).length;
          const readTime = Math.max(1, Math.round(wordCount / 200));
          const excerpt =
            (parsed.content
              .replace(/[#*`>\-\n]/g, " ")
              .replace(/\s+/g, " ")
              .trim()
              .slice(0, 180) || "") + "...";

          return {
            slug: (data.slug as string) || file.replace(".mdx", ""),
            title: (data.title as string) || "Untitled",
            excerpt,
            date:
              (data.publishedAt as string) ||
              new Date().toISOString().split("T")[0],
            author: (data.author as string) || "Poolux Engineering Team",
            category: (data.category as string) || "Engineering",
            tags: (data.keywords as string[]) || [],
            readTime,
            coverImage:
              (data.featuredImage as string) || "/images/og-default.jpg",
            coverAlt: (data.title as string) || "Poolux underwater LED article",
            seo: {
              title: (data.title as string) || "Untitled",
              description: (data.description as string) || excerpt,
              keywords: (data.keywords as string[]) || [],
            },
          } as BlogPost;
        } catch {
          return null;
        }
      })
      .filter((p): p is BlogPost => p !== null);
  } catch {
    return [];
  }
}

let _cachedMdxPosts: BlogPost[] | null = null;

function getMdxPosts(): BlogPost[] {
  if (process.env.NODE_ENV === "development") {
    return loadMdxBlogPosts();
  }
  if (!_cachedMdxPosts) {
    _cachedMdxPosts = loadMdxBlogPosts();
  }
  return _cachedMdxPosts;
}

export function getAllBlogPosts(locale: Locale = "en"): BlogPost[] {
  const mdxPosts = getMdxPosts();
  const merged = new Map<string, BlogPost>();
  for (const post of blogPosts) {
    merged.set(post.slug, post);
  }
  for (const post of mdxPosts) {
    merged.set(post.slug, post);
  }

  return Array.from(merged.values())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((post) => localizeBlogPost(post, locale));
}

export function getBlogPostBySlug(
  slug: string,
  locale: Locale = "en"
): BlogPost | undefined {
  return getAllBlogPosts(locale).find((p) => p.slug === slug);
}
