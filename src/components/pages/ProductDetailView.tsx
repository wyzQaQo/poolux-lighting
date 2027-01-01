import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeContent } from "@/components/shared/FadeContent";
import { TechSpecsTable } from "@/components/products/TechSpecsTable";
import { RGBWSimulator } from "@/components/products/RGBWSimulator";
import { TransformerCalculator } from "@/components/products/TransformerCalculator";
import { ProductCard } from "@/components/products/ProductCard";
import {
  generateProductSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
} from "@/components/layout/SEO";
import {
  ArrowLeft,
  Shield,
  Zap,
  Droplets,
  Send,
  ChevronRight,
  CheckCircle2,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "@/lib/data";
import {
  BASE_URL,
  WHATSAPP_URL,
  getAbsoluteUrl,
  localizePath,
  type Locale,
} from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { LinkedText } from "@/components/shared/LinkedText";

interface ProductDetailViewProps {
  locale: Locale;
  slug: string;
}

function getProductFaqs(locale: Locale) {
  if (locale === "es") {
    return [
      {
        question: "¿Es segura la alimentación 12V/24V DC para bañistas?",
        answer:
          "Sí. 12V y 24V DC cumplen con los límites de muy baja tensión de seguridad SELV (IEC 60364-7-702 y NEC 680) mediante transformador de aislamiento externo.",
      },
      {
        question: "¿Por qué utilizar acero inoxidable SS316L en lugar de SS304?",
        answer:
          "El SS316L contiene 2–3 % de molibdeno que evita picaduras y corrosión en agua clorada, electrólisis salina y entornos marinos costeros.",
      },
      {
        question: "¿Cómo se verifica la estanqueidad IP68 antes del envío?",
        answer:
          "Cada luminaria supera prueba neumática individual de microfugas y 48 horas de inmersión en cámara presurizada al doble de profundidad nominal.",
      },
      {
        question: "¿Pueden sincronizarse más de 50 luminarias mediante DMX512?",
        answer:
          "Sí. Un universo DMX512 gestiona hasta 512 canales (128 unidades RGBW de 4 canales) a 44 cuadros por segundo sin desfase perceptible.",
      },
    ];
  }
  if (locale === "fr") {
    return [
      {
        question: "L'alimentation 12V/24V DC est-elle sans danger pour les baigneurs\u202F?",
        answer:
          "Oui. Les tensions 12V et 24V DC relèvent de la très basse tension de sécurité SELV (IEC 60364-7-702) via un transformateur d'isolement hors zone humide.",
      },
      {
        question: "Pourquoi préférer l'inox SS316L à l'inox SS304\u202F?",
        answer:
          "L'inox SS316L contient 2 à 3\u202F% de molybdène contre la corrosion par piqûres en bassin chloré, électrolyse au sel et milieu marin.",
      },
      {
        question: "Comment l'étanchéité IP68 est-elle contrôlée avant expédition\u202F?",
        answer:
          "Chaque luminaire est soumis individuellement à un contrôle pneumatique puis à 48 heures en caisson de pression immergé.",
      },
    ];
  }
  if (locale === "de") {
    return [
      {
        question: "Ist 12V/24V DC Poolbeleuchtung für Badegäste sicher?",
        answer:
          "Ja. 12V und 24V DC entsprechen der Schutzkleinspannung SELV (IEC 60364-7-702) über externe Sicherheitstransformatoren außerhalb der Nasszone.",
      },
      {
        question: "Warum ist Edelstahl SS316L besser geeignet als SS304?",
        answer:
          "SS316L enthält 2–3 % Molybdän und schützt Gehäuse, Schrauben und Verschraubungen zuverlässig gegen Chlorid-Lochfraß in Chlor- und Salzwasser.",
      },
      {
        question: "Wie wird die Schutzart IP68 vor Versand geprüft?",
        answer:
          "Jede einzelne Leuchte durchläuft einen pneumatischen Mikrolecktest sowie einen 48-Stunden-Druckkammertest bei doppelter Nennwassertiefe.",
      },
    ];
  }
  if (locale === "ar") {
    return [
      {
        question: "هل إضاءة المسابح بجهد 12V/24V DC آمنة للسباحين؟",
        answer:
          "نعم، تعمل وفق معيار الجهد المنخفض الآمن SELV (IEC 60364-7-702) عبر محول عزل خارجي بعيداً عن المنطقة المغمورة.",
      },
      {
        question: "ما ميزة فولاذ SS316L مقارنة بفولاذ SS304؟",
        answer:
          "يضم SS316L نسبة 2–3% من الموليبدينوم المقاوم لتآكل الكلوريدات في المسابح المكلورة ومسابح الملح والبيئات الساحلية.",
      },
      {
        question: "كيف يتم التحقق من إحكام IP68 قبل الشحن؟",
        answer:
          "تخضع كل وحدة فردياً لاختبار تسرب هوائي ثم غمر تحت الضغط لمدة 48 ساعة عند ضعف العمق المقنن.",
      },
    ];
  }
  return [
    {
      question: "Is 12V/24V DC pool and fountain lighting safe for swimmers?",
      answer:
        "Yes. 12V and 24V DC fall within Safety Extra Low Voltage (SELV) limits under IEC 60364-7-702 and NEC 680 when supplied by a safety isolating transformer outside the wet zone.",
    },
    {
      question: "Why specify SS316L (EN 1.4404) instead of SS304?",
      answer:
        "SS316L contains 2–3% molybdenum to prevent chloride-induced pitting in chlorinated, salt-chlorinated, and coastal seawater basins across housing, screws, brackets, and cable glands.",
    },
    {
      question: "How is IP68 waterproofing verified before shipment?",
      answer:
        "Every individual luminaire undergoes pneumatic air-tightness leak screening followed by 48-hour submerged pressure testing at 2x rated depth.",
    },
    {
      question: "Can 50+ fixtures synchronize via DMX512 / RDM?",
      answer:
        "Yes. One ANSI E1.11 DMX512 universe drives 512 channels at up to 44Hz for lag-free multi-fixture RGBW control, with RDM remote diagnostics on supported series.",
    },
  ];
}

export function ProductDetailView({ locale, slug }: ProductDetailViewProps) {
  const product = getProductBySlug(slug, locale);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product.relatedProducts, locale);
  const msg = getMessages(locale);
  const ui = msg.productsUi;
  const faqs = getProductFaqs(locale);

  const productUrl = getAbsoluteUrl(locale, `/products/${product.slug}`);
  const productSchema = generateProductSchema({
    name: product.name,
    description: product.description,
    image: product.images,
    url: productUrl,
    material: `${product.specs.material} (EN 1.4404)`,
  });

  const productImageSchema = product.images.map((image, index) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: `${BASE_URL}${image}`,
    url: `${BASE_URL}${image}`,
    name: `${product.name} image ${index + 1}`,
    caption: product.imageAlts[index] || `${product.name} IP68 SS316L LED`,
  }));

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: msg.nav.home, url: getAbsoluteUrl(locale, "/") },
    { name: msg.nav.products, url: getAbsoluteUrl(locale, "/products") },
    { name: product.name, url: productUrl },
  ]);

  return (
    <>
      <Script
        id="product-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Script
        id="product-image-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productImageSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="min-h-screen pt-16">
        {/* 面包屑 */}
        <div className="border-b border-white/10 bg-[#0A1628]/50">
          <div className="mx-auto max-w-7xl px-4 py-3 md:px-8">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-white/45">
              <Link href={localizePath(locale, "/")} className="hover:text-white">
                {msg.nav.home}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              <Link
                href={localizePath(locale, "/products")}
                className="hover:text-white"
              >
                {msg.nav.products}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              <span className="text-white/85">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* 主视觉与核心规格 */}
        <section className="border-b border-white/10 bg-[#0A1628]/30 py-14">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <Link
              href={localizePath(locale, "/products")}
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              <span>{ui.backToProducts}</span>
            </Link>

            <div className="grid gap-12 lg:grid-cols-2">
              <FadeContent>
                <div className="mb-4 flex flex-wrap gap-2" dir="ltr">
                  <Badge className="border-[#0EA5E9]/25 bg-[#0EA5E9]/10 text-[#38BDF8]">
                    {product.specs.voltage}
                  </Badge>
                  <Badge className="border-[#10B981]/25 bg-[#10B981]/10 text-[#34D399]">
                    {product.specs.ipRating}
                  </Badge>
                  <Badge className="border-white/10 bg-white/5 text-white/75">
                    {product.specs.material}
                  </Badge>
                  <Badge className="border-white/10 bg-white/5 text-white/75">
                    {product.specs.controlProtocol}
                  </Badge>
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-2 text-lg text-[#38BDF8]">
                  <LinkedText slug={product.slug} locale={locale} para="tag" text={product.tagline} />
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
                  <LinkedText slug={product.slug} locale={locale} para="desc" text={product.description} />
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    { icon: Zap, label: ui.inputVoltage, value: product.specs.voltage },
                    { icon: Droplets, label: ui.waterproofRating, value: product.specs.ipRating },
                    { icon: Shield, label: ui.material, value: product.specs.material },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-[#0EA5E9]/20 bg-[#0EA5E9]/5 p-3 text-center"
                    >
                      <spec.icon
                        className="mx-auto mb-1 h-4 w-4 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <div className="text-[11px] text-white/50">{spec.label}</div>
                      <div dir="ltr" className="text-sm font-bold text-white">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={localizePath(locale, "/contact")}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0EA5E9]/25 hover:opacity-95"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{ui.requestQuoteCta}</span>
                  </Link>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 px-5 py-3 text-sm font-semibold text-[#34D399] transition-colors hover:bg-[#10B981]/20"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{ui.whatsappCta}</span>
                  </a>
                </div>
              </FadeContent>

              <FadeContent direction="right">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white">
                  <Image
                    src={product.images[0]}
                    alt={product.imageAlts[0] || `${product.name} IP68 SS316L LED`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {product.images.map((image, index) => (
                    <div
                      key={image}
                      className="relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-white"
                    >
                      <Image
                        src={image}
                        alt={
                          product.imageAlts[index] ||
                          `${product.name} detail ${index + 1}`
                        }
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </FadeContent>
            </div>
          </div>
        </section>

        {/* 规格表 / RGBW 模拟器 / 变压器计算器 / 原生 <details> FAQ */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <Tabs defaultValue="specs" className="w-full">
              <TabsList className="mb-8 h-auto w-full justify-start gap-1.5 overflow-x-auto bg-transparent p-0">
                <TabsTrigger
                  value="specs"
                  className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-white/75 data-[state=active]:border-[#0EA5E9]/40 data-[state=active]:bg-[#0EA5E9]/15 data-[state=active]:text-[#38BDF8]"
                >
                  {ui.tabs.specs}
                </TabsTrigger>
                <TabsTrigger
                  value="simulator"
                  className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-white/75 data-[state=active]:border-[#0EA5E9]/40 data-[state=active]:bg-[#0EA5E9]/15 data-[state=active]:text-[#38BDF8]"
                >
                  {ui.tabs.simulator}
                </TabsTrigger>
                <TabsTrigger
                  value="calculator"
                  className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-white/75 data-[state=active]:border-[#0EA5E9]/40 data-[state=active]:bg-[#0EA5E9]/15 data-[state=active]:text-[#38BDF8]"
                >
                  {ui.tabs.calculator}
                </TabsTrigger>
                <TabsTrigger
                  value="faq"
                  className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-white/75 data-[state=active]:border-[#0EA5E9]/40 data-[state=active]:bg-[#0EA5E9]/15 data-[state=active]:text-[#38BDF8]"
                >
                  {ui.tabs.faq}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="specs" className="mt-0">
                <TechSpecsTable product={product} locale={locale} />
              </TabsContent>
              <TabsContent value="simulator" className="mt-0">
                <RGBWSimulator />
              </TabsContent>
              <TabsContent value="calculator" className="mt-0">
                <TransformerCalculator />
              </TabsContent>
              <TabsContent value="faq" className="mt-0">
                <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                  {faqs.map((faq, idx) => (
                    <details
                      key={faq.question}
                      open={idx === 0}
                      className="mwg-details group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white marker:content-none hover:text-[#38BDF8]">
                        <span>{faq.question}</span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-white/50 transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-white/65">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* 工程特点 */}
        <section className="section-defer py-14">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="mb-8 text-2xl font-bold tracking-tight text-white md:text-3xl">
              {ui.keyFeatures}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {product.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-white/75">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="section-defer py-12">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="mb-6 text-2xl font-bold tracking-tight text-white md:text-3xl">
              {ui.applications}
            </h2>
            <div className="flex flex-wrap gap-3">
              {product.applications.map((app) => (
                <span
                  key={app}
                  className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm text-white/75"
                >
                  {app}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 相关产品 */}
        {relatedProducts.length > 0 && (
          <section className="section-defer py-16">
            <div className="mx-auto max-w-7xl px-4 md:px-8">
              <h2 className="mb-8 text-2xl font-bold tracking-tight text-white md:text-3xl">
                {ui.relatedProducts}
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((rp) => (
                  <ProductCard key={rp.slug} product={rp} locale={locale} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 底部询盘 CTA */}
        <section className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              {ui.readyToSpecify} {product.name}?
            </h2>
            <p className="mt-3 text-white/60">{ui.readyDesc}</p>
            <div className="mt-6 flex justify-center">
              <Link
                href={localizePath(locale, "/contact")}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-white"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{ui.requestQuoteCta}</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
