import type { Metadata } from "next";
import {
  BASE_URL,
  CONTACT_EMAIL,
  WHATSAPP_TEL,
  LOCALE_CONFIG,
  buildAlternates,
  getAbsoluteUrl,
  type Locale,
} from "@/lib/i18n";

interface PageMetadataProps {
  locale: Locale;
  basePath: string;
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
}

/**
 * 构建单页面完整多语言 Metadata（含自引用绝对 canonical 与全语种双向 hreflang + x-default）
 */
export function buildPageMetadata({
  locale,
  basePath,
  title,
  description,
  keywords = [],
  ogImage = "/images/og-default.jpg",
  type = "website",
  publishedTime,
  authors,
}: PageMetadataProps): Metadata {
  const alternates = buildAlternates(locale, basePath);
  const ogUrl = getAbsoluteUrl(locale, basePath);
  const ogLocale = LOCALE_CONFIG[locale].ogLocale;

  return {
    title: { absolute: title },
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    metadataBase: new URL(BASE_URL),
    alternates,
    openGraph: {
      title,
      description,
      url: ogUrl,
      siteName: "Poolux Lighting",
      locale: ogLocale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

// 结构化数据（JSON-LD）生成器

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Poolux Lighting",
    url: BASE_URL,
    logo: `${BASE_URL}/logo.svg`,
    description:
      "IP68 SS316L commercial underwater LED systems engineered for saltwater resort pools, DMX512 musical fountains, and marine infrastructure.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Zhongshan",
      addressRegion: "Guangdong",
      addressCountry: "CN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: WHATSAPP_TEL,
      contactType: "sales",
      email: CONTACT_EMAIL,
      availableLanguage: ["English", "Spanish", "French", "German", "Arabic"],
    },
  };
}

export function generateProductSchema(product: {
  name: string;
  description: string;
  image?: string | string[];
  url?: string;
  material?: string;
}) {
  const images = Array.isArray(product.image)
    ? product.image.map((img) =>
        img.startsWith("http") ? img : `${BASE_URL}${img}`
      )
    : product.image
    ? [product.image.startsWith("http") ? product.image : `${BASE_URL}${product.image}`]
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: images,
    url: product.url,
    material: product.material,
    brand: {
      "@type": "Brand",
      name: "Poolux Lighting",
    },
    manufacturer: {
      "@type": "Organization",
      name: "Poolux Lighting",
      url: BASE_URL,
    },
  };
}

export function generateFAQSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
