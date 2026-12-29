import Script from "next/script";
import { HeroSection } from "@/components/home/HeroSection";
import { CertificationsBar } from "@/components/home/CertificationsBar";
import { BlueOceanShowcase } from "@/components/home/BlueOceanShowcase";
import { ProductGrid } from "@/components/home/ProductGrid";
import { ValueProposition } from "@/components/home/ValueProposition";
import { CTASection } from "@/components/home/CTASection";
import { BlogPreview } from "@/components/home/BlogPreview";
import {
  generateOrganizationSchema,
  generateFAQSchema,
} from "@/components/layout/SEO";
import type { Locale } from "@/lib/i18n";

const HOME_FAQS: Record<Locale, { question: string; answer: string }[]> = {
  en: [
    {
      question: "What underwater LED lighting systems does Poolux supply?",
      answer:
        "Poolux supplies IP68 SS316L commercial underwater LED systems across three lines: In-Ground Pool Lights, DMX512/RDM Musical Fountain & Water Feature Lights, and Saltwater & Marine-Grade Lights validated to ASTM B117.",
    },
    {
      question: "Are 12V/24V DC pool and fountain lights safe for swimmers?",
      answer:
        "Yes. All Poolux fixtures run on 12V or 24V DC Safety Extra Low Voltage (SELV) per IEC 60364-7-702 and NEC 680 guidelines, powered via an external safety isolating transformer, and individually air-tightness tested before dispatch.",
    },
    {
      question: "Why choose SS316L (EN 1.4404) for saltwater resort pools and coastal fountains?",
      answer:
        "SS316L adds 2–3% molybdenum to resist chloride-induced pitting corrosion in salt-chlorinated pools (3,500–5,000 ppm) and seawater venues (up to 35,000 ppm). Poolux uses SS316L across housing, bezel, fasteners, yokes, and cable glands.",
    },
    {
      question: "Can Poolux supply DMX512/RDM fixtures for synchronized musical fountains?",
      answer:
        "Yes. Our PLX AquaSync 36W, PLX Chorus 27W, and PLX Fountain Music 18W fixtures support ANSI E1.11 DMX512 and RDM remote addressing for frame-accurate RGBW water shows.",
    },
  ],
  es: [
    {
      question: "¿Qué sistemas de iluminación LED subacuática suministra Poolux?",
      answer:
        "Poolux suministra luminarias comerciales IP68 en acero inoxidable SS316L en tres gamas: focos empotrables para piscina, luces DMX512/RDM para fuentes musicales y luminarias marinas para agua salada validadas bajo ASTM B117.",
    },
    {
      question: "¿Son seguras las luces subacuáticas de 12V y 24V DC para bañistas?",
      answer:
        "Sí. Todos los equipos operan en muy baja tensión de seguridad SELV (12V o 24V DC) conforme a IEC 60364-7-702 mediante transformador de aislamiento externo y superan control neumático de estanqueidad al 100 %.",
    },
    {
      question: "¿Por qué especificar acero SS316L en piscinas de agua salada y fuentes costeras?",
      answer:
        "El acero SS316L (EN 1.4404) contiene 2–3 % de molibdeno, lo que previene la corrosión por picaduras en piscinas de cloración salina (3500–5000 ppm) y agua de mar (hasta 35 000 ppm).",
    },
    {
      question: "¿Ofrecen luminarias DMX512/RDM para fuentes musicales sincronizadas?",
      answer:
        "Sí. Los modelos PLX AquaSync 36W, PLX Chorus 27W y PLX Fountain Music 18W admiten DMX512-A y RDM para espectáculos RGBW sincronizados con audio.",
    },
  ],
  fr: [
    {
      question: "Quels systèmes d'éclairage LED subaquatique Poolux fournit-il\u202F?",
      answer:
        "Poolux propose trois gammes IP68 en inox SS316L\u202F: projecteurs encastrables de piscine, luminaires DMX512/RDM pour fontaines musicales et projecteurs marins pour eau salée validés selon ASTM B117.",
    },
    {
      question: "Les projecteurs 12V/24V DC sont-ils sûrs pour les baigneurs\u202F?",
      answer:
        "Oui. Tous nos luminaires fonctionnent en très basse tension de sécurité SELV (12V ou 24V DC) conformément à la norme IEC 60364-7-702 avec contrôle unitaire d'étanchéité à 100\u202F%.",
    },
    {
      question: "Pourquoi choisir l'inox SS316L pour les piscines au sel et fontaines côtières\u202F?",
      answer:
        "L'inox SS316L (EN 1.4404) contient 2 à 3\u202F% de molybdène qui protège contre la corrosion par piqûres dans les bassins salins (3\u202F500–35\u202F000 ppm).",
    },
  ],
  de: [
    {
      question: "Welche IP68-Unterwasser-LED-Systeme liefert Poolux?",
      answer:
        "Poolux liefert gewerbliche IP68-Unterwasserscheinwerfer aus Edelstahl SS316L in drei Serien: Einbau-Poolleuchten, DMX512/RDM-Musikfontänenleuchten sowie nach ASTM B117 geprüfte Salzwasser- und Marineleuchten.",
    },
    {
      question: "Sind 12V/24V DC Pool- und Fontänenleuchten sicher für Badegäste?",
      answer:
        "Ja. Sämtliche Leuchten arbeiten mit Schutzkleinspannung (SELV) nach IEC 60364-7-702 über externe Sicherheitstransformatoren und werden vor Versand zu 100 % einzeln druckgeprüft.",
    },
    {
      question: "Warum ist SS316L (EN 1.4404) für Salzwasserpools und Küstenfontänen erforderlich?",
      answer:
        "SS316L enthält 2–3 % Molybdän für hohe Beständigkeit gegen Chlorid-Lochfraß in Salzelektrolyse-Pools (3.500–5.000 ppm) und Meerwasserbecken (bis 35.000 ppm).",
    },
  ],
  ar: [
    {
      question: "ما هي أنظمة إضاءة LED تحت الماء التي توفرها Poolux؟",
      answer:
        "توفر Poolux أنظمة IP68 من فولاذ SS316L في ثلاث فئات: كشافات المسابح الغاطسة، وكشافات النوافير الموسيقية DMX512/RDM، والكشافات البحرية ومسابح المياه المالحة المختبرة وفق ASTM B117.",
    },
    {
      question: "هل كشافات المسابح بجهد 12V/24V DC آمنة للسباحين؟",
      answer:
        "نعم، تعمل جميع الوحدات بجهد أمان منخفض للغاية SELV وفق IEC 60364-7-702 عبر محول عزل خارجي مع فحص إحكام هوائي فردي بنسبة 100%.",
    },
    {
      question: "لماذا يُعد فولاذ SS316L ضرورياً لمسابح المياه المالحة والنوافير الساحلية؟",
      answer:
        "يحتوي فولاذ SS316L (EN 1.4404) على 2–3% من الموليبدينوم لمقاومة تآكل الكلوريدات في مسابح التحليل الملحي (3,500–5,000 ppm) ومياه البحر حتى 35,000 ppm.",
    },
  ],
};

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  const orgSchema = generateOrganizationSchema();
  const faqSchema = generateFAQSchema(HOME_FAQS[locale]);

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection locale={locale} />
      <CertificationsBar locale={locale} />
      <BlueOceanShowcase locale={locale} />
      <ProductGrid locale={locale} />
      <ValueProposition locale={locale} />
      <CTASection locale={locale} />
      <BlogPreview locale={locale} />
    </>
  );
}
