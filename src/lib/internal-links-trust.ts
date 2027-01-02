import type { Locale } from "@/lib/i18n";

/**
 * 信任页/公司页（/about /factory /quality /certificates /resources）正文内链表。
 * key = `${paragraph}|${locale}`，paragraph 对应页面里那一段正文的稳定标识。
 * 每条只把「原文中已存在的连续子串」包成指向真实产品页的 <Link>，
 * 不新增、不改写、不删除任何原有文字；锚文本均经 substring 校验。
 * 由任务分支 fix/poollight-trust-links-20270102 生成。
 */
export interface TrustLink {
  url: string;
  anchor: string;
}

export const TRUST_PAGE_LINKS: Record<string, TrustLink> = {
  "about.intro|ar": { url: "/products", anchor: "أنظمة إضاءة LED تجارية تحت الماء IP68 من فولاذ SS316L" },
  "about.intro|de": { url: "/products", anchor: "Gewerbliche IP68-Unterwasser-LED-Systeme aus Edelstahl SS316L" },
  "about.intro|en": { url: "/products", anchor: "IP68 SS316L commercial underwater LED systems" },
  "about.intro|es": { url: "/products", anchor: "Sistemas LED subacuáticos comerciales IP68 en SS316L" },
  "about.intro|fr": { url: "/products", anchor: "Systèmes d'éclairage LED subaquatiques IP68 en inox SS316L" },
  "about.pillar0|ar": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "اختبار غمر لمدة 48 ساعة في غرفة ضغط" },
  "about.pillar0|de": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "48 Stunden in der Druckkammer" },
  "about.pillar0|en": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "48-hour submerged pressure testing" },
  "about.pillar0|es": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "48 horas en cámara de presión sumergida" },
  "about.pillar0|fr": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "48 heures en caisson hyperbare" },
  "about.pillar1|ar": { url: "/products/plx-saltwater-resort-24w", anchor: "SS316L لتجنب التآكل الجلفاني" },
  "about.pillar1|de": { url: "/products/plx-saltwater-resort-24w", anchor: "SS316L ohne Kontaktkorrosion" },
  "about.pillar1|en": { url: "/products/plx-saltwater-resort-24w", anchor: "SS316L to prevent galvanic corrosion" },
  "about.pillar1|es": { url: "/products/plx-saltwater-resort-24w", anchor: "acero SS316L para evitar corrosión galvánica" },
  "about.pillar1|fr": { url: "/products/plx-saltwater-resort-24w", anchor: "SS316L afin d'écarter tout risque de corrosion galvanique" },
  "about.pillar2|ar": { url: "/products/plx-chorus-fountain-27w", anchor: "تعتيم PWM عالي التردد" },
  "about.pillar2|de": { url: "/products/plx-chorus-fountain-27w", anchor: "hochfrequente PWM-Dimmung" },
  "about.pillar2|en": { url: "/products/plx-chorus-fountain-27w", anchor: "high-frequency PWM dimming" },
  "about.pillar2|es": { url: "/products/plx-chorus-fountain-27w", anchor: "regulación PWM de alta frecuencia" },
  "about.pillar2|fr": { url: "/products/plx-chorus-fountain-27w", anchor: "gradation PWM haute fréquence" },
  "about.pillar3|ar": { url: "/products/plx-marine-dock-10w", anchor: "مقاس كابلات النحاس" },
  "about.pillar3|de": { url: "/products/plx-marine-dock-10w", anchor: "Kupferquerschnitte" },
  "about.pillar3|en": { url: "/products/plx-marine-dock-10w", anchor: "AWG cable drop sizing" },
  "about.pillar3|es": { url: "/products/plx-marine-dock-10w", anchor: "cálculo de calibre AWG" },
  "about.pillar3|fr": { url: "/products/plx-marine-dock-10w", anchor: "section de câble cuivre" },
  "about.qualityDesc|ar": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "اختبار غمر تحت الضغط لمدة 48 ساعة" },
  "about.qualityDesc|de": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "pneumatische Dichtheitsprüfung und einen 48-Stunden-Drucktest" },
  "about.qualityDesc|en": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "pneumatic air-tightness testing and 48-hour submerged pressure testing" },
  "about.qualityDesc|es": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "prueba neumática de estanqueidad y 48 horas de inmersión bajo presión" },
  "about.qualityDesc|fr": { url: "/products/plx-resort-dmx-fountain-36w", anchor: "test pneumatique d'étanchéité et d'une immersion sous pression de 48 heures" },
  "cert0|ar": { url: "/products/plx-inground-pro-12w", anchor: "حماية كاملة من الغبار والغمر المائي المستمر IEC 60529" },
  "cert0|de": { url: "/products/plx-inground-pro-12w", anchor: "IEC 60529 staubdicht und dauerhaft tauchfähig" },
  "cert0|en": { url: "/products/plx-inground-pro-12w", anchor: "IEC 60529 dust-tight + continuous underwater submersion" },
  "cert0|es": { url: "/products/plx-inground-pro-12w", anchor: "IEC 60529 hermeticidad total e inmersión continua" },
  "cert0|fr": { url: "/products/plx-inground-pro-12w", anchor: "IEC 60529 étanchéité totale en immersion continue" },
  "cert4|ar": { url: "/products/plx-marine-coastal-15w", anchor: "بروتوكول اختبار رذاذ الملح لمدة 72 ساعة" },
  "cert4|de": { url: "/products/plx-marine-coastal-15w", anchor: "72-Stunden-Salzsprühnebel-Korrosionsprüfung" },
  "cert4|en": { url: "/products/plx-marine-coastal-15w", anchor: "72-hour neutral salt-spray corrosion test protocol" },
  "cert4|es": { url: "/products/plx-marine-coastal-15w", anchor: "Protocolo de niebla salina neutra de 72 horas" },
  "cert4|fr": { url: "/products/plx-marine-coastal-15w", anchor: "Protocole brouillard salin neutre 72 heures" },
  "certificates.desc|ar": { url: "/products/plx-saltwater-resort-24w", anchor: "رذاذ الملح ASTM B117" },
  "certificates.desc|de": { url: "/products/plx-saltwater-resort-24w", anchor: "ASTM B117 Salzsprühtest" },
  "certificates.desc|en": { url: "/products/plx-saltwater-resort-24w", anchor: "ASTM B117 salt-spray" },
  "certificates.desc|es": { url: "/products/plx-saltwater-resort-24w", anchor: "niebla salina ASTM B117" },
  "certificates.desc|fr": { url: "/products/plx-saltwater-resort-24w", anchor: "brouillard salin ASTM B117" },
  "certificates.footerNote|ar": { url: "/products/plx-saltwater-resort-24w", anchor: "تقارير الاختبار ووثائق المطابقة" },
  "certificates.footerNote|de": { url: "/products/plx-saltwater-resort-24w", anchor: "Prüfberichte und Konformitätsnachweise" },
  "certificates.footerNote|en": { url: "/products/plx-saltwater-resort-24w", anchor: "Compliance documentation and test reports" },
  "certificates.footerNote|es": { url: "/products/plx-saltwater-resort-24w", anchor: "Copias de informes de ensayo" },
  "certificates.footerNote|fr": { url: "/products/plx-saltwater-resort-24w", anchor: "Rapports d'essais et certificats" },
  "factory.ctaDesc|ar": { url: "/products/plx-inground-pro-12w", anchor: "إجراءات فحص IP68" },
  "factory.ctaDesc|de": { url: "/products/plx-inground-pro-12w", anchor: "IP68-Prüfprotokolle" },
  "factory.ctaDesc|en": { url: "/products/plx-inground-pro-12w", anchor: "IP68 test procedures" },
  "factory.ctaDesc|es": { url: "/products/plx-inground-pro-12w", anchor: "protocolos de prueba IP68" },
  "factory.ctaDesc|fr": { url: "/products/plx-inground-pro-12w", anchor: "procédures d'essai IP68" },
  "factory.desc|ar": { url: "/products/plx-inground-pro-12w", anchor: "تشكيل CNC للفولاذ SS316L" },
  "factory.desc|de": { url: "/products/plx-inground-pro-12w", anchor: "CNC-Bearbeitung aus Edelstahl SS316L" },
  "factory.desc|en": { url: "/products/plx-inground-pro-12w", anchor: "CNC SS316L machining" },
  "factory.desc|es": { url: "/products/plx-inground-pro-12w", anchor: "Mecanizado CNC en acero inoxidable SS316L" },
  "factory.desc|fr": { url: "/products/plx-inground-pro-12w", anchor: "Usinage CNC inox SS316L" },
  "quality.desc|ar": { url: "/products/plx-marine-coastal-15w", anchor: "سبائك SS316L" },
  "quality.desc|de": { url: "/products/plx-marine-coastal-15w", anchor: "eingehenden SS316L-Edelstahl" },
  "quality.desc|en": { url: "/products/plx-marine-coastal-15w", anchor: "SS316L alloy stock" },
  "quality.desc|es": { url: "/products/plx-marine-coastal-15w", anchor: "acero SS316L" },
  "quality.desc|fr": { url: "/products/plx-marine-coastal-15w", anchor: "Contrôle matière SS316L" },
  "resources.desc|de": { url: "/products", anchor: "Unterwasser-LED" },
  "resources.desc|en": { url: "/products", anchor: "IP68 SS316L underwater luminaires" },
  "resources.desc|es": { url: "/products", anchor: "luminarias IP68 SS316L" },
  "resources.footerNote|ar": { url: "/products/plx-fountain-music-18w", anchor: "مخطط توصيل مخصص" },
  "resources.footerNote|de": { url: "/products/plx-fountain-music-18w", anchor: "individuellen Schaltplan" },
  "resources.footerNote|en": { url: "/products/plx-fountain-music-18w", anchor: "custom wiring diagram" },
  "resources.footerNote|es": { url: "/products/plx-fountain-music-18w", anchor: "diagrama eléctrico a medida" },
  "resources.footerNote|fr": { url: "/products/plx-fountain-music-18w", anchor: "schéma de câblage sur mesure" },
};

/** /resources 四个文档卡按钮：按文档类型指向对应产品/分类页（原为 /contact）。 */
export const RESOURCE_DOC_TARGETS: string[] = [
  "/products",
  "/products/in-ground-pool-lights",
  "/products/fountain-water-feature-lights",
  "/products/marine-saltwater-lights",
];

export function getTrustLink(paragraph: string, locale: Locale): TrustLink | undefined {
  return TRUST_PAGE_LINKS[`${paragraph}|${locale}`];
}
