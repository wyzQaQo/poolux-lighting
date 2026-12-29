import Script from "next/script";
import { FadeContent } from "@/components/shared/FadeContent";
import { ProductCard } from "@/components/products/ProductCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAllProducts, getBlueOceanProducts, getCategories } from "@/lib/data";
import { generateFAQSchema } from "@/components/layout/SEO";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface ProductsPageViewProps {
  locale: Locale;
}

export function ProductsPageView({ locale }: ProductsPageViewProps) {
  const products = getAllProducts(locale);
  const blueOceanProducts = getBlueOceanProducts(locale);
  const categories = getCategories(locale);
  const ui = getMessages(locale).productsUi;

  const faqs = [
    {
      question:
        locale === "es"
          ? "¿Qué categorías de luces LED subacuáticas IP68 ofrece Poolux?"
          : locale === "fr"
          ? "Quelles catégories de luminaires IP68 Poolux propose-t-il\u202F?"
          : locale === "de"
          ? "Welche IP68-Unterwasser-LED-Kategorien bietet Poolux an?"
          : locale === "ar"
          ? "ما فئات كشافات LED تحت الماء IP68 المتوفرة لدى Poolux؟"
          : "What IP68 underwater LED categories does Poolux offer?",
      answer:
        locale === "es"
          ? "Focos empotrables de piscina, luces DMX512/RDM para fuentes musicales y luminarias SS316L pasivadas para piscinas de agua salada y marinas."
          : locale === "fr"
          ? "Projecteurs encastrables de piscine, couronnes et spots DMX512/RDM pour fontaines musicales, et luminaires SS316L pour eau salée et marinas."
          : locale === "de"
          ? "Einbau-Poolscheinwerfer, DMX512/RDM-Musikfontänenleuchten sowie passivierte SS316L-Scheinwerfer für Salzwasserpools und Marinas."
          : locale === "ar"
          ? "كشافات المسابح الغاطسة، وكشافات النوافير الموسيقية DMX512/RDM، وكشافات SS316L المقاومة للملوحة لمسابح المياه المالحة والمراسي."
          : "In-Ground Pool Lights, DMX512/RDM Musical Fountain & Water Feature Lights, and passivated SS316L Saltwater & Marine Lights.",
    },
    {
      question:
        locale === "es"
          ? "¿Las luminarias son compatibles con control DMX512 y RDM?"
          : locale === "fr"
          ? "Les projecteurs sont-ils compatibles DMX512 et RDM\u202F?"
          : locale === "de"
          ? "Unterstützen die Leuchten DMX512 und RDM?"
          : locale === "ar"
          ? "هل تدعم الكشافات بروتوكولي DMX512 وRDM؟"
          : "Do Poolux luminaires support DMX512 and RDM control?",
      answer:
        locale === "es"
          ? "Sí. Nuestros modelos AquaSync 36W, SaltShield 24W y Chorus 27W soportan DMX512-A / RDM (ANSI E1.11) con mezcla RGBW + blanco cálido."
          : locale === "fr"
          ? "Oui. Les séries AquaSync 36W, SaltShield 24W et Chorus 27W intègrent DMX512-A / RDM (ANSI E1.11) avec mixage RGBW."
          : locale === "de"
          ? "Ja. Die Serien AquaSync 36W, SaltShield 24W und Chorus 27W unterstützen DMX512-A / RDM (ANSI E1.11) mit RGBW-Farbmischung."
          : locale === "ar"
          ? "نعم، تدعم طرازات AquaSync 36W وSaltShield 24W وChorus 27W بروتوكول DMX512-A وRDM للتحكم المتزامن بألوان RGBW."
          : "Yes. Our AquaSync 36W, SaltShield 24W, and Chorus 27W luminaires support ANSI E1.11 DMX512-A / RDM with RGBW color control.",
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
                {ui.catalogBadge}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
                {ui.catalogTitle}{" "}
                <span className="bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent">
                  {ui.catalogAccent}
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
                {ui.catalogDesc}
              </p>
            </FadeContent>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <Tabs defaultValue="all" className="w-full">
              <div className="mb-10 overflow-x-auto">
                <TabsList className="h-auto flex-wrap gap-1.5 bg-transparent p-0">
                  <TabsTrigger
                    value="all"
                    className="rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-white/75 data-[state=active]:border-[#0EA5E9]/40 data-[state=active]:bg-[#0EA5E9]/15 data-[state=active]:text-[#38BDF8]"
                  >
                    {ui.allTab} ({products.length})
                  </TabsTrigger>
                  <TabsTrigger
                    value="blue-ocean"
                    className="rounded-lg border border-[#0EA5E9]/25 px-3.5 py-2 text-xs font-medium text-[#38BDF8] data-[state=active]:border-[#0EA5E9]/60 data-[state=active]:bg-[#0EA5E9]/20"
                  >
                    {ui.blueOceanTab} ({blueOceanProducts.length})
                  </TabsTrigger>
                  {categories.map((cat) => (
                    <TabsTrigger
                      key={cat.slug}
                      value={cat.slug}
                      className="rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-white/75 data-[state=active]:border-[#0EA5E9]/40 data-[state=active]:bg-[#0EA5E9]/15 data-[state=active]:text-[#38BDF8]"
                    >
                      {cat.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <TabsContent value="all" className="mt-0">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard
                      key={product.slug}
                      product={product}
                      locale={locale}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="blue-ocean" className="mt-0">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {blueOceanProducts.map((product) => (
                    <ProductCard
                      key={product.slug}
                      product={product}
                      locale={locale}
                    />
                  ))}
                </div>
              </TabsContent>

              {categories.map((cat) => (
                <TabsContent key={cat.slug} value={cat.slug} className="mt-0">
                  <p className="mb-6 max-w-3xl text-sm leading-relaxed text-white/60">
                    {cat.description}
                  </p>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {products
                      .filter((p) => p.category === cat.slug)
                      .map((product) => (
                        <ProductCard
                          key={product.slug}
                          product={product}
                          locale={locale}
                        />
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
      </div>
    </>
  );
}
