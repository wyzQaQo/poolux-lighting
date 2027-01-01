import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { FadeContent } from "@/components/shared/FadeContent";
import { ProductCard } from "@/components/products/ProductCard";
import { Badge } from "@/components/ui/badge";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "@/components/layout/SEO";
import {
  Waves,
  Droplets,
  Anchor,
  ArrowRight,
  Shield,
  Zap,
  CheckCircle2,
  Send,
} from "lucide-react";
import {
  getProductsByCategory,
  getCategoryBySlug,
  getCategories,
} from "@/lib/data";
import { getAbsoluteUrl, localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { LinkedText } from "@/components/shared/LinkedText";
import type { ProductCategory } from "@/lib/types";

interface CategoryPageViewProps {
  locale: Locale;
  categorySlug: ProductCategory;
}

const HERO_IMAGE_BY_CATEGORY: Record<
  ProductCategory,
  { src: string; alt: Record<Locale, string> }
> = {
  "in-ground-pool-lights": {
    src: "/images/products/in-ground-pool-lights-hero.jpg",
    alt: {
      en: "IP68 SS316L flush-mount LED underwater light installed in a tiled resort swimming pool",
      es: "Foco LED empotrable IP68 SS316L instalado en una piscina revestida con mosaico",
      fr: "Projecteur LED encastrable IP68 SS316L installé dans une piscine en mosaïque",
      de: "Eingebauter IP68 SS316L Unterwasser-LED-Scheinwerfer in einem gefliesten Resortpool",
      ar: "كشاف مسبح غاطس IP68 من فولاذ SS316L مثبت في مسبح منتجع مبلط بالفسيفساء",
    },
  },
  "fountain-water-feature-lights": {
    src: "/images/products/fountain-lights-hero.jpg",
    alt: {
      en: "Synchronized DMX512 RGBW musical fountain illuminated at night with underwater LED lights",
      es: "Fuente musical DMX512 iluminada de noche con luces LED subacuáticas RGBW",
      fr: "Fontaine musicale synchronisée en DMX512 illuminée la nuit par projecteurs LED RGBW",
      de: "Bei Nacht beleuchtete DMX512-Musikfontäne mit RGBW-Unterwasser-LED-Scheinwerfern",
      ar: "نافورة موسيقية متزامنة بنظام DMX512 مضاءة ليلاً بكشافات LED تحت الماء بألوان RGBW",
    },
  },
  "marine-saltwater-lights": {
    src: "/images/products/marine-saltwater-hero.jpg",
    alt: {
      en: "Beachfront saltwater resort swimming pool designed for SS316L marine-grade underwater LED lighting",
      es: "Piscina de agua salada en resort frente al mar diseñada para luminarias subacuáticas SS316L",
      fr: "Piscine d'eau salée de resort côtier équipée d'éclairage subaquatique marin SS316L",
      de: "Salzwasser-Resortpool am Strand für korrosionsfeste SS316L-Unterwasser-LED-Leuchten",
      ar: "مسبح مياه مالحة في منتجع ساحلي مهيأ لأنظمة الإضاءة البحرية تحت الماء من فولاذ SS316L",
    },
  },
};

export function CategoryPageView({
  locale,
  categorySlug,
}: CategoryPageViewProps) {
  const category = getCategoryBySlug(categorySlug, locale)!;
  const products = getProductsByCategory(categorySlug, locale);
  const otherCategories = getCategories(locale).filter(
    (c) => c.slug !== categorySlug
  );
  const msg = getMessages(locale);
  const heroImg = HERO_IMAGE_BY_CATEGORY[categorySlug];

  const Icon =
    categorySlug === "fountain-water-feature-lights"
      ? Droplets
      : categorySlug === "marine-saltwater-lights"
      ? Anchor
      : Waves;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: msg.nav.home, url: getAbsoluteUrl(locale, "/") },
    { name: msg.nav.products, url: getAbsoluteUrl(locale, "/products") },
    {
      name: category.name,
      url: getAbsoluteUrl(locale, `/products/${categorySlug}`),
    },
  ]);

  const faqs = [
    {
      question:
        locale === "es"
          ? `¿Qué material utilizan las luminarias de la categoría ${category.name}?`
          : locale === "fr"
          ? `Quel matériau est utilisé pour la gamme ${category.name}\u202F?`
          : locale === "de"
          ? `Aus welchem Werkstoff bestehen die Leuchten der Kategorie ${category.name}?`
          : locale === "ar"
          ? `ما هي المادة المستخدمة في تصنيع فئة ${category.name}؟`
          : `What housing material is used across ${category.name}?`,
      answer:
        locale === "es"
          ? "Todas las carcasas, biseles, tornillería y prensaestopas se fabrican en acero inoxidable marino SS316L (EN 1.4404) con encapsulado IP68."
          : locale === "fr"
          ? "Tous les corps, collerettes, vis et presse-étoupes sont usinés en inox marin SS316L (EN 1.4404) avec résinage IP68."
          : locale === "de"
          ? "Gehäuse, Blenden, Schrauben und Kabelverschraubungen bestehen durchgängig aus Marine-Edelstahl SS316L (EN 1.4404) mit IP68-Vollverguss."
          : locale === "ar"
          ? "تصنع الهياكل والإطارات والبراغي وسدادات الكابل كاملة من فولاذ SS316L البحري (EN 1.4404) مع حقن راتنج كامل IP68."
          : "Every luminaire uses SS316L (EN 1.4404) stainless steel across housing, bezel, fasteners, and cable gland with full IP68 resin potting.",
    },
  ];

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }}
      />
      <div className="min-h-screen">
        <section className="border-b border-white/10 bg-[#0A1628]/50 py-20 pt-28">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <FadeContent>
              <nav className="mb-6 flex items-center gap-2 text-sm text-white/45">
                <Link href={localizePath(locale, "/")} className="hover:text-white">
                  {msg.nav.home}
                </Link>
                <span>/</span>
                <Link
                  href={localizePath(locale, "/products")}
                  className="hover:text-white"
                >
                  {msg.nav.products}
                </Link>
                <span>/</span>
                <span className="text-white/85">{category.name}</span>
              </nav>

              <Badge className="mb-4 border-[#0EA5E9]/30 bg-[#0EA5E9]/10 text-[#38BDF8]">
                <Icon className="me-1.5 h-3.5 w-3.5" aria-hidden="true" />
                {msg.categoriesSection.label}
              </Badge>

              <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
                {category.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
                <LinkedText slug={category.slug} locale={locale} para="desc" text={category.description} />
              </p>

              <div className="relative mt-8 aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={heroImg.src}
                  alt={heroImg.alt[locale]}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
            </FadeContent>
          </div>
        </section>

        <section className="border-b border-white/10 bg-white/[0.01] py-6">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="flex flex-wrap justify-center gap-6 md:gap-12" dir="ltr">
              {[
                { icon: Shield, label: "SS316L (EN 1.4404)" },
                { icon: Zap, label: "12V / 24V DC SELV" },
                { icon: Droplets, label: "IP68 Continuous Submersion" },
                { icon: CheckCircle2, label: "100% Air-Tightness Tested" },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center gap-2 text-sm text-white/65"
                >
                  <spec.icon className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
                  <span>{spec.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 相关品类交叉内链 */}
        <section className="section-defer border-t border-white/10 py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="mb-8 text-2xl font-bold text-white">
              {msg.productsUi.relatedProducts}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {otherCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={localizePath(locale, `/products/${cat.slug}`)}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-[#0EA5E9]/30"
                >
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-[#38BDF8]">
                      {cat.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-white/55">
                      {cat.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="ms-4 h-5 w-5 shrink-0 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-[#38BDF8] rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
            <h2 className="text-2xl font-bold text-white">
              {msg.productsUi.readyToSpecify} {category.name}?
            </h2>
            <p className="mt-3 text-white/55">{msg.productsUi.readyDesc}</p>
            <div className="mt-6 flex justify-center">
              <Link
                href={localizePath(locale, "/contact")}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-white"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{msg.productsUi.requestQuoteCta}</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
